import { Link, Navigate } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { formatPKR } from "../components/ProductCard";
import ProductPhoto from "../components/ProductPhoto";
import type { Order } from "../types";

export default function OrderConfirmation() {
  const [order] = useLocalStorage<Order | null>("lumora_last_order", null);

  if (!order) {
    return <Navigate to="/shop" replace />;
  }

  return (
    <div className="container-px mx-auto max-w-3xl py-16">
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="mt-6 font-serif text-3xl font-bold text-ivory sm:text-4xl">Order Confirmed!</h1>
        <p className="mt-2 text-ivory/55">Thank you, {order.address.fullName.split(" ")[0]}. Your order has been placed successfully.</p>
        <p className="mt-4 inline-block rounded-full bg-blush-100 px-5 py-2 text-sm font-semibold text-rosegold">
          Order #{order.orderNumber}
        </p>
      </div>

      <div className="mt-10 rounded-3xl bg-surface p-6 shadow-soft sm:p-8">
        <h2 className="font-serif text-xl font-semibold text-ivory">Order Details</h2>
        <div className="mt-5 divide-y divide-beige-100">
          {order.items.map(({ product, quantity }) => (
            <div key={product.id} className="flex items-center gap-4 py-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <ProductPhoto src={product.image} alt={product.name} shape={product.art} tone={product.tone} className="rounded-xl" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-ivory">{product.name}</p>
                <p className="text-xs text-ivory/55">Qty: {quantity}</p>
              </div>
              <p className="font-semibold text-ivory">{formatPKR(product.price * quantity)}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-2 border-t border-beige-100 pt-5 text-sm">
          <div className="flex justify-between text-ivory/80"><span>Subtotal</span><span>{formatPKR(order.subtotal)}</span></div>
          {order.discount > 0 && <div className="flex justify-between text-emerald-400"><span>Discount</span><span>-{formatPKR(order.discount)}</span></div>}
          <div className="flex justify-between text-ivory/80"><span>Delivery</span><span>{formatPKR(order.delivery)}</span></div>
          <div className="flex justify-between border-t border-beige-100 pt-3 text-base font-bold text-ivory"><span>Total Paid</span><span>{formatPKR(order.total)}</span></div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-3xl bg-beige-50 p-6">
          <h3 className="font-serif text-lg font-semibold text-ivory">Delivery Information</h3>
          <p className="mt-2 text-sm leading-relaxed text-ivory/80">
            {order.address.fullName}<br />
            {order.address.address}, {order.address.city}<br />
            {order.address.province}, {order.address.postalCode}<br />
            {order.address.phone}
          </p>
          <p className="mt-3 text-sm font-medium text-ivory">{order.deliveryMethod}</p>
          <p className="text-sm text-ivory/55">Payment: {order.paymentMethod}</p>
        </div>
        <div className="rounded-3xl bg-blush-50 p-6">
          <h3 className="font-serif text-lg font-semibold text-ivory">Estimated Delivery</h3>
          <p className="mt-2 text-sm text-ivory/80">
            Your order will arrive within 2-5 business days. You'll receive updates via email and SMS as
            your order is processed and dispatched.
          </p>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link to="/shop" className="inline-block rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
