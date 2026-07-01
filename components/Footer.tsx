"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-on-primary w-full border-t border-secondary-fixed/20 flex flex-col md:flex-row-reverse justify-between items-start px-6 md:px-margin-desktop py-16 gap-12 w-full max-w-container-max mx-auto transition-all duration-300">
      {/* Brand */}
      <div className="font-headline-md text-headline-md text-secondary-fixed shrink-0">
        MAJESTIC OUD
      </div>

      {/* Links */}
      <ul className="flex flex-col gap-4 font-body-md text-body-md">
        <li>
          <Link href="/#story" className="text-on-primary/70 hover:text-secondary-fixed transition-colors">
            Our Story
          </Link>
        </li>
        <li>
          <Link href="/#art" className="text-on-primary/70 hover:text-secondary-fixed transition-colors">
            The Art of Scent
          </Link>
        </li>
        <li>
          <Link href="/#shipping" className="text-on-primary/70 hover:text-secondary-fixed transition-colors">
            Shipping & Returns
          </Link>
        </li>
        <li>
          <Link href="/#privacy" className="text-on-primary/70 hover:text-secondary-fixed transition-colors">
            Privacy Policy
          </Link>
        </li>
        <li>
          <Link href="/#contact" className="text-on-primary/70 hover:text-secondary-fixed transition-colors">
            Contact Us
          </Link>
        </li>
      </ul>

      {/* Copyright */}
      <div className="mt-auto pt-8 md:pt-0 font-label-sm text-label-sm text-on-primary/50">
        © {new Date().getFullYear()} salla. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};
