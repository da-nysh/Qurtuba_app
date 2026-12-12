import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

type PageProps = { params: Promise<{ locale: string }> };

export default async function SignInPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <main className="editorial-grid min-h-[680px]">
      <div className="mx-auto grid max-w-7xl items-center px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div className="max-w-md lg:mx-auto">
          <p className="eyebrow">Member Account</p>
          <h1 className="mt-4 text-4xl font-semibold">Sign in</h1>
          <div className="mt-8">
            <AuthForm mode="sign-in" locale={locale} />
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-[#1f4d3a]">
            <Link href={`/${locale}/account/sign-up`}>Create account</Link>
            <Link href={`/${locale}/account/reset`}>Reset password</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
