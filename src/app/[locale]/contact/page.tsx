type PageProps = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: PageProps) {
  await params;
  return (
    <main className="editorial-grid min-h-[560px]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Connect with Qurtuba Institute</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#536158]">Public contact details and enquiry forms will be added when institutional information is confirmed.</p>
      </div>
    </main>
  );
}
