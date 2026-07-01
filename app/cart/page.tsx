"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, subtotal } = useCart();
  const [coupon, setCoupon] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === "MAJESTIC10") {
      setDiscountApplied(true);
      setDiscountAmount(subtotal * 0.1);
    } else {
      alert("رمز الخصم غير صالح. جرب MAJESTIC10 للحصول على خصم 10%");
    }
  };

  const finalTotal = subtotal - discountAmount;
  const taxAmount = (finalTotal * 0.05); // 5% VAT included

  return (
    <main className="flex-grow pt-[140px] pb-[80px] px-6 md:px-margin-desktop w-full max-w-container-max mx-auto">
      {/* Title */}
      <div className="flex items-center gap-4 mb-16">
        <h1 className="font-display-lg text-display-lg text-primary">سلة التسوق</h1>
        <div className="h-px flex-grow bg-primary/20 mr-8"></div>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-surface-container-lowest hairline-border p-8">
          <span className="material-symbols-outlined text-[64px] text-on-surface-variant/40 mb-4 block">
            shopping_bag
          </span>
          <h2 className="font-title-lg text-title-lg text-primary mb-2">سلة التسوق الخاصة بك فارغة</h2>
          <p className="font-body-md text-on-surface-variant mb-8">
            ابدأ باستكشاف مجموعتنا الفاخرة واختر عطورك المفضلة.
          </p>
          <Link
            href="/categories"
            className="luxury-btn py-3 px-8 inline-flex font-label-sm text-label-sm tracking-[0.15em] cursor-pointer"
          >
            تصفح العطور
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Cart Items List */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 items-start relative p-4 hairline-border hover:border-[#D4AF37] transition-colors duration-300 bg-surface-container-lowest"
              >
                {/* Image */}
                <div className="w-32 h-40 shrink-0 bg-surface-container overflow-hidden">
                  <img
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    src={item.image}
                    alt={item.name}
                  />
                </div>

                {/* Details */}
                <div className="flex-grow flex flex-col justify-between h-40 py-2">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-title-lg text-title-lg text-primary">{item.name}</h3>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                        className="text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[20px] block">close</span>
                      </button>
                    </div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-3 border-b border-primary/10 pb-2 inline-block">
                      {item.volume}
                    </p>
                    <div className="flex gap-2 mb-4">
                      {item.notes.map((note, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 hairline-border font-label-sm text-[10px] text-primary"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-end">
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-4 border-b border-primary pb-1 w-24">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-primary hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px] block">remove</span>
                      </button>
                      <span className="font-body-md text-body-md flex-grow text-center select-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-primary hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px] block">add</span>
                      </button>
                    </div>

                    {/* Price */}
                    <span className="font-title-lg text-title-lg text-primary">
                      {(item.price * item.quantity).toLocaleString()} درهم
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 mt-12 lg:mt-0">
            <div className="bg-surface-container-lowest p-8 hairline-border relative">
              {/* Gilded Line Accent */}
              <div className="absolute right-0 top-8 bottom-8 w-px bg-[#D4AF37] hidden lg:block"></div>

              <h2 className="font-headline-md text-headline-md text-primary mb-8 border-b border-outline-variant/30 pb-4">
                ملخص الطلب
              </h2>

              {/* Discount Code */}
              <div className="mb-8 relative">
                <label
                  className="font-label-sm text-label-sm text-on-surface-variant absolute -top-4 right-0"
                  htmlFor="discount"
                >
                  رمز الخصم (جرب: MAJESTIC10)
                </label>
                <div className="flex items-center border-b border-primary pb-2 pt-2">
                  <input
                    className="bg-transparent border-none outline-none flex-grow font-body-md text-body-md text-primary placeholder:text-outline p-0 focus:ring-0"
                    id="discount"
                    placeholder="أدخل الرمز هنا"
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="font-label-sm text-label-sm text-primary hover:text-[#D4AF37] transition-colors pr-4 border-r border-primary/20 cursor-pointer"
                  >
                    تطبيق
                  </button>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-4 mb-8 font-body-md text-body-md">
                <div className="flex justify-between text-on-surface-variant">
                  <span>المجموع الفرعي ({cart.reduce((acc, item) => acc + item.quantity, 0)} عناصر)</span>
                  <span>{subtotal.toLocaleString()} درهم</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-[#ba1a1a]">
                    <span>خصم (10%)</span>
                    <span>-{discountAmount.toLocaleString()} درهم</span>
                  </div>
                )}
                <div className="flex justify-between text-on-surface-variant">
                  <span>الشحن</span>
                  <span>مجاني</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>الضرائب (5% مشمولة)</span>
                  <span>{taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} درهم</span>
                </div>
              </div>

              <div className="flex justify-between items-end border-t border-[#D4AF37] pt-6 mb-10">
                <span className="font-title-lg text-title-lg text-primary">الإجمالي</span>
                <span className="font-headline-md text-headline-md text-primary">
                  {finalTotal.toLocaleString()} درهم
                </span>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="w-full luxury-btn py-4 font-label-sm text-label-sm tracking-[0.2em] flex justify-center items-center gap-2 cursor-pointer"
              >
                إتمام الطلب
                <span className="material-symbols-outlined text-[18px] rotate-180 block">arrow_forward</span>
              </Link>

              <div className="mt-6 flex justify-center gap-4 opacity-50">
                <span className="material-symbols-outlined">lock</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  دفع آمن ومشفر
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
