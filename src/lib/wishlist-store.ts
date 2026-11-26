// ============================================================
// LUCKY — Wishlist Store (Zustand)
// ============================================================
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const current = get().ids;
        set({
          ids: current.includes(id)
            ? current.filter((i) => i !== id)
            : [...current, id],
        });
      },
      has: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] }),
    }),
    { name: 'lucky-wishlist' }
  )
);

