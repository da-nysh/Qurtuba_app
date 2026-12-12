import { MediaPlayer } from "@/components/media-player";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function LectureDetailPage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <main>
      <section className="border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-5xl px-5 py-12 lg:px-8">
          <p className="eyebrow">Lecture</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
            {slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())}
          </h1>
          <div className="mt-8">
            <MediaPlayer type="audio" src="" />
          </div>
          <p className="mt-5 text-sm text-[#69756f]">
            Lecture media is shown after Supabase publication and storage configuration.
          </p>
        </div>
      </section>
    </main>
  );
}
