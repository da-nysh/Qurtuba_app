"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "sign-in" | "sign-up" | "reset";
  locale?: string;
};

export function AuthForm({ mode, locale = "en" }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setMessage("Supabase environment variables are not configured.");
      setSubmitting(false);
      return;
    }

    const supabase = createClient();
    const result =
      mode === "sign-in"
        ? await supabase.auth.signInWithPassword({ email, password })
        : mode === "sign-up"
          ? await supabase.auth.signUp({ email, password })
          : await supabase.auth.resetPasswordForEmail(email);

    if (result.error) {
      setMessage(result.error.message);
    } else if (mode === "reset") {
      setMessage("Password reset instructions have been sent.");
    } else if (mode === "sign-up") {
      setMessage("Account created. Check your email to confirm it.");
    } else {
      router.push(`/${locale}/dashboard`);
    }
    setSubmitting(false);
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label className="grid gap-2 text-sm font-semibold text-[#39473f]">
        Email
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="rounded-md border border-[#c9c2b1] bg-white px-4 py-3 font-normal"
        />
      </label>
      {mode !== "reset" && (
        <label className="grid gap-2 text-sm font-semibold text-[#39473f]">
          Password
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-md border border-[#c9c2b1] bg-white px-4 py-3 font-normal"
          />
        </label>
      )}
      {message && (
        <p role="status" className="rounded-md border border-[#ddd8cb] bg-[#f7f5ef] px-4 py-3 text-sm text-[#536158]">
          {message}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="mt-2 rounded-md bg-[#1f4d3a] px-5 py-3 font-semibold text-white disabled:opacity-60"
      >
        {submitting ? "Please wait..." : mode === "sign-in" ? "Sign in" : mode === "sign-up" ? "Create account" : "Send reset link"}
      </button>
    </form>
  );
}
