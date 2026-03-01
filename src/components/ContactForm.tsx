"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setStatus("done");
      e.currentTarget.reset();
    } else {
      setStatus("error");
    }
  }

  return (
    <form className="card mt-8 grid gap-4 p-6 md:max-w-2xl" onSubmit={onSubmit}>
      <label className="grid gap-2">
        <span>Name</span>
        <input required name="name" className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" type="text" />
      </label>
      <label className="grid gap-2">
        <span>Practice</span>
        <input required name="practice" className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" type="text" />
      </label>
      <label className="grid gap-2">
        <span>Email</span>
        <input required name="email" className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" type="email" />
      </label>
      <label className="grid gap-2">
        <span>Phone</span>
        <input name="phone" className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" type="tel" />
      </label>
      <label className="grid gap-2">
        <span>Message</span>
        <textarea required name="message" className="min-h-36 rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <button className="btn-primary w-fit" disabled={status === "saving"} type="submit">
        {status === "saving" ? "Sending..." : "Send Inquiry"}
      </button>
      {status === "done" && <p className="text-emerald-300">Thanks — your inquiry was sent.</p>}
      {status === "error" && <p className="text-red-300">Something went wrong. Please try again.</p>}
    </form>
  );
}
