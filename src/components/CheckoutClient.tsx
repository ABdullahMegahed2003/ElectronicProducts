"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

type Props = {
  product: Product;
  initialQty?: number;
};

type PaymentMethod = "cash" | "bank" | "vodafone";

export function CheckoutClient({ product, initialQty = 1 }: Props) {
  const [qty, setQty] = useState(initialQty);
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  const [submitted, setSubmitted] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);

  const total = useMemo(() => product.price * qty, [product.price, qty]);

  return (
    <section className="mt-10 space-y-6">
      {!submitted ? (
        <div className="print-area rounded-3xl border border-sky-100/80 bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-2xl font-semibold text-slate-950">بيانات الشحن</h2>
          <form className="mt-6 grid gap-4 md:grid-cols-2">
            <input
              placeholder="الاسم بالكامل"
              className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
            />
            <input
              placeholder="رقم الهاتف"
              className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
            />
            <input
              placeholder="رقم واتساب"
              className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
            />
            <input
              placeholder="العنوان بالتفصيل"
              className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm md:col-span-2"
            />
            <select className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm md:col-span-2">
              <option>عرفتنا منين؟</option>
              <option>فيسبوك</option>
              <option>إنستجرام</option>
              <option>يوتيوب</option>
              <option>إعلان</option>
              <option>ترشيح</option>
            </select>
          </form>

          <div className="mt-8 border-t border-sky-100 pt-6">
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                setShowInvoice(false);
                setTimeout(() => setShowInvoice(true), 1800);
              }}
              className="rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white"
            >
              اشترِ الآن
            </button>
          </div>
        </div>
      ) : (
        <>
          {!showInvoice ? (
            <div className="relative overflow-hidden rounded-3xl border border-sky-100/80 bg-white p-10 text-center shadow-[var(--shadow-card)]">
              <div className="absolute -top-10 left-10 h-24 w-24 rounded-full bg-sky-200/70 blur-2xl" />
              <div className="absolute -top-6 right-12 h-16 w-16 rounded-full bg-ochre/30 blur-xl" />
              <h2 className="text-3xl font-semibold text-slate-950">
                تم إتمام العملية بنجاح
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                جاري تجهيز الفاتورة خلال لحظات.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-3xl">
                <span className="animate-bounce">•</span>
                <span className="animate-bounce [animation-delay:150ms]">•</span>
                <span className="animate-bounce [animation-delay:300ms]">•</span>
                <span className="animate-bounce [animation-delay:450ms]">•</span>
              </div>
            </div>
          ) : (
            <div className="print-area rounded-3xl border border-sky-100/80 bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-lg font-semibold text-slate-950">الفاتورة</h3>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>{product.name}</span>
                  <span>
                    {qty} x {formatPrice(product.price)}
                  </span>
                </div>
                <div className="flex items-center justify-between font-semibold text-slate-950">
                  <span>الإجمالي</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print mt-5 rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white"
              >
                تنزيل الفاتورة PDF
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
