import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  grandTotal: number;
  addItem: (item: CartItem) => void;
  updateQty: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  applyDiscount: (value: number) => void;
  clearCart: () => void;
  calculateTotals: () => void;
}

const calculateTotals = (items: CartItem[], discount: number) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + tax - discount;
  return { subtotal, tax, grandTotal };
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      subtotal: 0,
      tax: 0,
      discount: 0,
      grandTotal: 0,
      addItem: (item) => {
        const items = [...get().items];
        const existing = items.find((entry) => entry.id === item.id);
        if (existing) {
          existing.quantity += item.quantity;
        } else {
          items.push(item);
        }
        const totals = calculateTotals(items, get().discount);
        set({ items, ...totals });
      },
      updateQty: (id, quantity) => {
        const items = get()
          .items.map((item) => (item.id === id ? { ...item, quantity } : item))
          .filter((item) => item.quantity > 0);
        const totals = calculateTotals(items, get().discount);
        set({ items, ...totals });
      },
      removeItem: (id) => {
        const items = get().items.filter((item) => item.id !== id);
        const totals = calculateTotals(items, get().discount);
        set({ items, ...totals });
      },
      applyDiscount: (value) => {
        const totals = calculateTotals(get().items, value);
        set({ discount: value, ...totals });
      },
      clearCart: () =>
        set({ items: [], subtotal: 0, tax: 0, discount: 0, grandTotal: 0 }),
      calculateTotals: () => {
        const totals = calculateTotals(get().items, get().discount);
        set(totals);
      },
    }),
    { name: "pos-cart-storage" },
  ),
);
