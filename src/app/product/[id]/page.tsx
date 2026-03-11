import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductPurchaseBar } from "@/components/ProductPurchaseBar";
import { Rating } from "@/components/Rating";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

type PageProps = {
  params: Promise<{ id: string }>;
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
    title: `${product.name} | متجري الشخصي`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const related = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id
    )
    .slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-[1200px] px-[2%] py-10">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <ProductGallery images={product.images} name={product.name} />
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
              {product.category}
            </p>
            <h1 className="text-4xl font-semibold text-slate-950">
              {product.name}
            </h1>
            <p className="text-lg font-semibold text-ochre">
              {formatPrice(product.price)}
            </p>
          </div>
          {product.rating ? (
            <Rating value={product.rating.value} count={product.rating.count} />
          ) : null}
          <p className="text-sm leading-7 text-slate-600">
            {product.description}
          </p>
          <ProductPurchaseBar product={product} />
        </div>
      </div>
      {related.length ? (
        <section className="mt-16">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-slate-950">
              منتجات مشابهة
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              اكتشف المزيد من نفس الفئة.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.id}`}
                className="group overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[var(--shadow-card)]"
              >
                <div className="h-44 overflow-hidden bg-clay/40">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2 p-5">
                  <h3 className="text-lg font-semibold text-slate-950">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {item.shortDescription}
                  </p>
                  <span className="text-sm font-semibold text-ochre">
                    {formatPrice(item.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
