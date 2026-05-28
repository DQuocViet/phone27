"use client";
import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { CartItem } from "@/types";

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem("phone27-cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const persist = (newItems: CartItem[]) => {
    try {
      localStorage.setItem("phone27-cart", JSON.stringify(newItems));
    } catch {}
  };

  const addItem = useCallback((item: CartItem) => {
    setItems(prev => {
      const existing = prev.find(i => i.productId === item.productId);
      const newItems = existing
        ? prev.map(i =>
            i.productId === item.productId
              ? { ...i, quantity: Math.min(i.quantity + item.quantity, i.stock) }
              : i
          )
        : [...prev, item];
      persist(newItems);
      return newItems;
    });
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems(prev => {
      const newItems = prev.filter(i => i.productId !== productId);
      persist(newItems);
      return newItems;
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId);
        return;
      }
      setItems(prev => {
        const newItems = prev.map(i =>
          i.productId === productId
            ? { ...i, quantity: Math.min(quantity, i.stock) }
            : i
        );
        persist(newItems);
        return newItems;
      });
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    try {
      localStorage.removeItem("phone27-cart");
    } catch {}
  }, []);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, itemCount, total, addItem, removeItem, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
