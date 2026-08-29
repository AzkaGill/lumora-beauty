import type { ProductWithArt } from "../data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: ProductWithArt[];
  loading?: boolean;
  onQuickView?: (product: ProductWithArt) => void;
  emptyTitle?: string;
  emptyMessage?: string;
}

function SkeletonCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-surface shadow-soft">
      <div className="skeleton aspect-square" />
      <div className="flex flex-col gap-2 p-4">
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton h-5 w-4/5 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-8 w-full rounded-full mt-2" />
      </div>
    </div>
  );
}

export default function ProductGrid({
  products,
  loading,
  onQuickView,
  emptyTitle = "No products found",
  emptyMessage = "Try adjusting your filters or search to find what you're looking for.",
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-beige-200 bg-surface/60 px-6 py-16 text-center">
        <svg viewBox="0 0 24 24" className="mb-4 h-12 w-12 text-blush-300" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <h3 className="font-serif text-xl font-semibold text-ivory">{emptyTitle}</h3>
        <p className="mt-2 max-w-sm text-sm text-ivory/55">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
}
