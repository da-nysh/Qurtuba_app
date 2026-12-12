import Link from "next/link";

type PublicPageProps = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  links: Array<{ href: string; title: string; description: string }>;
};

export function PublicPage({
  locale,
  eyebrow,
  title,
  description,
  links,
}: PublicPageProps) {
  return (
    <main id="main-content">
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#536158]">
            {description}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={`/${locale}/${link.href}`}
              className="group rounded-lg border border-[#ddd8cb] bg-white p-6 transition hover:border-[#aeb7a7]"
            >
              <h2 className="text-lg font-semibold text-[#26352d] group-hover:text-[#1f4d3a]">
                {link.title}
              </h2>
              <p className="mt-3 leading-7 text-[#69756f]">{link.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
