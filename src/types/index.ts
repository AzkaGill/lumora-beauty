export type Category = "Skincare" | "Makeup" | "Haircare";

export type SkinType =
  | "Normal"
  | "Dry"
  | "Oily"
  | "Combination"
  | "Sensitive";

export type ArtShape =
  | "dropper"
  | "pump"
  | "jar"
  | "tube"
  | "spray"
  | "lipstick"
  | "compact"
  | "mask"
  | "sunscreen"
  | "mist";

export type ArtTone = "blush" | "beige" | "rosegold" | "sage";

export interface Product {
  id: string;
  name: string;
  category: Category;
  subCategory: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  skinTypes: SkinType[];
  concerns: string[];
  shortDescription: string;
  description: string;
  ingredients: string;
  howToUse: string;
  image: string;
  gallery: string[];
  bestSeller?: boolean;
  isNew?: boolean;
  stock: number;
  art: ArtShape;
  tone: ArtTone;
}

export interface Review {
  id: string;
  productId: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface Address {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
}

export interface Order {
  orderNumber: string;
  items: { product: Product; quantity: number }[];
  subtotal: number;
  delivery: number;
  discount: number;
  total: number;
  address: Address;
  paymentMethod: string;
  deliveryMethod: string;
  placedAt: string;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}
