"""Fetch real images from industrialautomationco.com Shopify JSON API and match our catalog."""

from __future__ import annotations

import json
import re
import time
from pathlib import Path
from typing import Any

import pandas as pd
import requests
from openpyxl.styles import Font

API_URL = "https://www.industrialautomationco.com/products.json"
INPUT_XLSX = "exports/master-list-categorized.xlsx"
OUTPUT_XLSX = "exports/industrialautomationco_matched_products.xlsx"
DATA_DIR = Path("public/data")

CATEGORY_SLUG_MAP = {
    "01 · Automation & Control Systems": "automation-control",
    "02 · Electrical, Drives & Power Systems": "electrical-drives",
    "03 · Instrumentation, Sensors & Measurement": "instrumentation-sensors",
    "04 · Turbine & Power Generation Parts": "turbine-power-gen",
    "05 · Valves, Actuators, Pneumatics & Hydraulics": "valves-actuators",
    "06 · Compressors, Pumps & Fluid Handling": "compressors-pumps",
    "07 · Mechanical Power Transmission": "mechanical-transmission",
    "08 · Seals, Filters & Consumables": "seals-filters",
    "09 · Piping, Fittings & Fasteners": "piping-fittings",
    "10 · HVAC, Heating & Cooling": "hvac-cooling",
    "11 · Marine, Offshore & Heavy Machinery": "marine-heavy",
    "12 · Renewables & Energy Equipment": "renewables-energy",
}


def main() -> None:
    session = requests.Session()
    session.headers.update({"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})

    iaco_by_pn: dict[str, dict[str, str]] = {}
    page = 1
    total_fetched = 0

    while True:
        r = session.get(API_URL, params={"limit": 250, "page": page}, timeout=20)
        if r.status_code != 200:
            print(f"Stopping at page {page}: HTTP {r.status_code}")
            break
        data = r.json().get("products") or []
        if not data:
            break

        total_fetched += len(data)
        for p in data:
            imgs = p.get("images") or []
            if not imgs:
                continue
            img_src = str(imgs[0].get("src") or "").strip()
            if not img_src:
                continue
            title = str(p.get("title") or "").strip()
            handle = str(p.get("handle") or "").strip()
            vendor = str(p.get("vendor") or "").strip()
            variants = p.get("variants") or []
            sku = str(variants[0].get("sku") or "").strip() if variants else ""

            candidates = [sku]
            # Also extract part-number token from title/handle
            for tok in re.findall(r"[A-Za-z0-9][A-Za-z0-9._-]{3,}", title):
                candidates.append(tok)

            for cand in candidates:
                pn_norm = re.sub(r"[^a-z0-9]", "", cand.lower())
                if len(pn_norm) >= 4 and pn_norm not in iaco_by_pn:
                    iaco_by_pn[pn_norm] = {
                        "title": title,
                        "vendor": vendor,
                        "img": img_src,
                        "url": f"https://www.industrialautomationco.com/products/{handle}",
                    }

        if page % 10 == 0:
            print(f"[Shopify API] Page {page} -> fetched {total_fetched} products ({len(iaco_by_pn)} indexed keys)")
        if len(data) < 250:
            break
        page += 1
        time.sleep(0.25)

    print(f"Finished fetching industrialautomationco.com: {total_fetched} products, {len(iaco_by_pn)} keys.")

    # Load missing-image products from master list (excluding ones already filled in public/data)
    already_filled_pn: set[str] = set()
    for slug in CATEGORY_SLUG_MAP.values():
        jp = DATA_DIR / f"{slug}.json"
        if jp.exists():
            for row in json.loads(jp.read_text(encoding="utf-8")):
                if row.get("img"):
                    pn_norm = re.sub(r"[^a-z0-9]", "", str(row.get("p", "")).lower())
                    if pn_norm:
                        already_filled_pn.add(pn_norm)

    df = pd.read_excel(
        INPUT_XLSX,
        sheet_name="All Master Products",
        usecols=["Part Number", "Brand", "Modus Category", "Modus Sub-Category", "Has Real Image"],
    )
    missing = df[df["Has Real Image"].astype(str).str.lower() != "yes"]

    matches: list[dict[str, Any]] = []
    seen_pn: set[str] = set()
    for _, row in missing.iterrows():
        pn = "" if pd.isna(row["Part Number"]) else str(row["Part Number"]).strip()
        pn_norm = re.sub(r"[^a-z0-9]", "", pn.lower())
        if (
            pn_norm
            and pn_norm in iaco_by_pn
            and pn_norm not in already_filled_pn
            and pn_norm not in seen_pn
        ):
            seen_pn.add(pn_norm)
            hit = iaco_by_pn[pn_norm]
            matches.append(
                {
                    "Part Number": pn,
                    "Modus Category": str(row["Modus Category"]).strip(),
                    "Modus Sub-Category": str(row["Modus Sub-Category"]).strip(),
                    "Brand": "" if pd.isna(row["Brand"]) else str(row["Brand"]).strip(),
                    "IACO Title": hit["title"],
                    "Image URL": hit["img"],
                    "IACO URL": hit["url"],
                }
            )

    print(f"Matched {len(matches)} missing-image products on industrialautomationco.com!")
    if matches:
        out_df = pd.DataFrame(matches).sort_values(["Modus Category", "Part Number"]).reset_index(drop=True)
        with pd.ExcelWriter(OUTPUT_XLSX, engine="openpyxl") as writer:
            out_df.to_excel(writer, index=False, sheet_name="IACO Matches")
            ws = writer.sheets["IACO Matches"]
            ws.freeze_panes = "A2"
            ws.auto_filter.ref = ws.dimensions
            for cell in ws[1]:
                cell.font = Font(bold=True)
            for col_cells in ws.columns:
                max_len = max(len(str(c.value)) if c.value is not None else 0 for c in col_cells[:250])
                ws.column_dimensions[col_cells[0].column_letter].width = min(max(max_len + 3, 14), 60)

        img_by_pn = {
            re.sub(r"[^a-z0-9]", "", m["Part Number"].lower()): m["Image URL"]
            for m in matches
        }
        updated_total = 0
        for slug in CATEGORY_SLUG_MAP.values():
            jp = DATA_DIR / f"{slug}.json"
            if not jp.exists():
                continue
            rows = json.loads(jp.read_text(encoding="utf-8"))
            changed = 0
            for r in rows:
                if not r.get("img"):
                    pn_norm = re.sub(r"[^a-z0-9]", "", str(r.get("p", "")).lower())
                    if pn_norm in img_by_pn:
                        r["img"] = img_by_pn[pn_norm]
                        changed += 1
            if changed > 0:
                rows.sort(key=lambda r: (0 if r.get("img") else 1, r.get("b", "")))
                jp.write_text(
                    json.dumps(rows, separators=(",", ":"), ensure_ascii=False),
                    encoding="utf-8",
                )
                updated_total += changed
                print(f"Updated {slug}.json with +{changed} real images")
        print(f"Done! Saved {OUTPUT_XLSX} and added {updated_total} images to live site.")


if __name__ == "__main__":
    main()
