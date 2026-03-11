import type { Metadata } from "next";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "الطلبات | متجري الشخصي",
  description: "متابعة الطلبات وتفاصيل كل طلب داخل المتجر.",
};

const orders = [
  {
    id: "ORD-1043",
    customer: "مي أحمد",
    status: "جاري التجهيز",
    total: 2600,
    date: "2026-03-08",
    items: [
      { name: "حامل لابتوب للمحتوى", qty: 1, price: 950 },
      { name: "محطة USB-C متعددة", qty: 1, price: 1650 },
    ],
    address: "القاهرة، مدينة نصر، شارع الطيران",
    phone: "0100-555-0120",
  },
  {
    id: "ORD-1042",
    customer: "جون يوسف",
    status: "تم الشحن",
    total: 880,
    date: "2026-03-06",
    items: [{ name: "إضاءة حلقيّة احترافية", qty: 1, price: 880 }],
    address: "الجيزة، الدقي، شارع محي الدين",
    phone: "0100-555-0198",
  },
  {
    id: "ORD-1041",
    customer: "ساشا عمر",
    status: "تم التسليم",
    total: 1250,
    date: "2026-03-04",
    items: [{ name: "ميكروفون صانع المحتوى", qty: 1, price: 1250 }],
    address: "الإسكندرية، سموحة، شارع فوزي معاذ",
    phone: "0100-555-0166",
  },
];

export default function OrdersPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-10 px-6 py-16">
      <header className="space-y-2">
        <h1 className="text-4xl font-semibold text-slate-950">الطلبات</h1>
        <p className="text-sm text-slate-600">
          تابع حالة كل طلب واطلع على التفاصيل والشحن.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    {order.id}
                  </p>
                  <h2 className="text-lg font-semibold text-slate-950">
                    {order.customer}
                  </h2>
                </div>
                <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-slate-600">
                  {order.status}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                <span>
                  {new Date(order.date).toLocaleDateString("ar-EG", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="font-semibold text-ochre">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                تفاصيل الطلب
              </p>
              <h2 className="text-2xl font-semibold text-slate-950">
                {orders[0].id}
              </h2>
            </div>
            <span className="rounded-full bg-sand px-4 py-2 text-xs font-semibold text-slate-600">
              {orders[0].status}
            </span>
          </div>
          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-950">
                المنتجات
              </h3>
              {orders[0].items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm text-slate-600"
                >
                  <span>
                    {item.name} x{item.qty}
                  </span>
                  <span className="font-semibold text-slate-950">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-950">
                بيانات الشحن
              </h3>
              <p className="text-sm text-slate-600">{orders[0].address}</p>
              <p className="text-sm text-slate-600">{orders[0].phone}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-950">
                ملخص الدفع
              </h3>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>الإجمالي</span>
                <span className="font-semibold text-ochre">
                  {formatPrice(orders[0].total)}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-full bg-slate-950 px-5 py-2 text-xs font-semibold text-sand"
              >
                تحديث الحالة
              </button>
              <button
                type="button"
                className="rounded-full border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-700"
              >
                طباعة الفاتورة
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
