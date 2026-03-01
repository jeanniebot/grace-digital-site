import SiteShell from "@/components/SiteShell";

export default function ContactPage() {
  return (
    <SiteShell>
      <main className="container py-16">
        <h1 className="text-4xl">Request Partnership Info</h1>
        <p className="mt-4 max-w-2xl text-[#c7ccd6]">
          Tell us about your practice and goals. We will follow up with recommended workflow and onboarding details.
        </p>

        <form className="card mt-8 grid gap-4 p-6 md:max-w-2xl" action="#">
          <label className="grid gap-2">
            <span>Name</span>
            <input className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" type="text" />
          </label>
          <label className="grid gap-2">
            <span>Practice</span>
            <input className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" type="text" />
          </label>
          <label className="grid gap-2">
            <span>Email</span>
            <input className="rounded-lg border border-[#353b46] bg-[#0f1115] p-3" type="email" />
          </label>
          <label className="grid gap-2">
            <span>Message</span>
            <textarea className="min-h-36 rounded-lg border border-[#353b46] bg-[#0f1115] p-3" />
          </label>
          <button className="btn-primary w-fit" type="submit">Send Inquiry</button>
        </form>
      </main>
    </SiteShell>
  );
}
