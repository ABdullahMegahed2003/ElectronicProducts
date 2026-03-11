import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { CheckoutClient } from "@/components/CheckoutClient";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams?: { qty?: string };
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) {
    return { title: "المنتج غير موجود" };
  }

  return {
    title: `إتمام الشراء | ${product.name}`,
    description: `إتمام شراء ${product.name} بسهولة وأمان.`,
  };
}

export default async function CheckoutPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const parsedQty = Number(searchParams?.qty);
  const initialQty =
    parsedQty && Number.isFinite(parsedQty) && parsedQty > 0
      ? parsedQty
      : product.id === "creator-mic"
        ? 3
        : 1;

  return (
    <main className="mx-auto w-full max-w-[1200px] px-[2%] py-10">
      <header className="flex flex-col gap-6 rounded-3xl border border-sky-100/80 bg-white p-6 shadow-[var(--shadow-card)] md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            إتمام الشراء
          </p>
          <h1 className="text-3xl font-semibold text-slate-950">
            {product.name}
          </h1>
          <p className="text-sm text-slate-600">{product.shortDescription}</p>
        </div>
        <div className="text-lg font-semibold text-ochre">
          {formatPrice(product.price)}
        </div>
      </header>

      <CheckoutClient product={product} initialQty={initialQty} />
    </main>
  );
}
