"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { TiltCard3D } from "@/components/TiltCard3D";
import {
  DIVISION_PRODUCTS,
  type CatalogProduct,
} from "@/lib/division-products";
import {
  CHECKPOINT_DIVISIONS,
  fetchCheckpointByDivision,
  mergeWithCheckpoint,
} from "@/lib/checkpoint-loader";
import {
  CORE_SERVICES,
  OEM_BRANDS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/lib/catalog";
import { buildProductDetailUrl } from "@/lib/product-url";

interface CompactProduct {
  p: string; // partNumber
  n: string; // name
  b: string; // brand
  s: string; // subCategory
  pr: string; // price
  st: string; // stockStatus
  d: string; // description
  img: string; // imageUrl (empty if no real image)
}

const FULL_DATA_DIVISIONS = new Set([
  "automation-control",
  "electrical-drives",
  "instrumentation-sensors",
  "turbine-power-gen",
  "valves-actuators",
  "compressors-pumps",
  "mechanical-transmission",
  "seals-filters",
  "piping-fittings",
  "hvac-cooling",
  "marine-heavy",
  "renewables-energy",
]);
const PAGE_SIZE = 24;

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

export function ProductsCatalog() {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchFocused, setSearchFocused] = useState(false);

  const [activeSubByCat, setActiveSubByCat] = useState<Record<string, string>>({
    "automation-control": "PLCs",
    "electrical-drives": "Power Supplies & Cables",
    "instrumentation-sensors": "Field Sensors & Probes",
    "turbine-power-gen": "Gas Turbine Spares",
    "valves-actuators": "Hydraulics & Pneumatics",
    "compressors-pumps": "Industrial & Mud Pumps",
    "mechanical-transmission": "Couplings & Shafts",
    "seals-filters": "Seals & O-Rings",
    "piping-fittings": "Fasteners, Bolts & Studs",
    "hvac-cooling": "Heaters & Thermal Controllers",
    "marine-heavy": "Marine & Offshore Spares",
    "renewables-energy": "Solar & PV Inverters",
  });
  const [pageByCat, setPageByCat] = useState<Record<string, number>>({});
  const [loadedDivisions, setLoadedDivisions] = useState<
    Record<string, CatalogProduct[]>
  >({});
  const [loadingDivisions, setLoadingDivisions] = useState<
    Record<string, boolean>
  >({});

  const [selectedProduct, setSelectedProduct] = useState<{
    product: CatalogProduct;
    divisionId: string;
    divisionLabel: string;
  } | null>(null);
  const [copiedPn, setCopiedPn] = useState(false);

  // Slide-over Quote Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [rfqProduct, setRfqProduct] = useState<string>("");
  const [rfqName, setRfqName] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");
  const [rfqNotes, setRfqNotes] = useState("");
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  // Open matching division automatically when navigating from homepage category cards (#division-id)
  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, "");
    if (!hashId || !PRODUCT_CATEGORIES.some((c) => c.id === hashId)) return;

    const raf = window.requestAnimationFrame(() => {
      setSelectedCategory("all");
      setOpenIds((prev) => (prev.includes(hashId) ? prev : [...prev, hashId]));
      document.getElementById(hashId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Lazy-load full JSON for opened divisions (including products without images)
  useEffect(() => {
    const toLoad = new Set<string>();
    for (const id of openIds) {
      if (
        FULL_DATA_DIVISIONS.has(id) &&
        !loadedDivisions[id] &&
        !loadingDivisions[id]
      ) {
        toLoad.add(id);
      }
    }
    if (query.trim().length > 1) {
      for (const id of FULL_DATA_DIVISIONS) {
        if (!loadedDivisions[id] && !loadingDivisions[id]) {
          toLoad.add(id);
        }
      }
    }

    if (toLoad.size === 0) return;

    toLoad.forEach((id) => {
      setLoadingDivisions((prev) => ({ ...prev, [id]: true }));
      const basePromise = fetch(`/data/${id}.json`).then(
        (r) => r.json() as Promise<CompactProduct[]>
      );
      const cpPromise = CHECKPOINT_DIVISIONS.has(id)
        ? fetchCheckpointByDivision()
        : Promise.resolve<Record<string, CatalogProduct[]>>({});

      Promise.all([basePromise, cpPromise])
        .then(([rows, checkpointByDiv]) => {
          const base = rows.map(toCatalogProduct);
          setLoadedDivisions((prev) => ({
            ...prev,
            [id]: mergeWithCheckpoint(id, base, checkpointByDiv),
          }));
        })
        .catch(() => {
          // Keep fallback DIVISION_PRODUCTS if fetch fails
        })
        .finally(() => {
          setLoadingDivisions((prev) => ({ ...prev, [id]: false }));
        });
    });
  }, [openIds, query, loadedDivisions, loadingDivisions]);

  const totalSubcategories = useMemo(
    () =>
      PRODUCT_CATEGORIES.reduce(
        (sum, cat) => sum + cat.subcategories.length,
        0
      ),
    []
  );

  const totalPartsCount = useMemo(
    () =>
      PRODUCT_CATEGORIES.reduce(
        (sum, cat) =>
          sum + cat.subcategories.reduce((s, sub) => s + sub.count, 0),
        0
      ),
    []
  );

  const filteredCategories: ProductCategory[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base =
      selectedCategory === "all"
        ? PRODUCT_CATEGORIES
        : PRODUCT_CATEGORIES.filter((c) => c.id === selectedCategory);

    if (!q) return base;

    return base
      .map((cat) => {
        const categoryMatches =
          cat.name.toLowerCase().includes(q) ||
          cat.summary.toLowerCase().includes(q);
        if (categoryMatches) return cat;

        const matchingSubs = cat.subcategories.filter(
          (sub) =>
            sub.name.toLowerCase().includes(q) ||
            sub.summary.toLowerCase().includes(q)
        );
        if (matchingSubs.length > 0) {
          return { ...cat, subcategories: matchingSubs };
        }

        // Also keep division visible if any of its loaded products match the query
        const pool = loadedDivisions[cat.id] ?? DIVISION_PRODUCTS[cat.id] ?? [];
        const hasProductMatch = pool.some(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.partNumber.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q)
        );
        return hasProductMatch ? cat : { ...cat, subcategories: [] };
      })
      .filter((cat) => cat.subcategories.length > 0);
  }, [query, selectedCategory, loadedDivisions]);

  const searchSuggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool =
      selectedCategory === "all"
        ? PRODUCT_CATEGORIES
        : PRODUCT_CATEGORIES.filter((c) => c.id === selectedCategory);

    const results: Array<{
      kind: "Category" | "Sub-Category" | "Product";
      categoryId: string;
      label: string;
      meta: string;
      product?: CatalogProduct;
    }> = [];

    for (const cat of pool) {
      if (!q || cat.name.toLowerCase().includes(q)) {
        results.push({
          kind: "Category",
          categoryId: cat.id,
          label: `${cat.index} · ${cat.name}`,
          meta: `${cat.subcategories.length} sub-categories`,
        });
      }
      for (const sub of cat.subcategories) {
        if (
          !q ||
          sub.name.toLowerCase().includes(q) ||
          sub.summary.toLowerCase().includes(q)
        ) {
          results.push({
            kind: "Sub-Category",
            categoryId: cat.id,
            label: sub.name,
            meta: `${cat.name} · ${sub.count.toLocaleString()} parts`,
          });
        }
      }
    }

    if (q) {
      for (const cat of pool) {
        const divProducts =
          loadedDivisions[cat.id] ?? DIVISION_PRODUCTS[cat.id] ?? [];
        let added = 0;
        for (const p of divProducts) {
          if (
            p.name.toLowerCase().includes(q) ||
            p.partNumber.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q)
          ) {
            results.push({
              kind: "Product",
              categoryId: cat.id,
              label: p.name,
              meta: `${p.brand || "OEM"} · P/N: ${p.partNumber} · ${p.subCategory}`,
              product: p,
            });
            added += 1;
            if (added >= 4) break;
          }
        }
      }
    }
    return results.slice(0, 8);
  }, [query, selectedCategory, loadedDivisions]);

  const allExpanded =
    filteredCategories.length > 0 &&
    filteredCategories.every((c) => openIds.includes(c.id));

  function toggleCategory(id: string) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleToggleAll() {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredCategories.map((c) => c.id));
    }
  }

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
    <div>
      {/* 1. Framed Dark Navy & Gold Hero */}
      <section
        className="relative z-20 mx-auto flex min-h-[600px] w-full flex-col rounded-[20px] shadow-[0_26px_70px_rgba(6,21,36,0.22)] lg:min-h-[640px]"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 6% 24%, #0D315C 0%, #061527 74%), linear-gradient(120deg, #0B2545 0%, #061527 58%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                "radial-gradient(ellipse 36% 52% at 4% 48%, rgba(251, 191, 36, 0.18) 0%, rgba(13, 49, 92, 0.42) 38%, rgba(6, 21, 39, 0.16) 65%, transparent 82%), radial-gradient(ellipse 44% 56% at 62% 58%, rgba(0, 150, 214, 0.18) 0%, rgba(6, 21, 39, 0.25) 48%, transparent 78%)",
            }}
          />

          <div className="absolute bottom-[-2%] right-0 z-[2] h-[44%] w-[135%] sm:h-[54%] sm:w-[115%] md:h-[75%] md:w-auto lg:h-[85%]">
            <Image
              src="/images/turbine-cutout.png"
              alt="Precision industrial axial turbine rotor assembly"
              width={1024}
              height={512}
              priority
              sizes="(max-width: 767px) 135vw, 96vw"
              className="h-full w-auto max-w-none select-none object-contain object-right-bottom opacity-85 md:opacity-100 [mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.88)_28%,black_52%)] md:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.22)_22%,rgba(0,0,0,0.86)_35%,black_44%)]"
            />
          </div>

          <div
            className="absolute inset-0 z-[3]"
            style={{
              background:
                "radial-gradient(ellipse 44% 48% at 88% 22%, rgba(8, 9, 10, 0.9) 0%, rgba(8, 9, 10, 0.58) 44%, transparent 78%), linear-gradient(180deg, rgba(8, 9, 9, 0.65) 0%, rgba(8, 9, 9, 0.15) 15%, transparent 32%), radial-gradient(ellipse 34% 40% at 30% 94%, rgba(8, 9, 9, 0.8) 0%, transparent 72%)",
            }}
          />
        </div>

        <Navbar active="products" variant="hero" />

        <div className="relative z-10 flex flex-1 flex-col items-start justify-center px-[4.8%] pb-12 pt-10 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-10">
          <span
            className="inline-flex items-center rounded-full border border-[#FBBF24]/55 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold tracking-[0.02em] text-[#061527] shadow-[0_4px_14px_rgba(251,191,36,0.28)]"
          >
            {PRODUCT_CATEGORIES.length} Divisions · {totalSubcategories}{" "}
            Sub-Categories
          </span>

          <h1
            className="mt-5 text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F8FB] sm:mt-6 sm:text-[52px] lg:text-[62px] xl:text-[68px]"
            style={{
              fontFamily: "var(--font-display), system-ui, sans-serif",
            }}
          >
            Industrial Parts &amp;
            <br />
            <span className="text-[#FBBF24]">Precision Machinery.</span>
          </h1>

          <p className="mt-5 max-w-[540px] text-[15px] font-normal leading-[1.6] text-[#CBD5E1] sm:mt-6 sm:text-[16.5px]">
            {PRODUCT_CATEGORIES.length} engineering divisions and{" "}
            {totalSubcategories} specialized sub-categories covering{" "}
            {totalPartsCount.toLocaleString()}+ verified OEM spare parts
            worldwide.
          </p>

          {/* Hero Category & Product Search Bar */}
          <div className="relative mt-7 w-full max-w-[600px]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchFocused(false);
                document
                  .getElementById("divisions")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/95 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.4)] transition-all focus-within:border-[#FBBF24] focus-within:bg-white sm:flex-row sm:items-center sm:rounded-full"
            >
              <select
                value={selectedCategory}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedCategory(val);
                  if (val !== "all" && !openIds.includes(val)) {
                    setOpenIds((prev) => [...prev, val]);
                  }
                }}
                aria-label="Select category"
                className="max-w-full shrink-0 cursor-pointer truncate rounded-full bg-[#F4F7FA] px-3.5 py-2 text-xs font-medium text-[#061527] focus:outline-none sm:max-w-[175px]"
              >
                <option value="all">All Categories (12)</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.index} · {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPageByCat({});
                  setSearchFocused(true);
                }}
                placeholder="Search PLCs, part numbers, ABB, Eaton..."
                aria-label="Search categories and products"
                className="w-full bg-transparent px-3 py-1.5 text-sm text-[#18120E] placeholder:text-neutral-500 focus:outline-none"
              />

              <div className="flex items-center justify-end gap-1">
                {(query || selectedCategory !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSelectedCategory("all");
                      setPageByCat({});
                    }}
                    className="px-2 font-mono text-[11px] text-neutral-500 hover:text-[#18120E]"
                  >
                    ✕
                  </button>
                )}
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-full bg-[#061527] px-5 py-2.5 text-xs font-semibold text-[#FBBF24] transition-colors hover:bg-[#0D315C]"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Live Autocomplete Dropdown */}
            {searchFocused && searchSuggestions.length > 0 && (
              <div className="animate-stage-in absolute left-0 right-0 top-full z-40 mt-2 max-h-[320px] overflow-y-auto rounded-2xl border border-black/10 bg-white/95 p-1.5 shadow-2xl backdrop-blur-xl">
                {searchSuggestions.map((item, idx) => (
                  <button
                    key={`${item.kind}-${item.label}-${idx}`}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setSearchFocused(false);
                      if (item.kind === "Product" && item.product) {
                        setCopiedPn(false);
                        setSelectedProduct({
                          product: item.product,
                          divisionId: item.categoryId,
                          divisionLabel: `${item.product.subCategory}`,
                        });
                        return;
                      }
                      setSelectedCategory(item.categoryId);
                      if (!openIds.includes(item.categoryId)) {
                        setOpenIds((prev) => [...prev, item.categoryId]);
                      }
                      if (item.kind === "Sub-Category") {
                        setActiveSubByCat((prev) => ({
                          ...prev,
                          [item.categoryId]: item.label,
                        }));
                        setPageByCat((prev) => ({
                          ...prev,
                          [item.categoryId]: 1,
                        }));
                        setQuery("");
                      } else {
                        setQuery("");
                      }
                      document
                        .getElementById(item.categoryId)
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#f4f1ea]"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="truncate text-sm font-medium text-[#1c1b18]">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-[11px] text-neutral-500">
                        {item.meta}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#eaede5] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-700">
                      {item.kind}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#divisions"
              className="inline-flex h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-6 text-[14px] font-semibold tracking-[-0.01em] text-[#061527] shadow-[0_10px_28px_rgba(251,191,36,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              <span>Explore 12 Categories</span>
              <span aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              onClick={() => handleOpenQuote("General Parts Inquiry")}
              className="inline-flex h-[48px] cursor-pointer items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.06] px-6 text-[14px] font-medium text-[#F4F8FB] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FBBF24] hover:text-[#FBBF24]"
            >
              <span>Request a Quote</span>
            </button>
          </div>

          {/* Floating Glass Card */}
          <div
            className="mt-8 w-[215px] rounded-[18px] border border-white/[0.2] px-6 py-5 md:absolute md:right-[8.5%] md:top-[28%] md:z-20 md:mt-0 md:w-[225px] md:px-7 md:py-6 lg:right-[10.5%] lg:top-[28%] lg:min-h-[175px] lg:w-[245px] lg:px-7 lg:py-7"
            style={{
              background:
                "linear-gradient(145deg, rgba(255, 255, 255, 0.09) 0%, rgba(28, 22, 19, 0.5) 55%, rgba(12, 10, 9, 0.72) 100%)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow:
                "inset 0 1px 0 rgba(255, 255, 255, 0.3), inset 1px 0 0 rgba(255, 255, 255, 0.12), 0 24px 60px rgba(0, 0, 0, 0.55)",
            }}
          >
            <p
              className="text-[36px] font-semibold leading-[0.95] tracking-[-0.03em] text-white md:text-[42px] lg:text-[46px]"
              style={{
                fontFamily: "var(--font-display), system-ui, sans-serif",
              }}
            >
              {totalPartsCount.toLocaleString()}+
            </p>
            <p className="mt-3 text-[14px] font-normal leading-[1.35] text-white/85">
              Verified OEM
              <br />
              Spare Parts
            </p>
          </div>
        </div>
      </section>

      {/* 2. Kinetic OEM Marquee Strip */}
      <section className="mt-8 overflow-hidden rounded-[14px] border border-[#FBBF24]/25 bg-[#061527] py-3.5 text-[#F4F8FB] shadow-sm">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.22em]">
          {[...OEM_BRANDS, ...OEM_BRANDS].map((brand, idx) => (
            <span key={`${brand}-${idx}`} className="flex items-center gap-10">
              <span className="text-[#E2E8F0]">{brand}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FBBF24]" />
            </span>
          ))}
        </div>
      </section>

      {/* 4. Interactive Architectural Dropdown / Accordion Catalog */}
      <section id="divisions" className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-2 sm:px-4 lg:px-6">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-6 border-b border-[#0B3B68]/15 pb-10 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex items-center rounded-full border border-[#F59E0B]/50 bg-[#FBBF24] px-4 py-1 text-[12px] font-semibold text-[#061527] shadow-[0_4px_12px_rgba(251,191,36,0.22)]">
                    OEM Spare Parts Catalog
                  </span>
                  <span
                    className="h-[1.5px] w-10 bg-[#F59E0B]"
                    aria-hidden="true"
                  />
                </div>
                <h2
                  className="mt-4 text-[30px] font-semibold tracking-[-0.03em] text-[#061527] sm:text-[42px]"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  Find Your <span className="text-[#F59E0B]">Industrial Parts</span> Here
                </h2>
                <p className="mt-2 max-w-2xl text-[14.5px] text-[#475569]">
                  Hover over any of our {PRODUCT_CATEGORIES.length} engineering divisions or search by part number across {totalSubcategories} specialized sub-categories.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-full sm:w-72">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPageByCat({});
                    }}
                    placeholder="Filter PLCs, P/N, ABB, Eaton..."
                    aria-label="Search categories and products"
                    className="w-full rounded-full border border-black/15 bg-white/90 px-5 py-2.5 text-sm text-[#1c1b18] placeholder:text-neutral-400 focus:border-[#1c1b18] focus:bg-white focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setPageByCat({});
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[11px] text-neutral-500 hover:text-[#1c1b18]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="rounded-full border border-black/20 bg-white px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#1c1b18] transition-colors hover:bg-[#1c1b18] hover:text-[#eaede5]"
                >
                  {allExpanded ? "Collapse All −" : "Expand All +"}
                </button>
              </div>
            </div>
          </RevealOnScroll>

          {/* Division Cards */}
          <div className="mt-8 space-y-4">
            {filteredCategories.length === 0 ? (
              <div className="rounded-[22px] border border-[#0B3B68]/12 bg-white py-20 text-center">
                <p className="text-base font-semibold text-[#0A1E33]">
                  No matching categories or products found
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory("all");
                    setPageByCat({});
                  }}
                  className="mt-4 rounded-full bg-[#061527] px-5 py-2 text-xs font-semibold text-[#FBBF24]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredCategories.map((category) => {
                const isOpen =
                  query.trim().length > 0 ||
                  openIds.includes(category.id) ||
                  hoveredId === category.id;
                const categoryTotal = category.subcategories.reduce(
                  (s, sub) => s + sub.count,
                  0
                );

                return (
                  <div
                    key={category.id}
                    id={category.id}
                    onMouseEnter={() => setHoveredId(category.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`scroll-mt-24 overflow-hidden rounded-[22px] border transition-all duration-300 ${
                      isOpen || hoveredId === category.id
                        ? "border-[#FBBF24] bg-white shadow-[0_22px_54px_rgba(6,21,39,0.12)]"
                        : "border-[#0B3B68]/12 bg-white shadow-[0_12px_32px_rgba(6,21,36,0.05)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={isOpen}
                      className="group relative flex w-full items-center justify-between gap-4 p-4 text-left transition-all duration-300 sm:gap-6 sm:p-6"
                    >
                      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                        <div className="relative h-[68px] w-[96px] shrink-0 overflow-hidden rounded-[14px] border border-[#0B3B68]/15 bg-[#061527] sm:h-[78px] sm:w-[118px]">
                          <Image
                            src={category.coverImage}
                            alt={category.name}
                            fill
                            sizes="120px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute left-2 top-2 rounded-full bg-[#FBBF24] px-2 py-0.5 font-mono text-[10px] font-bold text-[#061527] shadow-sm">
                            {category.index}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <h3
                            className="text-[19px] font-semibold tracking-[-0.02em] text-[#0A1E33] transition-colors group-hover:text-[#B45309] sm:text-[25px]"
                            style={{
                              fontFamily:
                                "var(--font-display), system-ui, sans-serif",
                            }}
                          >
                            {category.name}
                          </h3>
                          <p className="mt-1 line-clamp-2 max-w-2xl text-[13px] leading-relaxed text-[#475569] sm:text-[14px]">
                            {category.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                        <div className="hidden flex-col items-end gap-1 sm:flex">
                          <span className="rounded-full bg-[#061527] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#FBBF24]">
                            {categoryTotal.toLocaleString()} parts
                          </span>
                          <span className="text-[11.5px] font-medium text-[#64748B]">
                            {category.subcategories.length}{" "}
                            {category.subcategories.length === 1
                              ? "sub-category"
                              : "sub-categories"}
                          </span>
                        </div>

                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-lg font-semibold transition-all duration-300 ${
                            isOpen
                              ? "rotate-45 border-[#FBBF24] bg-[#FBBF24] text-[#061527]"
                              : "border-[#0B3B68]/15 bg-[#F4F7FA] text-[#0A1E33] group-hover:scale-105 group-hover:border-[#FBBF24] group-hover:bg-[#061527] group-hover:text-[#FBBF24]"
                          }`}
                        >
                          +
                        </span>
                      </div>
                    </button>

                    {/* Smooth CSS Grid-Row Dropdown Body */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[#FBBF24]/25 bg-gradient-to-br from-[#0D315C] via-[#061527] to-[#040E1A] p-6 text-[#F4F8FB] sm:p-8">
                          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-4">
                              <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-white/15">
                                <Image
                                  src={category.coverImage}
                                  alt={category.name}
                                  fill
                                  sizes="96px"
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                                  Division {category.index} ·{" "}
                                  {categoryTotal.toLocaleString()} indexed parts
                                </p>
                                <p className="mt-1 text-sm text-neutral-300">
                                  {category.summary}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenQuote(category.name)}
                              className="w-fit shrink-0 rounded-full border border-white/25 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#1c1b18]"
                            >
                              Inquire Division →
                            </button>
                          </div>

                          {/* Staggered Sub-Category Cards */}
                          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {category.subcategories.map((sub, i) => {
                              const hasProducts =
                                FULL_DATA_DIVISIONS.has(category.id) ||
                                Boolean(DIVISION_PRODUCTS[category.id]);

                              return (
                                <div
                                  key={sub.id}
                                  style={{
                                    transitionDelay: isOpen
                                      ? `${i * 45}ms`
                                      : "0ms",
                                  }}
                                  className={`transition-all duration-500 ${
                                    isOpen
                                      ? "translate-y-0 opacity-100"
                                      : "translate-y-4 opacity-0"
                                  }`}
                                >
                                  <TiltCard3D className="h-full rounded-xl">
                                    <Link
                                      href={`/products/${category.id}/${sub.id}`}
                                      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#FBBF24]/25 bg-[#0C2444] p-5 text-left text-white shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-300 hover:border-[#FBBF24] hover:bg-gradient-to-br hover:from-[#FBBF24] hover:to-[#F59E0B] hover:text-[#061527] hover:shadow-[0_16px_38px_rgba(251,191,36,0.3)]"
                                    >
                                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                                      <div>
                                        <div className="flex items-center justify-between font-mono text-[11.5px]">
                                          <span className="font-semibold text-[#FBBF24] transition-colors group-hover:text-[#061527]/80">
                                            {category.index}.
                                            {String(i + 1).padStart(2, "0")}
                                          </span>
                                          <span className="rounded-full border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-3 py-0.5 font-semibold text-[#FDE68A] transition-colors group-hover:border-[#061527] group-hover:bg-[#061527] group-hover:text-[#FBBF24]">
                                            {sub.count.toLocaleString()} parts
                                          </span>
                                        </div>

                                        <h4 className="mt-3.5 text-[17px] font-semibold leading-snug text-white transition-colors group-hover:text-[#061527]">
                                          {sub.name}
                                        </h4>
                                        <p className="mt-2 text-[13.5px] leading-[1.55] text-[#E2E8F0] transition-colors group-hover:text-[#061527]/85">
                                          {sub.summary}
                                        </p>
                                      </div>

                                      <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3.5 transition-colors group-hover:border-[#061527]/20">
                                        <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#CBD5E1] transition-colors group-hover:text-[#061527]/80">
                                          {hasProducts
                                            ? "View All Parts"
                                            : "Sub-Category"}
                                        </span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FBBF24]/15 px-3 py-1 text-xs font-semibold text-[#FBBF24] transition-all group-hover:gap-2 group-hover:bg-[#061527] group-hover:text-[#FBBF24]">
                                          Open Page →
                                        </span>
                                      </div>
                                    </Link>
                                  </TiltCard3D>
                                </div>
                              );
                            })}
                          </div>

                          {/* Inline Search Results Grid (shown only when actively searching) */}
                          {query.trim().length > 0 &&
                            (FULL_DATA_DIVISIONS.has(category.id) ||
                              DIVISION_PRODUCTS[category.id]) &&
                            (() => {
                              const activeSub =
                                activeSubByCat[category.id] ??
                                category.subcategories[0]?.name;
                              const q = query.trim().toLowerCase();
                              const sourceList =
                                loadedDivisions[category.id] ??
                                DIVISION_PRODUCTS[category.id] ??
                                [];
                              const isLoading = Boolean(
                                loadingDivisions[category.id]
                              );

                              const filteredItems = sourceList.filter((p) => {
                                if (q) {
                                  return (
                                    p.name.toLowerCase().includes(q) ||
                                    p.partNumber.toLowerCase().includes(q) ||
                                    p.brand.toLowerCase().includes(q) ||
                                    p.subCategory.toLowerCase().includes(q)
                                  );
                                }
                                return p.subCategory === activeSub;
                              });

                              const currentPage = pageByCat[category.id] ?? 1;
                              const totalPages = Math.max(
                                1,
                                Math.ceil(filteredItems.length / PAGE_SIZE)
                              );
                              const safePage = Math.min(
                                currentPage,
                                totalPages
                              );
                              const startIdx = (safePage - 1) * PAGE_SIZE;
                              const pageItems = filteredItems.slice(
                                startIdx,
                                startIdx + PAGE_SIZE
                              );

                              return (
                                <div className="mt-8 border-t border-white/15 pt-8">
                                  <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                                    <div>
                                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                                        {q
                                          ? `Search: "${query}"`
                                          : activeSub}{" "}
                                        ·{" "}
                                        {isLoading
                                          ? "Loading full catalog..."
                                          : "All Parts (Images & OEM Specs)"}
                                      </span>
                                      <h4 className="font-editorial mt-1 text-2xl font-normal text-white">
                                        {filteredItems.length.toLocaleString()}{" "}
                                        Products Available
                                      </h4>
                                    </div>

                                    {totalPages > 1 && (
                                      <div className="flex items-center gap-2 font-mono text-xs">
                                        <button
                                          type="button"
                                          disabled={safePage <= 1}
                                          onClick={() =>
                                            setPageByCat((prev) => ({
                                              ...prev,
                                              [category.id]: safePage - 1,
                                            }))
                                          }
                                          className="rounded-full border border-white/20 px-3.5 py-1.5 text-white transition-colors hover:bg-white hover:text-[#1c1b18] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white"
                                        >
                                          ← Prev
                                        </button>
                                        <span className="px-2 text-neutral-300">
                                          {safePage} / {totalPages}
                                        </span>
                                        <button
                                          type="button"
                                          disabled={safePage >= totalPages}
                                          onClick={() =>
                                            setPageByCat((prev) => ({
                                              ...prev,
                                              [category.id]: safePage + 1,
                                            }))
                                          }
                                          className="rounded-full border border-white/20 px-3.5 py-1.5 text-white transition-colors hover:bg-white hover:text-[#1c1b18] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white"
                                        >
                                          Next →
                                        </button>
                                      </div>
                                    )}
                                  </div>

                                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {pageItems.map((prod, idx) => {
                                      const detailUrl = buildProductDetailUrl({
                                        divisionId: category.id,
                                        partNumber: prod.partNumber,
                                        subCategory: prod.subCategory,
                                        name: prod.name,
                                      });
                                      return (
                                        <div
                                          key={`${prod.partNumber}-${prod.name}-${idx}`}
                                          className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-white text-[#0A1E33] transition-all duration-300 hover:-translate-y-1 hover:border-[#FBBF24] hover:shadow-xl"
                                        >
                                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F7FA]">
                                            <Link
                                              href={detailUrl}
                                              className="block h-full w-full"
                                            >
                                              {prod.imageUrl ? (
                                                /* eslint-disable-next-line @next/next/no-img-element */
                                                <img
                                                  src={prod.imageUrl}
                                                  alt={prod.name}
                                                  loading="lazy"
                                                  className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                                                />
                                              ) : (
                                                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FA] to-[#E2E8F0] p-4 text-center">
                                                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                                                    OEM Spec · No Photo
                                                  </span>
                                                  <span className="mt-2 line-clamp-1 font-mono text-sm font-semibold text-[#0A1E33]">
                                                    {prod.partNumber ||
                                                      prod.name}
                                                  </span>
                                                </div>
                                              )}
                                            </Link>
                                            {prod.brand && (
                                              <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#061527] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#FBBF24]">
                                                {prod.brand}
                                              </span>
                                            )}
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setCopiedPn(false);
                                                setSelectedProduct({
                                                  product: prod,
                                                  divisionId: category.id,
                                                  divisionLabel: `${category.index} · ${category.name} · ${prod.subCategory}`,
                                                });
                                              }}
                                              className="absolute right-2.5 top-2.5 rounded-full border border-[#0B3B68]/15 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0A1E33] shadow-sm transition hover:border-[#FBBF24] hover:bg-[#FBBF24]"
                                            >
                                              Quick View
                                            </button>
                                          </div>

                                          <div className="flex flex-1 flex-col justify-between p-4">
                                            <Link
                                              href={detailUrl}
                                              className="block"
                                            >
                                              <p className="font-mono text-[10px] text-neutral-400">
                                                P/N: {prod.partNumber || "OEM"}
                                              </p>
                                              <h5 className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-[#1c1b18] transition-colors group-hover:text-[#B45309]">
                                                {prod.name}
                                              </h5>
                                              {prod.description && (
                                                <p className="mt-1.5 line-clamp-2 text-xs text-neutral-500">
                                                  {prod.description}
                                                </p>
                                              )}
                                            </Link>

                                            <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3">
                                              <span className="font-mono text-[11px] font-medium text-neutral-700">
                                                {prod.price}
                                              </span>
                                              <div className="flex items-center gap-2.5">
                                                <Link
                                                  href={detailUrl}
                                                  className="text-xs font-medium text-[#B45309] underline-offset-4 hover:underline"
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
                                                  className="text-xs font-medium text-[#1c1b18] underline-offset-4 hover:underline"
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
                                </div>
                              );
                            })()}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* OEMs & Capabilities */}
          <section id="oems" className="py-16">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309]">
                  Supported OEMs
                </p>
                <h2
                  className="mt-2 text-3xl font-semibold tracking-tight text-[#0A1E33]"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  Global Manufacturers
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  Genuine, surplus-new, and tested spares sourced across leading
                  industrial automation, turbine, and hydraulic OEMs.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {OEM_BRANDS.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-full border border-[#0B3B68]/12 bg-white px-3.5 py-1 text-xs font-medium text-[#0A1E33] transition-colors hover:border-[#FBBF24]"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {CORE_SERVICES.map((service) => (
                  <div
                    key={service.title}
                    className="rounded-xl border border-[#0B3B68]/10 bg-white p-6 transition-colors hover:border-[#FBBF24]"
                  >
                    <h3 className="text-sm font-semibold text-[#0A1E33]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* RFQ Banner */}
          <section
            id="rfq"
            className="scroll-mt-24 rounded-2xl border border-[#FBBF24]/28 bg-gradient-to-br from-[#0D315C] via-[#061527] to-[#040E1A] p-8 text-[#F4F8FB] shadow-[0_24px_60px_rgba(6,21,36,0.2)] sm:p-12"
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FBBF24]">
                  Fast Procurement
                </p>
                <h2
                  className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                  style={{
                    fontFamily: "var(--font-display), system-ui, sans-serif",
                  }}
                >
                  Need a specific part number?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#CBD5E1]">
                  Share your part number, OEM brand, or division and our team
                  will respond with availability, lead time, and pricing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenQuote("Custom Part Number Inquiry")}
                className="shrink-0 rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#061527] shadow-[0_10px_28px_rgba(251,191,36,0.32)] transition-all hover:brightness-105"
              >
                Open Quote Form →
              </button>
            </div>
          </section>
        </div>
      </section>

      {/* 4. Product Quick-View Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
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
              className="absolute right-4 top-4 z-10 rounded-full border border-black/15 bg-white/90 px-3 py-1 text-xs font-medium text-[#1c1b18] hover:bg-[#1c1b18] hover:text-white"
            >
              ✕
            </button>

            <div className="relative flex aspect-square items-center justify-center bg-white p-6 md:col-span-5 md:aspect-auto">
              {selectedProduct.product.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selectedProduct.product.imageUrl}
                  alt={selectedProduct.product.name}
                  className="max-h-72 w-full object-contain"
                />
              ) : (
                <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center rounded-xl bg-[#eaede5] p-6 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                    OEM Part Specification
                  </span>
                  <span className="mt-2 font-mono text-lg font-semibold text-[#1c1b18]">
                    {selectedProduct.product.partNumber ||
                      selectedProduct.product.name}
                  </span>
                </div>
              )}
              {selectedProduct.product.brand && (
                <span className="absolute left-4 top-4 rounded-full bg-[#1c1b18] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#eaede5]">
                  {selectedProduct.product.brand}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                  {selectedProduct.divisionLabel}
                </p>

                <h3 className="font-editorial mt-2 text-3xl font-normal leading-tight text-[#1c1b18]">
                  {selectedProduct.product.name}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-[#1c1b18]">
                    P/N: {selectedProduct.product.partNumber || "OEM"}
                  </span>
                  <span className="rounded-full bg-[#1c1b18]/10 px-3 py-1 text-[#1c1b18]">
                    {selectedProduct.product.stockStatus}
                  </span>
                  <span className="font-semibold text-[#1c1b18]">
                    {selectedProduct.product.price}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-neutral-600">
                  {selectedProduct.product.description ||
                    "Genuine industrial component sourced and quality-verified by Modus Machineering."}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-black/10 pt-5">
                <Link
                  href={buildProductDetailUrl({
                    divisionId: selectedProduct.divisionId,
                    partNumber: selectedProduct.product.partNumber,
                    subCategory: selectedProduct.product.subCategory,
                    name: selectedProduct.product.name,
                  })}
                  className="rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FBBF24] to-[#F59E0B] px-6 py-3 text-xs font-semibold text-[#061527] shadow-[0_6px_18px_rgba(251,191,36,0.28)] transition hover:brightness-105"
                >
                  View Full Details →
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const label = `${selectedProduct.product.name} (P/N: ${selectedProduct.product.partNumber})`;
                    setSelectedProduct(null);
                    handleOpenQuote(label);
                  }}
                  className="rounded-full bg-[#061527] px-6 py-3 text-xs font-semibold text-[#FBBF24] transition-colors hover:bg-[#0D315C]"
                >
                  Request Quote →
                </button>
                {selectedProduct.product.partNumber && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        selectedProduct.product.partNumber
                      );
                      setCopiedPn(true);
                    }}
                    className="rounded-full border border-black/20 bg-white px-5 py-3 font-mono text-xs text-[#1c1b18] transition-colors hover:border-[#1c1b18]"
                  >
                    {copiedPn ? "Copied P/N ✓" : "Copy Part Number"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Slide-Over Quote Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="animate-stage-in flex h-full w-full max-w-md flex-col justify-between bg-[#F4F7FA] p-8 text-[#0A1E33] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Request for Quote
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full border border-black/15 px-3 py-1 text-xs font-medium hover:bg-black hover:text-white"
                >
                  Close ✕
                </button>
              </div>

              <h3 className="font-editorial mt-6 text-4xl font-normal text-[#1c1b18]">
                Part Inquiry
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                Tell us what you need from this category and we will source it.
              </p>

              {rfqSubmitted ? (
                <div className="mt-8 rounded-xl border border-black/10 bg-white p-6">
                  <p className="text-sm font-medium text-[#1c1b18]">
                    Inquiry prepared for{" "}
                    <span className="font-mono">{rfqProduct}</span>
                  </p>
                  <p className="mt-2 text-sm text-neutral-600">
                    Thank you{rfqName ? `, ${rfqName}` : ""}. Connect this form
                    to your email or backend endpoint when ready.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRfqSubmitted(false)}
                    className="mt-4 rounded-full bg-[#1c1b18] px-4 py-2 text-xs font-medium text-[#eaede5]"
                  >
                    New Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitRfq} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Category / Part Number
                    </label>
                    <input
                      type="text"
                      value={rfqProduct}
                      onChange={(e) => setRfqProduct(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#1c1b18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={rfqName}
                      onChange={(e) => setRfqName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#1c1b18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={rfqEmail}
                      onChange={(e) => setRfqEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#1c1b18] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Part Numbers &amp; Quantity
                    </label>
                    <textarea
                      rows={4}
                      value={rfqNotes}
                      onChange={(e) => setRfqNotes(e.target.value)}
                      placeholder="Paste part numbers, quantity, and delivery country..."
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm focus:border-[#1c1b18] focus:outline-none"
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

            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Modus Machineering · Global MRO Sourcing
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
