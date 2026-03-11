import type { Metadata } from "next";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "mega | الرئيسية",
  description:
    "متجر تقني حديث لبيع مستلزمات اللابتوب والتصوير وصناعة المحتوى.",
};

export default function Home() {
  const highlight =
    products.find((item) => item.id === "creator-laptop-stand") ?? products[0];

  return (
    <main className="relative overflow-hidden">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-peach/70 blur-3xl" />
      <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-ochre/20 blur-3xl" />
      <section className="mx-auto flex w-full max-w-none flex-col gap-10 px-[2%] py-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
              mega منصة تقنية
            </p>
            <h1 className="text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              كل احتياجات اللابتوب وصناعة المحتوى في مكان واحد.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              منتجات أصلية، شحن سريع، وخيارات دفع مرنة مع دعم احترافي.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white transition hover:bg-moss"
              >
                تصفح
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-sky-100/80 bg-white p-4 shadow-[var(--shadow-card)]">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(31,140,255,0.08),transparent,rgba(14,116,144,0.08))]" />
            <img
              src="/Gemini_Generated_Image_hyjsh1hyjsh1hyjs.png"
              alt="خدمة تقنية متكاملة"
              className="relative h-64 w-full rounded-xl object-cover"
            />
            <div className="relative mt-4 space-y-2">
              <h2 className="text-2xl font-semibold text-slate-950">
                تعرف على منصة mega
              </h2>
              <p className="text-sm text-slate-600">
                منصة تقنية متخصصة في حلول اللابتوب وصناعة المحتوى مع دعم فني
                وخيارات شراء مرنة.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-sky-100 px-3 py-1">
                  تجهيزات احترافية
                </span>
                <span className="rounded-full bg-sky-100 px-3 py-1">
                  دعم سريع
                </span>
                <span className="rounded-full bg-sky-100 px-3 py-1">
                  شحن موثوق
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "شحن سريع",
              description: "توصيل خلال 48 ساعة للمدن الرئيسية.",
              metric: "48 ساعة",
              gradient: "from-sky-500/20 via-white to-transparent",
              icon: (
                <path d="M4 12h10l-2 6H6L4 12Zm12-6h4l2 6h-4l-2-6Z" />
              ),
            },
            {
              title: "دفع مرن",
              description: "فودافون كاش، تحويل بنكي، أو عند الاستلام.",
              metric: "3 خيارات",
              gradient: "from-cyan-500/20 via-white to-transparent",
              icon: (
                <path d="M4 7h16v10H4V7Zm0-3h16v2H4V4Z" />
              ),
            },
            {
              title: "دعم تقني",
              description: "استشارات لاختيار أفضل معداتك.",
              metric: "دعم 24/7",
              gradient: "from-blue-500/20 via-white to-transparent",
              icon: (
                <path d="M12 3a7 7 0 1 0 0 14h2v3l3-3h2a7 7 0 0 0 0-14h-7Z" />
              ),
            },
          ].map((item) => (
            <div
              key={item.title}
              className="relative overflow-hidden rounded-2xl border border-sky-100/80 bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-ochre">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 fill-current"
                      aria-hidden
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700 shadow-sm">
                    {item.metric}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section
        id="products"
        className="mx-auto w-full max-w-none px-[2%] pb-10"
      >
        <div className="mb-10">
          <h2 className="text-3xl font-semibold text-slate-950">المنتجات</h2>
          <p className="mt-3 text-sm text-slate-600">
            فلتر حسب الفئة أو السعر، وابحث بالاسم أو الوصف.
          </p>
        </div>
        <ProductGrid products={products} />
      </section>

      <section id="offers" className="mx-auto w-full max-w-none px-[2%] pb-10">
        <div className="grid gap-6 rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-700">
              عروضنا التقنية
            </div>
            <h2 className="text-3xl font-semibold text-slate-950">
              خصومات على باقات صُنّاع المحتوى والملحقات التقنية.
            </h2>
            <p className="text-sm text-slate-600">
              باقات مصممة لتجهيز الاستوديو الشخصي، مع توفير واضح في السعر.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white">
                تصفح العروض
              </button>
              <button className="rounded-full border border-sky-100 px-6 py-3 text-sm font-semibold text-sky-700">
                تواصل مع فريق المبيعات
              </button>
            </div>
          </div>
          <div className="grid gap-4">
            {[
              {
                title: "باقة تصوير كاملة",
                detail: "خصم 15% على الكاميرا + الإضاءة + الترايبود.",
                tag: "الأكثر طلبًا",
              },
              {
                title: "باقة اللابتوب الاحترافية",
                detail: "خصم على حامل اللابتوب + محطة توصيل.",
                tag: "خصم مزدوج",
              },
              {
                title: "شحن مجاني",
                detail: "شحن مجاني عند الطلب فوق 2000 جنيه.",
                tag: "لفترة محدودة",
              },
            ].map((offer) => (
              <div
                key={offer.title}
                className="rounded-2xl border border-sky-100/80 bg-sky-50 px-5 py-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-950">
                    {offer.title}
                  </h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700">
                    {offer.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{offer.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-[2%] pb-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)]">
            <h2 className="text-2xl font-semibold text-slate-950">
              استعلم عن منطقة التوصيل
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              اكتب محافظتك أو مدينتك لمعرفة أقرب موعد للتوصيل.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                placeholder="اكتب المدينة أو المحافظة"
                className="w-full rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-ochre focus:ring-2 focus:ring-ochre/20"
              />
              <button className="rounded-2xl bg-ochre px-6 py-3 text-sm font-semibold text-white">
                تحقق
              </button>
            </div>
          </div>
          <div
            id="contact"
            className="rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)]"
          >
            <h2 className="text-2xl font-semibold text-slate-950">
              تواصل معنا
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              اترك بياناتك وسنعود إليك خلال ساعات العمل.
            </p>
            <form className="mt-6 grid gap-4">
              <input
                placeholder="الاسم بالكامل"
                className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-ochre focus:ring-2 focus:ring-ochre/20"
              />
              <input
                placeholder="البريد الإلكتروني"
                type="email"
                className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-ochre focus:ring-2 focus:ring-ochre/20"
              />
              <textarea
                placeholder="رسالتك"
                rows={3}
                className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-ochre focus:ring-2 focus:ring-ochre/20"
              />
              <button className="w-fit rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white">
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
