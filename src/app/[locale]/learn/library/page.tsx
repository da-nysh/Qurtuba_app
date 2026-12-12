export default function LibraryPage() {
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Digital Library</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Books & References</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Search books, PDFs, documents, and research references by title, author, language, and category.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <form className="grid gap-3 rounded-lg border border-[#ddd8cb] bg-white p-5 md:grid-cols-[1fr_180px_180px_auto]" role="search">
          <label className="sr-only" htmlFor="library-search">Search library</label>
          <input id="library-search" name="q" placeholder="Title or author" className="rounded-md border border-[#c9c2b1] px-4 py-3" />
          <label className="sr-only" htmlFor="library-language">Language</label>
          <select id="library-language" name="language" className="rounded-md border border-[#c9c2b1] bg-white px-3 py-3">
            <option value="">All languages</option>
            <option value="en">English</option>
            <option value="ur">Urdu</option>
            <option value="ar">Arabic</option>
          </select>
          <label className="sr-only" htmlFor="library-type">Resource type</label>
          <select id="library-type" name="type" className="rounded-md border border-[#c9c2b1] bg-white px-3 py-3">
            <option value="">All types</option>
            <option value="book">Books</option>
            <option value="pdf">PDFs</option>
            <option value="document">Documents</option>
            <option value="reference">References</option>
          </select>
          <button type="submit" className="rounded-md bg-[#1f4d3a] px-5 py-3 font-semibold text-white">Search</button>
        </form>
        <div className="mt-6 rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
          <h2 className="text-xl font-semibold">No published resources yet</h2>
          <p className="mt-3 text-[#69756f]">Published library resources will appear here after review.</p>
        </div>
      </section>
    </main>
  );
}
