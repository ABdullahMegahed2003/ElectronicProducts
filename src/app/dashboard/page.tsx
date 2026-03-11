"use client";

import { useMemo, useState } from "react";
import { products as initialProducts, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

type Order = {
  id: string;
  customer: string;
  status: "جديد" | "في الطريق" | "تم التسليم";
  total: number;
  createdAt: string;
};

const ordersSeed: Order[] = [
  {
    id: "ORD-2043",
    customer: "مي أحمد",
    status: "جديد",
    total: 2600,
    createdAt: "2026-03-10",
  },
  {
    id: "ORD-2042",
    customer: "جون يوسف",
    status: "في الطريق",
    total: 880,
    createdAt: "2026-03-09",
  },
  {
    id: "ORD-2041",
    customer: "ساشا عمر",
    status: "تم التسليم",
    total: 1250,
    createdAt: "2026-03-08",
  },
  {
    id: "ORD-2040",
    customer: "محمد علي",
    status: "جديد",
    total: 1650,
    createdAt: "2026-03-10",
  },
];

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>(ordersSeed);
  const [products] = useState<Product[]>(initialProducts);

  const productSales = useMemo(
    () =>
      products.map((product) => ({
        ...product,
        revenue: product.price * product.soldCount,
      })),
    [products]
  );

  const totals = useMemo(() => {
    const today = "2026-03-10";
    const todaySales = orders
      .filter((order) => order.createdAt === today)
      .reduce((sum, order) => sum + order.total, 0);
    const weekSales = orders.reduce((sum, order) => sum + order.total, 0);
    const monthSales = weekSales * 3;
    return { todaySales, weekSales, monthSales };
  }, [orders]);

  const newOrders = orders.filter((order) => order.status === "جديد");
  const inTransit = orders.filter((order) => order.status === "في الطريق");
  const delivered = orders.filter((order) => order.status === "تم التسليم");

  function updateOrderStatus(id: string, status: Order["status"]) {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1200px] space-y-10 px-[2%] py-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-semibold text-slate-950">لوحة التحكم</h1>
        <p className="text-sm text-slate-600">
          نظرة شاملة على المبيعات والطلبات والمنتجات.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { label: "مبيعات اليوم", value: totals.todaySales },
          { label: "مبيعات الأسبوع", value: totals.weekSales },
          { label: "مبيعات الشهر", value: totals.monthSales },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-sky-100/80 bg-white p-6 shadow-[var(--shadow-card)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {item.label}
            </p>
            <p className="mt-4 text-2xl font-semibold text-ochre">
              {formatPrice(item.value)}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">
              أداء المنتجات
            </h2>
            <p className="text-sm text-slate-600">
              عدد المبيعات والإيرادات لكل منتج.
            </p>
          </div>
          <div className="flex gap-2">
            {["اليوم", "الأسبوع", "الشهر"].map((label) => (
              <button
                key={label}
                className="rounded-full border border-sky-100 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 space-y-4">
          {productSales.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-sky-100/80 bg-sky-50 px-5 py-4 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-950">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-500">{item.category}</p>
              </div>
              <div className="text-sm text-slate-600">
                مبيعات: {item.soldCount} مرة
              </div>
              <div className="text-sm font-semibold text-ochre">
                {formatPrice(item.revenue)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { label: "محفظة فودافون", value: 18400 },
          { label: "تحويل بنكي", value: 22600 },
          { label: "دفع عند الاستلام", value: 9600 },
        ].map((wallet) => (
          <div
            key={wallet.label}
            className="rounded-3xl border border-sky-100/80 bg-white p-6 shadow-[var(--shadow-card)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {wallet.label}
            </p>
            <p className="mt-4 text-xl font-semibold text-ochre">
              {formatPrice(wallet.value)}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)]">
        <h2 className="text-2xl font-semibold text-slate-950">
          إدارة الطلبات
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          الطلبات مقسمة حسب الحالة لتسهيل المتابعة.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {[
            { title: "طلبات جديدة", data: newOrders },
            { title: "في الطريق", data: inTransit },
            { title: "تم التسليم", data: delivered },
          ].map((column) => (
            <div
              key={column.title}
              className="rounded-2xl border border-sky-100/80 bg-sky-50 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-700">
                {column.title}
              </h3>
              <div className="mt-4 space-y-3">
                {column.data.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-sky-100 bg-white p-4 text-sm text-slate-600"
                  >
                    <p className="font-semibold text-slate-950">{order.id}</p>
                    <p>{order.customer}</p>
                    <p className="font-semibold text-ochre">
                      {formatPrice(order.total)}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        className="rounded-full border border-sky-100 px-3 py-1 text-xs"
                        onClick={() =>
                          updateOrderStatus(order.id, "في الطريق")
                        }
                      >
                        تحديث للحالة
                      </button>
                      <button
                        className="rounded-full border border-sky-100 px-3 py-1 text-xs"
                        onClick={() => window.print()}
                      >
                        طباعة الفاتورة
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">
              إدارة المنتجات والعروض
            </h2>
            <p className="text-sm text-slate-600">
              إضافة منتجات جديدة، تعديل أو حذف، وإنشاء عروض.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/dashboard/products/new"
              className="rounded-full bg-ochre px-5 py-2 text-xs font-semibold text-white"
            >
              إضافة منتج جديد
            </a>
            <a
              href="/dashboard/offers"
              className="rounded-full border border-sky-100 px-5 py-2 text-xs font-semibold text-slate-700"
            >
              إضافة عرض جديد
            </a>
          </div>
        </div>
        <div className="mt-6 space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-3 rounded-2xl border border-sky-100/80 bg-sky-50 px-5 py-4 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-950">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-500">{product.category}</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-full border border-sky-100 px-4 py-2 text-xs text-slate-600">
                  تعديل
                </button>
                <button className="rounded-full border border-rose-200 px-4 py-2 text-xs text-rose-500">
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
