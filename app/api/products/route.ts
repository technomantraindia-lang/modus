import { NextRequest, NextResponse } from "next/server";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import {
  getDivisionProducts,
  isValidDivision,
  normalizePn,
  toCatalogProduct,
} from "@/lib/server-catalog";

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
};

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const mode = sp.get("mode") ?? "list";

  // 1. Single product detail + related items
  if (mode === "detail") {
    const divisionId = sp.get("division") ?? "";
    const pnParam = (sp.get("pn") ?? "").trim();
    const nameParam = (sp.get("name") ?? "").trim();

    if (!isValidDivision(divisionId)) {
      return NextResponse.json(
        { product: null, related: [] },
        { status: 400, headers: CACHE_HEADERS }
      );
    }

    const rows = await getDivisionProducts(divisionId);
    const targetLower = pnParam.toLowerCase();
    const targetNorm = normalizePn(pnParam);
    const targetName = nameParam.toLowerCase();

    let match =
      (targetLower
        ? rows.find((r) => r.p.trim().toLowerCase() === targetLower)
        : undefined) ??
      (targetNorm
        ? rows.find((r) => normalizePn(r.p) === targetNorm)
        : undefined) ??
      (targetName
        ? rows.find((r) => r.n.trim().toLowerCase() === targetName)
        : undefined) ??
      null;

    if (!match) {
      return NextResponse.json(
        { product: null, related: [] },
        { headers: CACHE_HEADERS }
      );
    }

    const matchNorm = normalizePn(match.p);
    const related: ReturnType<typeof toCatalogProduct>[] = [];
    for (const r of rows) {
      if (r.s === match.s && normalizePn(r.p) !== matchNorm) {
        related.push(toCatalogProduct(r));
        if (related.length >= 4) break;
      }
    }

    return NextResponse.json(
      { product: toCatalogProduct(match), related },
      { headers: CACHE_HEADERS }
    );
  }

  // 2. Fast autocomplete suggestions + matching divisions across catalog
  if (mode === "suggest") {
    const q = (sp.get("q") ?? "").trim().toLowerCase();
    const divisionFilter = sp.get("division") ?? "all";

    if (q.length < 2) {
      return NextResponse.json(
        { suggestions: [], matchingDivisions: [] },
        { headers: CACHE_HEADERS }
      );
    }

    const pool =
      divisionFilter !== "all" && isValidDivision(divisionFilter)
        ? PRODUCT_CATEGORIES.filter((c) => c.id === divisionFilter)
        : PRODUCT_CATEGORIES;

    const suggestions: Array<{
      divisionId: string;
      product: ReturnType<typeof toCatalogProduct>;
    }> = [];
    const matchingDivisions: string[] = [];

    await Promise.all(
      pool.map(async (cat) => {
        const rows = await getDivisionProducts(cat.id);
        let divMatchCount = 0;
        for (const r of rows) {
          if (
            r.n.toLowerCase().includes(q) ||
            r.p.toLowerCase().includes(q) ||
            r.b.toLowerCase().includes(q)
          ) {
            if (divMatchCount === 0) matchingDivisions.push(cat.id);
            if (divMatchCount < 3) {
              suggestions.push({
                divisionId: cat.id,
                product: toCatalogProduct(r),
              });
              divMatchCount += 1;
            } else {
              break;
            }
          }
        }
      })
    );

    return NextResponse.json(
      {
        suggestions: suggestions.slice(0, 10),
        matchingDivisions,
      },
      { headers: CACHE_HEADERS }
    );
  }

  // 3. Default: Paginated & filtered division/subcategory listing
  const divisionId = sp.get("division") ?? "";
  if (!isValidDivision(divisionId)) {
    return NextResponse.json(
      { items: [], total: 0, totalPages: 1, page: 1, topBrands: [] },
      { status: 400, headers: CACHE_HEADERS }
    );
  }

  const sub = (sp.get("sub") ?? "").trim();
  const brand = (sp.get("brand") ?? "all").trim();
  const q = (sp.get("q") ?? "").trim().toLowerCase();
  const page = Math.max(1, Number.parseInt(sp.get("page") ?? "1", 10) || 1);
  const limit = Math.min(
    48,
    Math.max(1, Number.parseInt(sp.get("limit") ?? "24", 10) || 24)
  );

  const rows = await getDivisionProducts(divisionId);

  // Filter by subcategory first so topBrands reflects the active subcategory
  const subRows =
    sub && sub !== "all" ? rows.filter((r) => r.s === sub) : rows;

  const brandCounts = new Map<string, number>();
  for (const r of subRows) {
    if (!r.b) continue;
    brandCounts.set(r.b, (brandCounts.get(r.b) ?? 0) + 1);
  }
  const topBrands = Array.from(brandCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name]) => name);

  const filtered = subRows.filter((r) => {
    if (brand !== "all" && r.b !== brand) return false;
    if (!q) return true;
    return (
      r.n.toLowerCase().includes(q) ||
      r.p.toLowerCase().includes(q) ||
      r.b.toLowerCase().includes(q) ||
      r.d.toLowerCase().includes(q) ||
      r.s.toLowerCase().includes(q)
    );
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = filtered.slice(start, start + limit).map(toCatalogProduct);

  return NextResponse.json(
    { items, total, totalPages, page: safePage, topBrands },
    { headers: CACHE_HEADERS }
  );
}
