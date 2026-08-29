import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-px mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center">
      <p className="font-serif text-6xl font-bold text-blush-300">404</p>
      <h1 className="mt-4 font-serif text-2xl font-bold text-ivory">Page Not Found</h1>
      <p className="mt-2 text-ivory/55">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="mt-6 rounded-full bg-charcoal px-8 py-3 text-sm font-semibold text-white transition hover:bg-rosegold">
        Back to Home
      </Link>
    </div>
  );
}
