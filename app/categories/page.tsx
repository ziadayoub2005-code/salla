"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

function CategoriesContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") || "all";

  const [selectedCategory, setSelectedCategory] = useState(initialType);
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    setSelectedCategory(searchParams.get("type") || "all");
  }, [searchParams]);

  // Filter products
  const filteredProducts = PRODUCTS.filter((product) => {
    // Category Filter
    let matchesCategory = true;
    if (selectedCategory !== "all") {
      if (selectedCategory === "oriental") {
        matchesCategory = product.notes.includes("OUD") || product.notes.includes("AMBER") || product.notes.includes("MYRRH");
      } else if (selectedCategory === "french") {
        matchesCategory = product.notes.includes("VANILLA") || product.notes.includes("SPICES") || product.notes.includes("ROSE");
      } else if (selectedCategory === "men") {
        matchesCategory = product.notes.includes("OUD") || product.notes.includes("MYRRH") || product.notes.includes("INCENSE") || product.name.includes("MIDNIGHT") || product.name.includes("ROYAL") || product.name.includes("GOLDEN");
      } else if (selectedCategory === "women") {
        matchesCategory = product.notes.includes("VANILLA") || product.notes.includes("ROSE") || product.notes.includes("MUSK");
      }
    }

    // Search Query Filter
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.notes.some((note) => note.toLowerCase().includes(searchQuery.toLowerCase()));

    // Price Filter
    const matchesPrice = product.price <= maxPrice;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (sortBy === "name-asc") {
      return a.name.localeCompare(b.name);
    }
    return 0; // Default
  });

  return (
    <main className="flex-grow pt-[140px] pb-[80px] px-6 md:px-margin-desktop w-full max-w-container-max mx-auto">
      {/* Title */}
      <div className="flex items-center gap-4 mb-12">
        <h1 className="font-display-lg text-display-lg text-primary">تشكيلة العطور الفاخرة</h1>
        <div className="h-px flex-grow bg-primary/20 mr-8"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Filters Sidebar (Right Side in RTL) */}
        <div className="lg:col-span-3 flex flex-col gap-8 lg:sticky lg:top-[120px] h-fit">
          <div className="bg-surface-container-lowest p-6 hairline-border">
            <h3 className="font-title-lg text-title-lg text-primary mb-6 border-b border-primary/10 pb-2">فلترة متقدمة</h3>

            {/* Search */}
            <div className="mb-6">
              <label className="font-label-sm text-[11px] text-on-surface-variant block mb-2">البحث</label>
              <div className="flex border-b border-primary pb-1">
                <input
                  type="text"
                  placeholder="ابحث عن عطر أو مكون..."
                  className="bg-transparent border-none outline-none w-full text-body-md placeholder:text-outline/60 focus:ring-0 p-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant">search</span>
              </div>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <label className="font-label-sm text-[11px] text-on-surface-variant block mb-3">التصنيف</label>
              <div className="flex flex-col gap-2">
                {[
                  { id: "all", name: "كل العطور" },
                  { id: "oriental", name: "عطور شرقية" },
                  { id: "french", name: "عطور فرنسية" },
                  { id: "men", name: "عطور رجالية" },
                  { id: "women", name: "عطور نسائية" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`text-right py-2 px-3 transition-colors text-[14px] font-medium border-r-2 ${
                      selectedCategory === cat.id
                        ? "border-[#D4AF37] text-[#D4AF37] bg-surface-container-low"
                        : "border-transparent text-on-surface-variant hover:text-primary"
                    } cursor-pointer`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="font-label-sm text-[11px] text-on-surface-variant">السعر الأقصى</label>
                <span className="font-title-lg text-[14px] text-primary">{maxPrice} درهم</span>
              </div>
              <input
                type="range"
                min="500"
                max="2500"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-on-surface-variant/70 mt-1">
                <span>500 درهم</span>
                <span>2,500 درهم</span>
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="font-label-sm text-[11px] text-on-surface-variant block mb-2">ترتيب حسب</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-transparent border-b border-primary/20 focus:border-primary focus:ring-0 py-2 text-[14px] outline-none cursor-pointer"
              >
                <option value="default">الافتراضي</option>
                <option value="price-asc">السعر: من الأقل إلى الأعلى</option>
                <option value="price-desc">السعر: من الأعلى إلى الأقل</option>
                <option value="name-asc">الاسم: أ-ي</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-surface-container-lowest hairline-border">
              <span className="material-symbols-outlined text-[48px] text-on-surface-variant/40 mb-4 block">
                sentiment_dissatisfied
              </span>
              <p className="font-body-md text-on-surface-variant">لا توجد عطور تطابق خيارات الفلترة المحددة.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense fallback={<div className="pt-[140px] text-center">جاري التحميل...</div>}>
      <CategoriesContent />
    </Suspense>
  );
}
