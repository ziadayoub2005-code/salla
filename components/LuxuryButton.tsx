"use client";

import React from "react";

interface LuxuryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export const LuxuryButton: React.FC<LuxuryButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  ...props
}) => {
  if (variant === "secondary") {
    return (
      <button
        className={`hairline-border-gold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all duration-300 py-3 px-6 font-label-sm text-label-sm tracking-[0.15em] active:scale-[0.98] cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      className={`luxury-btn py-4 px-8 font-label-sm text-label-sm tracking-[0.2em] flex justify-center items-center gap-2 cursor-pointer active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
