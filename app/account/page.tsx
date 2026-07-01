"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LuxuryButton } from "@/components/LuxuryButton";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("orders");

  const orders = [
    {
      id: "MOUD-8392",
      date: "2026-06-28",
      status: "delivered",
      statusString: "تم التوصيل",
      total: "2,500 درهم",
      items: ["ROYAL AMBER (100 مل) x 2"],
    },
    {
      id: "MOUD-7291",
      date: "2026-05-15",
      status: "delivered",
      statusString: "تم التوصيل",
      total: "900 درهم",
      items: ["MIDNIGHT OUD (50 مل) x 1"],
    },
  ];

  const addresses = [
    {
      id: 1,
      isDefault: true,
      title: "المنزل (الافتراضي)",
      name: "زياد الشريف",
      phone: "+971 50 123 4567",
      details: "دبي، نخلة جميرا، فيلا 24، الطابق الأرضي",
    },
    {
      id: 2,
      isDefault: false,
      title: "المكتب",
      name: "زياد الشريف",
      phone: "+971 50 123 4567",
      details: "دبي، أبراج بحيرات جميرا، برج الماس، الطابق 45، مكتب 4502",
    },
  ];

  return (
    <main className="flex-grow pt-[140px] pb-[80px] px-6 md:px-margin-desktop w-full max-w-container-max mx-auto">
      {/* Title */}
      <div className="flex items-center gap-4 mb-16">
        <h1 className="font-display-lg text-display-lg text-primary">حسابي</h1>
        <div className="h-px flex-grow bg-primary/20 mr-8"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Sidebar Menu */}
        <div className="lg:col-span-3">
          <div className="bg-surface-container-lowest p-6 hairline-border flex flex-col gap-2">
            {[
              { id: "orders", name: "طلباتي السابقة", icon: "history" },
              { id: "addresses", name: "دفتر العناوين", icon: "home_pin" },
              { id: "details", name: "تفاصيل الحساب", icon: "manage_accounts" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 text-right py-3 px-4 transition-all text-[15px] font-medium border-r-2 ${
                  activeTab === tab.id
                    ? "border-[#D4AF37] text-[#D4AF37] bg-surface-container-low"
                    : "border-transparent text-on-surface-variant hover:text-primary"
                } cursor-pointer`}
              >
                <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
            <div className="h-px bg-primary/10 my-4"></div>
            <button
              onClick={() => alert("تم تسجيل الخروج بنجاح")}
              className="flex items-center gap-3 text-right py-3 px-4 text-[#ba1a1a] hover:bg-red-50 transition-colors text-[15px] font-medium cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              تسجيل الخروج
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-9">
          {activeTab === "orders" && (
            <div className="flex flex-col gap-6">
              <h2 className="font-headline-md text-[22px] text-primary mb-2">الطلبات السابقة</h2>
              {orders.map((order) => (
                <div key={order.id} className="bg-surface-container-lowest p-6 hairline-border">
                  <div className="flex flex-wrap justify-between items-center mb-4 pb-4 border-b border-primary/5 gap-4">
                    <div>
                      <span className="font-label-sm text-[11px] text-on-surface-variant block mb-1">رقم الطلب</span>
                      <span className="font-title-lg text-[16px] text-primary">{order.id}</span>
                    </div>
                    <div>
                      <span className="font-label-sm text-[11px] text-on-surface-variant block mb-1">تاريخ الطلب</span>
                      <span className="font-body-md text-[14px] text-on-surface-variant">{order.date}</span>
                    </div>
                    <div>
                      <span className="font-label-sm text-[11px] text-on-surface-variant block mb-1">حالة الطلب</span>
                      <span className="inline-block px-3 py-1 bg-green-50 text-[#735c00] text-[12px] font-bold hairline-border-gold">
                        {order.statusString}
                      </span>
                    </div>
                    <div>
                      <span className="font-label-sm text-[11px] text-on-surface-variant block mb-1">المجموع</span>
                      <span className="font-title-lg text-[16px] text-primary">{order.total}</span>
                    </div>
                  </div>
                  <div>
                    <span className="font-label-sm text-[11px] text-on-surface-variant block mb-2">العطور المطلوبة</span>
                    <ul className="list-disc list-inside text-body-md text-on-surface-variant/90 space-y-1 pr-2">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="list-item">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-headline-md text-[22px] text-primary">دفتر العناوين</h2>
                <LuxuryButton variant="secondary" className="!py-2 !px-4" onClick={() => alert("إضافة عنوان جديد غير متوفرة في العرض التوضيحي")}>
                  إضافة عنوان جديد
                </LuxuryButton>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {addresses.map((address) => (
                  <div key={address.id} className={`p-6 bg-surface-container-lowest hairline-border relative flex flex-col justify-between min-h-[180px] ${address.isDefault ? "border-[#D4AF37]" : ""}`}>
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-title-lg text-[16px] text-primary">{address.title}</h4>
                        {address.isDefault && (
                          <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 border border-[#D4AF37]/30">الافتراضي</span>
                        )}
                      </div>
                      <p className="font-body-md text-[14px] text-primary font-semibold mb-1">{address.name}</p>
                      <p className="font-body-md text-[13px] text-on-surface-variant mb-1">{address.details}</p>
                      <p className="font-body-md text-[13px] text-on-surface-variant/80">{address.phone}</p>
                    </div>
                    <div className="flex gap-4 mt-6 pt-4 border-t border-primary/5 text-[13px] font-semibold">
                      <button className="text-primary hover:text-[#D4AF37] cursor-pointer">تعديل</button>
                      <button className="text-[#ba1a1a] hover:opacity-80 cursor-pointer" onClick={() => alert("لا يمكن حذف العنوان الافتراضي")}>حذف</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "details" && (
            <div className="flex flex-col gap-6 bg-surface-container-lowest p-8 hairline-border">
              <h2 className="font-headline-md text-[22px] text-primary mb-4 border-b border-primary/10 pb-2">تفاصيل الحساب الشخصية</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-1">الاسم الأول</label>
                  <input type="text" className="w-full bg-transparent border-b border-primary/20 py-2 focus:border-primary outline-none" defaultValue="زياد" />
                </div>
                <div>
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-1">اسم العائلة</label>
                  <input type="text" className="w-full bg-transparent border-b border-primary/20 py-2 focus:border-primary outline-none" defaultValue="الشريف" />
                </div>
                <div className="md:col-span-2">
                  <label className="font-label-sm text-[11px] text-on-surface-variant block mb-1">البريد الإلكتروني</label>
                  <input type="email" className="w-full bg-transparent border-b border-primary/20 py-2 focus:border-primary outline-none" defaultValue="ziad@example.com" />
                </div>
              </div>
              <LuxuryButton className="w-fit mt-4" onClick={() => alert("تم حفظ التعديلات بنجاح!")}>حفظ التعديلات</LuxuryButton>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
