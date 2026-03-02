import Image from "next/image";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="container py-20 md:py-28">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#c6a46a]">Premium Digital Laboratory</p>
          <h1 className="max-w-4xl text-4xl leading-tight md:text-6xl">
            Precision Digital Implant Solutions for Modern Practices
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#c7ccd6]">
            Grace Digital Implant Solutions delivers refined, fully digital implant and restorative workflows focused on fit, function, aesthetics, and consistency.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">Request Partnership Info</Link>
            <Link href="/scan-submission" className="btn-secondary">Submit a Case</Link>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#2a2f3a]">
            <Image
              src="https://images.pexels.com/photos/6627562/pexels-photo-6627562.jpeg?auto=compress&cs=tinysrgb&w=1800"
              alt="All-on-X implant case planning and restoration"
              width={1800}
              height={1100}
              className="h-auto w-full"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1115]/45 via-transparent to-[#c6a46a]/12" />
          </div>
        </section>

        <section className="container pb-20">
          <h2 className="mb-8 text-3xl">Our Core Services</h2>
          <div className="mb-8 grid gap-5 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-[#2a2f3a]">
              <Image
                src="https://images.unsplash.com/photo-1606206873764-fd15e242df52?auto=format&fit=crop&w=1400&q=80"
                alt="Dentist using an intraoral scanner for digital impressions"
                width={1400}
                height={900}
                className="h-64 w-full object-cover opacity-90"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#2a2f3a]">
              <Image
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80"
                alt="Implant crown components prepared for screw-retained restoration"
                width={1400}
                height={900}
                className="h-64 w-full object-cover opacity-90"
              />
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Digital Implant Solutions",
                body: "A fully digital implant workflow for precision, speed, and predictable outcomes from planning through final restoration.",
              },
              {
                title: "Digital Restorations",
                body: "High-esthetic restorations with meticulous margin integrity, contacts, and occlusion for clinical confidence.",
              },
              {
                title: "Clinical Workflow Consulting",
                body: "Implementation support that helps practices reduce chairtime and improve consistency across complex cases.",
              },
            ].map((item) => (
              <article key={item.title} className="card p-6">
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-3 text-[#c7ccd6]">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
