"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast, Toaster } from "react-hot-toast";

interface CartItem {
  id: number;
  name: string;
  price: number;
  img: string;
  quantity: number;
}

interface AddCartItem {
  id: number;
  name: string;
  price: number;
  img: string;
  quantity?: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: AddCartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function Providers({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);

  // Load cart from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("havenly_cart");
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save cart to local storage on change
  useEffect(() => {
    localStorage.setItem("havenly_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: AddCartItem) => {
    setCart((prev) => {
      const quantityToAdd = item.quantity || 1;
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) => 
          p.id === item.id ? { ...p, quantity: p.quantity + quantityToAdd } : p
        );
      }
      return [...prev, { ...item, quantity: quantityToAdd } as CartItem];
    });
    
    toast.success(`${item.name} added to bag!`, {
      style: {
        background: "hsl(145 40% 10%)",
        color: "hsl(145 20% 90%)",
        border: "1px solid hsl(145 40% 20%)",
      },
    });

    // Auto-open cart drawer
    setCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, isCartOpen, setCartOpen }}>
      {children}
      <Toaster position="bottom-right" />
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within Providers");
  return context;
};
