export default function OffersPage() {
  return (
    <main className="mx-auto w-full max-w-[1200px] space-y-8 px-[2%] py-10">
      <header>
        <h1 className="text-3xl font-semibold text-slate-950">
          إنشاء عرض جديد
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          أضف عرضًا ترويجيًا جديدًا لزيادة المبيعات.
        </p>
      </header>
      <form className="grid gap-4 rounded-3xl border border-sky-100/80 bg-white p-8 shadow-[var(--shadow-card)] md:grid-cols-2">
        <input
          placeholder="عنوان العرض"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="نسبة الخصم"
          type="number"
          min="0"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="تاريخ البداية"
          type="date"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="تاريخ النهاية"
          type="date"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm"
        />
        <input
          placeholder="رابط صورة العرض"
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm md:col-span-2"
        />
        <textarea
          placeholder="تفاصيل العرض"
          rows={4}
          className="rounded-2xl border border-sky-100 bg-white px-4 py-3 text-sm md:col-span-2"
        />
        <button className="w-fit rounded-full bg-ochre px-6 py-3 text-sm font-semibold text-white">
          حفظ العرض
        </button>
      </form>
    </main>
  );
}
