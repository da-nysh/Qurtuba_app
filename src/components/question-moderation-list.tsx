"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Question = {
  id: string;
  question_text: string;
  status: "pending" | "under_review" | "assigned" | "answered" | "published";
  answer_text: string | null;
  created_at: string;
};

export function QuestionModerationList() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [message, setMessage] = useState(() =>
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ? ""
      : "Supabase configuration is required.",
  );

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return;
    }

    const supabase = createClient();
    void supabase
      .from("questions")
      .select("id,question_text,status,answer_text,created_at")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          setMessage(error.message);
        } else {
          setQuestions(data ?? []);
        }
      });
  }, []);

  async function updateStatus(id: string, status: Question["status"]) {
    const supabase = createClient();
    const { error } = await supabase.from("questions").update({ status }).eq("id", id);
    if (error) {
      setMessage(error.message);
      return;
    }
    setQuestions((current) =>
      current.map((question) => (question.id === id ? { ...question, status } : question)),
    );
    setMessage("Question status updated.");
  }

  return (
    <div className="grid gap-4">
      {message && <p role="status" className="text-sm font-semibold text-[#1f4d3a]">{message}</p>}
      {questions.map((question) => (
        <article key={question.id} className="rounded-lg border border-[#ddd8cb] bg-white p-6">
          <p className="leading-7">{question.question_text}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="text-sm font-semibold">
              Status
              <select
                value={question.status}
                onChange={(event) => updateStatus(question.id, event.target.value as Question["status"])}
                className="ms-2 rounded-md border border-[#c9c2b1] px-3 py-2"
              >
                <option value="pending">Pending</option>
                <option value="under_review">Under Review</option>
                <option value="assigned">Assigned</option>
                <option value="answered">Answered</option>
                <option value="published">Published</option>
              </select>
            </label>
          </div>
        </article>
      ))}
      {!message && questions.length === 0 && (
        <p className="rounded-lg border border-dashed border-[#c9c2b1] p-6 text-[#69756f]">No submitted questions.</p>
      )}
    </div>
  );
}
