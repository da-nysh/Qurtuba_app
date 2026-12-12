"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { isLocale } from "@/lib/locales";
import logo from "./qurtuba-logo.png";

type HeaderLabels = {
  home: string;
  learn: string;
  education: string;
  community: string;
  about: string;
  search: string;
  account: string;
};

type SiteHeaderProps = {
  locale: string;
  labels: HeaderLabels;
};

function HeaderIcon({ name }: { name: "search" | "globe" | "user" | "menu" }) {
  const paths = {
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.3" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  };

  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  );
}

export function SiteHeader({ locale, labels }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const nav = [
    ["", labels.home],
    ["learn", labels.learn],
    ["education", labels.education],
    ["community", labels.community],
    ["about", labels.about],
  ];

  function navLink([path, label]: string[]) {
    const href = `/${locale}${path ? `/${path}` : ""}`;
    const current = pathname === href || pathname === `${href}/`;

    return (
      <Link
        key={href}
        href={href}
        aria-current={current ? "page" : undefined}
        className={`site-nav__link${current ? " site-nav__link--current" : ""}`}
      >
        {label}
        {path !== "" && <span className="site-nav__chevron" aria-hidden="true">⌄</span>}
      </Link>
    );
  }

  return (
    <header className="site-header">
      <div className="home-container site-header__inner">
        <Link href={`/${locale}`} className="site-brand" aria-label="Qurtuba Institute home">
          <Image
            className="site-brand__mark"
            src={logo}
            alt=""
            aria-hidden="true"
            priority
          />
          <span className="site-brand__wordmark">
            <span>Qurtuba</span>
            <span>Institute</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {nav.map((item) => navLink(item))}
        </nav>

        <details className="site-mobile-menu">
          <summary aria-label="Open navigation menu"><HeaderIcon name="menu" /></summary>
          <nav className="site-mobile-menu__panel" aria-label="Mobile navigation">
            {nav.map((item) => navLink(item))}
          </nav>
        </details>

        <div className="site-header__tools">
          <Link className="site-search-link" href={`/${locale}/search`}>
            <HeaderIcon name="search" />
            <span>{labels.search}...</span>
          </Link>
          <div className="site-languages">
            <HeaderIcon name="globe" />
            <label className="sr-only" htmlFor="site-language-select">Select language</label>
            <select
              id="site-language-select"
              aria-label="Select language"
              value={locale}
              onChange={(event) => {
                const nextLocale = event.currentTarget.value;
                if (isLocale(nextLocale)) {
                  router.push(`/${nextLocale}`);
                }
              }}
            >
              <option value="en">English</option>
              <option value="ur">اردو</option>
              <option value="ar">العربية</option>
            </select>
            <span className="site-languages__chevron" aria-hidden="true">⌄</span>
          </div>
          <Link className="site-account" href={`/${locale}/account/sign-in`} aria-label={labels.account}>
            <HeaderIcon name="user" />
          </Link>
        </div>
      </div>
    </header>
  );
}
