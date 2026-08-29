import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import type { ProductWithArt } from "../data/products";
import ProductPhoto from "./ProductPhoto";
import RatingStars from "./RatingStars";
import { formatPKR } from "./ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

interface ProductModalProps {
  product: ProductWithArt | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    if (product) {
      closeRef.current?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      return () => {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-charcoal/50 backdrop-blur-sm animate-fadeIn sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-lift sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-beige-50 text-ivory/80 hover:bg-beige-100"
        >
          ✕
        </button>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-2xl">
            <ProductPhoto src={product.image} alt={product.name} shape={product.art} tone={product.tone} />
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-wide text-ivory/55">{product.subCategory}</p>
            <h2 className="font-serif text-2xl font-bold text-ivory">{product.name}</h2>
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-bold text-ivory">{formatPKR(product.price)}</span>
              {product.oldPrice && (
                <span className="text-ivory/55 line-through">{formatPKR(product.oldPrice)}</span>
              )}
            </div>
            <p className="text-sm text-ivory/80">{product.shortDescription}</p>

            <div className="mt-2 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => addToCart(product.id, 1)}
                className="w-full rounded-full bg-charcoal py-3 text-sm font-semibold text-white transition hover:bg-rosegold"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="w-full rounded-full border border-beige-200 py-3 text-sm font-semibold text-ivory transition hover:bg-blush-50"
              >
                {isWishlisted(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
              </button>
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="text-center text-sm font-medium text-rosegold hover:underline"
              >
                View full details →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
