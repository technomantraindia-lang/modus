"""Fetch real images & details from axcontrol.com for matching missing-image products."""

from __future__ import annotations

import json
import re
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any
from urllib.parse import urljoin

import pandas as pd
import requests
from bs4 import BeautifulSoup
from openpyxl.styles import Font

SITEMAP_URL = "https://www.axcontrol.com/product_sitemap.xml"
INPUT_XLSX = "exports/master-list-categorized.xlsx"
OUTPUT_XLSX = "exports/axcontrol_matched_products.xlsx"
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

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
}

_thread_local = threading.local()


def get_session() -> requests.Session:
    if not hasattr(_thread_local, "session"):
        s = requests.Session()
        s.headers.update(HEADERS)
        _thread_local.session = s
    return _thread_local.session


def fetch_ax_product(item: dict[str, str]) -> dict[str, Any]:
    """Fetch product title, description, and real image URL from axcontrol.com."""
    url = item["ax_url"]
    session = get_session()
    img_url = ""
    page_title = ""

    try:
        r = session.get(url, timeout=12)
        if r.status_code == 200:
            soup = BeautifulSoup(r.text, "html.parser")
            h1 = soup.select_one("h1")
            page_title = (
                h1.get_text(" ", strip=True)
                if h1
                else (soup.title.string.strip() if soup.title and soup.title.string else "")
            )
            for img in soup.select("img[src]"):
                src = img["src"].strip()
                if "/images/large/" in src or "/images/medium/" in src:
                    img_url = urljoin("https://www.axcontrol.com", src)
                    break
    except Exception:
        pass

    return {
        "Part Number": item["pn"],
        "Modus Category": item["cat"],
        "Modus Sub-Category": item["sub"],
        "Brand": item["brand"],
        "AX Control Title": page_title,
        "Image URL": img_url,
        "AX Control URL": url,
    }


def main() -> None:
    session = get_session()
    print(f"Fetching {SITEMAP_URL}...")
    r = session.get(SITEMAP_URL, timeout=25)
    r.raise_for_status()
    locs = re.findall(r"<loc>(.*?)</loc>", r.text)

    ax_map: dict[str, str] = {}
    for u in locs:
        pn = u.rstrip("/").rsplit("/", 1)[-1]
        pn_norm = re.sub(r"[^a-z0-9]", "", pn.lower())
        if pn_norm:
            ax_map[pn_norm] = u

    print(f"Loaded {len(ax_map)} normalized part numbers from AX Control.")
    df = pd.read_excel(
        INPUT_XLSX,
        sheet_name="All Master Products",
        usecols=["Part Number", "Brand", "Modus Category", "Modus Sub-Category", "Has Real Image"],
    )
    missing = df[df["Has Real Image"].astype(str).str.lower() != "yes"]

    targets: list[dict[str, str]] = []
    seen_pn: set[str] = set()
    for _, row in missing.iterrows():
        pn = "" if pd.isna(row["Part Number"]) else str(row["Part Number"]).strip()
        pn_norm = re.sub(r"[^a-z0-9]", "", pn.lower())
        if pn_norm and pn_norm in ax_map and pn_norm not in seen_pn:
            seen_pn.add(pn_norm)
            targets.append(
                {
                    "pn": pn,
                    "pn_norm": pn_norm,
                    "brand": "" if pd.isna(row["Brand"]) else str(row["Brand"]).strip(),
                    "cat": str(row["Modus Category"]).strip(),
                    "sub": str(row["Modus Sub-Category"]).strip(),
                    "ax_url": ax_map[pn_norm],
                }
            )

    print(f"Fetching {len(targets)} matched pages from axcontrol.com (6 workers)...")
    results: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=6) as executor:
        futures = [executor.submit(fetch_ax_product, t) for t in targets]
        for idx, fut in enumerate(as_completed(futures), start=1):
            results.append(fut.result())
            if idx % 100 == 0 or idx == len(targets):
                with_imgs = sum(1 for x in results if x["Image URL"])
                print(f"[Progress] {idx}/{len(targets)} -> {with_imgs} images found")
            time.sleep(0.03)

    # Save Excel sheet
    out_df = pd.DataFrame(results).sort_values(["Modus Category", "Part Number"]).reset_index(drop=True)
    with pd.ExcelWriter(OUTPUT_XLSX, engine="openpyxl") as writer:
        out_df.to_excel(writer, index=False, sheet_name="AX Control Matches")
        ws = writer.sheets["AX Control Matches"]
        ws.freeze_panes = "A2"
        ws.auto_filter.ref = ws.dimensions
        for cell in ws[1]:
            cell.font = Font(bold=True)
        for col_cells in ws.columns:
            max_len = max(len(str(c.value)) if c.value is not None else 0 for c in col_cells[:250])
            ws.column_dimensions[col_cells[0].column_letter].width = min(max(max_len + 3, 14), 60)

    # Update live public/data/*.json files with found images
    img_by_pn = {
        re.sub(r"[^a-z0-9]", "", r["Part Number"].lower()): r["Image URL"]
        for r in results
        if r["Image URL"]
    }
    updated_total = 0
    for cat_name, slug in CATEGORY_SLUG_MAP.items():
        json_path = DATA_DIR / f"{slug}.json"
        if not json_path.exists():
            continue
        rows = json.loads(json_path.read_text(encoding="utf-8"))
        changed = 0
        for row in rows:
            if not row.get("img"):
                pn_norm = re.sub(r"[^a-z0-9]", "", str(row.get("p", "")).lower())
                if pn_norm in img_by_pn:
                    row["img"] = img_by_pn[pn_norm]
                    changed += 1
        if changed > 0:
            rows.sort(key=lambda r: (0 if r.get("img") else 1, r.get("b", "")))
            json_path.write_text(
                json.dumps(rows, separators=(",", ":"), ensure_ascii=False),
                encoding="utf-8",
            )
            updated_total += changed
            print(f"Updated {slug}.json with +{changed} real images")

    print(f"Done! Saved {OUTPUT_XLSX} ({len(out_df)} rows) and added {updated_total} images to live site.")


if __name__ == "__main__":
    main()
