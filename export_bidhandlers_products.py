"""Export complete product catalog from bidhandlers.com to Excel."""

from __future__ import annotations

import time
from typing import Any

import pandas as pd
import requests
from bs4 import BeautifulSoup
from openpyxl.styles import Font
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

BASE_URL = "https://www.bidhandlers.com"
STORE_API_URL = f"{BASE_URL}/wp-json/wc/store/v1/products"
OUTPUT_XLSX = "bidhandlers_all_products.xlsx"
FALLBACK_MD = "bidhandlers_export_status.md"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept": "application/json, text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}


def build_session() -> requests.Session:
    """Create a requests session with retry logic."""
    session = requests.Session()
    session.headers.update(HEADERS)
    retry = Retry(
        total=4,
        backoff_factor=0.8,
        status_forcelist=(429, 500, 502, 503, 504),
        allowed_methods=("GET",),
    )
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    return session


def strip_html(raw_html: str) -> str:
    """Convert HTML snippet to clean single-line plain text."""
    if not raw_html:
        return ""
    text = BeautifulSoup(raw_html, "html.parser").get_text(" ", strip=True)
    return " ".join(text.split())


def format_store_price(item: dict[str, Any]) -> str:
    """Extract and format price from a WooCommerce Store API product object."""
    prices = item.get("prices") or {}
    raw_price = str(prices.get("price") or "").strip()
    if not raw_price or raw_price == "0":
        return "Price on request"

    minor_unit = int(prices.get("currency_minor_unit") or 2)
    symbol = prices.get("currency_symbol") or prices.get("currency_code") or ""
    try:
        value = int(raw_price) / (10**minor_unit)
        if value <= 0:
            return "Price on request"
        return f"{symbol}{value:,.2f}".strip()
    except ValueError:
        return raw_price


def format_attributes(attrs: list[dict[str, Any]]) -> str:
    """Format WooCommerce product attributes into 'Name: val1, val2' pairs."""
    parts: list[str] = []
    for attr in attrs or []:
        name = str(attr.get("name") or "").strip()
        terms = [
            str(t.get("name") or "").strip()
            for t in (attr.get("terms") or [])
            if t.get("name")
        ]
        if name and terms:
            parts.append(f"{name}: {', '.join(terms)}")
        elif name:
            parts.append(name)
    return " | ".join(parts)


def fetch_via_store_api(session: requests.Session) -> list[dict[str, Any]]:
    """Fetch all products using the public WooCommerce Store API."""
    products: list[dict[str, Any]] = []
    page = 1
    total_pages: int | None = None

    while True:
        resp = session.get(
            STORE_API_URL,
            params={"per_page": 100, "page": page},
            timeout=25,
        )
        if resp.status_code != 200:
            raise RuntimeError(
                f"Store API returned HTTP {resp.status_code} on page {page}"
            )

        data = resp.json()
        if not isinstance(data, list):
            raise RuntimeError(f"Unexpected Store API payload on page {page}")

        if total_pages is None:
            hdr_pages = resp.headers.get("X-WP-TotalPages")
            hdr_total = resp.headers.get("X-WP-Total")
            if hdr_pages and hdr_pages.isdigit():
                total_pages = int(hdr_pages)
            print(
                f"[Store API] Total reported: {hdr_total or '?'} products "
                f"across {total_pages or '?'} pages"
            )

        if not data:
            break

        for item in data:
            cats = [c.get("name", "").strip() for c in (item.get("categories") or [])]
            brands = [b.get("name", "").strip() for b in (item.get("brands") or [])]
            cat_brand = ", ".join(filter(None, cats + brands))
            tags = ", ".join(
                t.get("name", "").strip()
                for t in (item.get("tags") or [])
                if t.get("name")
            )
            images = item.get("images") or []
            image_url = images[0].get("src", "").strip() if images else ""

            stock_info = item.get("stock_availability") or {}
            stock_status = str(stock_info.get("text") or "").strip()
            if not stock_status:
                stock_status = "In stock" if item.get("is_in_stock") else "Out of stock"

            products.append(
                {
                    "ID": item.get("id", ""),
                    "SKU / Part Number": (item.get("sku") or "").strip(),
                    "Product Name": (item.get("name") or "").strip(),
                    "Categories / Brand": cat_brand,
                    "Tags": tags,
                    "Price": format_store_price(item),
                    "Stock Status": stock_status,
                    "Short Description": strip_html(item.get("short_description") or ""),
                    "Full Description": strip_html(item.get("description") or ""),
                    "Attributes / Specs": format_attributes(item.get("attributes") or []),
                    "Weight": str(item.get("formatted_weight") or item.get("weight") or "").strip(),
                    "Dimensions": str(item.get("formatted_dimensions") or "").strip(),
                    "Product URL": (item.get("permalink") or "").strip(),
                    "Image URL": image_url,
                }
            )

        print(
            f"[Store API] Page {page}/{total_pages or '?'} -> "
            f"+{len(data)} items (total collected: {len(products)})"
        )

        if total_pages is not None and page >= total_pages:
            break
        if len(data) < 100:
            break

        page += 1
        time.sleep(0.3)

    return products


def save_to_excel(rows: list[dict[str, Any]], output_path: str) -> int:
    """Deduplicate rows, export to Excel, and auto-adjust column widths."""
    columns = [
        "ID",
        "SKU / Part Number",
        "Product Name",
        "Categories / Brand",
        "Tags",
        "Price",
        "Stock Status",
        "Short Description",
        "Full Description",
        "Attributes / Specs",
        "Weight",
        "Dimensions",
        "Product URL",
        "Image URL",
    ]
    df = pd.DataFrame(rows).reindex(columns=columns)
    df["Price"] = df["Price"].replace("", "Price on request").fillna("Price on request")

    df["_dedup_url"] = df["Product URL"].fillna("").str.strip().str.lower()
    df["_dedup_name"] = df["Product Name"].fillna("").str.strip().str.lower()
    df = df.drop_duplicates(subset=["_dedup_url", "_dedup_name"], keep="first")
    df = df.drop(columns=["_dedup_url", "_dedup_name"]).reset_index(drop=True)

    with pd.ExcelWriter(output_path, engine="openpyxl") as writer:
        df.to_excel(writer, index=False, sheet_name="Products")
        ws = writer.sheets["Products"]
        ws.freeze_panes = "A2"

        for cell in ws[1]:
            cell.font = Font(bold=True)

        for col_cells in ws.columns:
            max_len = max(
                len(str(c.value)) if c.value is not None else 0 for c in col_cells
            )
            col_letter = col_cells[0].column_letter
            ws.column_dimensions[col_letter].width = min(max(max_len + 3, 12), 65)

    return len(df)


def main() -> None:
    session = build_session()
    try:
        rows = fetch_via_store_api(session)
    except Exception as exc:
        with open(FALLBACK_MD, "w", encoding="utf-8") as f:
            f.write(f"# Bidhandlers Export Status\n\nFailed: `{exc}`\n")
        raise SystemExit(f"Export failed. Wrote {FALLBACK_MD}.")

    total_exported = save_to_excel(rows, OUTPUT_XLSX)
    print(f"Done! Exported {total_exported} unique products to {OUTPUT_XLSX}.")


if __name__ == "__main__":
    main()
