"""Export complete product catalog from agoaviation.com to Excel."""

from __future__ import annotations

import re
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from typing import Any
from urllib.parse import urljoin

import pandas as pd
import requests
from bs4 import BeautifulSoup
from openpyxl.styles import Font
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

BASE_URL = "https://www.agoaviation.com"
PRODUCTS_URL = f"{BASE_URL}/products"
OUTPUT_XLSX = "agoaviation_all_products.xlsx"
FALLBACK_MD = "agoaviation_export_status.md"
PAGE_LIMIT = 100
MAX_WORKERS = 10

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

_thread_local = threading.local()


def get_session() -> requests.Session:
    """Return a thread-local requests Session with retry logic."""
    if not hasattr(_thread_local, "session"):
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
        _thread_local.session = session
    return _thread_local.session


def parse_articles(html: str) -> list[dict[str, Any]]:
    """Parse all <article> product cards from an agoaviation.com /products page."""
    soup = BeautifulSoup(html, "html.parser")
    articles = soup.select("article")
    items: list[dict[str, Any]] = []

    for art in articles:
        spans = art.select("span")
        brand = spans[0].get_text(" ", strip=True) if len(spans) > 0 else ""
        status = (
            spans[-1].get_text(" ", strip=True).lstrip("● ").strip()
            if len(spans) > 1
            else "Quote on Request"
        )

        h3 = art.select_one("h3")
        name = h3.get_text(" ", strip=True) if h3 else ""

        p_tags = art.select("p")
        pn_line = p_tags[0].get_text(" ", strip=True) if len(p_tags) > 0 else ""
        description = p_tags[1].get_text(" ", strip=True) if len(p_tags) > 1 else ""

        part_number = ""
        subcategory = ""
        if pn_line:
            cleaned = re.sub(r"^P/N:\s*", "", pn_line, flags=re.I)
            if "·" in cleaned:
                part_number, subcategory = [x.strip() for x in cleaned.split("·", 1)]
            else:
                part_number = cleaned.strip()

        detail_link = art.select_one('a[href^="/products/"]')
        product_url = (
            urljoin(BASE_URL, detail_link["href"].strip())
            if detail_link and detail_link.has_attr("href")
            else ""
        )

        img = art.select_one("img")
        image_url = ""
        if img and img.has_attr("src"):
            image_url = urljoin(BASE_URL, img["src"].strip())

        if name or product_url:
            items.append(
                {
                    "Part Number": part_number,
                    "Product Name": name,
                    "Brand": brand,
                    "Subcategory": subcategory,
                    "Description": description,
                    "Status / Price": status or "Quote on Request",
                    "Product URL": product_url,
                    "Image URL": image_url,
                }
            )

    return items


def fetch_page(page: int) -> tuple[int, list[dict[str, Any]]]:
    """Fetch and parse a single /products?page=N&limit=100 page."""
    session = get_session()
    resp = session.get(
        PRODUCTS_URL,
        params={"page": page, "limit": PAGE_LIMIT},
        timeout=30,
    )
    if resp.status_code != 200:
        raise RuntimeError(f"HTTP {resp.status_code} on page {page}")
    return page, parse_articles(resp.text)


def detect_total_products(html: str) -> int:
    """Extract total product count from the 'Showing X – Y of N products' text."""
    m = re.search(r"of\s+([\d,]+)\s+products", html, re.I)
    if m:
        return int(m.group(1).replace(",", ""))
    # Fallback for RSC JSON payload: "of ",52821," products"
    m2 = re.search(r'of\s*",\s*(\d+)\s*,\s*"\s*products', html, re.I)
    if m2:
        return int(m2.group(1))
    return 0


def save_to_excel(rows: list[dict[str, Any]], output_path: str) -> int:
    """Deduplicate rows, export to Excel, and auto-adjust column widths."""
    columns = [
        "Part Number",
        "Product Name",
        "Brand",
        "Subcategory",
        "Description",
        "Status / Price",
        "Product URL",
        "Image URL",
    ]
    df = pd.DataFrame(rows).reindex(columns=columns)
    df["_dedup_url"] = df["Product URL"].fillna("").str.strip().str.lower()
    df["_dedup_pn"] = df["Part Number"].fillna("").str.strip().str.lower()
    df = df.drop_duplicates(subset=["_dedup_url", "_dedup_pn"], keep="first")
    df = df.drop(columns=["_dedup_url", "_dedup_pn"]).reset_index(drop=True)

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
            ws.column_dimensions[col_letter].width = min(max(max_len + 3, 14), 65)

    return len(df)


def write_fallback_md(error_summary: str) -> None:
    """Write a markdown report if scraping fails."""
    content = (
        "# AGO Aviation Products Export Status\n\n"
        "Automated export could not complete.\n\n"
        "## Details\n"
        f"- Target: `{PRODUCTS_URL}`\n"
        f"- Error: `{error_summary}`\n"
    )
    with open(FALLBACK_MD, "w", encoding="utf-8") as f:
        f.write(content)


def main() -> None:
    session = get_session()
    print(f"Probing {PRODUCTS_URL}?page=1&limit={PAGE_LIMIT}...")
    r1 = session.get(PRODUCTS_URL, params={"page": 1, "limit": PAGE_LIMIT}, timeout=30)
    if r1.status_code != 200:
        write_fallback_md(f"Initial page returned HTTP {r1.status_code}")
        raise SystemExit(f"Failed on page 1 (HTTP {r1.status_code})")

    total_reported = detect_total_products(r1.text)
    page1_items = parse_articles(r1.text)
    total_pages = (
        (total_reported + PAGE_LIMIT - 1) // PAGE_LIMIT
        if total_reported > 0
        else 530
    )
    print(
        f"Reported total: {total_reported or '?'} products -> "
        f"fetching {total_pages} pages ({MAX_WORKERS} workers)..."
    )

    all_rows: dict[int, list[dict[str, Any]]] = {1: page1_items}
    failed_pages: list[int] = []
    completed = 1

    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = {
            executor.submit(fetch_page, p): p for p in range(2, total_pages + 1)
        }
        for future in as_completed(futures):
            p = futures[future]
            try:
                page_num, items = future.result()
                all_rows[page_num] = items
            except Exception as exc:
                print(f"[WARN] Page {p} failed: {exc}")
                failed_pages.append(p)

            completed += 1
            if completed % 25 == 0 or completed == total_pages:
                collected = sum(len(v) for v in all_rows.values())
                print(
                    f"[Progress] {completed}/{total_pages} pages "
                    f"(collected: {collected} items)"
                )

    # Retry any failed pages sequentially once
    for p in failed_pages:
        try:
            time.sleep(0.5)
            _, items = fetch_page(p)
            all_rows[p] = items
        except Exception as exc:
            print(f"[ERROR] Retry failed on page {p}: {exc}")

    ordered_rows: list[dict[str, Any]] = []
    for p in sorted(all_rows.keys()):
        ordered_rows.extend(all_rows[p])

    if not ordered_rows:
        write_fallback_md("Zero products parsed.")
        raise SystemExit(f"No products found. Wrote {FALLBACK_MD}.")

    total_exported = save_to_excel(ordered_rows, OUTPUT_XLSX)
    print(f"Done! Exported {total_exported} unique products to {OUTPUT_XLSX}.")


if __name__ == "__main__":
    main()
