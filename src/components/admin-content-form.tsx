"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function AdminContentForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setMessage("Supabase configuration is required.");
      setSubmitting(false);
      return;
    }

    const form = new FormData(event.currentTarget);
    const contentType = String(form.get("contentType") ?? "");
    const title = String(form.get("title") ?? "").trim();
    const slug = String(form.get("slug") ?? "").trim();
    const locale = String(form.get("locale") ?? "en");
    const accessLevel = String(form.get("accessLevel") ?? "public");

    if (!title || !slug) {
      setMessage("Title and slug are required.");
      setSubmitting(false);
      return;
    }

    const supabase = createClient();
    const { data: user } = await supabase.auth.getUser();
    if (!user.user) {
      setMessage("Sign in as a content editor.");
      setSubmitting(false);
      return;
    }

    const { data: content, error: contentError } = await supabase
      .from("content_items")
      .insert({
        content_type: contentType,
        slug,
        original_locale: locale,
        publication_status: "draft",
        access_level: accessLevel,
        created_by: user.user.id,
      })
      .select("id")
      .single();

    if (contentError) {
      setMessage(contentError.message);
      setSubmitting(false);
      return;
    }

    const { error: translationError } = await supabase
      .from("content_translations")
      .insert({
        content_id: content.id,
        locale,
        title,
        summary: String(form.get("summary") ?? "").trim(),
        body: String(form.get("body") ?? "").trim(),
      });

    if (translationError) {
      setMessage(translationError.message);
    } else {
      setMessage("Draft content created.");
      event.currentTarget.reset();
    }
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-lg border border-[#ddd8cb] bg-white p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Content type
          <select name="contentType" className="rounded-md border border-[#c9c2b1] px-3 py-3">
            <option value="lecture">Lecture</option>
            <option value="playlist">Playlist</option>
            <option value="course">Course</option>
            <option value="book">Book</option>
            <option value="article">Article</option>
            <option value="quote">Quote</option>
            <option value="event">Event</option>
            <option value="project">Project</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Access level
          <select name="accessLevel" className="rounded-md border border-[#c9c2b1] px-3 py-3">
            <option value="public">Public</option>
            <option value="registered">Registered</option>
            <option value="enrolled">Enrolled</option>
            <option value="restricted">Restricted</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_180px]">
        <label className="grid gap-2 text-sm font-semibold">
          Title
          <input name="title" required className="rounded-md border border-[#c9c2b1] px-4 py-3" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Original locale
          <select name="locale" className="rounded-md border border-[#c9c2b1] px-3 py-3">
            <option value="en">English</option>
            <option value="ur">Urdu</option>
            <option value="ar">Arabic</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold">
        Slug
        <input name="slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="content-title" className="rounded-md border border-[#c9c2b1] px-4 py-3" />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Summary
        <textarea name="summary" rows={3} className="rounded-md border border-[#c9c2b1] px-4 py-3" />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Body
        <textarea name="body" rows={8} className="rounded-md border border-[#c9c2b1] px-4 py-3" />
      </label>
      {message && <p role="status" className="text-sm font-semibold text-[#1f4d3a]">{message}</p>}
      <button type="submit" disabled={submitting} className="justify-self-start rounded-md bg-[#1f4d3a] px-5 py-3 font-semibold text-white disabled:opacity-60">
        {submitting ? "Saving..." : "Create draft"}
      </button>
    </form>
  );
}
