import type { CatalogProduct } from "@/lib/division-products";

interface RawCheckpointProduct {
  "Part Number"?: string | null;
  "Product Name"?: string | null;
  Brand?: string | null;
  "Modus Category"?: string | null;
  "Modus Sub-Category"?: string | null;
  Price?: string | null;
  "Stock Status"?: string | null;
  "Short Description"?: string | null;
  "Full Description"?: string | null;
  "Image URL"?: string | null;
}

const DIV_PREFIX_TO_SLUG: Record<string, string> = {
  "01": "automation-control",
  "02": "electrical-drives",
  "03": "instrumentation-sensors",
  "04": "turbine-power-gen",
  "05": "valves-actuators",
  "06": "compressors-pumps",
  "07": "mechanical-transmission",
  "08": "seals-filters",
  "09": "piping-fittings",
  "10": "hvac-cooling",
  "11": "marine-heavy",
  "12": "renewables-energy",
};

export const CHECKPOINT_DIVISIONS = new Set(Object.values(DIV_PREFIX_TO_SLUG));

let checkpointPromise: Promise<Record<string, CatalogProduct[]>> | null = null;

function toTitleCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function cleanTitle(rawName: string, pn: string, brand: string): string {
  const collapsed = rawName.replace(/\s+/g, " ").trim();
  const stripped = collapsed
    .replace(/\s+In Stock\b.*$/i, "")
    .replace(/[\s–-]+$/, "")
    .trim();
  if (!stripped) {
    return [pn, brand].filter(Boolean).join(" – ");
  }
  return stripped;
}

function normalizePn(pn: string): string {
  return pn.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function fetchCheckpointByDivision(): Promise<
  Record<string, CatalogProduct[]>
> {
  if (!checkpointPromise) {
    checkpointPromise = fetch("/data/collected_products_checkpoint.json")
      .then((res) => {
        if (!res.ok) return [];
        return res.json() as Promise<RawCheckpointProduct[]>;
      })
      .then((rows) => {
        const grouped: Record<string, CatalogProduct[]> = {};
        for (const divSlug of Object.values(DIV_PREFIX_TO_SLUG)) {
          grouped[divSlug] = [];
        }
        for (const r of rows) {
          const cat = String(r["Modus Category"] ?? "").trim();
          const prefix = cat.slice(0, 2);
          const slug = DIV_PREFIX_TO_SLUG[prefix];
          if (!slug) continue;

          const pn = String(r["Part Number"] ?? "").trim();
          const rawBrand = String(r.Brand ?? "").trim();
          const brand = rawBrand ? toTitleCase(rawBrand) : "";
          const sub = String(r["Modus Sub-Category"] ?? "").trim();
          const name = cleanTitle(String(r["Product Name"] ?? ""), pn, brand);
          const desc = String(
            r["Short Description"] ?? r["Full Description"] ?? ""
          )
            .trim()
            .slice(0, 240);

          grouped[slug].push({
            partNumber: pn,
            name,
            brand,
            subCategory: sub,
            price: String(r.Price ?? "Quote on Request").trim(),
            stockStatus: String(r["Stock Status"] ?? "In stock").trim(),
            description: desc,
            imageUrl: String(r["Image URL"] ?? "").trim(),
          });
        }
        return grouped;
      })
      .catch(() => ({}));
  }
  return checkpointPromise;
}

export function mergeWithCheckpoint(
  divisionSlug: string,
  baseProducts: CatalogProduct[],
  checkpointByDiv: Record<string, CatalogProduct[]>
): CatalogProduct[] {
  const extra = checkpointByDiv[divisionSlug];
  if (!extra || extra.length === 0) return baseProducts;

  const seenPns = new Set<string>();
  for (const p of baseProducts) {
    const key = normalizePn(p.partNumber);
    if (key) seenPns.add(key);
  }

  const merged = [...baseProducts];
  for (const item of extra) {
    const key = normalizePn(item.partNumber);
    if (key && seenPns.has(key)) continue;
    if (key) seenPns.add(key);
    merged.push(item);
  }

  merged.sort(
    (a, b) =>
      (a.imageUrl ? 0 : 1) - (b.imageUrl ? 0 : 1) ||
      a.brand.localeCompare(b.brand)
  );
  return merged;
}
