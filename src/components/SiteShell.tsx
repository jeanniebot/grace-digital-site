import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/scan-submission", label: "Scan Submission" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-[#2a2f3a] bg-[#0f1115]/90 backdrop-blur">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3 text-lg font-semibold tracking-wide">
            <Image src="/brand/grace-mark-serif.svg" alt="Grace Digital Implant Solutions" width={180} height={36} priority />
          </Link>
          <nav className="hidden gap-5 text-sm text-[#d5d8df] md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-[#2a2f3a] py-8 text-sm text-[#b8bdc7]">
        <div className="container flex flex-col justify-between gap-4 md:flex-row">
          <p>© {new Date().getFullYear()} Grace Digital Implant Solutions</p>
          <p>Queens, New York · Premium digital workflows for modern practices</p>
        </div>
      </footer>
    </>
  );
}
