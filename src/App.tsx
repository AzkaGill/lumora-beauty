import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ToastStack from "./components/ToastStack";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ToastProvider } from "./context/ToastContext";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Skincare from "./pages/Skincare";
import Makeup from "./pages/Makeup";
import Haircare from "./pages/Haircare";
import ProductDetails from "./pages/ProductDetails";
import BeautyQuizPage from "./pages/BeautyQuizPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import OrderConfirmation from "./pages/OrderConfirmation";
import PolicyPage from "./pages/PolicyPage";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

const shippingContent = [
  { heading: "Delivery Areas", text: "We currently deliver across all major cities and towns in Pakistan through trusted courier partners." },
  { heading: "Delivery Timelines", text: "Standard delivery takes 2-5 business days. Express delivery, where available, arrives within 1-2 business days." },
  { heading: "Delivery Charges", text: "Orders above Rs. 3,000 qualify for free standard delivery. A flat delivery fee applies to smaller orders." },
];

const returnContent = [
  { heading: "Return Window", text: "You may request a return within 7 days of delivery for unopened, unused products in their original packaging." },
  { heading: "How to Return", text: "Contact our support team via the Contact Us page or WhatsApp with your order number to begin a return." },
  { heading: "Refunds", text: "Approved refunds are processed within 5-7 business days to your original payment method or as store credit." },
];

const privacyContent = [
  { heading: "Information We Collect", text: "We collect basic contact and order information solely to process and deliver your purchases." },
  { heading: "How We Use Your Data", text: "Your information is used for order fulfilment, customer support, and, with consent, marketing updates." },
  { heading: "Data Protection", text: "We do not sell your personal information and take reasonable measures to keep it secure." },
];

const termsContent = [
  { heading: "Use of Website", text: "By using this website, you agree to browse and shop in accordance with applicable Pakistani consumer laws." },
  { heading: "Pricing & Availability", text: "Prices are listed in Pakistani Rupees and may change without prior notice. Product availability is not guaranteed." },
  { heading: "Order Acceptance", text: "All orders are subject to confirmation. We reserve the right to cancel any order due to stock or pricing errors." },
];

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-onyx font-sans text-ivory">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white">
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/skincare" element={<Skincare />} />
                <Route path="/makeup" element={<Makeup />} />
                <Route path="/haircare" element={<Haircare />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/beauty-quiz" element={<BeautyQuizPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/login" element={<Login />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/shipping-policy" element={<PolicyPage title="Shipping Policy" content={shippingContent} />} />
                <Route path="/return-policy" element={<PolicyPage title="Return Policy" content={returnContent} />} />
                <Route path="/privacy-policy" element={<PolicyPage title="Privacy Policy" content={privacyContent} />} />
                <Route path="/terms" element={<PolicyPage title="Terms and Conditions" content={termsContent} />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <BackToTop />
            <ToastStack />
          </div>
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}
