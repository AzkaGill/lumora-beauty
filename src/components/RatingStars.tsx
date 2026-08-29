interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md" | "lg";
}

export default function RatingStars({ rating, reviewCount, size = "sm" }: RatingStarsProps) {
  const dims = { sm: "h-3.5 w-3.5", md: "h-4 w-4", lg: "h-5 w-5" }[size];
  const textSize = { sm: "text-xs", md: "text-sm", lg: "text-base" }[size];

  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars${reviewCount ? `, ${reviewCount} reviews` : ""}`}
    >
      <div className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = Math.max(0, Math.min(1, rating - (i - 1)));
          return (
            <span key={i} className={`relative ${dims}`}>
              <svg viewBox="0 0 20 20" className={`${dims} text-beige-300`} fill="currentColor">
                <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1L4.6 17.8l1.3-6-4.6-4.1 6.1-.6z" />
              </svg>
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <svg viewBox="0 0 20 20" className={`${dims} text-rosegold`} fill="currentColor">
                  <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1L4.6 17.8l1.3-6-4.6-4.1 6.1-.6z" />
                </svg>
              </span>
            </span>
          );
        })}
      </div>
      {reviewCount !== undefined && (
        <span className={`${textSize} text-ivory/55`}>({reviewCount})</span>
      )}
    </div>
  );
}
