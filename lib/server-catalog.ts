import { readFile } from "node:fs/promises";
import path from "node:path";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import type { CatalogProduct } from "@/lib/division-products";

export interface CompactProduct {
  p: string;
  n: string;
  b: string;
  s: string;
  pr: string;
  st: string;
  d: string;
  img: string;
}

const VALID_DIVISIONS = new Set(PRODUCT_CATEGORIES.map((c) => c.id));

const globalCache = globalThis as typeof globalThis & {
  __modusDivisionJsonCache?: Map<string, CompactProduct[]>;
};

function getCacheMap(): Map<string, CompactProduct[]> {
  if (!globalCache.__modusDivisionJsonCache) {
    globalCache.__modusDivisionJsonCache = new Map();
  }
  return globalCache.__modusDivisionJsonCache;
}

export function isValidDivision(divisionId: string): boolean {
  return VALID_DIVISIONS.has(divisionId);
}

export async function getDivisionProducts(
  divisionId: string
): Promise<CompactProduct[]> {
  if (!VALID_DIVISIONS.has(divisionId)) return [];

  const cache = getCacheMap();
  const cached = cache.get(divisionId);
  if (cached) return cached;

  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      `${divisionId}.json`
    );
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as CompactProduct[];
    const rows = Array.isArray(parsed) ? parsed : [];
    cache.set(divisionId, rows);
    return rows;
  } catch {
    return [];
  }
}

export function toCatalogProduct(c: CompactProduct): CatalogProduct {
  return {
    partNumber: c.p,
    name: c.n,
    brand: c.b,
    subCategory: c.s,
    price: c.pr,
    stockStatus: c.st,
    description: c.d,
    imageUrl: c.img,
  };
}

export function normalizePn(pn: string): string {
  return pn.toLowerCase().replace(/[^a-z0-9]/g, "");
}
