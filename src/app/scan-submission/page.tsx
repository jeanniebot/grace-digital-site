import SiteShell from "@/components/SiteShell";

export default function ScanSubmissionPage() {
  return (
    <SiteShell>
      <main className="container py-16">
        <h1 className="text-4xl">Submit Digital Cases Securely</h1>
        <p className="mt-4 max-w-3xl text-[#c7ccd6]">
          Send digital implant and restorative case details directly to Grace Digital Implant Solutions. Use case IDs and patient initials only.
        </p>

        <section className="card mt-10 p-6 md:p-8">
          <h2 className="text-2xl">Case Intake Form</h2>
          <p className="mt-2 text-[#c7ccd6]">Use this structure in your final form provider (Tally/Webador/Typeform).</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[#d6dae2]">
            <li>Doctor Name *</li>
            <li>Practice Name *</li>
            <li>Email Address *</li>
            <li>Phone Number *</li>
            <li>Case ID / Patient Initials *</li>
            <li>Scanner Type (iTero, TRIOS, Medit, Primescan, Other) *</li>
            <li>Implant System</li>
            <li>Tooth/Site</li>
            <li>Requested Due Date *</li>
            <li>Case Notes</li>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-dashed border-[#3a404c] p-6">
          <h3 className="text-xl">Upload Scan Files</h3>
          <p className="mt-2 text-[#c7ccd6]">
            After submitting intake, upload STL/PLY/OBJ files and photos through your secure upload link.
          </p>
          <a href="#" className="btn-primary mt-5 inline-block">Upload Case Files</a>
        </section>
      </main>
    </SiteShell>
  );
}
