"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CatalogProduct } from "@/lib/division-products";
import type { ProductCategory, SubCategoryItem } from "@/lib/catalog";
import { buildProductDetailUrl } from "@/lib/product-url";

const PAGE_SIZE = 24;

export function SubcategoryProductsView({
  division,
  subcategory,
}: {
  division: ProductCategory;
  subcategory: SubCategoryItem;
}) {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [topBrands, setTopBrands] = useState<string[]>([]);
  const [totalCount, setTotalCount] = useState<number>(subcategory.count);
  const [totalPages, setTotalPages] = useState<number>(
    Math.max(1, Math.ceil(subcategory.count / PAGE_SIZE))
  );
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [page, setPage] = useState(1);

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(
    null
  );
  const [copiedPn, setCopiedPn] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [rfqProduct, setRfqProduct] = useState("");
  const [rfqName, setRfqName] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");
  const [rfqNotes, setRfqNotes] = useState("");
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  // Debounce search query so rapid typing does not fire redundant requests
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 220);
    return () => clearTimeout(t);
  }, [query]);

  // Lazy-fetch only 24 items per batch from /api/products
  useEffect(() => {
    const controller = new AbortController();
    const isFirstPage = page === 1;
    if (isFirstPage) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    const qs = new URLSearchParams({
      division: division.id,
      sub: subcategory.name,
      brand: selectedBrand,
      q: debouncedQuery,
      page: String(page),
      limit: String(PAGE_SIZE),
    });

    fetch(`/api/products?${qs.toString()}`, { signal: controller.signal })
      .then((res) =>
        res.json() as Promise<{
          items: CatalogProduct[];
          total: number;
          totalPages: number;
          page: number;
          topBrands: string[];
        }>
      )
      .then((data) => {
        setProducts((prev) =>
          isFirstPage ? data.items : [...prev, ...data.items]
        );
        setTotalCount(data.total);
        setTotalPages(data.totalPages);
        if (isFirstPage) setTopBrands(data.topBrands ?? []);
      })
      .catch((err) => {
        if ((err as Error).name !== "AbortError" && isFirstPage) {
          setProducts([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
          setLoadingMore(false);
        }
      });

    return () => controller.abort();
  }, [division.id, subcategory.name, selectedBrand, debouncedQuery, page]);

  // Auto-load next 24 products when scrolling near the bottom sentinel
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || loading || loadingMore || page >= totalPages) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPage((p) => (p < totalPages ? p + 1 : p));
        }
      },
      { rootMargin: "360px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loading, loadingMore, page, totalPages]);

  const hasMore = page < totalPages;
  const pageItems = products;

  function handleOpenQuote(itemName: string) {
    setRfqProduct(itemName);
    setRfqSubmitted(false);
    setDrawerOpen(true);
  }

  function handleSubmitRfq(e: React.FormEvent) {
    e.preventDefault();
    if (!rfqEmail.trim()) return;
    setRfqSubmitted(true);
  }

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
        {/* Sibling Subcategory Switcher */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {division.subcategories.map((sub) => {
            const isCurrent = sub.id === subcategory.id;
            return (
              <Link
                key={sub.id}
                href={`/products/${division.id}/${sub.id}`}
                className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all ${
                  isCurrent
                    ? "bg-[#061527] text-[#FBBF24] shadow-[0_6px_18px_rgba(6,21,39,0.2)]"
                    : "border border-[#0B3B68]/15 bg-white text-[#475569] hover:border-[#FBBF24] hover:text-[#0A1E33]"
                }`}
              >
                {sub.name}{" "}
                <span className="ml-1 opacity-75">
                  ({sub.count.toLocaleString()})
                </span>
              </Link>
            );
          })}
        </div>

        {/* Search & Brand Filter Bar */}
        <div className="rounded-[20px] border border-[#0B3B68]/12 bg-white p-5 shadow-[0_14px_38px_rgba(6,21,36,0.05)] sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-[440px]">
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={`Search ${subcategory.name} by part number, brand, or name...`}
                aria-label="Search parts in this sub-category"
                className="w-full rounded-full border border-[#0B3B68]/15 bg-[#F4F7FA] px-5 py-2.5 text-sm text-[#0A1E33] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setPage(1);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[11px] text-[#64748B] hover:text-[#0A1E33]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand("all");
                  setPage(1);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedBrand === "all"
                    ? "bg-[#FBBF24] text-[#061527]"
                    : "border border-[#0B3B68]/15 bg-[#F4F7FA] text-[#475569] hover:border-[#FBBF24]"
                }`}
              >
                All Brands
              </button>
              {topBrands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => {
                    setSelectedBrand(brand);
                    setPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedBrand === brand
                      ? "bg-[#FBBF24] text-[#061527]"
                      : "border border-[#0B3B68]/15 bg-[#F4F7FA] text-[#475569] hover:border-[#FBBF24]"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B3B68]/10 pt-4">
            <p className="text-sm font-medium text-[#0A1E33]">
              {loading
                ? `Loading ${subcategory.name}...`
                : `Showing ${pageItems.length.toLocaleString()} of ${totalCount.toLocaleString()} products`}
            </p>
            {hasMore && !loading && (
              <span className="font-mono text-xs text-[#64748B]">
                Scroll down to lazy-load more
              </span>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[340px] animate-pulse rounded-[18px] border border-[#0B3B68]/10 bg-white/80"
              />
            ))}
          </div>
        ) : pageItems.length === 0 ? (
          <div className="mt-8 rounded-[20px] border border-[#0B3B68]/12 bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#0A1E33]">
              No matching parts found in {subcategory.name}.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedBrand("all");
                setPage(1);
              }}
              className="mt-4 rounded-full bg-[#061527] px-5 py-2 text-xs font-semibold text-[#FBBF24]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {pageItems.map((prod, idx) => {
              const detailUrl = buildProductDetailUrl({
                divisionId: division.id,
                partNumber: prod.partNumber,
                subCategory: prod.subCategory || subcategory.name,
                name: prod.name,
              });
              return (
                <div
                  key={`${prod.partNumber}-${idx}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#0B3B68]/12 bg-white text-[#0A1E33] shadow-[0_12px_30px_rgba(6,21,36,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FBBF24] hover:shadow-[0_20px_48px_rgba(6,21,39,0.12)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F7FA]">
                    <Link href={detailUrl} className="block h-full w-full">
                      {prod.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={prod.imageUrl}
                          alt={prod.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FA] to-[#E2E8F0] p-4 text-center">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                            OEM Spec · No Photo
                          </span>
                          <span className="mt-2 line-clamp-1 font-mono text-sm font-semibold text-[#0A1E33]">
                            {prod.partNumber || prod.name}
                          </span>
                        </div>
                      )}
                    </Link>
                    {prod.brand && (
                      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#061527] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#FBBF24]">
                        {prod.brand}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setCopiedPn(false);
                        setSelectedProduct(prod);
                      }}
                      className="absolute right-3 top-3 rounded-full border border-[#0B3B68]/15 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0A1E33] shadow-sm transition hover:border-[#FBBF24] hover:bg-[#FBBF24]"
                    >
                      Quick View
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <Link href={detailUrl} className="block">
                      <p className="font-mono text-[10.5px] text-[#64748B]">
                        P/N: {prod.partNumber || "OEM"}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-[#0A1E33] transition-colors group-hover:text-[#B45309]">
                        {prod.name}
                      </h3>
                      {prod.description && (
                        <p className="mt-1.5 line-clamp-2 text-xs text-[#475569]">
                          {prod.description}
                        </p>
                      )}
                    </Link>

                    <div className="mt-4 flex items-center justify-between border-t border-[#0B3B68]/10 pt-3">
                      <span className="font-mono text-[11px] font-semibold text-[#0A1E33]">
                        {prod.price}
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          href={detailUrl}
                          className="text-xs font-semibold text-[#0A1E33] underline-offset-2 hover:text-[#B45309] hover:underline"
                        >
                          Details
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenQuote(
                              `${prod.name} (P/N: ${prod.partNumber})`
                            );
                          }}
                          className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#061527] transition hover:bg-[#FBBF24]"
                        >
                          Quote →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Lazy-Load Sentinel & Load More Button */}
        {hasMore && !loading && (
          <div
            ref={sentinelRef}
            className="mt-10 flex flex-col items-center justify-center gap-3 font-mono text-xs"
          >
            <button
              type="button"
              disabled={loadingMore}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-full border border-[#0B3B68]/20 bg-white px-7 py-3 font-semibold text-[#0A1E33] shadow-sm transition hover:border-[#FBBF24] hover:bg-[#FBBF24] disabled:opacity-50"
            >
              {loadingMore
                ? "Loading next 24 parts..."
                : `Load More Parts (${Math.min(
                    PAGE_SIZE,
                    totalCount - pageItems.length
                  )} more)`}
            </button>
            <span className="text-[11px] text-[#64748B]">
              Loaded {pageItems.length.toLocaleString()} of{" "}
              {totalCount.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Product Quick-View Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040E1A]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="animate-stage-in relative grid w-full max-w-3xl overflow-hidden rounded-2xl border border-[#FBBF24]/30 bg-[#F4F7FA] text-[#0A1E33] shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 rounded-full border border-black/15 bg-white/90 px-3 py-1 text-xs font-medium text-[#0A1E33] hover:bg-[#061527] hover:text-[#FBBF24]"
            >
              ✕
            </button>

            <div className="relative flex aspect-square items-center justify-center bg-white p-6 md:col-span-5 md:aspect-auto">
              {selectedProduct.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="max-h-[260px] w-full object-contain"
                />
              ) : (
                <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center rounded-xl bg-[#F4F7FA] p-6 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                    OEM Specification
                  </span>
                  <span className="mt-2 font-mono text-lg font-semibold text-[#0A1E33]">
                    {selectedProduct.partNumber}
                  </span>
                </div>
              )}
              {selectedProduct.brand && (
                <span className="absolute left-4 top-4 rounded-full bg-[#061527] px-3 py-1 font-mono text-[10px] font-semibold uppercase text-[#FBBF24]">
                  {selectedProduct.brand}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B45309]">
                  {division.index} · {division.name} · {subcategory.name}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight text-[#0A1E33]">
                  {selectedProduct.name}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-[#0A1E33]">
                    P/N: {selectedProduct.partNumber || "OEM"}
                  </span>
                  <span className="rounded-full bg-[#061527] px-3 py-1 text-[#FBBF24]">
                    {selectedProduct.stockStatus}
                  </span>
                  <span className="font-semibold text-[#0A1E33]">
                    {selectedProduct.price}
                  </span>
                </div>

                {selectedProduct.description && (
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {selectedProduct.description}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-black/10 pt-5">
                <Link
                  href={buildProductDetailUrl({
                    divisionId: division.id,
                    partNumber: selectedProduct.partNumber,
                    subCategory:
                      selectedProduct.subCategory || subcategory.name,
                    name: selectedProduct.name,
                  })}
                  className="rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-6 py-3 text-xs font-semibold text-[#061527] shadow-[0_6px_18px_rgba(251,191,36,0.28)] transition hover:brightness-105"
                >
                  View Full Details →
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const pn = selectedProduct.partNumber;
                    const nm = selectedProduct.name;
                    setSelectedProduct(null);
                    handleOpenQuote(`${nm} (P/N: ${pn})`);
                  }}
                  className="rounded-full bg-[#061527] px-6 py-3 text-xs font-semibold text-[#FBBF24] transition-colors hover:bg-[#0D315C]"
                >
                  Request Quote →
                </button>
                {selectedProduct.partNumber && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        selectedProduct.partNumber
                      );
                      setCopiedPn(true);
                    }}
                    className="rounded-full border border-black/20 bg-white px-5 py-3 font-mono text-xs text-[#0A1E33] transition-colors hover:border-[#061527]"
                  >
                    {copiedPn ? "Copied P/N ✓" : "Copy Part Number"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Quote Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#040E1A]/55 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="animate-stage-in flex h-full w-full max-w-md flex-col justify-between bg-[#F4F7FA] p-8 text-[#0A1E33] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45309]">
                  Request for Quote
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full border border-black/15 px-3 py-1 text-xs font-medium hover:bg-[#061527] hover:text-[#FBBF24]"
                >
                  Close ✕
                </button>
              </div>

              <h3 className="mt-6 text-3xl font-semibold text-[#0A1E33]">
                Part Inquiry
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Tell us what you need from {subcategory.name} and our team will
                respond with pricing and lead time.
              </p>

              {rfqSubmitted ? (
                <div className="mt-8 rounded-xl border border-black/10 bg-white p-6">
                  <p className="text-sm font-medium text-[#0A1E33]">
                    Inquiry prepared for{" "}
                    <span className="font-mono">{rfqProduct}</span>
                  </p>
                  <p className="mt-2 text-sm text-[#475569]">
                    Thank you{rfqName ? `, ${rfqName}` : ""}. Our engineering
                    sales team will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRfqSubmitted(false)}
                    className="mt-4 rounded-full bg-[#061527] px-4 py-2 text-xs font-semibold text-[#FBBF24]"
                  >
                    New Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitRfq} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Category / Part Number
                    </label>
                    <input
                      type="text"
                      value={rfqProduct}
                      onChange={(e) => setRfqProduct(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#FBBF24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={rfqName}
                      onChange={(e) => setRfqName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#FBBF24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={rfqEmail}
                      onChange={(e) => setRfqEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#FBBF24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Part Numbers &amp; Quantity
                    </label>
                    <textarea
                      rows={4}
                      value={rfqNotes}
                      onChange={(e) => setRfqNotes(e.target.value)}
                      placeholder="Paste part numbers, quantity, and delivery country..."
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#FBBF24] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] py-3 text-xs font-semibold text-[#061527] shadow-[0_8px_22px_rgba(251,191,36,0.3)] transition-all hover:brightness-105"
                  >
                    Submit Quote Request →
                  </button>
                </form>
              )}
            </div>

            <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
              Modus Turbo Machineering · Global MRO Sourcing
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
