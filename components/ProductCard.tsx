"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export interface Product {
  id: string;
  name: string;
  price: number;
  priceString: string;
  volume: string;
  notes: string[];
  image: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col p-4 bg-surface-container-lowest hairline-border hover:border-[#D4AF37] transition-all duration-300">
      {/* Product Image Link */}
      <Link href={`/product/${product.id}`} className="block relative w-full aspect-[4/5] bg-surface-container overflow-hidden mb-6">
        <img
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          src={product.image}
          alt={product.name}
        />
      </Link>

      {/* Product Info */}
      <div className="text-center flex flex-col items-center flex-grow">
        <span className="font-label-sm text-[10px] text-on-surface-variant tracking-[0.2em] mb-2">
          {product.notes.join(" • ")}
        </span>
        <h3 className="font-title-lg text-title-lg text-primary mb-1">
          <Link href={`/product/${product.id}`} className="hover:text-[#D4AF37] transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="font-label-sm text-[11px] text-on-surface-variant opacity-75 mb-3">
          {product.volume}
        </p>
        <span className="font-title-lg text-title-lg text-primary mt-auto">
          {product.priceString}
        </span>
      </div>

      {/* Hover Action */}
      <div className="mt-4 pt-2 border-t border-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => addToCart(product)}
          className="w-full py-2 bg-primary text-white hover:bg-[#D4AF37] font-label-sm text-[11px] tracking-[0.15em] transition-all duration-300 active:scale-95 cursor-pointer"
        >
          أضف إلى السلة
        </button>
      </div>
    </div>
  );
};
