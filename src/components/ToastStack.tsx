import { useToast } from "../context/ToastContext";

const icons = {
  success: (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-emerald-400" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  ),
  error: (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-red-500" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-9a1 1 0 112 0v3a1 1 0 11-2 0V9zm1-4a1.1 1.1 0 100 2.2A1.1 1.1 0 0010 5z"
        clipRule="evenodd"
      />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-rosegold" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-9a1 1 0 112 0v3a1 1 0 11-2 0V9zm1-4a1.1 1.1 0 100 2.2A1.1 1.1 0 0010 5z"
        clipRule="evenodd"
      />
    </svg>
  ),
};

export default function ToastStack() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:right-6 sm:left-auto"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-beige-100 bg-surface/95 px-4 py-3 shadow-card backdrop-blur animate-popIn"
        >
          {icons[t.type]}
          <p className="flex-1 text-sm text-ivory">{t.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss notification"
            className="text-ivory/55 hover:text-ivory"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
