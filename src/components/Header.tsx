"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Mail, Menu, X } from "lucide-react";
import { CAPABILITIES_CATALOG, SITE_INFO } from "@/data/aviationData";

interface NavItem {
  href: string;
  label: string;
  dropdownType?: "services" | "projects";
}

const MAIN_LINKS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/services/", label: "Services & Capabilities", dropdownType: "services" },
  { href: "/parts-trading/", label: "Parts Trading" },
  { href: "/projects/", label: "Projects", dropdownType: "projects" },
  { href: "/contact/", label: "Contact Us" },
];

const HEADER_ENQUIRY_ACTIONS = [
  { href: "/contact/?type=Enquiry", label: "Submit an Enquiry" },
  { href: "/contact/?type=Parts+Enquiry", label: "Parts Enquiry" },
  { href: "/contact/?type=Support", label: "Request Support" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "projects" | null>(
    null
  );
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setPendingHref(null);
  }, [pathname]);

  const isActive = (href: string, dropdownType?: "services" | "projects") => {
    const current = pendingHref ?? pathname;
    if (href === "/") return current === "/" || current === "";
    if (dropdownType === "projects") {
      return (
        current?.startsWith("/projects") ||
        current?.startsWith("/gallery") ||
        current?.startsWith("/clients") ||
        current?.startsWith("/insights")
      );
    }
    return current?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 bg-white/98 backdrop-blur-md border-b border-[#E2EAF4] shadow-[0_2px_14px_rgba(11,37,69,0.06)]">
      <div className="tri-bar" />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 xl:px-8 py-3 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="GNAT Aviation Home"
        >
          <img
            src="/images/gnat-logo.png"
            alt="GNAT Aviation"
            className="h-11 sm:h-14 w-auto block"
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13.5px] xl:text-[14.5px] font-semibold"
        >
          {MAIN_LINKS.map((link) => {
            const active = isActive(link.href, link.dropdownType);
            if (link.dropdownType === "services") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown("services")}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    onClick={() => {
                      setPendingHref(link.href);
                      setOpenDropdown(null);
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
                        openDropdown === "services" ? "rotate-180" : ""
                      }`}
                    />
                    {active && (
                      <span className="absolute left-0 right-0 bottom-0.5 h-[2.5px] rounded-full bg-[#F0B000]" />
                    )}
                  </Link>

                  <div
                    className={`absolute left-0 top-full pt-1 w-80 z-50 transition-all duration-150 ${
                      openDropdown === "services"
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="bg-white rounded-md border border-[#D5DFEA] shadow-xl py-2 overflow-hidden max-h-[75vh] overflow-y-auto">
                      <Link
                        href="/services/"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-sm font-semibold text-[#0B2545] bg-[#F5F8FC] border-b border-[#E6EDF5] hover:bg-[#E6EDF5]"
                      >
                        All 10 Service &amp; Capability Areas
                      </Link>
                      {CAPABILITIES_CATALOG.map((cap) => (
                        <Link
                          key={cap.id}
                          href={cap.detailHref || `/services/#${cap.id}`}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-[13px] text-[#3F4A5A] hover:bg-[#F5F8FC] hover:text-[#0B2545] transition-colors"
                        >
                          <span className="text-[#2B5C9E] font-mono mr-1.5">
                            {cap.number}.
                          </span>
                          {cap.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            if (link.dropdownType === "projects") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown("projects")}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    onClick={() => {
                      setPendingHref(link.href);
                      setOpenDropdown(null);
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
                        openDropdown === "projects" ? "rotate-180" : ""
                      }`}
                    />
                    {active && (
                      <span className="absolute left-0 right-0 bottom-0.5 h-[2.5px] rounded-full bg-[#F0B000]" />
                    )}
                  </Link>

                  <div
                    className={`absolute left-0 top-full pt-1 w-64 z-50 transition-all duration-150 ${
                      openDropdown === "projects"
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="bg-white rounded-md border border-[#D5DFEA] shadow-xl py-2 overflow-hidden">
                      <Link
                        href="/projects/"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-sm font-semibold text-[#0B2545] bg-[#F5F8FC] border-b border-[#E6EDF5] hover:bg-[#E6EDF5]"
                      >
                        Previous Projects (11)
                      </Link>
                      <Link
                        href="/gallery/"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-sm text-[#3F4A5A] hover:bg-[#F5F8FC] hover:text-[#0B2545]"
                      >
                        Operations &amp; MRO Gallery
                      </Link>
                      <Link
                        href="/clients/"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-sm text-[#3F4A5A] hover:bg-[#F5F8FC] hover:text-[#0B2545]"
                      >
                        Our Partnerships &amp; Clients
                      </Link>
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

        {/* Desktop Quick Action Pills (Row 8: Submit an Enquiry | Parts Enquiry | Request Support) */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0">
          {HEADER_ENQUIRY_ACTIONS.map((action, idx) => (
            <Link
              key={action.href}
              href={action.href}
              className={`px-2.5 xl:px-3 py-2 rounded font-semibold text-[12px] xl:text-[12.5px] transition-colors whitespace-nowrap ${
                idx === 1
                  ? "hidden xl:inline-flex bg-[#0B2545] hover:bg-[#12386B] text-white shadow-xs"
                  : idx === 2
                  ? "hidden xl:inline-flex bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] shadow-xs"
                  : "inline-flex bg-[#0B2545] hover:bg-[#12386B] text-white shadow-xs"
              }`}
            >
              {action.label}
            </Link>
          ))}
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
        <div className="lg:hidden bg-white border-b border-[#D5DFEA] shadow-lg max-h-[82vh] overflow-y-auto">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1280px] mx-auto px-5 py-4 flex flex-col gap-1.5"
          >
            {MAIN_LINKS.map((link) => {
              const active = isActive(link.href, link.dropdownType);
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
                  {link.dropdownType === "projects" && (
                    <div className="pl-4 mt-1 mb-2 space-y-1 border-l-2 border-[#D5DFEA] ml-3">
                      <Link
                        href="/gallery/"
                        className="block px-3 py-1.5 text-sm text-[#4F5B6D] hover:text-[#0B2545]"
                      >
                        Operations &amp; MRO Gallery
                      </Link>
                      <Link
                        href="/clients/"
                        className="block px-3 py-1.5 text-sm text-[#4F5B6D] hover:text-[#0B2545]"
                      >
                        Our Partnerships &amp; Clients
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 mt-2 border-t border-[#D5DFEA] flex flex-col gap-2.5">
              <a
                href={SITE_INFO.emailHref}
                className="inline-flex items-center gap-2 px-3 py-1.5 font-semibold text-sm text-[#0B2545]"
              >
                <Mail className="w-4 h-4 text-[#F0B000]" />
                <span>{SITE_INFO.email}</span>
              </a>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {HEADER_ENQUIRY_ACTIONS.map((action, idx) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={`text-center py-2.5 px-3 rounded font-semibold text-sm ${
                      idx === 2
                        ? "bg-[#F0B000] text-[#0B2545]"
                        : "bg-[#0B2545] text-white"
                    }`}
                  >
                    {action.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
