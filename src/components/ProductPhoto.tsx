import { useState } from "react";
import ProductArt from "./ProductArt";
import type { ArtShape, ArtTone } from "../types";

interface ProductPhotoProps {
  src: string;
  alt: string;
  shape: ArtShape;
  tone: ArtTone;
  className?: string;
}

export default function ProductPhoto({ src, alt, shape, tone, className = "" }: ProductPhotoProps) {
  const [errored, setErrored] = useState(false);

  // If the real photo is missing or fails to load, fall back to the brand
  // SVG illustration so a broken image is never shown to the user.
  if (!src || errored) {
    return <ProductArt shape={shape} tone={tone} className={className} />;
  }

  return (
    <div className={`relative h-full w-full overflow-hidden rounded-2xl bg-surface ${className}`}>
      <img
        src={`${src}?auto=format&fit=crop&w=900&q=80`}
        alt={alt}
        loading="lazy"
        onError={() => setErrored(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
