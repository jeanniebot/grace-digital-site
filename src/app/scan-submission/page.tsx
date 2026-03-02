import Image from "next/image";
import SiteShell from "@/components/SiteShell";
import ScanIntakeForm from "@/components/ScanIntakeForm";

const uploadUrl = process.env.NEXT_PUBLIC_UPLOAD_URL || "#";

export default function ScanSubmissionPage() {
  return (
    <SiteShell>
      <main className="container py-16">
        <h1 className="text-4xl">Submit Digital Cases Securely</h1>
        <p className="mt-4 max-w-3xl text-[#c7ccd6]">
          Send digital implant and restorative case details directly to Grace Digital Implant Solutions. Use case IDs and patient initials only.
        </p>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#2a2f3a]">
          <Image
            src="https://images.unsplash.com/photo-1588776814546-b5fcbf9c7b32?auto=format&fit=crop&w=1600&q=80"
            alt="Clinician reviewing digital scan with patient-friendly approach"
            width={1600}
            height={1000}
            className="h-auto w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1115]/42 via-transparent to-[#c6a46a]/10" />
        </div>

        <ScanIntakeForm />

        <section className="mt-8 rounded-2xl border border-dashed border-[#3a404c] p-6">
          <h3 className="text-xl">Upload Scan Files</h3>
          <p className="mt-2 text-[#c7ccd6]">
            After submitting intake, upload STL/PLY/OBJ files and photos through your secure upload link.
          </p>
          <a href={uploadUrl} className="btn-primary mt-5 inline-block" target="_blank" rel="noreferrer">
            Upload Case Files
          </a>
        </section>
      </main>
    </SiteShell>
  );
}
