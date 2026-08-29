import { Link } from "react-router-dom";
import type { ProductWithArt } from "../data/products";
import ProductPhoto from "./ProductPhoto";
import QuantitySelector from "./QuantitySelector";
import { formatPKR } from "./ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

interface CartItemProps {
  product: ProductWithArt;
  quantity: number;
}

export default function CartItem({ product, quantity }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { toggleWishlist } = useWishlist();

  return (
    <div className="flex gap-4 border-b border-beige-100 py-5 last:border-none">
      <Link to={`/product/${product.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28">
        <ProductPhoto src={product.image} alt={product.name} shape={product.art} tone={product.tone} className="rounded-xl" />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-2">
        <div className="flex justify-between gap-3">
          <div>
            <Link to={`/product/${product.id}`} className="font-serif text-base font-semibold text-ivory hover:text-rosegold sm:text-lg">
              {product.name}
            </Link>
            <p className="text-xs text-ivory/55">{product.subCategory}</p>
          </div>
          <p className="whitespace-nowrap font-semibold text-ivory">{formatPKR(product.price * quantity)}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <QuantitySelector quantity={quantity} onChange={(q) => updateQuantity(product.id, q)} label={product.name} />
          <div className="flex items-center gap-4 text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                toggleWishlist(product.id);
              }}
              className="text-ivory/80 hover:text-rosegold"
            >
              Move to wishlist
            </button>
            <button
              type="button"
              onClick={() => removeFromCart(product.id)}
              className="text-ivory/80 hover:text-red-500"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
