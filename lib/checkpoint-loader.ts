import type { CatalogProduct } from "@/lib/division-products";

/**
 * All checkpoint products from collected_products_checkpoint.json have been
 * merged, deduplicated, and pre-sorted directly into the compact per-division
 * files under /public/data/<division>.json.
 *
 * This loader now resolves immediately so browsers never download or parse the
 * 23.86 MB collected_products_checkpoint.json file at runtime.
 */
export const CHECKPOINT_DIVISIONS = new Set<string>();

const EMPTY_CHECKPOINT: Record<string, CatalogProduct[]> = {};

export function fetchCheckpointByDivision(): Promise<
  Record<string, CatalogProduct[]>
> {
  return Promise.resolve(EMPTY_CHECKPOINT);
}

export function mergeWithCheckpoint(
  divisionSlug: string,
  baseProducts: CatalogProduct[],
  checkpointByDiv: Record<string, CatalogProduct[]>
): CatalogProduct[] {
  const extra = checkpointByDiv[divisionSlug];
  if (!extra || extra.length === 0) return baseProducts;
  return baseProducts;
}
