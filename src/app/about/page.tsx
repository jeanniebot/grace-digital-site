import Image from "next/image";
import SiteShell from "@/components/SiteShell";

export default function AboutPage() {
  return (
    <SiteShell>
      <main className="container py-16">
        <h1 className="text-4xl">About Grace</h1>
        <div className="card mt-8 overflow-hidden">
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1581585094514-7f0c1e5b8f5b?auto=format&fit=crop&w=1600&q=80"
              alt="Various dental restorations and prosthetic components"
              width={1600}
              height={1000}
              className="h-auto w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1115]/40 via-transparent to-[#c6a46a]/10" />
          </div>
          <div className="p-8">
            <p className="text-lg text-[#d5dae3]">
              Grace Digital Implant Solutions is a premium digital dental laboratory based in Queens, New York.
              We partner with modern practices that value precision, responsiveness, and restorative excellence.
            </p>
            <p className="mt-5 text-[#c7ccd6]">
              Our standards are simple: exceptional service, attention to detail, and reliable digital workflows that support better clinical outcomes.
            </p>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
