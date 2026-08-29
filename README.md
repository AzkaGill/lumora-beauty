# LUMORA Beauty

A modern, premium, fully responsive cosmetics & skincare e-commerce website for the Pakistani market — built with React, TypeScript, Tailwind CSS, and React Router.

## How to Run

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`) in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Tech Stack

- **React 19 + TypeScript** — component-based architecture
- **Tailwind CSS 3** — utility-first styling with a custom LUMORA design system (blush pink, warm beige, ivory, rose gold, charcoal)
- **React Router v6** — client-side routing across 14+ pages
- **localStorage** — cart, wishlist, and last-order persistence (via a `useLocalStorage` hook)
- **Custom SVG illustrations** (`ProductArt` component) — brand-consistent product art instead of external stock photos, so nothing ever shows a broken image

## Pages Implemented

Home · Shop All · Skincare · Makeup · Haircare · Product Details · Beauty Quiz · About Us · Contact Us · Shopping Cart · Wishlist · Checkout · Login/Register · Order Confirmation · plus Shipping/Return/Privacy/Terms policy pages and a 404.

## Key Features

- Sticky, responsive header with slide-in mobile drawer, live search, wishlist/cart counters
- Home page: hero, announcement bar, category cards, best sellers grid, benefits, beauty-quiz promo, testimonials, Instagram-style inspiration grid, newsletter signup
- Shop pages with search, category/skin-type/price/rating filters (drawer on mobile), sort dropdown, and "Load More" pagination
- Product details with gallery thumbnails, tabs (description/ingredients/how to use/reviews), quantity selector, related products
- 4-step interactive Beauty Quiz with progress bar, validation, scoring-based recommendations, and "add all to cart"
- Cart & Wishlist with quantity controls, discount codes (`GLOW10`, `LUMORA20`), empty states
- Checkout with full field validation, delivery & payment method selection, demo order placement (no real payments)
- Order confirmation page with order number, items, delivery & payment summary
- Toast notifications, skeleton loading states, back-to-top button, smooth scroll, reduced-motion support
- Accessible: semantic headings, labelled form fields, focus-visible states, ARIA attributes on interactive controls

## Project Structure

```
src/
  components/   Reusable UI (Header, Footer, ProductCard, ProductGrid, ProductFilter,
                 ProductModal, RatingStars, CartItem, QuantitySelector, BeautyQuiz,
                 NewsletterForm, TestimonialCard, ToastStack, ProductArt, ...)
  pages/         One file per route
  context/       CartContext, WishlistContext, ToastContext
  hooks/         useLocalStorage
  data/          Mock product catalog & reviews
  types/         Shared TypeScript types
```

## Notes

- This is a front-end demo with mock data — there is no backend, and checkout does not process real payments.
- Discount codes for testing: `GLOW10` (10% off) and `LUMORA20` (20% off, cart page only).
