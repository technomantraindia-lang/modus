"""Export products and service offerings from negbuy.com to Excel."""

from __future__ import annotations

from typing import Any
from urllib.parse import urljoin

import pandas as pd
import requests
from bs4 import BeautifulSoup
from openpyxl.styles import Font

BASE_URL = "https://www.negbuy.com"
OUTPUT_XLSX = "negbuy_all_products.xlsx"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
}


def scrape_negbuy_products() -> list[dict[str, Any]]:
    """Scrape all product cards and service divisions from negbuy.com."""
    session = requests.Session()
    session.headers.update(HEADERS)

    rows: list[dict[str, Any]] = []

    # 1. Scrape /products page
    r_prod = session.get(f"{BASE_URL}/products", timeout=20)
    r_prod.raise_for_status()
    soup = BeautifulSoup(r_prod.text, "html.parser")

    # Find cards containing h3 inside /products
    for h3 in soup.select("h3"):
        name = h3.get_text(" ", strip=True)
        if not name or name in {
            "Global feedstock",
            "OEM-grade quality",
            "Rapid dispatch",
            "Technical expertise",
            "Service & overhaul",
            "About NEGBUY",
            "Guides & insights",
            "Request a quote",
        }:
            continue

        card = h3.find_parent(["article", "div", "section"])
        desc = ""
        img_url = ""
        link_url = f"{BASE_URL}/products"
        section_tag = "Turbine Parts & Systems"

        if card:
            p = card.find("p")
            if p:
                desc = p.get_text(" ", strip=True)
            img = card.find("img")
            if img and img.get("src"):
                img_url = urljoin(BASE_URL, img["src"].strip())
            a = card.find("a", href=True)
            if a:
                link_url = urljoin(BASE_URL, a["href"].strip())

            parent_sec = card.find_parent("section")
            if parent_sec and parent_sec.get("id"):
                section_tag = parent_sec["id"].replace("-", " ").title()

        rows.append(
            {
                "Type": "Product / Unit",
                "Section / Category": section_tag,
                "Product / Service Name": name,
                "Description / Specs": desc,
                "Price": "Quote on Request",
                "Page URL": link_url,
                "Image URL": img_url,
            }
        )

    # 2. Also scrape /services divisions
    r_svc = session.get(f"{BASE_URL}/services", timeout=20)
    if r_svc.status_code == 200:
        s_soup = BeautifulSoup(r_svc.text, "html.parser")
        for sec in s_soup.select("section[id]"):
            sec_id = sec.get("id", "").strip()
            h2 = sec.select_one("h2, h3")
            if not h2:
                continue
            title = h2.get_text(" ", strip=True)
            p = sec.select_one("p")
            desc = p.get_text(" ", strip=True) if p else ""
            img = sec.select_one("img")
            img_url = urljoin(BASE_URL, img["src"].strip()) if img and img.get("src") else ""
            rows.append(
                {
                    "Type": "Service Division",
                    "Section / Category": sec_id.replace("-", " ").title(),
                    "Product / Service Name": title,
                    "Description / Specs": desc,
                    "Price": "Quote on Request",
                    "Page URL": f"{BASE_URL}/services#{sec_id}",
                    "Image URL": img_url,
                }
            )

    return rows


def save_to_excel(rows: list[dict[str, Any]], output_path: str) -> int:
    """Deduplicate and save to Excel with auto-adjusted column widths."""
    columns = [
        "Type",
        "Section / Category",
        "Product / Service Name",
        "Description / Specs",
        "Price",
        "Page URL",
        "Image URL",
    ]
    df = pd.DataFrame(rows).reindex(columns=columns)
    df = df.drop_duplicates(subset=["Product / Service Name"], keep="first").reset_index(
        drop=True
    )

    with pd.ExcelWriter(output_path, engine="openpyxl") as writer:
        df.to_excel(writer, index=False, sheet_name="NEGBUY Catalog")
        ws = writer.sheets["NEGBUY Catalog"]
        ws.freeze_panes = "A2"

        for cell in ws[1]:
            cell.font = Font(bold=True)

        for col_cells in ws.columns:
            max_len = max(
                len(str(c.value)) if c.value is not None else 0 for c in col_cells
            )
            col_letter = col_cells[0].column_letter
            ws.column_dimensions[col_letter].width = min(max(max_len + 3, 14), 65)

    return len(df)


def main() -> None:
    rows = scrape_negbuy_products()
    if not rows:
        raise SystemExit("No products found on negbuy.com")
    total = save_to_excel(rows, OUTPUT_XLSX)
    print(f"Done! Exported {total} items to {OUTPUT_XLSX}.")


if __name__ == "__main__":
    main()
