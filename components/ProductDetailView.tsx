"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { DIVISION_PRODUCTS, type CatalogProduct } from "@/lib/division-products";
import {
  CHECKPOINT_DIVISIONS,
  fetchCheckpointByDivision,
  mergeWithCheckpoint,
} from "@/lib/checkpoint-loader";
import { buildProductDetailUrl } from "@/lib/product-url";

interface CompactProduct {
  p: string;
  n: string;
  b: string;
  s: string;
  pr: string;
  st: string;
  d: string;
  img: string;
}

function toCatalogProduct(c: CompactProduct): CatalogProduct {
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

function normalizePn(pn: string): string {
  return pn.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function ProductDetailView() {
  const searchParams = useSearchParams();
  const divisionId = searchParams.get("division") ?? "";
  const pnParam = searchParams.get("pn") ?? "";
  const subParam = searchParams.get("sub") ?? "";
  const nameParam = searchParams.get("name") ?? "";

  const division = useMemo(
    () => PRODUCT_CATEGORIES.find((d) => d.id === divisionId),
    [divisionId]
  );

  const [allDivisionProducts, setAllDivisionProducts] = useState<
    CatalogProduct[]
  >(() => DIVISION_PRODUCTS[divisionId] ?? []);
  const [loading, setLoading] = useState(Boolean(divisionId));
  const [copiedPn, setCopiedPn] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [rfqProduct, setRfqProduct] = useState("");
  const [rfqName, setRfqName] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");
  const [rfqNotes, setRfqNotes] = useState("");
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  useEffect(() => {
    if (!divisionId) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    const basePromise = fetch(`/data/${divisionId}.json`)
      .then((res) => {
        if (!res.ok) return [] as CompactProduct[];
        return res.json() as Promise<CompactProduct[]>;
      })
      .catch(() => [] as CompactProduct[]);

    const cpPromise = CHECKPOINT_DIVISIONS.has(divisionId)
      ? fetchCheckpointByDivision()
      : Promise.resolve<Record<string, CatalogProduct[]>>({});

    Promise.all([basePromise, cpPromise])
      .then(([rows, checkpointByDiv]) => {
        if (!active) return;
        const baseCatalog = rows.map(toCatalogProduct);
        setAllDivisionProducts(
          mergeWithCheckpoint(divisionId, baseCatalog, checkpointByDiv)
        );
      })
      .catch(() => {
        // Keep fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [divisionId]);

  const product = useMemo(() => {
    if (allDivisionProducts.length === 0) return null;

    const targetLower = pnParam.trim().toLowerCase();
    const targetNorm = normalizePn(pnParam);
    const targetName = nameParam.trim().toLowerCase();

    if (targetLower) {
      const exact = allDivisionProducts.find(
        (p) => p.partNumber.trim().toLowerCase() === targetLower
      );
      if (exact) return exact;
    }

    if (targetNorm) {
      const normMatch = allDivisionProducts.find(
        (p) => normalizePn(p.partNumber) === targetNorm
      );
      if (normMatch) return normMatch;
    }

    if (targetName) {
      const nameMatch = allDivisionProducts.find(
        (p) => p.name.trim().toLowerCase() === targetName
      );
      if (nameMatch) return nameMatch;
    }

    return null;
  }, [allDivisionProducts, pnParam, nameParam]);

  const activeSubName = product?.subCategory || subParam;
  const subcategory = useMemo(
    () =>
      division?.subcategories.find((s) => s.name === activeSubName) ??
      division?.subcategories[0],
    [division, activeSubName]
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const targetKey = normalizePn(product.partNumber);
    return allDivisionProducts
      .filter(
        (p) =>
          p.subCategory === product.subCategory &&
          normalizePn(p.partNumber) !== targetKey
      )
      .slice(0, 4);
  }, [allDivisionProducts, product]);

  const handleOpenQuote = (label: string) => {
    setRfqProduct(label);
    setRfqSubmitted(false);
    setDrawerOpen(true);
  };

  const handleSubmitRfq = (e: React.FormEvent) => {
    e.preventDefault();
    setRfqSubmitted(true);
  };

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-[3.5%] lg:py-10">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
        <Link href="/products" className="transition hover:text-[#061527]">
          Products
        </Link>
        {division && (
          <>
            <span>/</span>
            <Link
              href={
                subcategory
                  ? `/products/${division.id}/${subcategory.id}`
                  : "/products"
              }
              className="transition hover:text-[#061527]"
            >
              {division.index} · {division.name}
            </Link>
          </>
        )}
        {subcategory && division && (
          <>
            <span>/</span>
            <Link
              href={`/products/${division.id}/${subcategory.id}`}
              className="transition hover:text-[#061527]"
            >
              {subcategory.name}
            </Link>
          </>
        )}
        {(product?.partNumber || pnParam) && (
          <>
            <span>/</span>
            <span className="font-mono text-[#0A1E33]">
              {product?.partNumber || pnParam}
            </span>
          </>
        )}
      </div>

      {loading && !product ? (
        <div className="rounded-[22px] border border-[#0B3B68]/12 bg-white p-12 text-center shadow-[0_12px_30px_rgba(6,21,36,0.05)]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B45309]">
            Loading Product Specification
          </p>
          <p className="mt-2 text-sm text-[#475569]">
            Fetching verified OEM details for {pnParam || "selected part"}...
          </p>
        </div>
      ) : !product ? (
        <div className="rounded-[22px] border border-[#0B3B68]/12 bg-white p-12 text-center shadow-[0_12px_30px_rgba(6,21,36,0.05)]">
          <h1 className="text-2xl font-semibold text-[#0A1E33]">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            We could not locate part{" "}
            <span className="font-mono font-semibold text-[#0A1E33]">
              {pnParam || nameParam || "requested"}
            </span>{" "}
            in our online index, but our engineering team can source it on
            request.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenQuote(pnParam || nameParam || "OEM Part")}
              className="rounded-full bg-[#061527] px-6 py-3 text-xs font-semibold text-[#FBBF24] transition hover:bg-[#0D315C]"
            >
              Request Custom Sourcing →
            </button>
            <Link
              href="/products"
              className="rounded-full border border-[#0B3B68]/20 bg-white px-6 py-3 text-xs font-semibold text-[#0A1E33] transition hover:border-[#061527]"
            >
              ← Back to Catalog
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Main Product Detail Card */}
          <div className="overflow-hidden rounded-[24px] border border-[#0B3B68]/12 bg-white shadow-[0_20px_50px_rgba(6,21,36,0.08)] lg:grid lg:grid-cols-12">
            {/* Image Column */}
            <div className="relative flex min-h-[320px] items-center justify-center border-b border-[#0B3B68]/10 bg-[#F8FAFC] p-8 lg:col-span-5 lg:min-h-[460px] lg:border-b-0 lg:border-r">
              {product.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="max-h-[360px] w-full object-contain"
                />
              ) : (
                <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4F7FA] to-[#E2E8F0] p-8 text-center">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
                    OEM Specification · No Photo
                  </span>
                  <span className="mt-3 font-mono text-xl font-semibold text-[#0A1E33]">
                    {product.partNumber || product.name}
                  </span>
                </div>
              )}

              {product.brand && (
                <span className="absolute left-6 top-6 rounded-full bg-[#061527] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FBBF24]">
                  {product.brand}
                </span>
              )}
            </div>

            {/* Info Column */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B45309]">
                  {division
                    ? `${division.index} · ${division.name}`
                    : divisionId}{" "}
                  · {product.subCategory}
                </p>

                <h1 className="mt-3 text-2xl font-semibold leading-tight text-[#0A1E33] sm:text-3xl lg:text-[34px]">
                  {product.name}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="rounded-full border border-[#0B3B68]/15 bg-[#F4F7FA] px-3.5 py-1.5 font-semibold text-[#0A1E33]">
                    P/N: {product.partNumber || "OEM"}
                  </span>
                  <span className="rounded-full bg-[#061527] px-3.5 py-1.5 text-[#FBBF24]">
                    {product.stockStatus || "Request delivery time"}
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-3.5 py-1.5 font-semibold text-[#061527]">
                    {product.price || "Request a quote"}
                  </span>
                </div>

                <div className="mt-6 border-t border-[#0B3B68]/10 pt-6">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                    Product Overview
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {product.description ||
                      "Genuine industrial component sourced and quality-verified by Modus Turbo Machineering for continuous plant, turbine, and process operations."}
                  </p>
                </div>

                {/* Specifications Table */}
                <div className="mt-6 grid gap-3 rounded-2xl border border-[#0B3B68]/10 bg-[#F8FAFC] p-5 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Part Number
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#0A1E33]">
                      {product.partNumber || "OEM"}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Manufacturer / Brand
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0A1E33]">
                      {product.brand || "OEM"}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Division
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0A1E33]">
                      {division?.name || divisionId}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Sub-Category
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0A1E33]">
                      {product.subCategory}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Availability
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0A1E33]">
                      {product.stockStatus || "Request delivery time"}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      Supply &amp; Warranty
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0A1E33]">
                      Insured Global DHL / FedEx Dispatch
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#0B3B68]/10 pt-6">
                <button
                  type="button"
                  onClick={() =>
                    handleOpenQuote(
                      `${product.name} (P/N: ${product.partNumber})`
                    )
                  }
                  className="rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-7 py-3.5 text-xs font-semibold text-[#061527] shadow-[0_8px_22px_rgba(251,191,36,0.3)] transition hover:brightness-105"
                >
                  Request Quote →
                </button>

                {product.partNumber && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(product.partNumber);
                      setCopiedPn(true);
                    }}
                    className="rounded-full border border-[#0B3B68]/20 bg-white px-5 py-3.5 font-mono text-xs font-semibold text-[#0A1E33] transition hover:border-[#061527]"
                  >
                    {copiedPn ? "Copied P/N ✓" : "Copy Part Number"}
                  </button>
                )}

                {division && subcategory && (
                  <Link
                    href={`/products/${division.id}/${subcategory.id}`}
                    className="rounded-full border border-[#0B3B68]/20 bg-[#F4F7FA] px-5 py-3.5 text-xs font-semibold text-[#0A1E33] transition hover:border-[#FBBF24] hover:bg-[#FEF3C7]"
                  >
                    ← More in {subcategory.name}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && division && (
            <div className="mt-12">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-[#0A1E33]">
                  Related Parts in {product.subCategory}
                </h2>
                {subcategory && (
                  <Link
                    href={`/products/${division.id}/${subcategory.id}`}
                    className="font-mono text-xs font-semibold text-[#B45309] hover:underline"
                  >
                    View all →
                  </Link>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((rel, idx) => (
                  <Link
                    key={`${rel.partNumber}-${idx}`}
                    href={buildProductDetailUrl({
                      divisionId: division.id,
                      partNumber: rel.partNumber,
                      subCategory: rel.subCategory,
                      name: rel.name,
                    })}
                    className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#0B3B68]/12 bg-white text-[#0A1E33] shadow-[0_12px_30px_rgba(6,21,36,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FBBF24] hover:shadow-[0_20px_48px_rgba(6,21,39,0.12)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F7FA]">
                      {rel.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={rel.imageUrl}
                          alt={rel.name}
                          loading="lazy"
                          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FA] to-[#E2E8F0] p-4 text-center">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                            OEM Spec · No Photo
                          </span>
                          <span className="mt-2 line-clamp-1 font-mono text-sm font-semibold text-[#0A1E33]">
                            {rel.partNumber || rel.name}
                          </span>
                        </div>
                      )}
                      {rel.brand && (
                        <span className="absolute left-3 top-3 rounded-full bg-[#061527] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#FBBF24]">
                          {rel.brand}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <p className="font-mono text-[10.5px] text-[#64748B]">
                          P/N: {rel.partNumber || "OEM"}
                        </p>
                        <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-[#0A1E33]">
                          {rel.name}
                        </h3>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#0B3B68]/10 pt-3">
                        <span className="font-mono text-[11px] font-semibold text-[#0A1E33]">
                          {rel.price}
                        </span>
                        <span className="text-xs font-semibold text-[#B45309] group-hover:underline">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </>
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
                Our engineering sales team will respond with pricing,
                availability, and lead time.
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
