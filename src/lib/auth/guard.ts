import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireUser(locale: string) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    redirect(`/${locale}/account/sign-in`);
  }
  return data.user;
}

export async function requireManagement(locale: string) {
  const user = await requireUser(locale);
  if (!user) {
    return null;
  }

  const supabase = await createClient();
  const { data: roles } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .in("role", ["editor", "reviewer", "administrator", "super_administrator"]);

  if (!roles?.length) {
    redirect(`/${locale}/dashboard`);
  }
  return user;
}
