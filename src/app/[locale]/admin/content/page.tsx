import { AdminContentForm } from "@/components/admin-content-form";
import { requireManagement } from "@/lib/auth/guard";

type PageProps = { params: Promise<{ locale: string }> };

export default async function AdminContentPage({ params }: PageProps) {
  const { locale } = await params;
  await requireManagement(locale);

  return (
    <main className="min-h-[680px] bg-[#f7f5ef]">
      <div className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
        <p className="eyebrow">Content</p>
        <h1 className="mt-3 text-4xl font-semibold">Create content draft</h1>
        <p className="mt-4 max-w-2xl leading-7 text-[#69756f]">
          Drafts can be translated and submitted for review. Publishing remains restricted to reviewers and administrators.
        </p>
        <div className="mt-8">
          <AdminContentForm />
        </div>
      </div>
    </main>
  );
}
