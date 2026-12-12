import { createClient } from "@/lib/supabase/server";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const { q = "" } = await searchParams;
  let resultCount = 0;

  if (
    q &&
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("search_index")
      .select("content_id")
      .eq("locale", locale)
      .textSearch("document", q, { type: "plain", config: "simple" })
      .limit(50);
    resultCount = data?.length ?? 0;
  }

  return (
    <main className="min-h-[680px]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="eyebrow">Unified Search</p>
        <h1 className="mt-3 text-4xl font-semibold">Search Qurtuba</h1>
        <form className="mt-8 flex max-w-3xl gap-3" role="search">
          <label className="sr-only" htmlFor="search">Search</label>
          <input id="search" name="q" defaultValue={q} placeholder="Lectures, courses, books, articles..." className="min-w-0 flex-1 rounded-md border border-[#c9c2b1] bg-white px-4 py-3" />
          <button type="submit" className="rounded-md bg-[#1f4d3a] px-5 py-3 font-semibold text-white">Search</button>
        </form>
        {q ? (
          <p className="mt-6 text-sm text-[#69756f]">
            {resultCount} result{resultCount === 1 ? "" : "s"} found for &ldquo;{q}&rdquo;.
          </p>
        ) : (
          <p className="mt-6 text-sm text-[#69756f]">Search covers lectures, playlists, courses, books, articles, research, and published answers.</p>
        )}
      </div>
    </main>
  );
}
