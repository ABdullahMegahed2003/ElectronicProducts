import type { Metadata } from "next";
import Link from "next/link";
import { Lemonada } from "next/font/google";
import "./globals.css";

const lemonada = Lemonada({
  variable: "--font-lemonada",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "mega",
  description: "منصة عربية حديثة لبيع مستلزمات اللابتوب وصناعة المحتوى.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${lemonada.className} ${lemonada.variable} bg-sky-50 text-slate-950 antialiased`}
      >
        <div className="min-h-screen">
          <header className="sticky top-0 z-30 border-b border-sky-100/70 bg-white/80 backdrop-blur">
            <div className="mx-auto flex w-full max-w-none items-center justify-between px-[2%] py-1.5">
              <nav className="flex items-center gap-5 text-base text-sky-700">
                <a href="/" className="transition hover:text-sky-900">
                  الرئيسية
                </a>
                <a href="/#products" className="transition hover:text-sky-900">
                  المنتجات
                </a>
                <a href="/#offers" className="transition hover:text-sky-900">
                  عروضنا
                </a>
                <a href="/#contact" className="transition hover:text-sky-900">
                  تواصل معنا
                </a>
              </nav>
              <Link
                href="/"
                className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-950"
              >
                <img
                  src="/Gemini_Generated_Image_lvn55xlvn55xlvn5.png"
                  alt="mega logo"
                  className="h-20 w-auto"
                />
              </Link>
            </div>
          </header>
          {children}
          <footer className="border-t border-sky-100/70 bg-white py-10">
            <div className="mx-auto flex w-full max-w-none flex-col gap-3 px-[2%] text-sm text-slate-500">
              <div className="flex items-center gap-3">
                <img
                  src="/Gemini_Generated_Image_lvn55xlvn55xlvn5.png"
                  alt="mega logo"
                  className="h-12 w-auto"
                />
                <p className="font-semibold text-slate-700">
                  mega منصة تقنية لبيع مستلزمات اللابتوب وصناعة المحتوى بسرعة
                  واحتراف.
                </p>
              </div>
              <p className="text-slate-600">
                الهاتف: 0100-555-0120 | البريد: sales@mega.com
              </p>
              <p className="text-xs text-slate-500">
                (c) 2026 mega. جميع الحقوق محفوظة.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
