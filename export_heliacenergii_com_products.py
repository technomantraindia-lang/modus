"""Export product categories and items from heliacenergii.com to Excel."""

from __future__ import annotations

from typing import Any
from urllib.parse import urljoin

import pandas as pd
import requests
from bs4 import BeautifulSoup
from openpyxl.styles import Font

BASE_URL = "https://heliacenergii.com"
OUTPUT_XLSX = "heliacenergii_com_products.xlsx"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
}


def scrape_heliacenergii() -> list[dict[str, Any]]:
    """Scrape /products and any sub-pages on heliacenergii.com."""
    session = requests.Session()
    session.headers.update(HEADERS)

    resp = session.get(f"{BASE_URL}/products", timeout=20)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, "html.parser")

    rows: list[dict[str, Any]] = []
    sub_links = sorted(
        {
            urljoin(BASE_URL, a["href"].strip())
            for a in soup.select('a[href^="/products/"]')
        }
    )

    for h3 in soup.select("h3"):
        name = h3.get_text(" ", strip=True)
        if name in {"Explore", "Support", "Contact", "Offices"} or not name:
            continue
        card = h3.find_parent(["a", "article", "div"])
        desc = ""
        img_url = ""
        page_url = f"{BASE_URL}/products"
        if card:
            p = card.find("p")
            if p:
                desc = p.get_text(" ", strip=True)
            img = card.find("img")
            if img and img.get("src"):
                img_url = urljoin(BASE_URL, img["src"].strip())
            if card.name == "a" and card.get("href"):
                page_url = urljoin(BASE_URL, card["href"].strip())
            else:
                a = card.find("a", href=True)
                if a:
                    page_url = urljoin(BASE_URL, a["href"].strip())

        rows.append(
            {
                "Category / Group": "Products Overview",
                "Product / Category Name": name,
                "Description / Specs": desc,
                "Price": "Quote on Request",
                "Page URL": page_url,
                "Image URL": img_url,
            }
        )

    # Check any /products/<subpage> links for detailed items
    for link in sub_links:
        try:
            r_sub = session.get(link, timeout=20)
            if r_sub.status_code != 200:
                continue
            s_sub = BeautifulSoup(r_sub.text, "html.parser")
            h1 = s_sub.select_one("h1")
            cat_title = h1.get_text(" ", strip=True) if h1 else link.rsplit("/", 1)[-1]
            for h3 in s_sub.select("h3"):
                item_name = h3.get_text(" ", strip=True)
                if item_name in {"Explore", "Support", "Contact", "Offices"} or not item_name:
                    continue
                card = h3.find_parent(["a", "article", "div"])
                desc = ""
                img_url = ""
                if card:
                    p = card.find("p")
                    if p:
                        desc = p.get_text(" ", strip=True)
                    img = card.find("img")
                    if img and img.get("src"):
                        img_url = urljoin(BASE_URL, img["src"].strip())
                rows.append(
                    {
                        "Category / Group": cat_title,
                        "Product / Category Name": item_name,
                        "Description / Specs": desc,
                        "Price": "Quote on Request",
                        "Page URL": link,
                        "Image URL": img_url,
                    }
                )
        except Exception:
            continue

    return rows


def save_to_excel(rows: list[dict[str, Any]], output_path: str) -> int:
    """Deduplicate and save to Excel with auto-adjusted column widths."""
    columns = [
        "Category / Group",
        "Product / Category Name",
        "Description / Specs",
        "Price",
        "Page URL",
        "Image URL",
    ]
    df = pd.DataFrame(rows).reindex(columns=columns)
    df = df.drop_duplicates(
        subset=["Category / Group", "Product / Category Name"], keep="first"
    ).reset_index(drop=True)

    with pd.ExcelWriter(output_path, engine="openpyxl") as writer:
        df.to_excel(writer, index=False, sheet_name="Heliac Energii")
        ws = writer.sheets["Heliac Energii"]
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
    rows = scrape_heliacenergii()
    if not rows:
        raise SystemExit("No products found on heliacenergii.com")
    total = save_to_excel(rows, OUTPUT_XLSX)
    print(f"Done! Exported {total} items to {OUTPUT_XLSX}.")


if __name__ == "__main__":
    main()
