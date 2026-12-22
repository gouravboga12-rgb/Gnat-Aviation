"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Camera,
  Compass,
  FolderKanban,
  Handshake,
  Layers,
  Mail,
  PackageSearch,
  Wrench,
} from "lucide-react";
import LazyVideo from "@/components/LazyVideo";
import { DynamicTurbofanEngine3D } from "@/components/Dynamic3D";
import SectorMarqueeShowcase from "@/components/SectorMarqueeShowcase";
import SkeletonImage from "@/components/SkeletonMedia";
import CTASection from "@/components/CTASection";
import { GALLERY_ITEMS, SITE_INFO } from "@/data/aviationData";

const HOME_SOLUTION_ROWS = [
  {
    number: "01",
    title: "Aircraft Technical Solutions",
    description:
      "Aircraft inspections, technical assessments, acquisition support, maintenance oversight and technical documentation.",
    image: "/images/charter-mro-hangar.jpg",
    alt: "Aircraft technical inspection and maintenance oversight in MRO hangar",
    href: "/services/#aircraft-technical-services",
  },
  {
    number: "02",
    title: "Aero Engine Solutions",
    description:
      "Engine condition assessments, borescope inspections, troubleshooting, maintenance and lifecycle support.",
    image: "/images/borescope-inspection.jpg",
    alt: "Aero engine borescope inspection and maintenance assessment",
    href: "/services/#aero-engine-technical-services",
  },
  {
    number: "03",
    title: "Aircraft & Engine Parts Trading",
    description:
      "Global sourcing, trading and supply of aircraft components, engine parts, serviceable materials and surplus aviation inventory.",
    image: "/images/aviation-parts-trading.jpg",
    alt: "Certified aircraft and engine spare parts trading inventory",
    href: "/parts-trading/",
  },
  {
    number: "04",
    title: "Aviation Asset Management",
    description:
      "Aircraft and engine acquisition, lease transitions, asset evaluation, teardown, recovery and remarketing.",
    image: "/images/aircraft-teardown-project.jpg",
    alt: "Commercial aircraft teardown and asset recovery inside hangar",
    href: "/services/#aircraft-engine-asset-management",
  },
  {
    number: "05",
    title: "MRO Solutions",
    description:
      "Maintenance management, shop visit oversight, repair coordination and maintenance cost optimisation.",
    image: "/images/borescope-engineer.jpg",
    alt: "MRO shop visit oversight and maintenance surveillance",
    href: "/services/#mro-management-support",
  },
  {
    number: "06",
    title: "Business Aviation Solutions",
    description:
      "Corporate aircraft acquisition, technical support, refurbishment and specialised aviation requirements.",
    image: "/images/hero-aviation-bg.jpg",
    alt: "Business and corporate aviation fleet inside modern hangar",
    href: "/services/#business-general-aviation",
  },
  {
    number: "07",
    title: "Engineering & Project Solutions",
    description:
      "Aviation project development, engineering coordination, infrastructure establishment and capability development.",
    image: "/images/precision-tooling-gse.jpg",
    alt: "Aerospace tooling design, infrastructure, and engineering coordination",
    href: "/services/#aviation-engineering-project-management",
  },
];

const PAGE_DIRECTORY = [
  {
    href: "/about/",
    eyebrow: "COMPANY & ADVANTAGE",
    title: "About Us",
    description:
      "Founded in 2015 by aviation engineers and pilots — combining operational expertise, vision, and Why GNAT advantages.",
    icon: Building2,
    cta: "Explore About Us",
  },
  {
    href: "/services/",
    eyebrow: "10 SERVICE PILLARS",
    title: "Services & Capabilities",
    description:
      "Aircraft & engine technical services, asset management, MRO oversight, infrastructure development, and custom tooling.",
    icon: Wrench,
    cta: "Explore Capabilities",
  },
  {
    href: "/parts-trading/",
    eyebrow: "PARTS & TRACEABILITY",
    title: "Parts Trading",
    description:
      "Aircraft & aero engine spare parts, New/USM sourcing, LLP procurement, component exchanges, and AOG material supply.",
    icon: PackageSearch,
    cta: "Open Parts Trading",
  },
  {
    href: "/projects/",
    eyebrow: "11 TRACK RECORDS",
    title: "Projects",
    description:
      "Documented assignments across Boeing 747/737, Airbus A320, ATR 72, Cessna, Citation, CFM56, CF6, PT6, and PW127 platforms.",
    icon: FolderKanban,
    cta: "View Projects",
  },
  {
    href: "/gallery/",
    eyebrow: "OPERATIONS MEDIA",
    title: "Gallery",
    description:
      "Field visuals from aircraft teardown hangars, serviceable parts staging, video borescope inspections, and precision GSE.",
    icon: Camera,
    cta: "Browse Gallery",
  },
  {
    href: "/clients/",
    eyebrow: "INDUSTRY TRUST",
    title: "Our Partnerships",
    description:
      "36 proven associations across global airlines, aircraft lessors, MRO facilities, defense aviation, and GRETEL division.",
    icon: Handshake,
    cta: "View Partnerships",
  },
  {
    href: "/services/#tool-design-manufacturing",
    eyebrow: "AEROSPACE TOOLING",
    title: "Tool Design & Mfg",
    description:
      "Custom CNC jigs, fixtures, special-purpose tooling, assembly/disassembly tools, and Ground Support Equipment (GSE).",
    icon: Layers,
    cta: "Explore Tooling",
  },
  {
    href: "/contact/",
    eyebrow: "ENGINEERING DESK",
    title: "Contact Us",
    description:
      "Submit technical enquiries, parts sourcing requests, or support briefs to our Hyderabad HQ, Dubai, and USA teams.",
    icon: Mail,
    cta: "Submit Enquiry",
  },
];

const HERO_MEDIA_TABS = [
  {
    id: "teardown" as const,
    mobileLabel: "Teardown",
    desktopLabel: "Aircraft Teardown",
    badge: "AIRCRAFT TEARDOWN & ASSET RECOVERY",
    meta: "B747 / B737 / ATR 72",
    image: "/images/aircraft-teardown-project.jpg",
    alt: "Commercial aircraft teardown and rotable component harvesting in modern MRO hangar",
    captionTitle: "CONTROLLED TEARDOWN & HARVESTING",
    captionText:
      "End-to-end disassembly, structural evaluation, serviceable material tagging, and asset value recovery across commercial airframes.",
  },
  {
    id: "parts" as const,
    mobileLabel: "Parts Trading",
    desktopLabel: "Aircraft & Engine Parts",
    badge: "CERTIFIED SPARES & ROTABLES",
    meta: "NEW / USM / LLP",
    image: "/images/aviation-parts-trading.jpg",
    alt: "Aircraft and aero engine rotable parts and serviceable hardware arranged on inspection trays",
    captionTitle: "GLOBAL PARTS SUPPLY & TRACEABILITY",
    captionText:
      "Curated aircraft & engine modules, serviceable components, life-limited parts (LLP), and full regulatory release certification.",
  },
  {
    id: "borescope" as const,
    mobileLabel: "Borescope & MRO",
    desktopLabel: "Borescope & MRO",
    badge: "BORESCOPE & HANGAR SURVEILLANCE",
    meta: "BSI / PPI / MRO",
    image: "/images/borescope-inspection.jpg",
    alt: "High-precision aviation borescope inspection inside modern MRO hangar",
    captionTitle: "ON-WING & SHOP TECHNICAL OVERSIGHT",
    captionText:
      "Pre-purchase inspections (PPI), borescope evaluations, workscope optimization, and MRO turnaround control worldwide.",
  },
];

export default function HomePage() {
  const [heroTab, setHeroTab] = useState<
    "teardown" | "parts" | "borescope" | "3d"
  >("teardown");
  const currentHeroMedia =
    HERO_MEDIA_TABS.find((t) => t.id === heroTab) || HERO_MEDIA_TABS[0];

  return (
    <div className="w-full overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white lg:bg-[#07172D]">
        <img
          src="/images/hero-aviation-bg.jpg"
          alt=""
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(100deg, rgba(7, 23, 45, 0.90) 0%, rgba(11, 37, 69, 0.76) 52%, rgba(7, 23, 45, 0.66) 100%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="hidden lg:block absolute bottom-0 left-0 right-0 w-full h-36 pointer-events-none opacity-35"
        >
          <path
            d="M0,320 Q720,165 1440,290"
            fill="none"
            stroke="url(#homeHeroArc)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="homeHeroArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7CC0FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#7CC0FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#F0B000" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <div className="lg:max-w-[1240px] lg:mx-auto lg:px-8 lg:py-20 grid grid-cols-1 lg:grid-cols-12 lg:gap-12 items-center relative z-10">
          {/* Left Copy */}
          <div
            className="lg:col-span-6 min-w-0 relative overflow-hidden bg-[#07172D] lg:bg-transparent text-white px-4 sm:px-8 lg:px-0 py-11 sm:py-14 lg:py-0"
            data-aos="fade-right"
          >
            <img
              src="/images/hero-aviation-bg.jpg"
              alt=""
              aria-hidden="true"
              className="lg:hidden absolute inset-0 w-full h-full object-cover object-[72%_42%]"
            />
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(145deg, rgba(7, 23, 45, 0.85) 0%, rgba(11, 37, 69, 0.68) 55%, rgba(7, 23, 45, 0.82) 100%)",
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <span className="w-7 h-[2px] bg-[#F0B000] shrink-0" />
                <span className="text-xs sm:text-[13px] tracking-[2.5px] sm:tracking-[3px] font-semibold text-[#F0B000] uppercase">
                  {SITE_INFO.eyebrow}
                </span>
              </div>
              <h1 className="font-display text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.13] tracking-tight text-white font-semibold">
                {SITE_INFO.tagline}
              </h1>
              <div className="mt-4 sm:mt-5 space-y-1.5 max-w-[560px]">
                <div className="text-[17px] sm:text-[19px] font-semibold text-[#F0B000]">
                  {SITE_INFO.heroHeadline}
                </div>
                <div className="text-sm sm:text-[15px] font-semibold tracking-wide text-white/95">
                  {SITE_INFO.heroSubheadline}
                </div>
                <p className="text-[15px] sm:text-[17px] leading-[1.58] text-[#DCE6F2] pt-1 mb-0">
                  {SITE_INFO.heroSummary}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6 sm:mt-7">
                <Link
                  href="/services/"
                  className="inline-flex items-center justify-center gap-2 bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] px-6 sm:px-7 py-3.5 rounded font-semibold text-[15px] sm:text-[16px] transition-colors shadow-md"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects/"
                  className="inline-flex items-center justify-center gap-2 border border-[#A9C4E8] bg-[#07172D]/40 hover:bg-white/10 text-white px-6 sm:px-7 py-3.5 rounded font-semibold text-[15px] sm:text-[16px] transition-colors"
                >
                  <span>Our Project Experience</span>
                </Link>
              </div>
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] sm:text-[15px] text-[#DCE6F2]">
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#F0B000] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F0B000] shrink-0" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <span className="text-white/30 hidden sm:inline">•</span>
                <span className="text-xs sm:text-sm text-[#A9C4E8]">
                  Hyderabad • Dubai • USA
                </span>
              </div>
            </div>
          </div>

          {/* Right Operational Visual Switcher (Teardown, Parts Trading, Borescope & MRO) */}
          <div
            className="lg:col-span-6 min-w-0 bg-white lg:bg-transparent px-4 sm:px-8 lg:px-0 py-7 sm:py-10 lg:py-0"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            <div className="flex justify-center lg:justify-end mb-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:inline-flex w-full lg:w-auto items-center gap-1 p-1 rounded-lg bg-[#EEF3F9] lg:bg-[#061428]/90 border border-[#D5DFEA] lg:border-white/15 backdrop-blur-sm">
                {HERO_MEDIA_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHeroTab(tab.id)}
                    className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-all text-center whitespace-nowrap ${
                      heroTab === tab.id
                        ? "bg-[#0B2545] text-white lg:bg-[#F0B000] lg:text-[#0B2545] shadow-sm"
                        : "text-[#3F4A5A] hover:text-[#0B2545] lg:text-[#DCE6F2] lg:hover:text-white lg:hover:bg-white/10"
                    }`}
                  >
                    <span className="sm:hidden">{tab.mobileLabel}</span>
                    <span className="hidden sm:inline">{tab.desktopLabel}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setHeroTab("3d")}
                  className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-all text-center whitespace-nowrap ${
                    heroTab === "3d"
                      ? "bg-[#0B2545] text-white lg:bg-[#F0B000] lg:text-[#0B2545] shadow-sm"
                      : "text-[#3F4A5A] hover:text-[#0B2545] lg:text-[#DCE6F2] lg:hover:text-white lg:hover:bg-white/10"
                  }`}
                >
                  <span className="sm:hidden">3D Engine</span>
                  <span className="hidden sm:inline">Interactive 3D</span>
                </button>
              </div>
            </div>

            {heroTab === "3d" ? (
              <DynamicTurbofanEngine3D />
            ) : (
              <div className="rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] border border-[#D5DFEA] lg:border-white/15 bg-[#07172D]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#08192F] border-b border-white/10 text-xs text-[#DCE6F2]">
                  <span className="font-semibold tracking-wider uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F0B000]" />
                    {currentHeroMedia.badge}
                  </span>
                  <span className="text-[#A9C4E8] font-mono hidden sm:inline">
                    {currentHeroMedia.meta}
                  </span>
                </div>
                <div className="bg-[#081D3A] p-2.5 sm:p-3">
                  <SkeletonImage
                    src={currentHeroMedia.image}
                    alt={currentHeroMedia.alt}
                    wrapperClassName="w-full aspect-[16/10] rounded-lg overflow-hidden"
                    className="w-full h-full object-cover"
                    dark
                    priority
                  />
                </div>
                <div className="px-4 py-3.5 bg-[#08192F] border-t border-white/10 text-xs text-[#DCE6F2] space-y-1">
                  <div className="font-semibold text-[#F0B000] tracking-wider uppercase">
                    {currentHeroMedia.captionTitle}
                  </div>
                  <p className="m-0 text-[#A9C4E8] leading-relaxed">
                    {currentHeroMedia.captionText}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MULTI-PAGE NAVIGATION DIRECTORY (#FFFFFF) */}
      <section className="bg-white py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[780px] mb-12">
            <div className="tri-accent" />
            <div className="inline-flex items-center gap-2 text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] mb-3 uppercase">
              <Compass className="w-4 h-4 text-[#0B2545]" />
              <span>INTEGRATED SOLUTIONS OVERVIEW</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[40px] leading-tight tracking-tight font-semibold mb-4">
              Explore every division of GNAT Aviation
            </h2>
            <p className="text-[17px] leading-relaxed text-[#3F4A5A] m-0">
              Navigate directly to our dedicated company profile, 10 service &amp; capability pillars, parts trading desk, project experience, operations gallery, partnerships, and engineering desk.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PAGE_DIRECTORY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 65}
                  className="group bg-[#F5F8FC] hover:bg-white rounded-md p-6 border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-semibold tracking-[2px] text-[#2B5C9E] uppercase">
                        {item.eyebrow}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-white border border-[#D5DFEA] flex items-center justify-center text-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#0F1A2B] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-[#3F4A5A] mb-5">
                      {item.description}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 font-semibold text-sm text-[#0B2545] group-hover:text-[#1F5FAD]">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTEGRATED AVIATION SOLUTIONS DARK SHOWCASE LIST (#07172D - Page 1 Row 6) */}
      <section className="bg-[#07172D] text-white py-20 border-t border-[#12386B]">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-wrap items-end justify-between gap-4 mb-10"
          >
            <div className="max-w-[720px]">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-7 h-[2px] bg-[#F0B000]" />
                <span className="text-xs tracking-[3px] font-semibold text-[#F0B000] uppercase">
                  CORE AVIATION SOLUTIONS
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-[38px] leading-tight tracking-tight text-white font-semibold mb-2">
                Integrated Capabilities Across Aircraft, Engines &amp; MRO
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#C5D3E6] m-0">
                Select any practice area below to view full capabilities, including Tool Design &amp; Manufacturing and Infrastructure Development.
              </p>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] px-5 py-3 rounded-lg font-semibold text-sm transition-colors shadow-sm"
            >
              <span>View all 10 capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#0A1E3A]/85 border border-white/12 divide-y divide-white/12 overflow-hidden shadow-xl">
            {HOME_SOLUTION_ROWS.map((row, idx) => (
              <Link
                key={row.number}
                href={row.href}
                data-aos="fade-up"
                data-aos-delay={idx * 45}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 p-4 sm:p-5 hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                  <div className="w-28 sm:w-36 h-20 sm:h-24 rounded-lg overflow-hidden border border-white/15 shrink-0 bg-[#08192F]">
                    <SkeletonImage
                      src={row.image}
                      alt={row.alt}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      dark
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#F0B000] transition-colors mb-1 leading-snug">
                      {row.number}. {row.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#C5D3E6] m-0">
                      {row.description}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-[#F0B000] group-hover:bg-[#F0B000] group-hover:text-[#0B2545] transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECTING EXPERTISE SHOWCASE SECTION (#07172D DARK EXECUTIVE CALLOUT - Row 9) */}
      <section className="bg-hero-aerospace text-white py-20 border-t border-[#12386B]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-[2px] bg-[#F0B000]" />
              <span className="text-xs tracking-[3px] font-semibold text-[#F0B000] uppercase">
                GLOBAL AVIATION CAPABILITY
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-[40px] leading-tight tracking-tight text-white font-semibold mb-4">
              Connecting Expertise. Simplifying Aviation.
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#DCE6F2] mb-7">
              Bringing together technical expertise, commercial capabilities and global industry resources to address complex aviation requirements across aircraft, aero engines, parts trading, asset management and engineering solutions.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] px-6 py-3.5 rounded-lg font-semibold text-sm transition-colors shadow-md"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 border border-white/30 bg-white/[0.06] hover:bg-white/15 text-white px-6 py-3.5 rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Connect with Us</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)] bg-[#07172D]">
              <LazyVideo
                src="/videos/gnat-aerospace-showcase.mp4"
                poster="/images/aircraft-teardown-project.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OPERATIONS & FIELD GALLERY STRIP (#FFFFFF - Row 10/11) */}
      <section className="bg-white py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[720px]">
              <div className="tri-accent" />
              <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] mb-2 uppercase">
                OPERATIONS GALLERY
              </div>
              <h2 className="font-display text-3xl sm:text-[36px] font-semibold mb-2">
                Teardowns, parts trading, borescopes &amp; MRO hangars
              </h2>
              <p className="text-[15.5px] text-[#3F4A5A] m-0">
                Visual highlights from our engineering, asset recovery, serviceable material, and MRO oversight engagements.
              </p>
            </div>
            <Link
              href="/gallery/"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-5 py-3 rounded-lg font-semibold text-sm transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
              <Link
                key={item.id}
                href="/gallery/"
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group bg-[#F5F8FC] rounded-xl border border-[#D5DFEA] overflow-hidden hover:border-[#0B2545] hover:shadow-md transition-all flex flex-col"
              >
                <SkeletonImage
                  src={item.image}
                  alt={item.title}
                  wrapperClassName="w-full h-[180px]"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-4">
                  <div className="text-[11px] font-semibold tracking-wider text-[#2B5C9E] uppercase">
                    {item.category}
                  </div>
                  <div className="font-display text-base font-semibold text-[#0F1A2B] mt-1 leading-snug">
                    {item.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMERS & INDUSTRY ASSOCIATIONS MARQUEE (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[740px]">
              <div className="tri-accent" />
              <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] mb-3 uppercase">
                OUR PARTNERSHIPS &amp; ASSOCIATIONS
              </div>
              <h2 className="font-display text-3xl sm:text-[38px] leading-tight tracking-tight font-semibold mb-3">
                Our work across the aviation industry
              </h2>
              <p className="text-[16px] leading-relaxed text-[#3F4A5A] m-0">
                36 documented engagements across GNAT Aviation &amp; GRETEL — supporting global airlines, aircraft lessors, MROs, and defense operators. Hover any row to pause.
              </p>
            </div>
            <Link
              href="/clients/"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors shadow-sm"
            >
              <span>View full directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <SectorMarqueeShowcase />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
