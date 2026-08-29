import { useState } from "react";

interface NewsletterFormProps {
  variant?: "light" | "dark";
}

export default function NewsletterForm({ variant = "light" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isDark = variant === "dark";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className={`flex items-center gap-3 rounded-full px-5 py-3.5 ${
          isDark ? "bg-white/10 text-ivory" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
        }`}
        role="status"
      >
        <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
        <p className="text-sm font-medium">You're in! Check your inbox for your 10% off code.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          aria-invalid={!!error}
          aria-describedby={error ? "newsletter-error" : undefined}
          className={`w-full rounded-full border px-5 py-3.5 text-sm focus:outline-none ${
            isDark
              ? "border-white/20 bg-white/10 text-ivory placeholder:text-ivory/60"
              : "border-beige-200 bg-surface text-ivory placeholder:text-ivory/55"
          }`}
        />
        <button
          type="submit"
          className={`shrink-0 rounded-full px-6 py-3.5 text-sm font-semibold transition ${
            isDark ? "bg-rosegold text-white hover:bg-rosegold-dark" : "bg-charcoal text-white hover:bg-rosegold"
          }`}
        >
          Subscribe
        </button>
      </div>
      {error && (
        <p id="newsletter-error" className={`mt-2 text-sm ${isDark ? "text-blush-200" : "text-red-400"}`} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
