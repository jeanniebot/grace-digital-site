import SiteShell from "@/components/SiteShell";

const services = [
  {
    title: "Digital Implant Solutions",
    text: "Scanner-compatible implant workflows with predictable restorative outcomes and collaborative planning support.",
  },
  {
    title: "Digital Restorations",
    text: "Crowns, bridges, and complex restorations crafted for precise fit, esthetics, and functional longevity.",
  },
  {
    title: "Workflow Consulting",
    text: "Team alignment and protocol design to help your practice transition to efficient, high-confidence digital systems.",
  },
];

export default function ServicesPage() {
  return (
    <SiteShell>
      <main className="container py-16">
        <h1 className="text-4xl">Services</h1>
        <p className="mt-4 max-w-2xl text-[#c7ccd6]">
          A premium, clinician-first service model built around quality, communication, and predictable execution.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="card p-6">
              <h2 className="text-2xl">{s.title}</h2>
              <p className="mt-3 text-[#c7ccd6]">{s.text}</p>
            </article>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
