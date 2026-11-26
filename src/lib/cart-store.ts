// ============================================================
// LUCKY — Enquiry Cart Store (Zustand)
// ============================================================
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { JewelleryDesign } from './demo-data';

export interface CartItem {
  design: JewelleryDesign;
  quantity: number;
  customization: string;
}

export interface CartState {
  items: CartItem[];
  addItem: (design: JewelleryDesign, customization?: string) => void;
  removeItem: (designId: string) => void;
  updateQuantity: (designId: string, quantity: number) => void;
  updateCustomization: (designId: string, customization: string) => void;
  clearCart: () => void;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (design, customization = '') => {
        const existing = get().items.find((i) => i.design.id === design.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.design.id === design.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({
            items: [...get().items, { design, quantity: 1, customization }],
          });
        }
      },

      removeItem: (designId) => {
        set({ items: get().items.filter((i) => i.design.id !== designId) });
      },

      updateQuantity: (designId, quantity) => {
        if (quantity < 1) {
          get().removeItem(designId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.design.id === designId ? { ...i, quantity } : i
          ),
        });
      },

      updateCustomization: (designId, customization) => {
        set({
          items: get().items.map((i) =>
            i.design.id === designId ? { ...i, customization } : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: 'lucky-cart',
    }
  )
);

