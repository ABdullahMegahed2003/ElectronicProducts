import type { Metadata } from "next";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "الدفع / التواصل | متجري الشخصي",
  description:
    "ابدأ الدفع الإلكتروني أو تواصل مباشرة مع البائع.",
};

type PageProps = {
  searchParams?: { product?: string };
};

export default function CheckoutPage({ searchParams }: PageProps) {
  const selected = products.find((item) => item.id === searchParams?.product);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-12 px-6 py-16">
      <header className="space-y-2">
        <h1 className="text-4xl font-semibold text-slate-950">
          الدفع أو التواصل
        </h1>
        <p className="text-sm text-slate-600">
          اختر بوابة الدفع أو تواصل مباشرة مع البائع.
        </p>
      </header>

      {selected ? (
        <section className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-[var(--shadow-card)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                المنتج المختار
              </p>
              <h2 className="text-2xl font-semibold text-slate-950">
                {selected.name}
              </h2>
              <p className="text-sm text-slate-600">{selected.category}</p>
            </div>
            <span className="text-lg font-semibold text-ochre">
              {formatPrice(selected.price)}
            </span>
          </div>
        </section>
      ) : null}

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-[var(--shadow-card)]">
          <h2 className="text-2xl font-semibold text-slate-950">
            بوابات الدفع
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            اربط Stripe أو PayPal عندما تكون جاهزًا لقبول بطاقات الدفع.
          </p>
          <div className="mt-6 space-y-3">
            <button
              type="button"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
            >
              ربط Stripe
            </button>
            <button
              type="button"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
            >
              ربط PayPal
            </button>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            الأزرار للتجربة حتى يتم ربط النظام فعليًا.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-[var(--shadow-card)]">
          <h2 className="text-2xl font-semibold text-slate-950">
            تواصل مباشر
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            تفضل طلبًا مخصصًا أو دفعًا يدويًا؟ تواصل الآن.
          </p>
          <div className="mt-6 space-y-3">
            <a
              href="https://wa.me/15550120"
              className="flex w-full items-center justify-center rounded-2xl bg-moss px-4 py-3 text-sm font-semibold text-white transition hover:bg-moss/90"
            >
              تواصل عبر واتساب
            </a>
            <a
              href="mailto:sales@atelierstore.com"
              className="flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
            >
              بريد البائع
            </a>
          </div>
          <div className="mt-6 text-xs text-slate-500">
            عدّل رقم واتساب والبريد الإلكتروني قبل الإطلاق.
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">
              هل تحتاج مساعدة؟
            </h2>
            <p className="text-sm text-slate-600">
              تواصل مع فريق المتجر لأي استفسار قبل إتمام الطلب.
            </p>
          </div>
          <a
            href="mailto:sales@atelierstore.com"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
          >
            تواصل الآن
          </a>
        </div>
      </section>
    </main>
  );
}
