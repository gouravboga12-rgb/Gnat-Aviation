import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/aviationData";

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
            <p className="mt-4 leading-relaxed text-[15px] max-w-[320px] text-[#C5D3E6]">
              Localization, optimization and lifecycle management for aero engines in India, supporting global airlines, lessors and corporate operators.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-[14px]">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#F0B000] transition-colors font-semibold"
              >
                <Phone className="w-4 h-4 text-[#F0B000]" />
                <span>24/7 AOG: {SITE_INFO.phone}</span>
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="inline-flex items-center gap-2 text-[#C5D3E6] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#F0B000]" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <div className="text-white font-semibold mb-3.5 text-[16px]">
              Services
            </div>
            <div className="flex flex-col gap-2.5 text-[15px]">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.id}
                  href={svc.href}
                  className="hover:text-white transition-colors"
                >
                  {svc.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <div className="text-white font-semibold mb-3.5 text-[16px]">
              Company
            </div>
            <div className="flex flex-col gap-2.5 text-[15px]">
              <Link href="/about/" className="hover:text-white transition-colors">
                About us
              </Link>
              <Link href="/why-gnat/" className="hover:text-white transition-colors">
                Why GNAT
              </Link>
              <Link
                href="/engine-coverage/"
                className="hover:text-white transition-colors"
              >
                Engine coverage
              </Link>
              <Link
                href="/clients/"
                className="hover:text-white transition-colors"
              >
                Clients &amp; associations
              </Link>
              <Link
                href="/insights/"
                className="hover:text-white transition-colors"
              >
                Projects &amp; insights
              </Link>
              <Link href="/contact/" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Offices Column */}
          <div className="lg:col-span-4">
            <div className="text-white font-semibold mb-3.5 text-[16px]">
              Global Offices
            </div>
            <div className="space-y-3 text-[14px] leading-relaxed">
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
                  <span className="text-white font-semibold">Dubai, USA &amp; Canada: </span>
                  Regional engineering, MRO liaison, FAA/DER repair development &amp; 48-hour rapid AOG dispatch hubs.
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
