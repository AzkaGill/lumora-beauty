import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/skincare", label: "Skincare" },
  { to: "/makeup", label: "Makeup" },
  { to: "/haircare", label: "Haircare" },
  { to: "/beauty-quiz", label: "Beauty Quiz" },
  { to: "/about", label: "About Us" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const { itemCount } = useCart();
  const { ids } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchValue.trim())}`);
      setSearchOpen(false);
      setSearchValue("");
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-onyx/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "shadow-soft" : ""
      }`}
    >
      <div className="hidden bg-charcoal text-center text-[11px] font-medium tracking-wide text-ivory sm:block">
        <p className="py-1.5">
          Free delivery on orders above Rs. 3,000 &nbsp;|&nbsp; Cash on Delivery Available
        </p>
      </div>

      <div className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 lg:h-20">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-ivory lg:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>

        <Link to="/" className="font-serif text-2xl font-bold tracking-wide text-ivory lg:text-3xl">
          LUMORA <span className="text-rosegold">Beauty</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-rosegold ${
                  isActive ? "text-rosegold" : "text-ivory/80"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ivory/80 hover:bg-blush-50 hover:text-rosegold"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${ids.length} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ivory/80 hover:bg-blush-50 hover:text-rosegold"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 20.5s-7.5-4.6-10-9.3C.6 7.8 2.4 4.5 6 4c2.1-.3 4 .8 6 3 2-2.2 3.9-3.3 6-3 3.6.5 5.4 3.8 4 7.2-2.5 4.7-10 9.3-10 9.3z" />
            </svg>
            {ids.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rosegold text-[10px] font-bold text-white">
                {ids.length}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-ivory/80 hover:bg-blush-50 hover:text-rosegold sm:flex"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M4.5 20c1.5-3.5 5-5 7.5-5s6 1.5 7.5 5" strokeLinecap="round" />
            </svg>
          </Link>

          <Link
            to="/cart"
            aria-label={`Cart, ${itemCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ivory/80 hover:bg-blush-50 hover:text-rosegold"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6h15l-1.5 9h-12z" strokeLinejoin="round" />
              <path d="M6 6L5 3H2" strokeLinecap="round" />
              <circle cx="9.5" cy="20" r="1.3" />
              <circle cx="17.5" cy="20" r="1.3" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rosegold text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          <Link
            to="/shop"
            className="ml-1 hidden rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rosegold md:inline-block"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-beige-100 bg-surface animate-fadeIn">
          <form onSubmit={submitSearch} className="container-px mx-auto flex max-w-7xl items-center gap-3 py-3">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ivory/55" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              id="site-search"
              type="search"
              autoFocus
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search for serums, lipsticks, hair masks..."
              className="w-full border-none bg-transparent text-sm text-ivory placeholder:text-ivory/55 focus:outline-none"
            />
            <button type="submit" className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-white">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile nav drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-visibility lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-charcoal/40 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute left-0 top-0 h-full w-[82%] max-w-xs bg-onyx p-6 shadow-lift transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-serif text-xl font-bold text-ivory">LUMORA Beauty</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ivory"
            >
              ✕
            </button>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation links">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-base font-medium transition ${
                    isActive ? "bg-blush-100 text-rosegold" : "text-ivory/80 hover:bg-blush-50"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/shop"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-charcoal py-3 text-center text-sm font-semibold text-white"
            >
              Shop Now
            </Link>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-beige-200 py-3 text-center text-sm font-semibold text-ivory"
            >
              Login / Register
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
