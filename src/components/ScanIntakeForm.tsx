"use client";

import { FormEvent, useState } from "react";

const scannerOptions = ["iTero", "3Shape TRIOS", "Medit", "Primescan", "Other"];

export default function ScanIntakeForm() {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    const res = await fetch("/api/scan-intake", {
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
    <form className="card mt-10 grid gap-4 p-6 md:p-8" onSubmit={onSubmit}>
      <h2 className="text-2xl">Case Intake Form</h2>
      <label className="grid gap-2">
        <span>Doctor Name *</span>
        <input name="doctorName" required className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Practice Name *</span>
        <input name="practiceName" required className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Email *</span>
        <input name="email" type="email" required className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Phone *</span>
        <input name="phone" type="tel" required className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Case ID / Patient Initials *</span>
        <input name="caseId" required className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Scanner Type *</span>
        <select name="scannerType" required className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3">
          <option value="">Select one</option>
          {scannerOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2">
        <span>Implant System</span>
        <input name="implantSystem" className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Tooth / Site</span>
        <input name="site" className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Requested Due Date *</span>
        <input name="dueDate" required type="date" className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <label className="grid gap-2">
        <span>Case Notes</span>
        <textarea name="notes" className="min-h-28 rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
      </label>
      <button className="btn-primary w-fit" disabled={status === "saving"} type="submit">
        {status === "saving" ? "Submitting..." : "Submit Case Intake"}
      </button>
      {status === "done" && <p className="text-emerald-300">Case intake received. Please upload files using the secure link below.</p>}
      {status === "error" && <p className="text-red-300">Could not submit. Please try again.</p>}
    </form>
  );
}
