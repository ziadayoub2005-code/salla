"use client";

import React, { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { LuxuryButton } from "@/components/LuxuryButton";
import { ProductCard } from "@/components/ProductCard";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const { addToCart } = useCart();

  // Get similar products
  const similarProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main className="flex-grow pt-[140px] pb-[80px] px-6 md:px-margin-desktop w-full max-w-container-max mx-auto">
      {/* Breadcrumbs */}
      <div className="flex gap-2 text-[12px] font-label-sm text-on-surface-variant/70 mb-12">
        <Link href="/" className="hover:text-primary transition-colors">الرئيسية</Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-primary transition-colors">العطور</Link>
        <span>/</span>
        <span className="text-primary">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
        {/* Left Side: Product Image (LTR/RTL Mirroring) */}
        <div className="md:col-span-6 bg-surface-container-lowest hairline-border p-8 flex items-center justify-center">
          <div className="w-full aspect-[4/5] bg-surface-container overflow-hidden">
            <img
              className="w-full h-full object-cover grayscale hover:grayscale-0 scale-100 hover:scale-105 transition-all duration-700"
              src={product.image}
              alt={product.name}
            />
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="md:col-span-6 flex flex-col justify-between py-4">
          <div>
            <div className="flex gap-2 mb-4">
              {product.notes.map((note, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 hairline-border font-label-sm text-[11px] text-primary"
                >
                  {note}
                </span>
              ))}
            </div>

            <h1 className="font-display-lg text-[36px] md:text-[48px] text-primary mb-3">
              {product.name}
            </h1>

            <p className="font-label-sm text-label-sm text-on-surface-variant mb-6 pb-4 border-b border-primary/10">
              {product.volume}
            </p>

            <span className="font-headline-md text-headline-md text-[#D4AF37] block mb-8">
              {product.priceString}
            </span>

            <p className="font-body-md text-on-surface-variant text-[16px] leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Story/Note section */}
            <div className="bg-surface-container-low p-6 hairline-border-gold border-r-4 border-r-[#D4AF37] mb-10">
              <h3 className="font-title-lg text-[16px] text-primary mb-2">قصة العطر</h3>
              <p className="font-body-md text-on-surface-variant text-[14px] leading-relaxed">
                كل قطرة من {product.name} تروي فصلاً من الفخامة. تم انتقاء المكونات بعناية بالغة من أجود حقول الزهور ومنابت الأخشاب النادرة في الهند وكمبوديا لخلق تحفة عطرية حصرية تليق بمناسباتكم الراقية.
              </p>
            </div>
          </div>

          <div>
            {/* Quantity / Add to Cart Action */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <LuxuryButton
                onClick={() => {
                  addToCart(product);
                  alert(`تمت إضافة ${product.name} إلى السلة!`);
                }}
                className="w-full sm:w-auto flex-grow"
              >
                أضف إلى السلة
                <span className="material-symbols-outlined text-[18px] block">shopping_bag</span>
              </LuxuryButton>
              <Link href="/cart" className="w-full sm:w-auto">
                <LuxuryButton variant="secondary" className="w-full">
                  عرض السلة
                </LuxuryButton>
              </Link>
            </div>

            <div className="mt-8 flex gap-6 text-[12px] text-on-surface-variant/80">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#D4AF37]">local_shipping</span>
                <span>شحن مجاني وسريع</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#D4AF37]">workspace_premium</span>
                <span>عطر أصلي 100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scent Structure */}
      <section className="py-16 border-t border-outline-variant/30 mb-20">
        <h2 className="font-headline-md text-[24px] text-primary mb-10 text-center">النوتة العطرية والتركيب</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter text-center">
          <div className="p-6 bg-surface-container-low hairline-border">
            <span className="font-label-sm text-[11px] text-[#D4AF37] tracking-widest block mb-2">قمة العطر (الإفتتاحية)</span>
            <h4 className="font-title-lg text-[18px] text-primary mb-2">الزعفران والبرغموت</h4>
            <p className="font-body-md text-on-surface-variant text-[14px]">انتعاش فوري مع لمحة شرقية دافئة ترحب بك في اللحظات الأولى.</p>
          </div>
          <div className="p-6 bg-surface-container-low hairline-border">
            <span className="font-label-sm text-[11px] text-[#D4AF37] tracking-widest block mb-2">قلب العطر (الوسط)</span>
            <h4 className="font-title-lg text-[18px] text-primary mb-2">{product.notes.join(" و ")}</h4>
            <p className="font-body-md text-on-surface-variant text-[14px]">الروح الحقيقية للعطر التي تفوح لساعات طوال وتأسر الحواس.</p>
          </div>
          <div className="p-6 bg-surface-container-low hairline-border">
            <span className="font-label-sm text-[11px] text-[#D4AF37] tracking-widest block mb-2">قاعدة العطر (الخاتمة)</span>
            <h4 className="font-title-lg text-[18px] text-primary mb-2">الخشب، الصندل، والمسك</h4>
            <p className="font-body-md text-on-surface-variant text-[14px]">استقرار دافئ وفاخر يرسخ على الملابس ويدوم لأيام طوال.</p>
          </div>
        </div>
      </section>

      {/* Suggested Products Grid */}
      <section className="border-t border-outline-variant/30 pt-16">
        <div className="flex justify-between items-center mb-10">
          <h2 className="font-headline-md text-[24px] text-primary">قد يعجبك أيضاً</h2>
          <Link href="/categories" className="text-[14px] text-on-surface-variant hover:text-[#D4AF37]">
            تصفح جميع العطور
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter">
          {similarProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
