import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById, getRelatedProducts, getReviewsForProduct } from "../data/products";
import ProductPhoto from "../components/ProductPhoto";
import RatingStars from "../components/RatingStars";
import QuantitySelector from "../components/QuantitySelector";
import ProductGrid from "../components/ProductGrid";
import Avatar from "../components/Avatar";
import { formatPKR } from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const TABS = ["Description", "Ingredients", "How to Use", "Reviews"] as const;

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = id ? getProductById(id) : undefined;
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Description");

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setQuantity(1);
    setTab("Description");
  }, [id]);

  if (!product) {
    return (
      <div className="container-px mx-auto max-w-3xl py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-ivory">Product not found</h1>
        <p className="mt-3 text-ivory/55">The product you're looking for may have been removed.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white">
          Back to Shop
        </Link>
      </div>
    );
  }

  const reviews = getReviewsForProduct(product.id);
  const related = getRelatedProducts(product);
  const wishlisted = isWishlisted(product.id);
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  const handleBuyNow = () => {
    addToCart(product.id, quantity);
    navigate("/checkout");
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-10 sm:py-14">
      <nav className="mb-6 text-xs text-ivory/55" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-rosegold">Home</Link> /{" "}
        <Link to="/shop" className="hover:text-rosegold">Shop</Link> /{" "}
        <span className="text-ivory">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="aspect-square overflow-hidden rounded-3xl shadow-soft">
            <ProductPhoto src={product.image} alt={product.name} shape={product.art} tone={product.tone} className="rounded-3xl" />
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs uppercase tracking-wide text-ivory/55">{product.category} · {product.subCategory}</p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-ivory sm:text-4xl">{product.name}</h1>
          <div className="mt-3">
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-serif text-3xl font-bold text-ivory">{formatPKR(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-lg text-ivory/55 line-through">{formatPKR(product.oldPrice)}</span>
                <span className="rounded-full bg-rosegold px-2.5 py-1 text-xs font-semibold text-white">-{discount}%</span>
              </>
            )}
          </div>

          <p className="mt-5 text-ivory/80">{product.shortDescription}</p>

          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-ivory">Suitable for:</p>
            <div className="flex flex-wrap gap-2">
              {product.skinTypes.map((t) => (
                <span key={t} className="rounded-full bg-beige-100 px-3 py-1 text-xs font-medium text-ivory/80">
                  {t} Skin
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <QuantitySelector quantity={quantity} onChange={setQuantity} max={product.stock} label={product.name} />
            <span className="text-sm text-ivory/55">{product.stock} in stock</span>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => addToCart(product.id, quantity)}
              className="flex-1 rounded-full bg-charcoal py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 rounded-full bg-rosegold py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold-dark"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={wishlisted}
              className="flex items-center justify-center gap-2 rounded-full border border-beige-200 px-5 py-3.5 text-sm font-semibold text-ivory transition hover:bg-blush-50"
            >
              <svg viewBox="0 0 24 24" className={`h-4 w-4 ${wishlisted ? "fill-rosegold text-rosegold" : "fill-none text-ivory"}`} stroke="currentColor" strokeWidth="1.8">
                <path d="M12 20.5s-7.5-4.6-10-9.3C.6 7.8 2.4 4.5 6 4c2.1-.3 4 .8 6 3 2-2.2 3.9-3.3 6-3 3.6.5 5.4 3.8 4 7.2-2.5 4.7-10 9.3-10 9.3z" />
              </svg>
              Wishlist
            </button>
          </div>

          <div className="mt-7 space-y-2.5 rounded-2xl bg-beige-50 p-5 text-sm text-ivory/80">
            <p className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-rosegold" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /></svg>
              Estimated delivery: 2-5 business days nationwide
            </p>
            <p className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-rosegold" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Cash on Delivery available across Pakistan
            </p>
            <p className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-rosegold" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12a9 9 0 11-3-6.7" strokeLinecap="round" /><path d="M21 4v5h-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              7-day easy returns on unopened products
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <div className="flex gap-2 overflow-x-auto border-b border-beige-100 pb-px" role="tablist">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                tab === t ? "border-rosegold text-rosegold" : "border-transparent text-ivory/55 hover:text-ivory"
              }`}
            >
              {t === "Reviews" ? `Reviews (${reviews.length})` : t}
            </button>
          ))}
        </div>

        <div className="py-8" role="tabpanel">
          {tab === "Description" && <p className="max-w-3xl leading-relaxed text-ivory/80">{product.description}</p>}
          {tab === "Ingredients" && <p className="max-w-3xl leading-relaxed text-ivory/80">{product.ingredients}</p>}
          {tab === "How to Use" && <p className="max-w-3xl leading-relaxed text-ivory/80">{product.howToUse}</p>}
          {tab === "Reviews" && (
            <div className="space-y-6">
              {reviews.length === 0 ? (
                <p className="text-ivory/55">No reviews yet for this product.</p>
              ) : (
                reviews.map((r) => (
                  <div key={r.id} className="flex gap-4 border-b border-beige-100 pb-6 last:border-none">
                    <Avatar initials={r.avatar} />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-ivory">{r.name}</p>
                        <span className="text-xs text-ivory/55">
                          {new Date(r.date).toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })}
                        </span>
                      </div>
                      <RatingStars rating={r.rating} />
                      <p className="mt-2 text-sm text-ivory/80">{r.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-8 font-serif text-2xl font-bold text-ivory sm:text-3xl">You May Also Like</h2>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
