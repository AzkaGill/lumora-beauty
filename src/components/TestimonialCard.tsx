import Avatar from "./Avatar";
import RatingStars from "./RatingStars";

interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date?: string;
}

export default function TestimonialCard({ name, avatar, rating, text, date }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col gap-4 rounded-2xl bg-surface p-6 shadow-soft">
      <RatingStars rating={rating} size="md" />
      <blockquote className="flex-1 font-serif text-lg italic leading-relaxed text-ivory/80">
        "{text}"
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <Avatar initials={avatar} />
        <div>
          <p className="text-sm font-semibold text-ivory">{name}</p>
          {date && <p className="text-xs text-ivory/55">{new Date(date).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</p>}
        </div>
      </figcaption>
    </figure>
  );
}
