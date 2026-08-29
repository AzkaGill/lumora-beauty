import { useState } from "react";
import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import ProductModal from "../components/ProductModal";
import ProductPhoto from "../components/ProductPhoto";
import { photoForShape } from "../data/productImages";
import NewsletterForm from "../components/NewsletterForm";
import TestimonialCard from "../components/TestimonialCard";
import { products, homeTestimonials } from "../data/products";
import type { ProductWithArt } from "../data/products";
import type { ArtShape } from "../components/ProductArt";

const categoryCards: { name: string; to: string; art: ArtShape; tone: "blush" | "beige" | "rosegold" | "sage" }[] = [
  { name: "Skincare", to: "/skincare", art: "dropper", tone: "blush" },
  { name: "Makeup", to: "/makeup", art: "lipstick", tone: "rosegold" },
  { name: "Haircare", to: "/haircare", art: "jar", tone: "beige" },
  { name: "Best Sellers", to: "/shop", art: "sunscreen", tone: "sage" },
];

const benefits = [
  {
    title: "Dermatologically Tested",
    text: "Every formula is tested to be gentle on all skin types.",
    icon: (
      <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" />
    ),
  },
  {
    title: "Cruelty-Free",
    text: "We never test on animals, at any stage of production.",
    icon: <path d="M12 21s-7-4.35-9.5-8.8C.7 8.7 2.6 5 6.5 4.4 8.9 4 11 5.3 12 7c1-1.7 3.1-3 5.5-2.6 3.9.6 5.8 4.3 4 7.8C19 16.65 12 21 12 21z" />,
  },
  {
    title: "Skin-Loving Ingredients",
    text: "Thoughtfully sourced actives, free from harsh chemicals.",
    icon: <path d="M12 2c3 3 6 6.5 6 10.5A6 6 0 016 12.5C6 8.5 9 5 12 2z" />,
  },
  {
    title: "Secure & Fast Delivery",
    text: "Reliable nationwide delivery with cash on delivery available.",
    icon: <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM6.5 20a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM17.5 20a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z" />,
  },
];

const instaTiles: { tone: "blush" | "beige" | "rosegold" | "sage"; art: ArtShape }[] = [
  { tone: "blush", art: "dropper" },
  { tone: "rosegold", art: "lipstick" },
  { tone: "beige", art: "jar" },
  { tone: "sage", art: "mist" },
  { tone: "blush", art: "compact" },
  { tone: "beige", art: "sunscreen" },
];

export default function Home() {
  const [quickView, setQuickView] = useState<ProductWithArt | null>(null);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blush-100 via-blush-50 to-onyx">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="animate-fadeInUp text-center lg:text-left">
            <span className="inline-block rounded-full bg-surface/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rosegold">
              Pakistan's Premium Beauty Edit
            </span>
            <h1 className="mt-5 text-balance font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl lg:text-6xl">
              Reveal Your Natural Glow
            </h1>
            <p className="mx-auto mt-5 max-w-md text-balance text-ivory/80 lg:mx-0">
              Simple, effective, and gentle beauty essentials made for your everyday glow.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to="/skincare"
                className="rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-rosegold"
              >
                Shop Skincare
              </Link>
              <Link
                to="/beauty-quiz"
                className="rounded-full border-2 border-ivory/25 px-8 py-3.5 text-sm font-semibold text-ivory transition hover:border-rosegold hover:text-rosegold"
              >
                Take Beauty Quiz
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md animate-fadeIn">
            <div className="absolute -inset-4 rounded-full bg-blush-200/50 blur-3xl" aria-hidden="true" />
            <div className="relative aspect-square overflow-hidden rounded-[2.5rem] shadow-lift">
              <ProductPhoto src={photoForShape("dropper")} alt="Hydrating Glow Serum" shape="dropper" tone="rosegold" className="rounded-[2.5rem]" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="container-px mx-auto max-w-7xl py-16 sm:py-20">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-ivory sm:text-4xl">Shop by Category</h2>
          <p className="mt-2 text-ivory/55">Curated collections for every part of your routine</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categoryCards.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className="group overflow-hidden rounded-2xl bg-surface shadow-soft transition hover:shadow-card"
            >
              <div className="aspect-square overflow-hidden">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                  <ProductPhoto src={photoForShape(cat.art)} alt={cat.name} shape={cat.art} tone={cat.tone} className="rounded-none" />
                </div>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-serif text-lg font-semibold text-ivory">{cat.name}</h3>
                <span className="mt-1 inline-block text-xs font-semibold text-rosegold group-hover:underline">
                  Explore Collection →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold text-ivory sm:text-4xl">Best Sellers</h2>
              <p className="mt-2 text-ivory/55">Loved by thousands of LUMORA customers</p>
            </div>
            <Link to="/shop" className="hidden shrink-0 text-sm font-semibold text-rosegold hover:underline sm:block">
              View All →
            </Link>
          </div>
          <ProductGrid products={bestSellers} onQuickView={setQuickView} />
          <div className="mt-8 text-center sm:hidden">
            <Link to="/shop" className="text-sm font-semibold text-rosegold hover:underline">
              View All →
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-px mx-auto max-w-7xl py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blush-100">
                <svg viewBox="0 0 24 24" className="h-7 w-7 text-rosegold" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  {b.icon}
                </svg>
              </div>
              <h3 className="font-serif text-lg font-semibold text-ivory">{b.title}</h3>
              <p className="mt-1.5 text-sm text-ivory/55">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Beauty quiz promo */}
      <section className="bg-charcoal py-16 text-ivory sm:py-20">
        <div className="container-px mx-auto max-w-4xl text-center">
          <h2 className="text-balance font-serif text-3xl font-bold sm:text-4xl">
            Not sure what your skin needs?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-ivory/70">
            Answer a few simple questions and discover products selected for your skin type and beauty
            goals.
          </p>
          <Link
            to="/beauty-quiz"
            className="mt-8 inline-block rounded-full bg-rosegold px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-blush-400"
          >
            Find My Products
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-px mx-auto max-w-7xl py-16 sm:py-20">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-ivory sm:text-4xl">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeTestimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </section>

      {/* Instagram / inspiration */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl font-bold text-ivory sm:text-4xl">Glow With LUMORA</h2>
            <p className="mt-2 text-ivory/55">Tag @lumorabeauty.pk to be featured</p>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {instaTiles.map((tile, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-xl transition hover:scale-[1.03]">
                <ProductPhoto src={photoForShape(tile.art)} alt="LUMORA Beauty customer glow" shape={tile.art} tone={tile.tone} className="rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-px mx-auto max-w-3xl py-16 text-center sm:py-20">
        <h2 className="font-serif text-3xl font-bold text-ivory sm:text-4xl">Get 10% Off Your First Order</h2>
        <p className="mx-auto mt-3 max-w-lg text-ivory/55">
          Subscribe to receive beauty tips, exclusive offers, and new product updates.
        </p>
        <div className="mx-auto mt-7 max-w-md">
          <NewsletterForm />
        </div>
      </section>

      <ProductModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
