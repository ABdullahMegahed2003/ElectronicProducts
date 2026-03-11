"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

type Props = {
  products: Product[];
};

const sortOptions = [
  { value: "newest", label: "الأحدث" },
  { value: "best", label: "الأكثر مبيعًا" },
  { value: "price-asc", label: "السعر: من الأقل" },
  { value: "price-desc", label: "السعر: من الأعلى" },
];

export function ProductGrid({ products }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");

  const categories = useMemo(() => {
    const set = new Set(products.map((product) => product.category));
    return ["الكل", ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : undefined;
    const max = maxPrice ? Number(maxPrice) : undefined;

    const results = products.filter((product) => {
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);
      const matchesCategory = category === "الكل" || product.category === category;
      const matchesMin = min === undefined || product.price >= min;
      const matchesMax = max === undefined || product.price <= max;

      return matchesQuery && matchesCategory && matchesMin && matchesMax;
    });

    return results.sort((a, b) => {
      if (sort === "best") {
        return b.soldCount - a.soldCount;
      }
      if (sort === "price-asc") {
        return a.price - b.price;
      }
      if (sort === "price-desc") {
        return b.price - a.price;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [category, maxPrice, minPrice, products, query, sort]);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-[var(--shadow-card)] backdrop-blur">
        <div className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              بحث سريع
            </label>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث بالاسم أو الوصف"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-ochre focus:ring-2 focus:ring-ochre/20"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              الفئة
            </label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-ochre focus:ring-2 focus:ring-ochre/20"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              ترتيب حسب
            </label>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-ochre focus:ring-2 focus:ring-ochre/20"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              أقل سعر
            </label>
            <input
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="0"
              type="number"
              min="0"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-ochre focus:ring-2 focus:ring-ochre/20"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              أعلى سعر
            </label>
            <input
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="1000"
              type="number"
              min="0"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-ochre focus:ring-2 focus:ring-ochre/20"
            />
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="inline-flex h-10 items-center rounded-full bg-sand px-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              {filtered.length} منتج
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("الكل");
                setMinPrice("");
                setMaxPrice("");
                setSort("newest");
              }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 transition hover:text-slate-950"
            >
              إعادة تعيين
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product, index) => (
          <article
            key={product.id}
            className="group fade-in flex h-[380px] flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[var(--shadow-card)] transition hover:-translate-y-1"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="relative flex-[7] overflow-hidden bg-clay/40">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                {product.category}
              </span>
            </div>
            <div className="flex flex-[3] flex-col space-y-1 p-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-slate-950">
                  {product.name}
                </h3>
                <span className="text-[11px] font-semibold text-ochre">
                  {formatPrice(product.price)}
                </span>
              </div>
              <p className="line-clamp-1 text-[11px] text-slate-600">
                {product.shortDescription}
              </p>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>{product.stock > 0 ? "متوفر" : "نفد"}</span>
                <span>مباع {product.soldCount}</span>
              </div>
              <div className="mt-auto">
                <a
                  href={`/product/${product.id}`}
                  className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
                >
                  عرض التفاصيل
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
