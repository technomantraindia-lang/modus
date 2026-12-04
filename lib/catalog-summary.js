import { PRODUCT_CATEGORIES } from "@/lib/catalog";

export const CORE_DIVISIONS_COUNT = PRODUCT_CATEGORIES.length;

export const TOTAL_PARTS_COUNT = PRODUCT_CATEGORIES.reduce(
  (sum, category) =>
    sum + category.subcategories.reduce((acc, sub) => acc + sub.count, 0),
  0
);
