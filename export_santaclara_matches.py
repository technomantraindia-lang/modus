"""Fetch real images from santaclarasystems.com for matching missing-image products."""

from __future__ import annotations

import json
import re
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any

import pandas as pd
import requests
from bs4 import BeautifulSoup
from openpyxl.styles import Font

SITEMAP_INDEX = "https://www.santaclarasystems.com/sitemap.xml"
INPUT_XLSX = "exports/master-list-categorized.xlsx"
OUTPUT_XLSX = "exports/santaclara_matched_products.xlsx"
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


def fetch_sc_product(item: dict[str, str]) -> dict[str, Any]:
    url = item["sc_url"]
    session = get_session()
    img_url = ""
    title = ""
    try:
        r = session.get(url, timeout=12)
        if r.status_code == 200:
            soup = BeautifulSoup(r.text, "html.parser")
            h1 = soup.select_one("h1")
            title = (
                h1.get_text(" ", strip=True)
                if h1
                else (soup.title.string.strip() if soup.title and soup.title.string else "")
            )
            og = soup.find("meta", property="og:image")
            cand = og["content"].strip() if og and og.get("content") else ""
            if (
                cand
                and "placeholder" not in cand.lower()
                and "no-image" not in cand.lower()
                and "santa_clara_systems_building" not in cand.lower()
                and "/webassets/images/" not in cand.lower()
            ):
                img_url = cand
    except Exception:
        pass

    return {
        "Part Number": item["pn"],
        "Modus Category": item["cat"],
        "Modus Sub-Category": item["sub"],
        "Brand": item["brand"],
        "SantaClara Title": title,
        "Image URL": img_url,
        "SantaClara URL": url,
    }


def main() -> None:
    session = get_session()
    print(f"Fetching {SITEMAP_INDEX}...")
    r = session.get(SITEMAP_INDEX, timeout=20)
    r.raise_for_status()
    sub_sitemaps = [
        u
        for u in re.findall(r"<loc>(.*?)</loc>", r.text)
        if "sitemap-catalogs-" in u and u.endswith("-en.xml")
    ]
    print(f"Found {len(sub_sitemaps)} English catalog sitemaps.")

    # Load already-filled part numbers from public/data/*.json so we don't duplicate work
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
    missing_by_pn: dict[str, dict[str, str]] = {}
    for _, row in missing.iterrows():
        pn = "" if pd.isna(row["Part Number"]) else str(row["Part Number"]).strip()
        pn_norm = re.sub(r"[^a-z0-9]", "", pn.lower())
        if pn_norm and pn_norm not in already_filled_pn and pn_norm not in missing_by_pn:
            missing_by_pn[pn_norm] = {
                "pn": pn,
                "brand": "" if pd.isna(row["Brand"]) else str(row["Brand"]).strip(),
                "cat": str(row["Modus Category"]).strip(),
                "sub": str(row["Modus Sub-Category"]).strip(),
            }
    print(f"Unique missing part numbers to match: {len(missing_by_pn)}")

    # Scan all Santa Clara -en.xml sitemaps for matches
    targets: list[dict[str, str]] = []
    matched_pns: set[str] = set()
    for idx, sm_url in enumerate(sub_sitemaps, start=1):
        try:
            rs = session.get(sm_url, timeout=20)
            if rs.status_code != 200:
                continue
            locs = re.findall(r"<loc>(.*?)</loc>", rs.text)
            for u in locs:
                pn = u.rstrip("/").rsplit("/", 1)[-1]
                pn_norm = re.sub(r"[^a-z0-9]", "", pn.lower())
                if pn_norm in missing_by_pn and pn_norm not in matched_pns:
                    matched_pns.add(pn_norm)
                    info = missing_by_pn[pn_norm]
                    targets.append({**info, "sc_url": u})
        except Exception:
            continue
        if idx % 5 == 0 or idx == len(sub_sitemaps):
            print(f"[Sitemaps] {idx}/{len(sub_sitemaps)} scanned -> {len(targets)} matches so far")

    print(f"Total matched on santaclarasystems.com: {len(targets)}")
    if not targets:
        return

    print(f"Fetching {len(targets)} matched pages (6 workers)...")
    results: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=6) as executor:
        futures = [executor.submit(fetch_sc_product, t) for t in targets]
        for idx, fut in enumerate(as_completed(futures), start=1):
            results.append(fut.result())
            if idx % 100 == 0 or idx == len(targets):
                with_imgs = sum(1 for x in results if x["Image URL"])
                print(f"[Pages] {idx}/{len(targets)} -> {with_imgs} images found")
            time.sleep(0.03)

    out_df = pd.DataFrame(results).sort_values(["Modus Category", "Part Number"]).reset_index(drop=True)
    with pd.ExcelWriter(OUTPUT_XLSX, engine="openpyxl") as writer:
        out_df.to_excel(writer, index=False, sheet_name="SantaClara Matches")
        ws = writer.sheets["SantaClara Matches"]
        ws.freeze_panes = "A2"
        ws.auto_filter.ref = ws.dimensions
        for cell in ws[1]:
            cell.font = Font(bold=True)
        for col_cells in ws.columns:
            max_len = max(len(str(c.value)) if c.value is not None else 0 for c in col_cells[:250])
            ws.column_dimensions[col_cells[0].column_letter].width = min(max(max_len + 3, 14), 60)

    img_by_pn = {
        re.sub(r"[^a-z0-9]", "", r["Part Number"].lower()): r["Image URL"]
        for r in results
        if r["Image URL"]
    }
    updated_total = 0
    for slug in CATEGORY_SLUG_MAP.values():
        jp = DATA_DIR / f"{slug}.json"
        if not jp.exists():
            continue
        rows = json.loads(jp.read_text(encoding="utf-8"))
        changed = 0
        for row in rows:
            if not row.get("img"):
                pn_norm = re.sub(r"[^a-z0-9]", "", str(row.get("p", "")).lower())
                if pn_norm in img_by_pn:
                    row["img"] = img_by_pn[pn_norm]
                    changed += 1
        if changed > 0:
            rows.sort(key=lambda r: (0 if r.get("img") else 1, r.get("b", "")))
            jp.write_text(
                json.dumps(rows, separators=(",", ":"), ensure_ascii=False),
                encoding="utf-8",
            )
            updated_total += changed
            print(f"Updated {slug}.json with +{changed} real images")

    print(f"Done! Saved {OUTPUT_XLSX} ({len(out_df)} rows) and added {updated_total} images to live site.")


if __name__ == "__main__":
    main()
