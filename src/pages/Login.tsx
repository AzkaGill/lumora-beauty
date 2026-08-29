import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import ProductPhoto from "../components/ProductPhoto";
import { photoForShape } from "../data/productImages";

export default function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { showToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const e: Record<string, string> = {};
    if (mode === "register" && !form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.password) e.password = "Password is required.";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    if (mode === "register" && form.confirm !== form.password) e.confirm = "Passwords do not match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    showToast(mode === "login" ? "Welcome back!" : "Account created successfully!", "success");
    navigate("/");
  };

  return (
    <div className="container-px mx-auto grid min-h-[70vh] max-w-5xl grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2">
      <div className="hidden aspect-square overflow-hidden rounded-3xl shadow-soft lg:block">
        <ProductPhoto src={photoForShape("mist")} alt="LUMORA Beauty skincare mist" shape="mist" tone="rosegold" className="rounded-3xl" />
      </div>

      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex rounded-full bg-beige-100 p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition ${mode === "login" ? "bg-surface text-ivory shadow-sm" : "text-ivory/55"}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition ${mode === "register" ? "bg-surface text-ivory shadow-sm" : "text-ivory/55"}`}
          >
            Register
          </button>
        </div>

        <h1 className="font-serif text-2xl font-bold text-ivory sm:text-3xl">
          {mode === "login" ? "Welcome Back" : "Create Your Account"}
        </h1>
        <p className="mt-2 text-sm text-ivory/55">
          {mode === "login" ? "Sign in to track orders and manage your wishlist." : "Join LUMORA for exclusive offers and faster checkout."}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {mode === "register" && (
            <div>
              <label htmlFor="auth-name" className="mb-1.5 block text-sm font-medium text-ivory">Full Name</label>
              <input
                id="auth-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-red-400" role="alert">{errors.name}</p>}
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-sm font-medium text-ivory">Email</label>
            <input
              id="auth-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400" role="alert">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1.5 block text-sm font-medium text-ivory">Password</label>
            <input
              id="auth-password"
              type="password"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none"
            />
            {errors.password && <p className="mt-1 text-xs text-red-400" role="alert">{errors.password}</p>}
          </div>

          {mode === "register" && (
            <div>
              <label htmlFor="auth-confirm" className="mb-1.5 block text-sm font-medium text-ivory">Confirm Password</label>
              <input
                id="auth-confirm"
                type="password"
                value={form.confirm}
                onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
                className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none"
              />
              {errors.confirm && <p className="mt-1 text-xs text-red-400" role="alert">{errors.confirm}</p>}
            </div>
          )}

          {mode === "login" && (
            <div className="text-right">
              <button type="button" className="text-xs font-medium text-rosegold hover:underline">Forgot password?</button>
            </div>
          )}

          <button type="submit" className="w-full rounded-full bg-charcoal py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold">
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-ivory/55">This is a demo login for preview purposes. No real accounts are created.</p>
      </div>
    </div>
  );
}
