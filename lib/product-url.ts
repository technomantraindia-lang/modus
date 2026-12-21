export function buildProductDetailUrl({
  divisionId,
  partNumber,
  subCategory,
  name,
}: {
  divisionId: string;
  partNumber: string;
  subCategory?: string;
  name?: string;
}): string {
  const params = new URLSearchParams();
  params.set("division", divisionId);
  if (partNumber) params.set("pn", partNumber);
  if (subCategory) params.set("sub", subCategory);
  if (!partNumber && name) params.set("name", name);
  return `/products/detail?${params.toString()}`;
}
