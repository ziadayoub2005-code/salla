"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { LuxuryButton } from "@/components/LuxuryButton";

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const { addToCart } = useCart();

  const questions = [
    {
      question: "ما هو الطابع العطري الذي تفضله أكثر؟",
      options: [
        { text: "غني، عميق، وخشبي مهيب", value: "deep" },
        { text: "دافئ، حلو، وناعم الملمس", value: "sweet" },
        { text: "منعش، زهري، وخفيف الحضور", value: "floral" },
        { text: "حار، جلدي، ومفعم بالغموض", value: "spicy" },
      ],
    },
    {
      question: "ما هي المناسبة الأساسية التي تبحث عن عطر لها؟",
      options: [
        { text: "المناسبات الرسمية والاجتماعات الهامة", value: "formal" },
        { text: "الاستخدام اليومي والمكتب", value: "daily" },
        { text: "الأمسيات الخاصة واللقاءات الهادئة", value: "night" },
        { text: "كل الأوقات والفصول", value: "all" },
      ],
    },
    {
      question: "أي من هذه المكونات الفاخرة يجذبك أكثر؟",
      options: [
        { text: "العود الكمبودي المعتق", value: "oud" },
        { text: "العنبر الملكي الدافئ", value: "amber" },
        { text: "الورد الجوري التركي والمسك", value: "rose" },
        { text: "الزعفران وحرارة التوابل", value: "saffron" },
      ],
    },
  ];

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1); // Go to results
    }
  };

  const getRecommendedProduct = () => {
    // Basic logic to match products
    const mainPreference = answers[0];
    const ingredientPreference = answers[2];

    if (ingredientPreference === "oud" || mainPreference === "deep") {
      return PRODUCTS.find((p) => p.id === "midnight-oud") || PRODUCTS[1];
    }
    if (ingredientPreference === "amber" || mainPreference === "sweet") {
      return PRODUCTS.find((p) => p.id === "royal-amber") || PRODUCTS[0];
    }
    if (ingredientPreference === "rose" || mainPreference === "floral") {
      return PRODUCTS.find((p) => p.id === "desert-rose") || PRODUCTS[3];
    }
    if (ingredientPreference === "saffron" || mainPreference === "spicy") {
      return PRODUCTS.find((p) => p.id === "gilded-saffron") || PRODUCTS[2];
    }

    return PRODUCTS[0]; // Default fallback
  };

  const handleReset = () => {
    setStep(0);
    setAnswers([]);
  };

  const recommendation = step >= questions.length ? getRecommendedProduct() : null;

  return (
    <main className="flex-grow pt-[140px] pb-[80px] px-6 md:px-margin-desktop w-full max-w-3xl mx-auto">
      {/* Title */}
      <div className="flex items-center gap-4 mb-16">
        <h1 className="font-display-lg text-display-lg text-primary">اكتشف توقيعك العطري</h1>
        <div className="h-px flex-grow bg-primary/20 mr-8"></div>
      </div>

      <div className="bg-surface-container-lowest p-8 md:p-12 hairline-border relative">
        {step < questions.length ? (
          <div>
            {/* Step indicator */}
            <div className="flex justify-between items-center mb-8">
              <span className="font-label-sm text-[11px] text-[#D4AF37] tracking-widest uppercase">
                السؤال {step + 1} من {questions.length}
              </span>
              <div className="flex gap-2">
                {questions.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-8 h-1 transition-all duration-300 ${
                      idx <= step ? "bg-[#D4AF37]" : "bg-primary/10"
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            <h2 className="font-headline-md text-[24px] md:text-[28px] text-primary mb-10 leading-snug">
              {questions[step].question}
            </h2>

            <div className="flex flex-col gap-4">
              {questions[step].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt.value)}
                  className="w-full text-right p-5 bg-surface hover:bg-surface-container-low border border-outline-variant/30 hover:border-[#D4AF37] font-body-md text-[16px] text-primary transition-all duration-300 active:scale-[0.99] cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          recommendation && (
            <div className="text-center flex flex-col items-center">
              <span className="font-label-sm text-[12px] text-[#D4AF37] tracking-[0.25em] mb-4 uppercase">
                تم العثور على عطر توقيعك
              </span>
              <h2 className="font-headline-md text-[32px] text-primary mb-10 leading-snug">
                العطر الأنسب لشخصيتك هو {recommendation.name}
              </h2>

              <div className="w-48 aspect-[4/5] bg-surface-container overflow-hidden mb-8 border border-outline-variant/40 hover:border-[#D4AF37] transition-all">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  src={recommendation.image}
                  alt={recommendation.name}
                />
              </div>

              <p className="font-body-md text-[16px] text-on-surface-variant max-w-md mb-4">
                بناءً على تفضيلاتك للعطور الـ {answers[0] === "deep" ? "العميقة" : answers[0] === "sweet" ? "الدافئة" : answers[0] === "floral" ? "الزهورية" : "المثيرة"} ومناسباتك الـ {answers[1] === "formal" ? "الرسمية" : "اليومية"}، فإن {recommendation.name} هو الخيار المثالي لك.
              </p>

              <div className="flex gap-2 mb-8">
                {recommendation.notes.map((note, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 hairline-border font-label-sm text-[11px] text-primary"
                  >
                    {note}
                  </span>
                ))}
              </div>

              <div className="font-headline-md text-headline-md text-[#D4AF37] mb-10">
                {recommendation.priceString}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                <LuxuryButton
                  onClick={() => {
                    addToCart(recommendation);
                    alert(`تم إضافة ${recommendation.name} لسلتك بنجاح!`);
                  }}
                >
                  أضف عطر توقيعك إلى السلة
                </LuxuryButton>
                <button
                  onClick={handleReset}
                  className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer py-4 px-6 border border-primary/10 hover:border-primary/30"
                >
                  إعادة الاختبار
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </main>
  );
}
