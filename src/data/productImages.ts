import type { ArtShape } from "../types";

/**
 * Real product photography, sourced from Unsplash (free to use under the
 * Unsplash License — https://unsplash.com/license). Each URL was verified
 * to resolve before being added here. A given photo may be reused across a
 * couple of visually-similar shapes (e.g. spray reuses the pump bottle shot)
 * since we don't have a distinct free photo for every single shape.
 */
const SERUM = "https://images.unsplash.com/photo-1741896135490-4062a3b21abf";
const JAR = "https://images.unsplash.com/photo-1642683496509-121deffa9cf0";
const LIPSTICK = "https://images.unsplash.com/photo-1631214524115-9942bf927d4a";
const SUNSCREEN = "https://images.unsplash.com/photo-1623676714504-edd78728155e";
const PUMP = "https://images.unsplash.com/photo-1556227834-09f1de7a7d14";

export const PRODUCT_PHOTOS: Record<ArtShape, string> = {
  dropper: SERUM,
  pump: PUMP,
  jar: JAR,
  tube: JAR,
  spray: PUMP,
  lipstick: LIPSTICK,
  compact: LIPSTICK,
  mask: JAR,
  sunscreen: SUNSCREEN,
  mist: SERUM,
};

export function photoForShape(shape: ArtShape) {
  return PRODUCT_PHOTOS[shape];
}
