import { Link } from "react-router-dom";
import NewsletterForm from "./NewsletterForm";

const socialIcons = [
  { label: "Instagram", path: "M12 2.2c2.7 0 3 .01 4.1.06 1 .05 1.6.2 2 .35.5.2.9.4 1.3.8.4.4.6.8.8 1.3.15.4.3 1 .35 2 .05 1.1.06 1.4.06 4.1s-.01 3-.06 4.1c-.05 1-.2 1.6-.35 2-.2.5-.4.9-.8 1.3-.4.4-.8.6-1.3.8-.4.15-1 .3-2 .35-1.1.05-1.4.06-4.1.06s-3-.01-4.1-.06c-1-.05-1.6-.2-2-.35a3.5 3.5 0 01-1.3-.8 3.5 3.5 0 01-.8-1.3c-.15-.4-.3-1-.35-2C2.21 15 2.2 14.7 2.2 12s.01-3 .06-4.1c.05-1 .2-1.6.35-2 .2-.5.4-.9.8-1.3.4-.4.8-.6 1.3-.8.4-.15 1-.3 2-.35C7.8 2.21 8.1 2.2 10.8 2.2H12zm0 1.8H9.9c-2.6 0-2.9 0-3.9.06-.8.04-1.2.16-1.5.27-.4.15-.6.33-.9.6-.27.3-.45.5-.6.9-.1.3-.23.7-.27 1.5-.05 1-.06 1.3-.06 3.9v.14c0 2.6 0 2.9.06 3.9.04.8.16 1.2.27 1.5.15.4.33.6.6.9.3.27.5.45.9.6.3.1.7.23 1.5.27 1 .05 1.3.06 3.9.06h.14c2.6 0 2.9 0 3.9-.06.8-.04 1.2-.16 1.5-.27.4-.15.6-.33.9-.6.27-.3.45-.5.6-.9.1-.3.23-.7.27-1.5.05-1 .06-1.3.06-3.9V9.9c0-2.6 0-2.9-.06-3.9-.04-.8-.16-1.2-.27-1.5a2.3 2.3 0 00-.6-.9 2.3 2.3 0 00-.9-.6c-.3-.1-.7-.23-1.5-.27-1-.05-1.3-.06-3.9-.06zM12 6.9a5.1 5.1 0 110 10.2 5.1 5.1 0 010-10.2zm0 1.8a3.3 3.3 0 100 6.6 3.3 3.3 0 000-6.6zm5.3-3.2a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" },
  { label: "Facebook", path: "M13.5 21v-7.5h2.5l.4-3H13.5V8.6c0-.9.25-1.5 1.55-1.5H16.5V4.3c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9V10.5H8v3h2.42V21h3.08z" },
  { label: "TikTok", path: "M14.5 3h2.4c.15 1.5.9 2.75 2.1 3.5V9c-1.2-.05-2.3-.4-3.2-1v6.3a5.2 5.2 0 11-4.4-5.15v2.5a2.7 2.7 0 102.1 2.65V3z" },
];

const linkColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "Shop All", to: "/shop" },
      { label: "Skincare", to: "/skincare" },
      { label: "Makeup", to: "/makeup" },
      { label: "Haircare", to: "/haircare" },
      { label: "Beauty Quiz", to: "/beauty-quiz" },
      { label: "About Us", to: "/about" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "Shipping Policy", to: "/shipping-policy" },
      { label: "Return Policy", to: "/return-policy" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms and Conditions", to: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-charcoal text-ivory">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link to="/" className="font-serif text-2xl font-bold text-ivory">
              LUMORA <span className="text-blush-300">Beauty</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">
              Simple, honest, and enjoyable skincare and beauty essentials, made for your everyday glow.
            </p>
            <div className="mt-5 flex gap-3">
              {socialIcons.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  onClick={(e) => e.preventDefault()}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-ivory transition hover:bg-rosegold"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {linkColumns.map((col) => (
            <div key={col.title}>
              <h3 className="font-serif text-base font-semibold text-ivory">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-ivory/70 transition hover:text-blush-200">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-serif text-base font-semibold text-ivory">Stay in the Glow</h3>
            <p className="mt-4 text-sm text-ivory/70">Beauty tips, exclusive offers, and new arrivals in your inbox.</p>
            <div className="mt-4">
              <NewsletterForm variant="dark" />
            </div>
            <div className="mt-5 space-y-1 text-sm text-ivory/70">
              <p>hello@lumorabeauty.pk</p>
              <p>+92 300 1234567</p>
              <p>Lahore, Pakistan</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-px mx-auto max-w-7xl text-center text-xs text-ivory/60">
          © 2026 LUMORA Beauty. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
