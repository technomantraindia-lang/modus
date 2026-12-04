"""Fetch official ABB product images for Division 01 -> PLCs missing photos."""

from __future__ import annotations

import argparse
import json
import re
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

import requests

JSON_PATH = "public/data/automation-control.json"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}

_thread_local = threading.local()


def get_session() -> requests.Session:
    if not hasattr(_thread_local, "session"):
        s = requests.Session()
        s.headers.update(HEADERS)
        _thread_local.session = s
    return _thread_local.session


def fetch_abb_image(pn: str) -> str:
    """Fetch official ABB product image from new.abb.com/products/{pn}."""
    if not pn or len(pn) < 3:
        return ""
    session = get_session()
    clean_pn = pn.strip().split()[0]
    url = f"https://new.abb.com/products/{clean_pn}"
    try:
        r = session.get(url, timeout=8, allow_redirects=True)
        if r.status_code != 200:
            return ""
    except Exception:
        return ""

    cdn_urls = re.findall(
        r"https://cdn\.productimages\.abb\.com/[A-Za-z0-9_.-]+\.(?:jpg|jpeg|png|webp)",
        r.text,
        re.I,
    )
    if not cdn_urls:
        return ""

    for candidate in cdn_urls:
        if "_400x" in candidate or "_800x" in candidate:
            return candidate
    for candidate in cdn_urls:
        if "_master" in candidate:
            return candidate
    return cdn_urls[0]


def save_rows(rows: list[dict]) -> None:
    sorted_rows = sorted(rows, key=lambda r: (0 if r.get("img") else 1, r.get("b", "")))
    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(sorted_rows, f, separators=(",", ":"), ensure_ascii=False)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=0, help="0 = all missing ABB PLCs")
    parser.add_argument("--workers", type=int, default=4, help="Concurrent workers")
    args = parser.parse_args()

    with open(JSON_PATH, "r", encoding="utf-8") as f:
        rows = json.load(f)

    missing_indices = [
        i
        for i, r in enumerate(rows)
        if r.get("s") == "PLCs"
        and not r.get("img")
        and r.get("b", "").strip().upper() == "ABB"
    ]
    print(f"Total ABB PLCs missing images: {len(missing_indices)}")
    target_indices = missing_indices[: args.limit] if args.limit > 0 else missing_indices
    print(f"Processing {len(target_indices)} ABB PLCs with {args.workers} workers...")

    found_count = 0
    done_count = 0

    with ThreadPoolExecutor(max_workers=args.workers) as executor:
        futures = {
            executor.submit(fetch_abb_image, rows[idx].get("p", "")): idx
            for idx in target_indices
        }
        for future in as_completed(futures):
            idx = futures[future]
            done_count += 1
            try:
                url = future.result()
                if url:
                    rows[idx]["img"] = url
                    found_count += 1
            except Exception:
                pass

            if done_count % 5 == 0 or done_count == len(target_indices):
                print(
                    f"[Progress] {done_count}/{len(target_indices)} checked "
                    f"-> found {found_count} official ABB images"
                )
            if done_count % 50 == 0 and found_count > 0:
                save_rows(rows)
            time.sleep(0.8)

    if found_count > 0:
        save_rows(rows)
        print(f"Done! Updated {JSON_PATH} with {found_count} new official ABB PLC images!")
    else:
        print("No ABB images found.")


if __name__ == "__main__":
    main()
