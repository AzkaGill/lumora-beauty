import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "./ToastContext";

interface WishlistContextValue {
  ids: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<string[]>("lumora_wishlist", []);
  const { showToast } = useToast();

  const isWishlisted = (productId: string) => ids.includes(productId);

  const toggleWishlist = (productId: string) => {
    setIds((prev) => {
      if (prev.includes(productId)) {
        showToast("Removed from wishlist", "info");
        return prev.filter((id) => id !== productId);
      }
      showToast("Added to wishlist", "success");
      return [...prev, productId];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setIds((prev) => prev.filter((id) => id !== productId));
  };

  return (
    <WishlistContext.Provider value={{ ids, isWishlisted, toggleWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
