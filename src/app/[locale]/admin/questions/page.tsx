import { QuestionModerationList } from "@/components/question-moderation-list";
import { requireManagement } from "@/lib/auth/guard";

type PageProps = { params: Promise<{ locale: string }> };

export default async function AdminQuestionsPage({ params }: PageProps) {
  const { locale } = await params;
  await requireManagement(locale);

  return (
    <main className="min-h-[680px] bg-[#f7f5ef]">
      <div className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
        <p className="eyebrow">Moderation</p>
        <h1 className="mt-3 text-4xl font-semibold">Questions & Answers</h1>
        <p className="mt-4 text-[#69756f]">
          Only published answers are presented as public institutional guidance.
        </p>
        <div className="mt-8">
          <QuestionModerationList />
        </div>
      </div>
    </main>
  );
}
