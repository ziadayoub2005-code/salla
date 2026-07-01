"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export const Header: React.FC = () => {
  const { totalQuantity } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="top-nav"
      className={`fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-md border-b border-outline-variant/30 flex flex-row-reverse justify-between items-center px-6 md:px-margin-desktop h-20 transition-all duration-300 ${
        scrolled ? "shadow-sm border-outline-variant/50" : ""
      }`}
    >
      {/* Brand Logo */}
      <Link
        href="/"
        className="font-display-lg text-[24px] md:text-display-lg tracking-tighter text-primary shrink-0 cursor-pointer select-none"
      >
        MAJESTIC OUD
      </Link>

      {/* Navigation Links */}
      <ul className="hidden md:flex gap-8 items-center h-full">
        <li className="h-full flex items-center">
          <Link
            href="/categories"
            className="font-title-lg text-title-lg text-on-surface-variant hover:text-primary transition-colors h-full flex items-center px-2 cursor-pointer active:scale-95 duration-200"
          >
            Collections
          </Link>
        </li>
        <li className="h-full flex items-center">
          <Link
            href="/#new-arrivals"
            className="font-title-lg text-title-lg text-on-surface-variant hover:text-primary transition-colors h-full flex items-center px-2 cursor-pointer active:scale-95 duration-200"
          >
            New Arrivals
          </Link>
        </li>
        <li className="h-full flex items-center">
          <Link
            href="/#heritage"
            className="font-title-lg text-title-lg text-on-surface-variant hover:text-primary transition-colors h-full flex items-center px-2 cursor-pointer active:scale-95 duration-200"
          >
            Heritage
          </Link>
        </li>
        <li className="h-full flex items-center">
          <Link
            href="/quiz"
            className="font-title-lg text-title-lg text-on-surface-variant hover:text-primary transition-colors h-full flex items-center px-2 cursor-pointer active:scale-95 duration-200"
          >
            Discovery Set
          </Link>
        </li>
      </ul>

      {/* Trailing Icons */}
      <div className="flex items-center gap-6 text-primary">
        <Link href="/cart" className="relative p-1 hover:opacity-80 transition-opacity active:scale-95 duration-200">
          <span className="material-symbols-outlined block text-[26px]">shopping_bag</span>
          {totalQuantity > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {totalQuantity}
            </span>
          )}
        </Link>
        <Link href="/account" className="p-1 hover:opacity-80 transition-opacity active:scale-95 duration-200">
          <span className="material-symbols-outlined block text-[26px]">person</span>
        </Link>
      </div>
    </nav>
  );
};
