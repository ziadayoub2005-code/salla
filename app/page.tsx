"use client";

import React from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { LuxuryButton } from "@/components/LuxuryButton";

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 3);
  const bestSellers = PRODUCTS.slice(1, 5);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center bg-black overflow-hidden">
        {/* Ambient Dark Overlay with Background Image */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=1600"
            alt="Majestic Oud Background"
            className="w-full h-full object-cover scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 z-0"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <span className="font-label-sm text-[12px] md:text-[14px] text-[#D4AF37] tracking-[0.3em] uppercase mb-4 block">
            نـقـاء الـتـراث وفـخـامـة الـحـاضـر
          </span>
          <h1 className="font-display-lg text-[40px] md:text-[64px] text-white tracking-tight leading-tight mb-8">
            عطورٌ تُروى كـالحكايات الفاخرة
          </h1>
          <p className="font-body-md text-zinc-300 max-w-2xl text-[16px] md:text-[18px] leading-relaxed mb-10 opacity-90">
            مجموعة حصرية من أرقى عطور العود والعنبر والورد المصممة بأسلوب تحريري راقٍ لتعكس جاذبيتكم الخاصة وتجسد الهوية الشرقية الأصيلة بلمسة عصرية.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/categories">
              <LuxuryButton>اكتشف المجموعة</LuxuryButton>
            </Link>
            <Link href="/quiz">
              <LuxuryButton variant="secondary">ابحث عن عطرك الخاص</LuxuryButton>
            </Link>
          </div>
        </div>

        {/* Decorative Golden Line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-[#D4AF37]/50"></div>
      </section>

      {/* Categories Banner (Horizontal Scroll or Grid) */}
      <section className="py-20 px-6 md:px-margin-desktop bg-surface max-w-container-max mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="font-label-sm text-[11px] text-[#D4AF37] tracking-[0.2em] uppercase mb-2 block">
              تصفح حسب الذوق
            </span>
            <h2 className="font-headline-md text-[28px] md:text-headline-md text-primary">التصنيفات الحصرية</h2>
          </div>
          <Link href="/categories" className="text-[14px] text-on-surface-variant hover:text-[#D4AF37] border-b border-primary/20 pb-1 mt-4 md:mt-0 transition-colors">
            عرض جميع التصنيفات
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {[
            { name: "عطور شرقية", desc: "أصالة العود والمسك", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400", filter: "oriental" },
            { name: "عطور فرنسية", desc: "رقة الزهور والفاكهة", img: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=400", filter: "french" },
            { name: "عطور رجالية", desc: "عمق الجلود والأخشاب", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=400", filter: "men" },
            { name: "عطور نسائية", desc: "جاذبية الفانيليا والمسك", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=400", filter: "women" },
          ].map((cat, i) => (
            <Link href={`/categories?type=${cat.filter}`} key={i} className="group relative aspect-[4/5] bg-surface-container overflow-hidden border border-outline-variant/30 hover:border-[#D4AF37] transition-colors duration-300">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 right-6 left-6 text-white text-right">
                <h3 className="font-title-lg text-[18px] md:text-[20px] mb-1">{cat.name}</h3>
                <p className="font-body-md text-[12px] opacity-75">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-surface-container-low border-y border-outline-variant/30">
        <div className="px-6 md:px-margin-desktop max-w-container-max mx-auto w-full">
          <div className="text-center mb-16 max-w-xl mx-auto">
            <span className="font-label-sm text-[11px] text-[#D4AF37] tracking-[0.2em] uppercase mb-2 block">
              اختيارات النخبة
            </span>
            <h2 className="font-headline-md text-headline-md text-primary mb-4">الأكثر مبيعاً</h2>
            <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Scent Quiz Interactive Banner */}
      <section className="py-24 px-6 md:px-margin-desktop bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1600"
            alt="Scent quiz ambient"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
          <span className="font-label-sm text-[12px] text-[#D4AF37] tracking-[0.3em] mb-4 uppercase">
            ابحث عن توقيعك العطري
          </span>
          <h2 className="font-headline-md text-[32px] md:text-[40px] mb-6 leading-tight">
            دعنا نساعدك في اختيار عطر شخصيتك
          </h2>
          <p className="font-body-md text-zinc-400 text-[15px] md:text-[16px] leading-relaxed mb-10 max-w-xl">
            أجب على بضعة أسئلة بسيطة حول شخصيتك، أسلوبك والمناسبات المفضلة لديك، وسيقوم محركنا الذكي باقتراح العطر المناسب لك تماماً.
          </p>
          <Link href="/quiz">
            <LuxuryButton>ابدأ الاختبار الآن</LuxuryButton>
          </Link>
        </div>
      </section>

      {/* Testimonials / Reviews */}
      <section className="py-24 px-6 md:px-margin-desktop bg-surface max-w-container-max mx-auto w-full">
        <div className="text-center mb-16 max-w-xl mx-auto">
          <span className="font-label-sm text-[11px] text-[#D4AF37] tracking-[0.2em] uppercase mb-2 block">
            آراء النخبة
          </span>
          <h2 className="font-headline-md text-headline-md text-primary">قالوا عن Majestic Oud</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {[
            {
              quote: "عطر Royal Amber هو تحفة فنية بكل معنى الكلمة. الثبات والفوحان يتجاوزان التوقعات، والتصميم كلاسيكي رائع يعكس الفخامة.",
              author: "عبد الرحمن المري",
              role: "جامع عطور فاخرة",
            },
            {
              quote: "Midnight Oud يمنحك حضوراً فورياً أينما ذهبت. عطر عميق وغامض ومناسب جداً للمناسبات الرسمية والاجتماعات الهامة.",
              author: "سارة الهاشمي",
              role: "مصممة أزياء",
            },
            {
              quote: "تجربة التسوق رائعة ومحرك اقتراح العطر ساعدني في اختيار العطر المناسب لشخصيتي وهديتي القادمة.",
              author: "خالد السويدي",
              role: "عميل دائم",
            },
          ].map((item, i) => (
            <div key={i} className="p-8 bg-surface-container-lowest hairline-border relative text-center">
              <span className="text-[#D4AF37] text-4xl font-serif mb-4 block">“</span>
              <p className="font-body-md text-on-surface-variant text-[15px] leading-relaxed mb-6 italic">
                {item.quote}
              </p>
              <div className="font-title-lg text-[15px] text-primary mb-1">{item.author}</div>
              <div className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">{item.role}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
