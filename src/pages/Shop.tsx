import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import ProductModal from "../components/ProductModal";
import ProductFilter, { type FilterState } from "../components/ProductFilter";
import PageHero from "../components/PageHero";
import { products, type ProductWithArt } from "../data/products";
import type { Category } from "../types";

const PAGE_SIZE = 8;
const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Customer Rating" },
];

const priceBounds: [number, number] = [
  Math.min(...products.map((p) => p.price)),
  Math.max(...products.map((p) => p.price)),
];

const defaultFilters: FilterState = {
  categories: [],
  skinTypes: [],
  minPrice: priceBounds[0],
  maxPrice: priceBounds[1],
  minRating: 0,
};

interface ShopPageProps {
  categoryLock?: Category;
  title?: string;
  description?: string;
}

export default function Shop({ categoryLock, title, description }: ShopPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(
    categoryLock ? { ...defaultFilters, categories: [categoryLock] } : defaultFilters
  );
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState<ProductWithArt | null>(null);

  useEffect(() => {
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(t);
  }, [categoryLock]);

  useEffect(() => {
    const urlQuery = searchParams.get("q");
    if (urlQuery !== null) setQuery(urlQuery);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.skinTypes.length && !filters.skinTypes.some((t) => p.skinTypes.includes(t))) return false;
      if (p.price > filters.maxPrice) return false;
      if (p.rating < filters.minRating) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.subCategory.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        list = [...list].sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
    }
    return list;
  }, [filters, sort, query]);

  const visibleProducts = filtered.slice(0, visibleCount);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
    setVisibleCount(PAGE_SIZE);
  };

  const clearFilters = () => setFilters(categoryLock ? { ...defaultFilters, categories: [categoryLock] } : defaultFilters);

  return (
    <div>
      <PageHero
        eyebrow="LUMORA Collection"
        title={title ?? "Shop All Products"}
        description={description ?? "Discover skincare, makeup, and haircare essentials made for your everyday glow."}
      />

      <div className="container-px mx-auto max-w-7xl py-12">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={handleSearchSubmit} className="flex w-full max-w-md items-center gap-2 rounded-full border border-beige-200 bg-surface px-4 py-2.5">
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-ivory/55" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <label htmlFor="shop-search" className="sr-only">Search products</label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full border-none bg-transparent text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
            />
          </form>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full border border-beige-200 bg-surface px-4 py-2.5 text-sm font-medium text-ivory lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
              </svg>
              Filters
            </button>
            <label htmlFor="sort" className="sr-only">Sort products</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-beige-200 bg-surface px-4 py-2.5 text-sm font-medium text-ivory focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mb-6 text-sm text-ivory/55">{filtered.length} products found</p>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <ProductFilter filters={filters} onChange={setFilters} onClear={clearFilters} priceBounds={priceBounds} />
          </aside>

          <div>
            <ProductGrid products={visibleProducts} loading={loading} onQuickView={setQuickView} />

            {!loading && visibleCount < filtered.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="rounded-full border-2 border-ivory/25 px-8 py-3 text-sm font-semibold text-ivory transition hover:border-rosegold hover:text-rosegold"
                >
                  Load More
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div className={`fixed inset-0 z-[80] lg:hidden ${filtersOpen ? "" : "pointer-events-none"}`} aria-hidden={!filtersOpen}>
        <div
          className={`absolute inset-0 bg-charcoal/40 transition-opacity duration-300 ${filtersOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setFiltersOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-onyx p-6 shadow-lift transition-transform duration-300 ${
            filtersOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            onClick={() => setFiltersOpen(false)}
            aria-label="Close filters"
            className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ivory"
          >
            ✕
          </button>
          <ProductFilter filters={filters} onChange={setFilters} onClear={clearFilters} priceBounds={priceBounds} />
          <button
            type="button"
            onClick={() => setFiltersOpen(false)}
            className="mt-8 w-full rounded-full bg-charcoal py-3 text-sm font-semibold text-white"
          >
            Show {filtered.length} results
          </button>
        </div>
      </div>

      <ProductModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
