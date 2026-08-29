interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <div className="border-b border-beige-100 bg-gradient-to-b from-blush-50 to-onyx py-14 sm:py-20">
      <div className="container-px mx-auto max-w-4xl text-center">
        {eyebrow && (
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-rosegold">
            {eyebrow}
          </span>
        )}
        <h1 className="text-balance font-serif text-4xl font-bold text-ivory sm:text-5xl">{title}</h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-balance text-ivory/55">{description}</p>
        )}
      </div>
    </div>
  );
}
