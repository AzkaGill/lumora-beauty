import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProductById } from "../data/products";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import CartItem from "../components/CartItem";
import ProductArt from "../components/ProductArt";
import { formatPKR } from "../components/ProductCard";

const VALID_CODES: Record<string, number> = { GLOW10: 0.1, LUMORA20: 0.2 };
const DELIVERY_FLAT = 200;
const FREE_DELIVERY_THRESHOLD = 3000;

export default function Cart() {
  const { lines, subtotal } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [codeError, setCodeError] = useState("");

  const cartProducts = useMemo(
    () =>
      lines
        .map((l) => ({ product: getProductById(l.productId), quantity: l.quantity }))
        .filter((l): l is { product: NonNullable<ReturnType<typeof getProductById>>; quantity: number } => !!l.product),
    [lines]
  );

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_FLAT;
  const discountRate = appliedCode ? VALID_CODES[appliedCode] : 0;
  const discount = Math.round(subtotal * discountRate);
  const total = subtotal - discount + delivery;

  const applyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setCodeError("Enter a discount code.");
      return;
    }
    if (VALID_CODES[normalized]) {
      setAppliedCode(normalized);
      setCodeError("");
      showToast(`Code ${normalized} applied`, "success");
    } else {
      setCodeError("This discount code is not valid.");
      setAppliedCode(null);
    }
  };

  if (cartProducts.length === 0) {
    return (
      <div className="container-px mx-auto max-w-3xl py-20 text-center">
        <div className="mx-auto mb-6 h-40 w-40 overflow-hidden rounded-full">
          <ProductArt shape="jar" tone="beige" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-ivory">Your cart is empty</h1>
        <p className="mt-3 text-ivory/55">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/shop" className="mt-7 inline-block rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto max-w-6xl py-12">
      <h1 className="mb-8 font-serif text-3xl font-bold text-ivory sm:text-4xl">Shopping Cart</h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div className="rounded-3xl bg-surface p-5 shadow-soft sm:p-6">
          {cartProducts.map(({ product, quantity }) => (
            <CartItem key={product.id} product={product} quantity={quantity} />
          ))}
          <Link to="/shop" className="mt-4 inline-block text-sm font-semibold text-rosegold hover:underline">
            ← Continue Shopping
          </Link>
        </div>

        <div className="h-fit rounded-3xl bg-beige-50 p-6">
          <h2 className="font-serif text-xl font-semibold text-ivory">Order Summary</h2>

          <form onSubmit={applyCode} className="mt-5">
            <label htmlFor="discount-code" className="mb-1.5 block text-sm font-medium text-ivory">Discount Code</label>
            <div className="flex gap-2">
              <input
                id="discount-code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Try GLOW10"
                className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-2.5 text-sm focus:outline-none"
              />
              <button type="submit" className="shrink-0 rounded-xl bg-charcoal px-4 py-2.5 text-xs font-semibold text-white">
                Apply
              </button>
            </div>
            {codeError && <p className="mt-1.5 text-xs text-red-400" role="alert">{codeError}</p>}
            {appliedCode && !codeError && <p className="mt-1.5 text-xs text-emerald-400">Code {appliedCode} applied ✓</p>}
          </form>

          <div className="mt-6 space-y-2.5 border-t border-beige-200 pt-5 text-sm">
            <div className="flex justify-between text-ivory/80">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Discount</span>
                <span>-{formatPKR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ivory/80">
              <span>Delivery</span>
              <span>{delivery === 0 ? "Free" : formatPKR(delivery)}</span>
            </div>
            <div className="flex justify-between border-t border-beige-200 pt-3 text-base font-bold text-ivory">
              <span>Total</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/checkout")}
            className="mt-6 w-full rounded-full bg-charcoal py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
