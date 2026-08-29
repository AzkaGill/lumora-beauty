import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProductById } from "../data/products";
import { formatPKR } from "../components/ProductCard";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Order } from "../types";

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  deliveryMethod: string;
  paymentMethod: string;
}

const PROVINCES = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Gilgit-Baltistan", "Islamabad Capital Territory"];
const DELIVERY_METHODS = [
  { id: "standard", label: "Standard Delivery (2-5 days)", cost: 200 },
  { id: "express", label: "Express Delivery (1-2 days)", cost: 450 },
];
const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery" },
  { id: "bank", label: "Bank Transfer" },
  { id: "jazzcash", label: "JazzCash" },
  { id: "easypaisa", label: "Easypaisa" },
];

const initialForm: CheckoutForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  province: "",
  postalCode: "",
  deliveryMethod: "standard",
  paymentMethod: "cod",
};

export default function Checkout() {
  const { lines, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [, setLastOrder] = useLocalStorage<Order | null>("lumora_last_order", null);
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [discountCode, setDiscountCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const cartProducts = useMemo(
    () =>
      lines
        .map((l) => ({ product: getProductById(l.productId), quantity: l.quantity }))
        .filter((l): l is { product: NonNullable<ReturnType<typeof getProductById>>; quantity: number } => !!l.product),
    [lines]
  );

  const delivery = DELIVERY_METHODS.find((d) => d.id === form.deliveryMethod)?.cost ?? 200;
  const discount = discountCode.trim().toUpperCase() === "GLOW10" ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + (subtotal > 0 ? delivery : 0);

  if (cartProducts.length === 0) {
    return (
      <div className="container-px mx-auto max-w-2xl py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-ivory">Nothing to check out</h1>
        <p className="mt-3 text-ivory/55">Your cart is empty. Add some products before checking out.</p>
        <button onClick={() => navigate("/shop")} className="mt-6 rounded-full bg-charcoal px-8 py-3 text-sm font-semibold text-white">
          Go to Shop
        </button>
      </div>
    );
  }

  const validate = () => {
    const e: Partial<Record<keyof CheckoutForm, string>> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    else if (!/^[\d+\s-]{7,15}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    if (!form.address.trim()) e.address = "Delivery address is required.";
    if (!form.city.trim()) e.city = "City is required.";
    if (!form.province) e.province = "Please select a province.";
    if (!form.postalCode.trim()) e.postalCode = "Postal code is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const field = (name: keyof CheckoutForm) => ({
    id: `checkout-${name}`,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [name]: e.target.value })),
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `checkout-${name}-error` : undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    window.setTimeout(() => {
      const order: Order = {
        orderNumber: `LB${Date.now().toString().slice(-8)}`,
        items: cartProducts,
        subtotal,
        delivery: subtotal > 0 ? delivery : 0,
        discount,
        total,
        address: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          province: form.province,
          postalCode: form.postalCode,
        },
        paymentMethod: PAYMENT_METHODS.find((p) => p.id === form.paymentMethod)?.label ?? "Cash on Delivery",
        deliveryMethod: DELIVERY_METHODS.find((d) => d.id === form.deliveryMethod)?.label ?? "Standard Delivery",
        placedAt: new Date().toISOString(),
      };
      setLastOrder(order);
      clearCart();
      setSubmitting(false);
      navigate("/order-confirmation");
    }, 900);
  };

  return (
    <div className="container-px mx-auto max-w-6xl py-12">
      <h1 className="mb-8 font-serif text-3xl font-bold text-ivory sm:text-4xl">Checkout</h1>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <section className="rounded-3xl bg-surface p-6 shadow-soft sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-ivory">Contact Information</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="checkout-fullName" className="mb-1.5 block text-sm font-medium text-ivory">Full Name</label>
                <input {...field("fullName")} type="text" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.fullName && <p id="checkout-fullName-error" className="mt-1 text-xs text-red-400" role="alert">{errors.fullName}</p>}
              </div>
              <div>
                <label htmlFor="checkout-email" className="mb-1.5 block text-sm font-medium text-ivory">Email</label>
                <input {...field("email")} type="email" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.email && <p id="checkout-email-error" className="mt-1 text-xs text-red-400" role="alert">{errors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="checkout-phone" className="mb-1.5 block text-sm font-medium text-ivory">Phone Number</label>
                <input {...field("phone")} type="tel" placeholder="03xx-xxxxxxx" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.phone && <p id="checkout-phone-error" className="mt-1 text-xs text-red-400" role="alert">{errors.phone}</p>}
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-surface p-6 shadow-soft sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-ivory">Delivery Address</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="checkout-address" className="mb-1.5 block text-sm font-medium text-ivory">Complete Address</label>
                <input {...field("address")} type="text" placeholder="House #, Street, Area" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.address && <p id="checkout-address-error" className="mt-1 text-xs text-red-400" role="alert">{errors.address}</p>}
              </div>
              <div>
                <label htmlFor="checkout-city" className="mb-1.5 block text-sm font-medium text-ivory">City</label>
                <input {...field("city")} type="text" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.city && <p id="checkout-city-error" className="mt-1 text-xs text-red-400" role="alert">{errors.city}</p>}
              </div>
              <div>
                <label htmlFor="checkout-province" className="mb-1.5 block text-sm font-medium text-ivory">Province</label>
                <select
                  id="checkout-province"
                  value={form.province}
                  onChange={(e) => setForm((f) => ({ ...f, province: e.target.value }))}
                  aria-invalid={!!errors.province}
                  className="w-full rounded-xl border border-beige-200 bg-surface text-ivory px-4 py-3 text-sm focus:outline-none"
                >
                  <option value="">Select province</option>
                  {PROVINCES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {errors.province && <p className="mt-1 text-xs text-red-400" role="alert">{errors.province}</p>}
              </div>
              <div>
                <label htmlFor="checkout-postalCode" className="mb-1.5 block text-sm font-medium text-ivory">Postal Code</label>
                <input {...field("postalCode")} type="text" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.postalCode && <p id="checkout-postalCode-error" className="mt-1 text-xs text-red-400" role="alert">{errors.postalCode}</p>}
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-surface p-6 shadow-soft sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-ivory">Delivery Method</h2>
            <div className="mt-4 space-y-3">
              {DELIVERY_METHODS.map((d) => (
                <label key={d.id} className="flex cursor-pointer items-center justify-between rounded-xl border border-beige-200 px-4 py-3.5 text-sm has-[:checked]:border-rosegold has-[:checked]:bg-blush-50">
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={form.deliveryMethod === d.id}
                      onChange={() => setForm((f) => ({ ...f, deliveryMethod: d.id }))}
                      className="h-4 w-4 accent-rosegold text-rosegold focus:ring-rosegold"
                    />
                    {d.label}
                  </span>
                  <span className="font-semibold text-ivory">{formatPKR(d.cost)}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-surface p-6 shadow-soft sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-ivory">Payment Method</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((p) => (
                <label key={p.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-beige-200 px-4 py-3.5 text-sm has-[:checked]:border-rosegold has-[:checked]:bg-blush-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === p.id}
                    onChange={() => setForm((f) => ({ ...f, paymentMethod: p.id }))}
                    className="h-4 w-4 accent-rosegold text-rosegold focus:ring-rosegold"
                  />
                  {p.label}
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-ivory/55">This is a demo checkout. No real payments are processed.</p>
          </section>
        </div>

        {/* Order summary */}
        <div className="h-fit rounded-3xl bg-beige-50 p-6">
          <h2 className="font-serif text-xl font-semibold text-ivory">Order Summary</h2>
          <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
            {cartProducts.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm">
                <span className="text-ivory/80">{product.name} × {quantity}</span>
                <span className="font-medium text-ivory">{formatPKR(product.price * quantity)}</span>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <label htmlFor="checkout-discount" className="mb-1.5 block text-sm font-medium text-ivory">Discount Code</label>
            <input
              id="checkout-discount"
              type="text"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              placeholder="Try GLOW10"
              className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div className="mt-5 space-y-2.5 border-t border-beige-200 pt-5 text-sm">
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
              <span>{formatPKR(delivery)}</span>
            </div>
            <div className="flex justify-between border-t border-beige-200 pt-3 text-base font-bold text-ivory">
              <span>Total</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-full bg-charcoal py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold disabled:opacity-60"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}
