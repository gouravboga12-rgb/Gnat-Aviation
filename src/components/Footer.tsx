import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/aviationData";

const FOOTER_SERVICES = [
  { href: "/services/#aircraft-technical-services", label: "Aircraft Technical Services" },
  { href: "/services/#aero-engine-technical-services", label: "Aero Engine Technical Services" },
  { href: "/parts-trading/", label: "Aircraft & Engine Parts Trading" },
  { href: "/services/#aircraft-engine-asset-management", label: "Aircraft & Engine Asset Management" },
  { href: "/services/#mro-management-support", label: "MRO Management & Support" },
  { href: "/services/#tool-design-manufacturing", label: "Tool Design & Manufacturing" },
];

export default function Footer() {
  return (
    <footer className="bg-[#08192F] text-[#C5D3E6]">
      <div className="tri-bar" />
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block bg-white rounded-md px-3.5 py-2.5 shadow-sm"
            >
              <img
                src="/images/gnat-logo.png"
                alt="GNAT Aviation"
                className="h-[54px] w-auto block"
              />
            </Link>
            <p className="mt-4 leading-relaxed text-[14.5px] max-w-[340px] text-[#C5D3E6]">
              Integrated aviation engineering and technical solutions across aircraft, aero engines, parts trading, MRO management, tooling design, and asset lifecycles.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-[14px]">
              <a
                href={SITE_INFO.emailHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#F0B000] transition-colors font-semibold"
              >
                <Mail className="w-4 h-4 text-[#F0B000]" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <div className="text-white font-semibold mb-3.5 text-[16px]">
              Services &amp; Capabilities
            </div>
            <div className="flex flex-col gap-2.5 text-[14px]">
              {FOOTER_SERVICES.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="hover:text-white transition-colors"
                >
                  {svc.label}
                </Link>
              ))}
              <Link
                href="/services/"
                className="text-[#F0B000] hover:text-white font-semibold transition-colors"
              >
                View all 10 capabilities →
              </Link>
            </div>
          </div>

          {/* Navigation, Gallery & Partnerships Column */}
          <div className="lg:col-span-2">
            <div className="text-white font-semibold mb-3.5 text-[16px]">
              Explore GNAT
            </div>
            <div className="flex flex-col gap-2.5 text-[14px]">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/about/" className="hover:text-white transition-colors">
                About Us
              </Link>
              <Link
                href="/parts-trading/"
                className="hover:text-white transition-colors"
              >
                Parts Trading
              </Link>
              <Link href="/projects/" className="hover:text-white transition-colors">
                Projects
              </Link>
              <Link href="/gallery/" className="hover:text-white transition-colors">
                Gallery
              </Link>
              <Link href="/clients/" className="hover:text-white transition-colors">
                Our Partnerships
              </Link>
              <Link href="/contact/" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Global Offices Column (Hyderabad HQ + Dubai & USA only) */}
          <div className="lg:col-span-3">
            <div className="text-white font-semibold mb-3.5 text-[16px]">
              Global Offices
            </div>
            <div className="space-y-3.5 text-[14px] leading-relaxed">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-[#F0B000] shrink-0 mt-1" />
                <div>
                  <span className="text-white font-semibold">Hyderabad HQ: </span>
                  Mammidipally SEZ, GMR Aerospace &amp; Industrial Park, near Rajiv Gandhi International Airport, Hyderabad 500108
                </div>
              </div>
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-[#F0B000] shrink-0 mt-1" />
                <div>
                  <span className="text-white font-semibold">Dubai &amp; USA: </span>
                  Regional engineering, MRO liaison, FAA/DER repair development &amp; technical support hubs.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2C3E5C] mt-10 pt-5 flex flex-wrap items-center justify-between gap-4 text-[14px]">
          <span>© 2026 GNAT Aviation. All rights reserved.</span>
          <div className="flex flex-wrap gap-6">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <Link href="/privacy/" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms/" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/cookies/" className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
