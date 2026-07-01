"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { LuxuryButton } from "@/components/LuxuryButton";

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "دبي",
    address: "",
    paymentMethod: "card",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert("يرجى ملء جميع الحقول المطلوبة لضمان الشحن السريع.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      clearCart();
    }, 2000);
  };

  if (success) {
    return (
      <main className="flex-grow pt-[140px] pb-[80px] px-6 md:px-margin-desktop w-full max-w-2xl mx-auto text-center">
        <div className="bg-surface-container-lowest p-12 hairline-border flex flex-col items-center">
          <span className="material-symbols-outlined text-[72px] text-[#D4AF37] mb-6">
            check_circle
          </span>
          <h1 className="font-headline-md text-headline-md text-primary mb-4">
            شكرًا لثقتك بـ Majestic Oud
          </h1>
          <p className="font-body-md text-on-surface-variant mb-8 max-w-md mx-auto">
            تم استلام طلبك بنجاح. نقوم الآن بتجهيز باقة عطورك الفاخرة وسنقوم بإرسال تفاصيل الشحن ورقم التتبع إلى هاتفك في أقرب وقت.
          </p>
          <div className="flex gap-4">
            <Link href="/">
              <LuxuryButton>العودة للرئيسية</LuxuryButton>
            </Link>
            <Link href="/account">
              <LuxuryButton variant="secondary">عرض طلباتي</LuxuryButton>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const taxAmount = subtotal * 0.05;

  return (
    <main className="flex-grow pt-[140px] pb-[80px] px-6 md:px-margin-desktop w-full max-w-container-max mx-auto">
      {/* Title */}
      <div className="flex items-center gap-4 mb-16">
        <h1 className="font-display-lg text-display-lg text-primary">إتمام الدفع</h1>
        <div className="h-px flex-grow bg-primary/20 mr-8"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Checkout Form */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-8 bg-surface-container-lowest p-8 hairline-border">
            {/* Customer info */}
            <div>
              <h3 className="font-title-lg text-[18px] text-primary mb-6 border-b border-primary/10 pb-2">
                1. البيانات الشخصية
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-2">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="الاسم الكامل"
                    className="w-full bg-transparent border-b border-primary/20 focus:border-primary py-2 outline-none text-body-md"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    className="w-full bg-transparent border-b border-primary/20 focus:border-primary py-2 outline-none text-body-md"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-2">
                    رقم الهاتف *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+971 50 000 0000"
                    className="w-full bg-transparent border-b border-primary/20 focus:border-primary py-2 outline-none text-body-md text-right"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            {/* Shipping details */}
            <div className="mt-4">
              <h3 className="font-title-lg text-[18px] text-primary mb-6 border-b border-primary/10 pb-2">
                2. عنوان الشحن والتوصيل
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-2">
                    المدينة *
                  </label>
                  <select
                    name="city"
                    className="w-full bg-transparent border-b border-primary/20 focus:border-primary py-2 outline-none text-body-md cursor-pointer"
                    value={formData.city}
                    onChange={handleInputChange}
                  >
                    <option value="دبي">دبي</option>
                    <option value="أبوظبي">أبوظبي</option>
                    <option value="الشارقة">الشارقة</option>
                    <option value="عجمان">عجمان</option>
                    <option value="رأس الخيمة">رأس الخيمة</option>
                    <option value="الفجيرة">الفجيرة</option>
                    <option value="أم القيوين">أم القيوين</option>
                  </select>
                </div>
                <div>
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-2">
                    العنوان بالتفصيل *
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="الحي، اسم الشارع، رقم البناية، الشقة"
                    className="w-full bg-transparent border-b border-primary/20 focus:border-primary py-2 outline-none text-body-md"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            {/* Payment selection */}
            <div className="mt-4">
              <h3 className="font-title-lg text-[18px] text-primary mb-6 border-b border-primary/10 pb-2">
                3. طريقة الدفع
              </h3>
              <div className="flex flex-col gap-4">
                {[
                  { id: "card", title: "البطاقة الائتمانية / مدى", desc: "ادفع بشكل آمن ومشفر بواسطة بطاقتك البنكية", icon: "credit_card" },
                  { id: "apple", title: "Apple Pay", desc: "دفع سريع وسهل بلمسة واحدة", icon: "contactless" },
                  { id: "cod", title: "الدفع عند الاستلام", desc: "رسوم إضافية بقيمة 15 درهم", icon: "payments" },
                ].map((payment) => (
                  <label
                    key={payment.id}
                    className={`flex items-start gap-4 p-4 hairline-border cursor-pointer transition-all ${
                      formData.paymentMethod === payment.id
                        ? "border-[#D4AF37] bg-surface-container-low"
                        : "hover:bg-surface-container-lowest"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={payment.id}
                      className="accent-[#D4AF37] mt-1"
                      checked={formData.paymentMethod === payment.id}
                      onChange={handleInputChange}
                    />
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 font-title-lg text-[16px] text-primary">
                        <span className="material-symbols-outlined text-[#D4AF37]">{payment.icon}</span>
                        {payment.title}
                      </div>
                      <p className="font-body-md text-[13px] text-on-surface-variant/80 mt-1">{payment.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <LuxuryButton type="submit" className="w-full mt-6" disabled={loading || cart.length === 0}>
              {loading ? "جاري معالجة طلبك..." : `تأكيد الدفع بقيمة ${subtotal.toLocaleString()} درهم`}
            </LuxuryButton>
          </form>
        </div>

        {/* Sidebar Summary */}
        <div className="lg:col-span-4 mt-12 lg:mt-0">
          <div className="bg-surface-container-lowest p-8 hairline-border relative">
            <div className="absolute right-0 top-8 bottom-8 w-px bg-[#D4AF37] hidden lg:block"></div>
            <h2 className="font-headline-md text-headline-md text-primary mb-8 border-b border-outline-variant/30 pb-4">
              ملخص السلة
            </h2>

            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 items-center mb-6 pb-6 border-b border-primary/5">
                <div className="w-16 h-20 bg-surface-container overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover grayscale" src={item.image} alt={item.name} />
                </div>
                <div className="flex-grow text-[14px]">
                  <h4 className="font-title-lg text-primary">{item.name}</h4>
                  <div className="text-on-surface-variant opacity-75 mt-1">{item.volume}</div>
                  <div className="text-on-surface-variant opacity-90 mt-1">الكمية: {item.quantity}</div>
                </div>
                <div className="font-title-lg text-[14px] text-primary shrink-0">
                  {(item.price * item.quantity).toLocaleString()} درهم
                </div>
              </div>
            ))}

            <div className="space-y-4 font-body-md text-[14px]">
              <div className="flex justify-between text-on-surface-variant">
                <span>المجموع الفرعي</span>
                <span>{subtotal.toLocaleString()} درهم</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>الشحن</span>
                <span>مجاني</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>الضرائب (مشمولة)</span>
                <span>{taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} درهم</span>
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-[#D4AF37] pt-6 mt-6">
              <span className="font-title-lg text-title-lg text-primary">الإجمالي</span>
              <span className="font-headline-md text-headline-md text-primary">
                {subtotal.toLocaleString()} درهم
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
