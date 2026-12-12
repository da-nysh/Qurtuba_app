"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function QuestionForm() {
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setMessage("Question submission requires an active account and Supabase configuration.");
      setSubmitting(false);
      return;
    }

    const supabase = createClient();
    const { data: user } = await supabase.auth.getUser();
    if (!user.user) {
      setMessage("Please sign in before submitting a question.");
      setSubmitting(false);
      return;
    }

    const { error } = await supabase.from("questions").insert({
      submitted_by: user.user.id,
      question_text: question,
      status: "pending",
    });

    if (error) {
      setMessage(error.message);
    } else {
      setQuestion("");
      setMessage("Question submitted for review.");
    }
    setSubmitting(false);
  }

  return (
    <form onSubmit={submit} className="grid max-w-2xl gap-4">
      <label className="grid gap-2 font-semibold text-[#39473f]">
        Your question
        <textarea
          required
          minLength={10}
          rows={5}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className="rounded-md border border-[#c9c2b1] bg-white px-4 py-3 font-normal"
        />
      </label>
      <p className="rounded-md border border-[#ddd8cb] bg-[#f7f5ef] px-4 py-3 text-sm leading-6 text-[#69756f]">
        Unreviewed submissions are not presented as official institutional religious guidance.
      </p>
      {message && <p role="status" className="text-sm font-semibold text-[#1f4d3a]">{message}</p>}
      <button type="submit" disabled={submitting} className="justify-self-start rounded-md bg-[#1f4d3a] px-5 py-3 font-semibold text-white disabled:opacity-60">
        {submitting ? "Submitting..." : "Submit question"}
      </button>
    </form>
  );
}
