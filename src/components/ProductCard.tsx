import { Link } from "react-router-dom";
import { useState } from "react";
import type { ProductWithArt } from "../data/products";
import ProductPhoto from "./ProductPhoto";
import RatingStars from "./RatingStars";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

interface ProductCardProps {
  product: ProductWithArt;
  onQuickView?: (product: ProductWithArt) => void;
}

function formatPKR(amount: number) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const handleAdd = () => {
    addToCart(product.id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-square overflow-hidden">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
            <ProductPhoto src={product.image} alt={product.name} shape={product.art} tone={product.tone} className="rounded-none" />
          </div>
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-rosegold px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-charcoal px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
              New
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 shadow-sm transition hover:bg-surface"
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-5 w-5 transition-colors ${wishlisted ? "fill-rosegold text-rosegold" : "fill-none text-ivory/80"}`}
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 20.5s-7.5-4.6-10-9.3C.6 7.8 2.4 4.5 6 4c2.1-.3 4 .8 6 3 2-2.2 3.9-3.3 6-3 3.6.5 5.4 3.8 4 7.2-2.5 4.7-10 9.3-10 9.3z" />
          </svg>
        </button>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute inset-x-3 bottom-3 translate-y-12 rounded-full bg-charcoal/90 py-2 text-xs font-semibold uppercase tracking-wide text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            Quick View
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[11px] uppercase tracking-wide text-ivory/55">{product.subCategory}</p>
        <Link to={`/product/${product.id}`} className="font-serif text-lg font-semibold leading-snug text-ivory hover:text-rosegold">
          {product.name}
        </Link>
        <p className="line-clamp-2 text-sm text-ivory/55">{product.shortDescription}</p>
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />

        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-serif text-lg font-bold text-ivory">{formatPKR(product.price)}</span>
          {product.oldPrice && (
            <span className="text-sm text-ivory/55 line-through">{formatPKR(product.oldPrice)}</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-2 w-full rounded-full py-2.5 text-sm font-semibold transition-all duration-300 ${
            justAdded
              ? "bg-emerald-600 text-white"
              : "bg-charcoal text-white hover:bg-rosegold"
          }`}
        >
          {justAdded ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export { formatPKR };
