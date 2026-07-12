import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { SkinType, Concern } from "./data";

const isBrowser = typeof window !== "undefined";
const safeStorage = (): Storage =>
  isBrowser
    ? window.localStorage
    : ({
        length: 0,
        clear: () => {},
        key: () => null,
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {},
      } as Storage);

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (id, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.productId === id);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.productId === id ? { ...i, quantity: i.quantity + qty } : i,
              ),
            };
          }
          return { items: [...s.items, { productId: id, quantity: qty }] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.productId !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items: s.items
            .map((i) => (i.productId === id ? { ...i, quantity: Math.max(0, qty) } : i))
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "sk-cart", storage: createJSONStorage(safeStorage) },
  ),
);

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  remove: (id: string) => void;
  clear: () => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id],
        })),
      has: (id) => get().ids.includes(id),
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      clear: () => set({ ids: [] }),
    }),
    { name: "sk-wishlist", storage: createJSONStorage(safeStorage) },
  ),
);

export interface QuizResult {
  skinType: SkinType;
  concerns: Concern[];
  sensitivity: "Low" | "Medium" | "High";
  budget: "Low" | "Medium" | "Premium";
  completedAt: string;
}

interface QuizState {
  result: QuizResult | null;
  save: (r: QuizResult) => void;
  clear: () => void;
}

export const useQuiz = create<QuizState>()(
  persist(
    (set) => ({
      result: null,
      save: (r) => set({ result: r }),
      clear: () => set({ result: null }),
    }),
    { name: "sk-quiz", storage: createJSONStorage(safeStorage) },
  ),
);

export interface User {
  name: string;
  email: string;
  isAdmin: boolean;
}

interface AuthState {
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  update: (patch: Partial<User>) => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, name) =>
        set({
          user: {
            email,
            name: name ?? email.split("@")[0].replace(/[^a-z]/gi, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
            isAdmin: email.toLowerCase().startsWith("admin"),
          },
        }),
      logout: () => set({ user: null }),
      update: (patch) => set((s) => ({ user: s.user ? { ...s.user, ...patch } : s.user })),
    }),
    { name: "sk-auth", storage: createJSONStorage(safeStorage) },
  ),
);

export interface Order {
  id: string;
  createdAt: string;
  total: number;
  items: { productId: string; quantity: number; name: string; price: number }[];
  shipping: { name: string; address: string; city: string; zip: string; country: string };
}

interface OrdersState {
  orders: Order[];
  add: (o: Order) => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => set((s) => ({ orders: [o, ...s.orders] })),
    }),
    { name: "sk-orders", storage: createJSONStorage(safeStorage) },
  ),
);

// Prevent SSR hydration mismatch: use this hook when reading persisted state in render.
import { useEffect, useState } from "react";
export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => setH(true), []);
  return h;
}
