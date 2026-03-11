export default function NewProductPage() {
  return (
    <main className="mx-auto w-full max-w-[1200px] space-y-8 px-[2%] py-10">
      <header>
        <h1 className="text-3xl font-semibold text-slate-950">
          إضافة منتج جديد
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          أدخل بيانات المنتج بالكامل قبل النشر.
        </p>
      </header>
      <form className="grid gap-4 rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)] md:grid-cols-2">
        <input
          placeholder="اسم المنتج"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="الفئة"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="السعر"
          type="number"
          min="0"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="الكمية المتاحة"
          type="number"
          min="0"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="رابط صورة المنتج"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm md:col-span-2"
        />
        <textarea
          placeholder="وصف المنتج"
          rows={4}
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm md:col-span-2"
        />
        <button className="w-fit rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white">
          حفظ المنتج
        </button>
      </form>
    </main>
  );
}
