import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { getDirection, isLocale } from "@/lib/locales";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

const labels = {
  en: {
    home: "Home",
    learn: "Learn",
    education: "Education",
    community: "Community",
    about: "About",
    locations: "Locations",
    contact: "Contact",
    search: "Search",
    account: "Account",
    tagline: "Islamic knowledge, education, and community development.",
  },
  ur: {
    home: "صفحہ اول",
    learn: "تعلیم",
    education: "تعلیمی ادارے",
    community: "معاشرہ",
    about: "ہمارے بارے میں",
    locations: "مقامات",
    contact: "رابطہ",
    search: "تلاش",
    account: "اکاؤنٹ",
    tagline: "اسلامی علم، تعلیم اور تعمیرِ معاشرت",
  },
  ar: {
    home: "الرئيسية",
    learn: "التعلم",
    education: "التعليم",
    community: "المجتمع",
    about: "من نحن",
    locations: "المواقع",
    contact: "اتصل بنا",
    search: "بحث",
    account: "الحساب",
    tagline: "المعرفة الإسلامية والتعليم وتنمية المجتمع",
  },
} as const;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const direction = getDirection(locale);
  const text = labels[locale];

  return (
    <div lang={locale} dir={direction}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader locale={locale} labels={text} />
      {children}
      <footer className="site-footer">
        <div className="home-container site-footer__inner">
          <div className="site-footer__brand">
            <p className="site-footer__name">Qurtuba Institute</p>
            <p>{text.tagline}</p>
          </div>
          <nav className="site-footer__links" aria-label="Footer navigation">
            <Link href={`/${locale}/locations`}>{text.locations}</Link>
            <Link href={`/${locale}/contact`}>{text.contact}</Link>
            <Link href={`/${locale}/education`}>{text.education}</Link>
          </nav>
          <p className="site-footer__copyright">© 2026 Qurtuba Institute</p>
        </div>
      </footer>
    </div>
  );
}
