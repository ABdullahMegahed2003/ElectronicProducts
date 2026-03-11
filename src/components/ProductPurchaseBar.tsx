"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

type Props = {
  product: Product;
};

export function ProductPurchaseBar({ product }: Props) {
  const [qty, setQty] = useState(1);

  return (
    <div className="rounded-3xl border border-sky-100/80 bg-white p-6 shadow-[var(--shadow-card)]">
      <h2 className="text-xl font-semibold text-slate-950">اختر الكمية</h2>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-sky-50 px-4 py-2">
          <button
            type="button"
            onClick={() => setQty((prev) => Math.max(1, prev - 1))}
            className="h-8 w-8 rounded-full bg-white text-lg font-semibold text-slate-600"
          >
            -
          </button>
          <span className="min-w-[40px] text-center text-sm font-semibold text-slate-950">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((prev) => prev + 1)}
            className="h-8 w-8 rounded-full bg-white text-lg font-semibold text-slate-600"
          >
            +
          </button>
        </div>
        <span className="text-sm text-slate-600">
          الإجمالي:{" "}
          <span className="font-semibold text-ochre">
            {formatPrice(product.price * qty)}
          </span>
        </span>
      </div>
      <a
        href={`/checkout/${product.id}?qty=${qty}`}
        className="mt-5 inline-flex rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white"
      >
        اشترِ الآن
      </a>
    </div>
  );
}
