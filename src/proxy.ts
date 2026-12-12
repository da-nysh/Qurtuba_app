import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];
  if (
    firstSegment &&
    ["en", "ur", "ar"].includes(firstSegment) === false &&
    firstSegment !== "_next" &&
    firstSegment !== "sitemap.xml" &&
    firstSegment !== "robots.txt"
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;
  const isProtected = /\/(?:dashboard|admin)(?:\/|$)/.test(pathname);

  if (isProtected && !data.user) {
    const locale = pathname.split("/").filter(Boolean)[0] ?? "en";
    const signInUrl = new URL(`/${locale}/account/sign-in`, request.url);
    signInUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(signInUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/:locale/:path*",
  ],
};
