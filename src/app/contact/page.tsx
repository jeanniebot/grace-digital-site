import SiteShell from "@/components/SiteShell";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <SiteShell>
      <main className="container py-16">
        <h1 className="text-4xl">Request Partnership Info</h1>
        <p className="mt-4 max-w-2xl text-[#c7ccd6]">
          Tell us about your practice and goals. We will follow up with recommended workflow and onboarding details.
        </p>
        <ContactForm />
      </main>
    </SiteShell>
  );
}
