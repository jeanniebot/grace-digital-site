import Image from "next/image";
import SiteShell from "@/components/SiteShell";

export default function AboutPage() {
  return (
    <SiteShell>
      <main className="container py-16">
        <h1 className="text-4xl">About Grace</h1>
        <div className="card mt-8 overflow-hidden">
          <Image
            src="/brand/team-studio.svg"
            alt="Grace Digital team and studio"
            width={1200}
            height={800}
            className="h-auto w-full"
          />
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
