import { PublicPage } from "@/components/public-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function LearnPage({ params }: PageProps) {
  const { locale } = await params;
  const ur = locale === "ur";
  const ar = locale === "ar";
  return (
    <PublicPage
      locale={locale}
      eyebrow={ur ? "تعلیم" : ar ? "التعلم" : "Digital Learning"}
      title={ur ? "علم کے لیے ایک مربوط جگہ" : ar ? "مكان موحد للعلم" : "A connected place for learning"}
      description={ur ? "خطبات، کورسز، کتابیں، مقالے اور علمی سوالات ایک تعلیمی ماحول میں دریافت کریں۔" : ar ? "اكتشف المحاضرات والدورات والكتب والأبحاث والأسئلة في بيئة تعليمية مترابطة." : "Explore lectures, courses, books, research, and moderated questions in one accessible learning environment."}
      links={[
        { href: "learn/lectures", title: ur ? "خطبات" : ar ? "المحاضرات" : "Lectures", description: ur ? "آڈیو اور ویڈیو اقساط" : ar ? "المواد الصوتية والمرئية" : "Listen to or watch published lectures." },
        { href: "learn/courses", title: ur ? "کورسز" : ar ? "الدورات" : "Courses", description: ur ? "منظم تعلیمی نصاب" : ar ? "مناهج تعلم منظمة" : "Follow structured learning journeys." },
        { href: "learn/library", title: ur ? "ڈیجیٹل لائبریری" : ar ? "المكتبة الرقمية" : "Digital Library", description: ur ? "کتابیں اور تحقیقی مواد" : ar ? "الكتب والبحوث" : "Search books, PDFs, documents, and references." },
        { href: "learn/articles", title: ur ? "مقالات و تحقیقات" : ar ? "المقالات والبحوث" : "Articles & Research", description: ur ? "طویل علمی تحریریں" : ar ? "مقالات علمية مطولة" : "Read long-form educational and research work." },
        { href: "learn/questions", title: ur ? "سوال و جواب" : ar ? "الأسئلة والأجوبة" : "Questions & Answers", description: ur ? "مامور علما کے جوابات" : ar ? "إجابات العلماء المعتمدين" : "Browse reviewed scholar responses." },
        { href: "learn/quotes", title: ur ? "اقتباسات" : ar ? "اقتباسات" : "Quotes & Wisdom", description: ur ? "حوالہ جات کے ساتھ اقوال" : ar ? "أقوال موثقة بالمراجع" : "Discover attributed quotations and sources." },
      ]}
    />
  );
}
