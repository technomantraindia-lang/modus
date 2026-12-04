"""Fetch real per-SKU product images using SerpAPI (Google Images)."""

from __future__ import annotations

import argparse
import json
import os
import re
from pathlib import Path

import requests

DATA_DIR = Path("public/data")


def load_api_key() -> str:
    """Load SERPAPI_KEY from environment or .env file."""
    key = os.environ.get("SERPAPI_KEY", "").strip()
    if key:
        return key
    env_path = Path(".env")
    if env_path.exists():
        for line in env_path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line.startswith("SERPAPI_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    return ""


def is_valid_image_url(url: str) -> bool:
    """Verify the image URL returns HTTP 200 with an image/* Content-Type."""
    if not url or not url.startswith("http"):
        return False
    blocked_domains = ("shutterstock.com", "istockphoto.com", "gettyimages.com", "alamy.com", "dreamstime.com")
    if any(d in url.lower() for d in blocked_domains):
        return False
    try:
        r = requests.head(
            url,
            timeout=6,
            allow_redirects=True,
            headers={"User-Agent": "Mozilla/5.0"},
        )
        if r.status_code == 405:
            r = requests.get(
                url,
                timeout=6,
                stream=True,
                headers={"User-Agent": "Mozilla/5.0"},
            )
        ct = (r.headers.get("Content-Type") or "").lower()
        return r.status_code == 200 and ct.startswith("image/")
    except Exception:
        return False


def search_serpapi_image(api_key: str, brand: str, pn: str, name: str) -> str:
    """Query SerpAPI Google Images for a specific part number."""
    query = f"{brand} {pn}".strip() if pn else f"{brand} {name}".strip()
    if not query:
        return ""

    resp = requests.get(
        "https://serpapi.com/search.json",
        params={
            "engine": "google_images",
            "q": query,
            "api_key": api_key,
            "num": 5,
        },
        timeout=20,
    )
    if resp.status_code != 200:
        raise RuntimeError(f"SerpAPI returned HTTP {resp.status_code}: {resp.text[:200]}")

    data = resp.json()
    if "error" in data:
        raise RuntimeError(f"SerpAPI error: {data['error']}")

    results = data.get("images_results") or []
    pn_norm = re.sub(r"[^a-z0-9]", "", pn.lower()) if pn else ""

    # Pass 1: prefer results whose title/link/source mentions the part number
    for item in results[:8]:
        img_url = str(item.get("original") or item.get("thumbnail") or "").strip()
        meta = re.sub(
            r"[^a-z0-9]",
            "",
            (str(item.get("title", "")) + " " + str(item.get("link", "")) + " " + img_url).lower(),
        )
        if pn_norm and pn_norm in meta:
            if is_valid_image_url(img_url):
                return img_url

    # Pass 2: fallback to first valid image result
    for item in results[:5]:
        img_url = str(item.get("original") or item.get("thumbnail") or "").strip()
        if is_valid_image_url(img_url):
            return img_url

    return ""


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--division", default="automation-control", help="JSON slug in public/data/")
    parser.add_argument("--subcategory", default="PLCs", help="Sub-category name")
    parser.add_argument("--limit", type=int, default=50, help="Max searches to run")
    args = parser.parse_args()

    api_key = load_api_key()
    if not api_key:
        raise SystemExit("Missing SERPAPI_KEY. Set it in .env as SERPAPI_KEY=your_key")

    json_path = DATA_DIR / f"{args.division}.json"
    rows = json.loads(json_path.read_text(encoding="utf-8"))

    missing_indices = [
        i
        for i, r in enumerate(rows)
        if r.get("s") == args.subcategory and not r.get("img")
    ]
    print(f"[{args.division} -> {args.subcategory}] Missing images: {len(missing_indices)}")
    target_indices = missing_indices[: args.limit]
    print(f"Running SerpAPI Google Images for {len(target_indices)} parts...")

    found = 0
    for n, idx in enumerate(target_indices, start=1):
        row = rows[idx]
        try:
            url = search_serpapi_image(
                api_key,
                row.get("b", ""),
                row.get("p", ""),
                row.get("n", ""),
            )
            if url:
                rows[idx]["img"] = url
                found += 1
                print(f"  [{n}/{len(target_indices)}] FOUND: {row.get('b')} {row.get('p')} -> {url[:70]}")
            else:
                print(f"  [{n}/{len(target_indices)}] NONE:  {row.get('b')} {row.get('p')}")
        except Exception as exc:
            print(f"  [{n}/{len(target_indices)}] STOP/ERR: {exc}")
            break

        if n % 10 == 0 and found > 0:
            sorted_rows = sorted(rows, key=lambda r: (0 if r.get("img") else 1, r.get("b", "")))
            json_path.write_text(
                json.dumps(sorted_rows, separators=(",", ":"), ensure_ascii=False),
                encoding="utf-8",
            )

    if found > 0:
        sorted_rows = sorted(rows, key=lambda r: (0 if r.get("img") else 1, r.get("b", "")))
        json_path.write_text(
            json.dumps(sorted_rows, separators=(",", ":"), ensure_ascii=False),
            encoding="utf-8",
        )
    print(f"Done! Added {found} verified real images to {json_path}.")


if __name__ == "__main__":
    main()
