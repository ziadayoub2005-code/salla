"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  priceString: string;
  volume: string;
  notes: string[];
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  subtotal: number;
  totalQuantity: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("majestic_oud_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to load cart", e);
      }
    } else {
      // Default items if cart is empty
      setCart([
        {
          id: "royal-amber",
          name: "ROYAL AMBER",
          price: 1250,
          priceString: "1,250 درهم",
          volume: "عطر مركز - 100 مل",
          notes: ["AMBER", "VANILLA"],
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfbDWbusKpFWAs0050IcXOQG6UzNYojkU-wTnbGO4eLVxBN0LojYJz8_KAy5gRFN9SJfZhKKwbpDilecvBeTsF_XY2CAoR0RjzlycK3G9CG5_IY27mzErpWV4ZbKc2sl0FaJT0q4amSGYvvoCb9A84gM-QFfnVKOcWqkERoMNtl7qXIFsKNi-HSgIlpsmL1dKpyvYzyDf4VIXvNwFh5IpwZ-B3Yx09ohfM_5wNgnTwiKpl5zvYzetvYhwnM-Y0cJUW3JTXz63yQO0",
          quantity: 1,
        },
        {
          id: "midnight-oud",
          name: "MIDNIGHT OUD",
          price: 900,
          priceString: "900 درهم",
          volume: "عطر مركز - 50 مل",
          notes: ["OUD", "ROSE"],
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxch-g-vH8rlJaQj1wwId7DlIpF_zMjIDj7ZpE7CpXJDMbmrB9-c9u4P7ip9O30U5XjebN8eHkH8Pt5Nx3GsmPvAF4wFHq41LOvZg2v-l5kKu2N4dYkCINKLZI0L4ZJ96ywIbqxTq5k5T3LE6gAERaN9C6xJ8fSocbVI3kUC5UwAmhik-yLZDtr5Dynh9Q3CKFC_jDWzcMFZp1wgr-IS9CgA6SLrFi75bnEgg9NCQpKpePBZT_CmfQnAV2iMOokul5WptwgjqUyck",
          quantity: 2,
        }
      ]);
    }
  }, []);

  // Save cart to localStorage when it changes
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem("majestic_oud_cart", JSON.stringify(cart));
    } else {
      localStorage.removeItem("majestic_oud_cart");
    }
  }, [cart]);

  const addToCart = (newItem: Omit<CartItem, "quantity">) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === newItem.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...newItem, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQuantity = item.quantity + delta;
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        totalQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
