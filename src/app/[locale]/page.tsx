import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import heroImage from "./qurtuba-hero.png";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

type IconName = "book" | "play" | "course" | "question" | "quote" | "school" | "mosque" | "hands" | "project" | "arrow";

function Icon({ name, className }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    book: (
      <>
        <path d="M12 6.5c-2.2-1.6-5.3-2-8-1.2v13c2.7-.8 5.8-.4 8 1.2m0-13c2.2-1.6 5.3-2 8-1.2v13c-2.7-.8-5.8-.4-8 1.2m0-13v13" />
      </>
    ),
    play: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8 6 4-6 4z" />
      </>
    ),
    course: <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2.2v5.1c3.4 2.4 8.6 2.4 12 0v-5.1M22 9v6" />,
    question: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.5a2.5 2.5 0 0 1-1-2V5.5Z" />
        <path d="M9.5 8.5a2.5 2.5 0 1 1 4.3 1.8c-1 .9-1.8 1.1-1.8 2.2m0 2.2v.1" />
      </>
    ),
    quote: <path d="M9 11H4V6h6v6l-3 6H4l2-4m14-3h-5V6h6v6l-3 6h-3l2-4" />,
    school: (
      <>
        <path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6M8 10h.01M16 10h.01" />
      </>
    ),
    mosque: (
      <>
        <path d="M3 20h18M5 20v-9l7-4 7 4v9M9 20v-5a3 3 0 0 1 6 0v5M12 7V4m-2 0h4" />
      </>
    ),
    hands: (
      <>
        <path d="m3 12 4-4 4 2 3-2 7 3-6 7-5-2-3 1-4-5Zm4-4 2-3 4 2 2-1 4 3M8 17l-2 2m5-1-1 2m4-2-1 2" />
      </>
    ),
    project: <path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 10 9-5m-9 5-9-5m9 5v8m-4-15 9 5" />,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

const copy = {
  en: {
    eyebrow: "Knowledge · Learning · Service",
    titleFirst: "Knowledge that inspires.",
    titleSecond: "Education that transforms.",
    intro: "Explore Islamic knowledge, attend lectures, join courses, and be part of our growing community.",
    search: "Search lectures, courses, books...",
    explore: "Explore learning",
    shortcuts: [
      ["Library", "Books & resources", "https://library.qurtuba.rewaya-edu.site/", "book"],
      ["Lectures", "Audio & video", "learn/lectures", "play"],
      ["Courses", "Structured learning", "learn/courses", "course"],
      ["Q&A", "Ask & learn", "learn/questions", "question"],
      ["Quotes", "Words of wisdom", "learn/quotes", "quote"],
    ],
    discoverTitle: "Explore the learning hub",
    discoverAll: "See all",
    discover: [
      ["Learn at your own pace", "Structured courses", "learn/courses", "course"],
      ["Listen and reflect", "Lectures & talks", "learn/lectures", "play"],
      ["A library of knowledge", "Books & resources", "learn/library", "book"],
      ["Answers from scholars", "Questions & answers", "learn/questions", "question"],
      ["Words to carry with you", "Quotes & wisdom", "learn/quotes", "quote"],
    ],
    coursesSectionTitle: "Featured courses",
    coursesTitle: "A learning journey for every stage",
    coursesDescription: "Explore structured courses, thoughtful lectures, and resources rooted in Islamic tradition.",
    coursesCta: "Explore courses",
    libraryTitle: "From our library",
    library: [
      ["Books & resources", "Browse the digital library", "learn/library"],
      ["Articles & research", "Read ideas in depth", "learn/articles"],
      ["Quotes & wisdom", "Discover words of wisdom", "learn/quotes"],
    ],
    community: [
      ["Our School", "Quality education", "education/school", "school"],
      ["Our Madrassa", "Traditional learning", "education/madrassa", "mosque"],
      ["Social Services", "Community support", "community/services", "hands"],
      ["Our Projects", "For a better tomorrow", "community/projects", "project"],
    ],
  },
  ur: {
    eyebrow: "علم · تعلیم · خدمت",
    titleFirst: "علم جو دلوں کو روشن کرے۔",
    titleSecond: "تعلیم جو زندگی بدل دے۔",
    intro: "اسلامی علم دریافت کریں، خطبات سنیں، کورسز میں شامل ہوں اور ہماری بڑھتی ہوئی برادری کا حصہ بنیں۔",
    search: "خطبات، کورسز اور کتابیں تلاش کریں...",
    explore: "تعلیم دریافت کریں",
    shortcuts: [
      ["کتب خانہ", "کتابیں اور وسائل", "https://library.qurtuba.rewaya-edu.site/", "book"],
      ["خطبات", "آڈیو اور ویڈیو", "learn/lectures", "play"],
      ["کورسز", "منظم تعلیم", "learn/courses", "course"],
      ["سوال و جواب", "پوچھیں اور سیکھیں", "learn/questions", "question"],
      ["اقتباسات", "حکمت کے الفاظ", "learn/quotes", "quote"],
    ],
    discoverTitle: "تعلیمی مرکز دریافت کریں",
    discoverAll: "سب دیکھیں",
    discover: [
      ["اپنی رفتار سے سیکھیں", "منظم کورسز", "learn/courses", "course"],
      ["سنیں اور غور کریں", "خطبات اور گفتگو", "learn/lectures", "play"],
      ["علم کا کتب خانہ", "کتابیں اور وسائل", "learn/library", "book"],
      ["علماء سے جوابات", "سوال و جواب", "learn/questions", "question"],
      ["حکمت کے الفاظ", "اقتباسات", "learn/quotes", "quote"],
    ],
    coursesSectionTitle: "نمایاں کورسز",
    coursesTitle: "ہر مرحلے کے لیے تعلیمی سفر",
    coursesDescription: "اسلامی روایت سے جڑے منظم کورسز، خطبات اور علمی وسائل دریافت کریں۔",
    coursesCta: "کورسز دیکھیں",
    libraryTitle: "ہمارے کتب خانے سے",
    library: [
      ["کتابیں اور وسائل", "ڈیجیٹل کتب خانہ دیکھیں", "learn/library"],
      ["مقالات و تحقیقات", "تفصیلی مطالعہ", "learn/articles"],
      ["اقتباسات و حکمت", "حکمت کے اقوال دریافت کریں", "learn/quotes"],
    ],
    community: [
      ["ہمارا اسکول", "معیاری تعلیم", "education/school", "school"],
      ["ہماری مدرسہ", "روایتی تعلیم", "education/madrassa", "mosque"],
      ["سماجی خدمات", "معاشرتی تعاون", "community/services", "hands"],
      ["ہمارے منصوبے", "بہتر مستقبل کے لیے", "community/projects", "project"],
    ],
  },
  ar: {
    eyebrow: "المعرفة · التعلم · الخدمة",
    titleFirst: "معرفة تلهم العقول.",
    titleSecond: "وتعليم يصنع التغيير.",
    intro: "اكتشف المعرفة الإسلامية، واستمع إلى المحاضرات، والتحق بالدورات، وكن جزءًا من مجتمعنا.",
    search: "ابحث عن محاضرات ودورات وكتب...",
    explore: "استكشف التعلم",
    shortcuts: [
      ["المكتبة", "كتب وموارد", "https://library.qurtuba.rewaya-edu.site/", "book"],
      ["المحاضرات", "صوت وصورة", "learn/lectures", "play"],
      ["الدورات", "تعلم منظم", "learn/courses", "course"],
      ["سؤال وجواب", "اسأل وتعلم", "learn/questions", "question"],
      ["اقتباسات", "كلمات من الحكمة", "learn/quotes", "quote"],
    ],
    discoverTitle: "استكشف مركز التعلم",
    discoverAll: "عرض الكل",
    discover: [
      ["تعلم وفق وتيرتك", "دورات منظمة", "learn/courses", "course"],
      ["استمع وتأمل", "محاضرات وحديث", "learn/lectures", "play"],
      ["مكتبة من المعرفة", "كتب وموارد", "learn/library", "book"],
      ["إجابات العلماء", "أسئلة وأجوبة", "learn/questions", "question"],
      ["كلمات ترافقك", "اقتباسات وحكمة", "learn/quotes", "quote"],
    ],
    coursesSectionTitle: "دورات مميزة",
    coursesTitle: "رحلة تعلم لكل مرحلة",
    coursesDescription: "استكشف دورات منظمة ومحاضرات وموارد متجذرة في التراث الإسلامي.",
    coursesCta: "استكشف الدورات",
    libraryTitle: "من مكتبتنا",
    library: [
      ["كتب وموارد", "تصفح المكتبة الرقمية", "learn/library"],
      ["مقالات وأبحاث", "اقرأ بعمق", "learn/articles"],
      ["اقتباسات وحكمة", "اكتشف كلمات الحكمة", "learn/quotes"],
    ],
    community: [
      ["مدرستنا", "تعليم نوعي", "education/school", "school"],
      ["مدرستنا الدينية", "تعلم تقليدي", "education/madrassa", "mosque"],
      ["الخدمات الاجتماعية", "دعم المجتمع", "community/services", "hands"],
      ["مشاريعنا", "من أجل غد أفضل", "community/projects", "project"],
    ],
  },
} as const;

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const text = copy[locale as keyof typeof copy] ?? copy.en;

  return (
    <main id="main-content" className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <Image
          alt=""
          className="home-hero__image"
          fill
          loading="eager"
          sizes="100vw"
          src={heroImage}
        />
        <div className="home-container">
          <div className="home-hero__copy">
            <p className="home-eyebrow">
              <span className="home-eyebrow__mark" aria-hidden="true">✦</span>
              {text.eyebrow}
            </p>
            <h1 id="home-title" className="home-hero__title">
              <span>{text.titleFirst}</span>
              <span className="home-hero__title-accent">{text.titleSecond}</span>
            </h1>
            <p className="home-hero__intro">{text.intro}</p>
            <form className="home-search" action={`/${locale}/search`} method="get" role="search">
              <label className="sr-only" htmlFor="home-search">Search Qurtuba</label>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input id="home-search" name="q" placeholder={text.search} />
              <button type="submit" aria-label="Search">
                <Icon name="arrow" />
              </button>
            </form>
          </div>

          <nav className="home-shortcuts" aria-label="Learning shortcuts">
            {text.shortcuts.map(([title, description, href, icon]) => (
              <Link className="home-shortcut" href={href.startsWith("https://") ? href : `/${locale}/${href}`} key={href}>
                <Icon name={icon} className="home-shortcut__icon" />
                <span className="home-shortcut__copy">
                  <span className="home-shortcut__title">{title}</span>
                  <span className="home-shortcut__description">{description}</span>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="home-container home-content">
        <section className="home-section" aria-labelledby="discover-title">
          <div className="home-section__heading">
            <h2 id="discover-title">{text.discoverTitle}</h2>
            <Link href={`/${locale}/learn`} className="home-section__all">
              {text.discoverAll}<Icon name="arrow" />
            </Link>
          </div>
          <div className="discover-grid">
            {text.discover.map(([title, description, href, icon], index) => (
              <Link className={`discover-card discover-card--${index + 1}`} href={`/${locale}/${href}`} key={href}>
                <span className="discover-card__art">
                  <span className="discover-card__ornament" aria-hidden="true" />
                  <Icon name={icon} className="discover-card__icon" />
                  {icon === "play" && <span className="discover-card__play" aria-hidden="true"><Icon name="play" /></span>}
                </span>
                <span className="discover-card__title">{title}</span>
                <span className="discover-card__description">{description}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="home-feature-grid">
          <section className="course-feature-section" aria-labelledby="featured-courses-title">
            <div className="home-section__heading">
              <h2 id="featured-courses-title">{text.coursesSectionTitle}</h2>
              <Link href={`/${locale}/learn/courses`} className="home-section__all">
                {text.discoverAll}<Icon name="arrow" />
              </Link>
            </div>
            <div className="course-feature">
              <div
                className="course-feature__art"
                aria-hidden="true"
                style={{ backgroundImage: `url("${heroImage.src}")` }}
              >
                <span className="course-feature__book"><Icon name="book" /></span>
              </div>
              <div className="course-feature__body">
                <p className="course-feature__eyebrow">Qurtuba learning</p>
                <h3 id="courses-title">{text.coursesTitle}</h3>
                <p>{text.coursesDescription}</p>
                <Link href={`/${locale}/learn/courses`} className="gold-button">
                  {text.coursesCta}<Icon name="arrow" />
                </Link>
              </div>
            </div>
          </section>

          <section className="library-feature" aria-labelledby="library-title">
            <div className="home-section__heading">
              <h2 id="library-title">{text.libraryTitle}</h2>
              <Link href={`/${locale}/learn/library`} className="home-section__all">
                {text.discoverAll}<Icon name="arrow" />
              </Link>
            </div>
            <ul className="library-list">
              {text.library.map(([title, description, href], index) => (
                <li key={href}>
                  <Link href={`/${locale}/${href}`} className="library-item">
                    <span className={`library-item__cover library-item__cover--${index + 1}`}><Icon name="book" /></span>
                    <span className="library-item__copy">
                      <span className="library-item__title">{title}</span>
                      <span className="library-item__description">{description}</span>
                    </span>
                    <Icon name="arrow" className="library-item__arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav className="community-strip" aria-label="Qurtuba institutions and services">
          {text.community.map(([title, description, href, icon]) => (
            <Link href={`/${locale}/${href}`} className="community-item" key={href}>
              <Icon name={icon} className="community-item__icon" />
              <span>
                <span className="community-item__title">{title}</span>
                <span className="community-item__description">{description}</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
