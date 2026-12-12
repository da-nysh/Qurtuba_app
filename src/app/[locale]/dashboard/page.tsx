import Link from "next/link";
import { requireUser } from "@/lib/auth/guard";
import { createClient } from "@/lib/supabase/server";

type PageProps = { params: Promise<{ locale: string }> };

export default async function DashboardPage({ params }: PageProps) {
  const { locale } = await params;
  const user = await requireUser(locale);
  let questions = 0;
  let bookmarks = 0;
  let enrollments = 0;
  let notifications = 0;

  if (user) {
    const supabase = await createClient();
    const [questionData, bookmarkData, enrollmentData, notificationData] = await Promise.all([
      supabase.from("questions").select("id", { count: "exact", head: true }).eq("submitted_by", user.id),
      supabase.from("bookmarks").select("content_id", { count: "exact", head: true }).eq("user_id", user.id),
      supabase.from("course_enrollments").select("course_id", { count: "exact", head: true }).eq("student_id", user.id),
      supabase.from("notifications").select("id", { count: "exact", head: true }).eq("user_id", user.id).is("read_at", null),
    ]);
    questions = questionData.count ?? 0;
    bookmarks = bookmarkData.count ?? 0;
    enrollments = enrollmentData.count ?? 0;
    notifications = notificationData.count ?? 0;
  }
  return (
    <main className="min-h-[680px] bg-[#f7f5ef]">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <p className="eyebrow">Student Portal</p>
        <h1 className="mt-3 text-4xl font-semibold">Learning dashboard</h1>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Continue learning", `${enrollments} enrolled courses`],
            ["My courses", "View enrolled and saved courses"],
            ["Learning progress", "Track completed lessons"],
            ["Bookmarks", `${bookmarks} saved items`],
            ["Learning history", "Review recently viewed content"],
            ["My questions", `${questions} submitted · ${notifications} unread notifications`],
          ].map(([title, description]) => (
            <article key={title} className="rounded-lg border border-[#ddd8cb] bg-white p-6">
              <h2 className="font-semibold text-[#26352d]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#69756f]">{description}</p>
            </article>
          ))}
        </div>
        <Link href={`/${locale}/account/sign-in`} className="mt-8 inline-block rounded-md border border-[#c9c2b1] bg-white px-5 py-3 font-semibold text-[#1f4d3a]">
          Sign in
        </Link>
      </div>
    </main>
  );
}
