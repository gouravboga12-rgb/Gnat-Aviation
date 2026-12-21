"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X, ArrowRight } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/aviationData";

const MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/services/", label: "Services", hasDropdown: true },
  { href: "/engine-coverage/", label: "Engine Coverage" },
  { href: "/clients/", label: "Clients" },
  { href: "/why-gnat/", label: "Why GNAT" },
  { href: "/insights/", label: "Insights" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  // Close menus & clear optimistic active highlight once navigation commits
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setPendingHref(null);
  }, [pathname]);

  const isActive = (href: string) => {
    const current = pendingHref ?? pathname;
    if (href === "/") return current === "/" || current === "";
    return current?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 bg-white/98 backdrop-blur-md border-b border-[#E2EAF4] shadow-[0_2px_14px_rgba(11,37,69,0.06)]">
      <div className="tri-bar" />
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="GNAT Aviation Home"
        >
          <img
            src="/images/gnat-logo.png"
            alt="GNAT Aviation"
            className="h-12 sm:h-[60px] w-auto block"
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-[14px] xl:text-[15px] font-semibold"
        >
          {MAIN_LINKS.map((link) => {
            const active = isActive(link.href);
            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    onClick={() => {
                      setPendingHref(link.href);
                      setServicesOpen(false);
                    }}
                    className={`relative inline-flex items-center gap-1 py-2 whitespace-nowrap transition-colors ${
                      active
                        ? "text-[#0B2545]"
                        : "text-[#3F4A5A] hover:text-[#0B2545]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                    {active && (
                      <span className="absolute left-0 right-0 bottom-0.5 h-[2.5px] rounded-full bg-[#F0B000]" />
                    )}
                  </Link>

                  <div
                    className={`absolute left-0 top-full pt-1 w-72 z-50 transition-all duration-150 ${
                      servicesOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="bg-white rounded-md border border-[#D5DFEA] shadow-xl py-2 overflow-hidden">
                      <Link
                        href="/services/"
                        onClick={() => setServicesOpen(false)}
                        className="block px-4 py-2.5 text-sm font-semibold text-[#0B2545] bg-[#F5F8FC] border-b border-[#E6EDF5] hover:bg-[#E6EDF5]"
                      >
                        All Services Overview
                      </Link>
                      {SERVICES.map((svc) => (
                        <Link
                          key={svc.id}
                          href={svc.href}
                          onClick={() => setServicesOpen(false)}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            pathname?.startsWith(svc.href.replace(/\/$/, ""))
                              ? "bg-[#E6EDF5] font-semibold text-[#0B2545]"
                              : "text-[#3F4A5A] hover:bg-[#F5F8FC] hover:text-[#0B2545]"
                          }`}
                        >
                          {svc.shortTitle}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setPendingHref(link.href)}
                className={`relative py-2 whitespace-nowrap transition-colors ${
                  active
                    ? "text-[#0B2545]"
                    : "text-[#3F4A5A] hover:text-[#0B2545]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0.5 h-[2.5px] rounded-full bg-[#F0B000]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={SITE_INFO.phoneHref}
            className="hidden xl:inline-flex items-center gap-2 text-[#0B2545] font-semibold text-[15px] hover:text-[#1F5FAD] transition-colors whitespace-nowrap"
            title="24/7 AOG Assistance"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#E6EDF5] text-[#0B2545]">
              <Phone className="w-3.5 h-3.5" />
            </span>
            <span>{SITE_INFO.phone}</span>
          </a>
          <Link
            href="/contact/"
            className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-4 xl:px-5 py-2.5 rounded font-semibold text-[14px] xl:text-[15px] transition-colors shadow-sm whitespace-nowrap"
          >
            <span>Request a quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-[#D5DFEA] text-[#0B2545] hover:bg-[#F5F8FC]"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#D5DFEA] shadow-lg max-h-[80vh] overflow-y-auto">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1240px] mx-auto px-5 py-4 flex flex-col gap-1.5"
          >
            {MAIN_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`block px-3 py-2.5 rounded text-[16px] font-semibold transition-colors ${
                      active
                        ? "bg-[#E6EDF5] text-[#0B2545]"
                        : "text-[#3F4A5A] hover:bg-[#F5F8FC]"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-4 mt-1 mb-2 space-y-1 border-l-2 border-[#D5DFEA] ml-3">
                      {SERVICES.map((svc) => (
                        <Link
                          key={svc.id}
                          href={svc.href}
                          className="block px-3 py-1.5 text-sm text-[#4F5B6D] hover:text-[#0B2545]"
                        >
                          {svc.shortTitle}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#D5DFEA] flex flex-col gap-3">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-3 py-2 font-semibold text-[#0B2545]"
              >
                <Phone className="w-4 h-4 text-[#F0B000]" />
                <span>24/7 AOG: {SITE_INFO.phone}</span>
              </a>
              <Link
                href="/contact/"
                className="bg-[#0B2545] text-white text-center py-3 rounded font-semibold"
              >
                Request a quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
