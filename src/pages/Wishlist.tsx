import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { getProductById } from "../data/products";
import ProductGrid from "../components/ProductGrid";
import ProductArt from "../components/ProductArt";

export default function Wishlist() {
  const { ids } = useWishlist();
  const products = ids.map(getProductById).filter((p): p is NonNullable<typeof p> => !!p);

  if (products.length === 0) {
    return (
      <div className="container-px mx-auto max-w-3xl py-20 text-center">
        <div className="mx-auto mb-6 h-40 w-40 overflow-hidden rounded-full">
          <ProductArt shape="compact" tone="rosegold" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-ivory">Your wishlist is empty</h1>
        <p className="mt-3 text-ivory/55">Save the products you love here for later.</p>
        <Link to="/shop" className="mt-7 inline-block rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <h1 className="mb-8 font-serif text-3xl font-bold text-ivory sm:text-4xl">My Wishlist</h1>
      <ProductGrid products={products} />
    </div>
  );
}
