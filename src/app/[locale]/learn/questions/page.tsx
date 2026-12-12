import { QuestionForm } from "@/components/question-form";
import { createClient } from "@/lib/supabase/server";

export default async function QuestionsPage() {
  let published: Array<{ id: string; question_text: string; answer_text: string | null }> = [];
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("questions")
      .select("id,question_text,answer_text")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(20);
    published = data ?? [];
  }

  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Questions & Answers</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Ask a reviewed question</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Submit questions for institutional review. Published answers are reviewed and attributed to the responsible scholar.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <QuestionForm />
        {published.length > 0 && (
          <div className="mt-12 grid gap-4">
            <h2 className="text-2xl font-semibold">Published Answers</h2>
            {published.map((item) => (
              <article key={item.id} className="rounded-lg border border-[#ddd8cb] bg-white p-6">
                <h3 className="font-semibold">{item.question_text}</h3>
                {item.answer_text && <p className="mt-3 leading-7 text-[#69756f]">{item.answer_text}</p>}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
