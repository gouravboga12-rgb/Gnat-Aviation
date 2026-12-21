"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  Cpu,
  Layers,
  Mail,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { DynamicTurbofanEngine3D } from "@/components/Dynamic3D";
import LazyVideo from "@/components/LazyVideo";
import AnimatedCounter from "@/components/AnimatedCounter";
import PartnerLogoTile from "@/components/PartnerLogoTile";
import SkeletonImage from "@/components/SkeletonMedia";
import CTASection from "@/components/CTASection";
import { GNAT_ASSOCIATIONS, HERO_METRICS, SERVICES, SITE_INFO } from "@/data/aviationData";

const PAGE_DIRECTORY = [
  {
    href: "/about/",
    eyebrow: "COMPANY & LEADERSHIP",
    title: "About Us",
    description:
      "Headquartered at GMR Aerospace & Industrial Park in Hyderabad with international engineering desks in Dubai, the USA, and Canada.",
    icon: Building2,
    cta: "Explore About Us",
  },
  {
    href: "/services/",
    eyebrow: "FIVE SPECIALIZED DIVISIONS",
    title: "Services",
    description:
      "Dedicated divisions covering 24/7 on-wing AOG, asset management, lease redelivery, PMA/DER repair strategy, and MRO/charter support.",
    icon: Wrench,
    cta: "Explore Services",
  },
  {
    href: "/engine-coverage/",
    eyebrow: "COMMERCIAL & REGIONAL",
    title: "Engine Coverage",
    description:
      "Platform capabilities across CFM56, LEAP, V2500, GE90, GEnx, Trent 700/900, CF6, PW100, CFE738, and PT6 powerplants.",
    icon: Cpu,
    cta: "Explore Engines",
  },
  {
    href: "/clients/",
    eyebrow: "36 INDUSTRY ASSOCIATIONS",
    title: "Clients & Associations",
    description:
      "30 GNAT Aviation & 6 GRETEL project associations across Air India, IndiGo, Vistara, Aircastle, Carlyle, AIESL, GMR, and Indian Air Force.",
    icon: ShieldCheck,
    cta: "View Full Directory",
  },
  {
    href: "/why-gnat/",
    eyebrow: "COMPETITIVE EDGE",
    title: "Why GNAT",
    description:
      "Local RGIA engineering presence, lessor-focused oversight, 30–40% material savings by design, and full back-to-birth traceability.",
    icon: Compass,
    cta: "Explore Advantages",
  },
  {
    href: "/insights/",
    eyebrow: "CASE STUDIES & BRIEFS",
    title: "Insights",
    description:
      "Technical project briefs on CFM56 lease returns, India's $5.7B MRO trajectory, and FAA-PMA/DER shop visit economics.",
    icon: BookOpen,
    cta: "Read Insights",
  },
  {
    href: "/services/lease-return/",
    eyebrow: "FOUR-PILLAR REDELIVERY",
    title: "Lease Return",
    description:
      "End-of-lease technical liaison, pre-purchase inspections (PPI), green-time valuation, and clean handover oversight.",
    icon: Layers,
    cta: "Explore Lease Return",
  },
  {
    href: "/contact/",
    eyebrow: "24/7 AOG DISPATCH",
    title: "Contact",
    description:
      "Direct access to our Hyderabad operational HQ, 24/7 AOG hotline (+91 91772 32304), and international engineering desks.",
    icon: Mail,
    cta: "Contact Desk",
  },
];

export default function HomePage() {
  const [heroView, setHeroView] = useState<"3d" | "video" | "cutaway">("3d");

  return (
    <div className="w-full overflow-x-clip">
      {/* HERO SECTION (Unified twilight backdrop on desktop; dedicated upper photo + clean white lower 3D area on mobile/tablet) */}
      <section className="relative overflow-hidden bg-white lg:bg-[#07172D]">
        {/* Desktop Full-Hero Background Image + Overlay */}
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
              "linear-gradient(100deg, rgba(7, 23, 45, 0.88) 0%, rgba(11, 37, 69, 0.72) 50%, rgba(7, 23, 45, 0.62) 100%)",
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
          {/* Left Copy (On mobile & tablet, only this upper banner displays the twilight MRO hangar background image) */}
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
                  "linear-gradient(145deg, rgba(7, 23, 45, 0.82) 0%, rgba(11, 37, 69, 0.64) 55%, rgba(7, 23, 45, 0.78) 100%)",
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <span className="w-7 h-[2px] bg-[#F0B000] shrink-0" />
                <span className="text-xs sm:text-[13px] tracking-[2.5px] sm:tracking-[3px] font-semibold text-[#F0B000] uppercase">
                  AERO ENGINE SERVICES
                </span>
              </div>
              <h1 className="font-display text-[32px] sm:text-[46px] lg:text-[52px] leading-[1.13] tracking-tight text-white font-semibold">
                Aero engine consultancy and lifecycle management in India
              </h1>
              <p className="text-[16px] sm:text-[19px] lg:text-[20px] leading-[1.55] text-[#DCE6F2] my-5 sm:my-6 max-w-[560px]">
                Localization, optimization and lifecycle management for aero engines, from on-wing support to lease return.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] px-6 sm:px-7 py-3.5 rounded font-semibold text-[16px] sm:text-[17px] transition-colors shadow-md"
                >
                  <span>Request a quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center justify-center gap-2 border border-[#A9C4E8] bg-[#07172D]/35 hover:bg-white/10 text-white px-6 sm:px-7 py-3.5 rounded font-semibold text-[16px] sm:text-[17px] transition-colors"
                >
                  <span>Our services</span>
                </Link>
              </div>
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] sm:text-[16px] text-[#DCE6F2]">
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#F0B000] shrink-0" />
                  <span>24/7 AOG:</span>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="text-white font-semibold hover:text-[#F0B000] transition-colors"
                  >
                    {SITE_INFO.phone}
                  </a>
                </span>
                <span className="text-white/30 hidden sm:inline">•</span>
                <span className="text-xs sm:text-sm text-[#A9C4E8]">
                  Hyderabad • Dubai • USA • Canada
                </span>
              </div>
            </div>
          </div>

          {/* Right 3D Model Column (Clean WHITE backdrop on mobile & tablet; transparent over desktop twilight hero) */}
          <div
            className="lg:col-span-6 min-w-0 bg-white lg:bg-transparent px-4 sm:px-8 lg:px-0 py-7 sm:py-10 lg:py-0"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            <div className="flex justify-center lg:justify-end mb-3">
              <div className="grid grid-cols-3 lg:inline-flex w-full lg:w-auto items-center gap-1 p-1 rounded-lg bg-[#EEF3F9] lg:bg-[#061428]/90 border border-[#D5DFEA] lg:border-white/15 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setHeroView("3d")}
                  className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-all text-center whitespace-nowrap ${
                    heroView === "3d"
                      ? "bg-[#0B2545] text-white lg:bg-[#F0B000] lg:text-[#0B2545] shadow-sm"
                      : "text-[#3F4A5A] hover:text-[#0B2545] lg:text-[#DCE6F2] lg:hover:text-white lg:hover:bg-white/10"
                  }`}
                >
                  <span className="sm:hidden">3D Engine</span>
                  <span className="hidden sm:inline">Interactive 3D Engine</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHeroView("video")}
                  className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-all text-center whitespace-nowrap ${
                    heroView === "video"
                      ? "bg-[#0B2545] text-white lg:bg-[#F0B000] lg:text-[#0B2545] shadow-sm"
                      : "text-[#3F4A5A] hover:text-[#0B2545] lg:text-[#DCE6F2] lg:hover:text-white lg:hover:bg-white/10"
                  }`}
                >
                  <span className="sm:hidden">Video Reel</span>
                  <span className="hidden sm:inline">Aerospace Video Reel</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHeroView("cutaway")}
                  className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-all text-center whitespace-nowrap ${
                    heroView === "cutaway"
                      ? "bg-[#0B2545] text-white lg:bg-[#F0B000] lg:text-[#0B2545] shadow-sm"
                      : "text-[#3F4A5A] hover:text-[#0B2545] lg:text-[#DCE6F2] lg:hover:text-white lg:hover:bg-white/10"
                  }`}
                >
                  <span className="sm:hidden">3D Cutaway</span>
                  <span className="hidden sm:inline">3D Cutaway Render</span>
                </button>
              </div>
            </div>

            {heroView === "3d" && <DynamicTurbofanEngine3D />}

            {heroView === "video" && (
              <div className="rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] border border-white/15 bg-[#07172D]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#08192F] border-b border-white/10 text-xs text-[#DCE6F2]">
                  <span className="font-semibold tracking-wider uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F0B000]" />
                    GNAT Aviation Operations Showcase
                  </span>
                  <span className="text-[#A9C4E8] font-mono">16:9 HD</span>
                </div>
                <LazyVideo
                  src="/videos/gnat-aerospace-showcase.mp4"
                  poster="/images/engine-cutaway-3d.jpg"
                />
                <div className="px-4 py-3 bg-[#08192F] border-t border-white/10 text-xs text-[#A9C4E8] flex flex-wrap items-center justify-between gap-2">
                  <span>Commercial Narrowbody, Widebody &amp; Regional Powerplants</span>
                  <span className="text-[#F0B000] font-semibold">24/7 Global Support</span>
                </div>
              </div>
            )}

            {heroView === "cutaway" && (
              <div className="rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] border border-white/15 bg-[#07172D]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#08192F] border-b border-white/10 text-xs text-[#DCE6F2]">
                  <span className="font-semibold tracking-wider uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F0B000]" />
                    High-Bypass Turbofan Section Cutaway
                  </span>
                  <span className="text-[#A9C4E8] font-mono">CFM56 / LEAP / GE90</span>
                </div>
                <div className="bg-[#081D3A] p-3 sm:p-4">
                  <SkeletonImage
                    src="/images/engine-cutaway-3d.jpg"
                    alt="High-bypass commercial turbofan cutaway engineering view"
                    wrapperClassName="w-full aspect-video rounded-lg overflow-hidden"
                    className="w-full h-full object-contain"
                    dark
                    priority
                  />
                </div>
                <div className="px-4 py-3 bg-[#08192F] border-t border-white/10 text-xs text-[#DCE6F2] space-y-1">
                  <div className="font-semibold text-[#F0B000] tracking-wider uppercase">
                    FULL GAS-PATH ARCHITECTURE
                  </div>
                  <p className="m-0 text-[#A9C4E8]">
                    Wide-chord fan, multi-stage LPC/HPC compressor, annular combustor &amp; HPT/LPT spools covered under GNAT lifecycle oversight.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* INDUSTRY METRICS STRIP (Elevated Corporate Stat Cards) */}
      <section className="bg-[#EEF3F9] border-b border-[#DCE5F0]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12">
          <div className="bg-white rounded-2xl border border-[#DCE5F0] shadow-[0_10px_30px_rgba(11,37,69,0.06)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6EDF5]">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                data-aos="fade-up"
                data-aos-delay={idx * 75}
                className="text-center px-6 py-7"
              >
                <AnimatedCounter
                  target={metric.numericTarget}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                  fallbackDisplay={metric.value}
                />
                <div className="font-semibold text-[#0F1A2B] mt-2 text-[16px]">
                  {metric.label}
                </div>
                <p className="text-xs sm:text-sm text-[#4F5B6D] mt-1.5 mb-0 leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-[#4F5B6D] text-center mt-5 mb-0">
            Sources: The Hindu BusinessLine, Alton Aviation Consultancy, Crisil Ratings, Aircraft Commerce.
          </p>
        </div>
      </section>

      {/* REGULATORY & FLEET CREDIBILITY BAR (inspired by MRO & enterprise consulting standards) */}
      <section className="bg-white border-y border-[#D5DFEA]">
        <div
          data-aos="fade-up"
          className="max-w-[1240px] mx-auto px-5 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="text-xs font-semibold tracking-[2px] uppercase text-[#2B5C9E]">
            AIRWORTHINESS &amp; FLEET ALIGNMENT
          </span>
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#0B2545]">
            {[
              "FAA / EASA / DGCA Standards",
              "CFM56 • LEAP • V2500",
              "GE90 • GEnx • Trent • CF6",
              "Airbus A320 / A330 / A380",
              "Boeing 737 / 777 / 787",
              "ATR / CRJ / Business Jets",
            ].map((badge) => (
              <span
                key={badge}
                className="px-3 py-1.5 rounded bg-[#F5F8FC] border border-[#D5DFEA]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTANCY + EXECUTION DUAL-TRACK HIGHLIGHT */}
      <section className="bg-[#F5F8FC] py-16 border-b border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              INTEGRATED CAPABILITY MODEL
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] font-semibold leading-tight mb-4">
              Advisory precision paired with on-wing execution
            </h2>
            <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-6">
              Combining commercial aviation advisory with hands-on MRO engineering, GNAT Aviation bridges strategic lease asset governance and rapid field troubleshooting across India, the Middle East, Europe, and North America.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-5 py-2.5 rounded font-semibold text-sm transition-colors"
              >
                <span>About GNAT Aviation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/why-gnat/"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#E6EDF5] text-[#0B2545] border border-[#B8C7D9] px-5 py-2.5 rounded font-semibold text-sm transition-colors"
              >
                <span>Why choose GNAT</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5" data-aos="fade-left">
            <div className="bg-white rounded-md p-6 border border-[#D5DFEA] border-t-4 border-t-[#0B2545] shadow-sm">
              <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase mb-2">
                01 • STRATEGIC ADVISORY
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">
                Asset Governance &amp; Cost Design
              </h3>
              <p className="text-sm leading-relaxed text-[#3F4A5A] mb-4">
                Back-to-birth LLP verification, shop visit cost forecasting, PMA/DER repair-vs-replace modeling, and lessor redelivery workscope negotiation.
              </p>
              <Link
                href="/services/asset-management/"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B2545] hover:text-[#1F5FAD]"
              >
                <span>Explore Asset Management</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white rounded-md p-6 border border-[#D5DFEA] border-t-4 border-t-[#F0B000] shadow-sm">
              <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase mb-2">
                02 • TECHNICAL EXECUTION
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">
                Field Engineering &amp; Shop Surveillance
              </h3>
              <p className="text-sm leading-relaxed text-[#3F4A5A] mb-4">
                24/7 AOG borescope mobilization, on-wing repairs, QEC engine changes, global MRO shop representation, and executive charter support.
              </p>
              <Link
                href="/services/on-wing-aog/"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B2545] hover:text-[#1F5FAD]"
              >
                <span>Explore On-Wing &amp; AOG</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MULTI-PAGE NAVIGATION DIRECTORY (#FFFFFF) */}
      <section className="bg-white py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[760px] mb-12">
            <div className="tri-accent" />
            <div className="inline-flex items-center gap-2 text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] mb-3 uppercase">
              <Compass className="w-4 h-4 text-[#0B2545]" />
              <span>EXECUTIVE OVERVIEW</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[40px] leading-tight tracking-tight font-semibold mb-4">
              Explore every division of GNAT Aviation
            </h2>
            <p className="text-[18px] leading-relaxed text-[#3F4A5A] m-0">
              Navigate directly to our dedicated company, services, engine platform, market insight, and dispatch pages.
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
                  data-aos-delay={idx * 75}
                  className="group bg-[#F5F8FC] hover:bg-white rounded-md p-7 border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] hover:shadow-lg transition-all flex flex-col justify-between"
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
                    <h3 className="font-display text-2xl font-semibold text-[#0F1A2B] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#3F4A5A] mb-6">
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

      {/* FEATURED SERVICE DIVISIONS (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="mb-12">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] mb-3 uppercase">
              SPECIALIZED ENGINE SERVICES
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-[40px] leading-tight tracking-tight max-w-[720px] font-semibold">
                Engine support from the wing to the shop floor
              </h2>
              <Link
                href="/services/"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0B2545] hover:text-[#1F5FAD] transition-colors"
              >
                <span>All 5 service pages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {SERVICES.map((svc, idx) => (
              <Link
                key={svc.id}
                href={svc.href}
                data-aos="fade-up"
                data-aos-delay={idx * 75}
                className="group bg-white border border-[#D5DFEA] border-t-4 border-t-[#0B2545] rounded-md overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-all"
              >
                <SkeletonImage
                  src={svc.image}
                  alt={svc.imageAlt}
                  wrapperClassName="w-full h-[155px]"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <div className="text-[11px] font-semibold tracking-wider text-[#2B5C9E] uppercase">
                    0{idx + 1} • DIVISION
                  </div>
                  <h3 className="font-display text-lg leading-snug font-semibold text-[#0F1A2B]">
                    {svc.shortTitle}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#3F4A5A] flex-1 m-0">
                    {svc.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 font-semibold text-sm text-[#0B2545] pt-2 group-hover:text-[#1F5FAD]">
                    <span>Open page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED OPERATIONS VIDEO SHOWCASE (#FFFFFF) */}
      <section className="bg-white py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] mb-3 uppercase">
              GNAT AVIATION IN MOTION
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight tracking-tight font-semibold mb-4">
              Engine consultancy from hangar floor to global fleet
            </h2>
            <p className="text-[17px] leading-relaxed text-[#3F4A5A] mb-6">
              See how our engineering teams bridge high-bypass propulsion inspection, PMA/DER repair strategy, lease redelivery governance, and 24/7 AOG response across India, Dubai, Europe, and North America.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/engine-coverage/"
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors shadow-sm"
              >
                <span>Explore Engine Coverage</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 bg-[#F5F8FC] hover:bg-[#E6EDF5] text-[#0B2545] border border-[#B8C7D9] px-5 py-3 rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Schedule Briefing</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="rounded-2xl overflow-hidden border border-[#D5DFEA] shadow-[0_20px_50px_-12px_rgba(11,37,69,0.2)] bg-[#07172D]">
              <LazyVideo
                src="/videos/gnat-aerospace-showcase.mp4"
                poster="/images/engine-cutaway-3d.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMERS & INDUSTRY ASSOCIATIONS SPOTLIGHT (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[740px]">
              <div className="tri-accent" />
              <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] mb-3 uppercase">
                CUSTOMERS &amp; INDUSTRY ASSOCIATIONS
              </div>
              <h2 className="font-display text-3xl sm:text-[38px] leading-tight tracking-tight font-semibold mb-3">
                36 proven engagements across GNAT Aviation &amp; GRETEL
              </h2>
              <p className="text-[16px] leading-relaxed text-[#3F4A5A] m-0">
                Supporting leading commercial carriers, aircraft lessors, defense operators, and MRO organizations with borescope inspections, pre-purchase audits, overhauls, teardowns, and redelivery monitoring.
              </p>
            </div>
            <Link
              href="/clients/"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors shadow-sm"
            >
              <span>View all 36 associations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            data-aos="fade-up"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
          >
            {[
              GNAT_ASSOCIATIONS[2],  // Air India
              GNAT_ASSOCIATIONS[13], // IndiGo
              GNAT_ASSOCIATIONS[27], // Vistara
              GNAT_ASSOCIATIONS[23], // SpiceJet
              GNAT_ASSOCIATIONS[0],  // AIESL
              GNAT_ASSOCIATIONS[8],  // GMR
              GNAT_ASSOCIATIONS[3],  // Aircastle
              GNAT_ASSOCIATIONS[6],  // Carlyle Aviation Partners*
              GNAT_ASSOCIATIONS[14], // Investec
              GNAT_ASSOCIATIONS[12], // Indian Air Force
              GNAT_ASSOCIATIONS[10], // HondaJet
              GNAT_ASSOCIATIONS[18], // Jordan Airmotive
            ].map((client) => (
              <Link
                key={client.no}
                href="/clients/"
                className="bg-white hover:border-[#0B2545] rounded-lg p-3.5 border border-[#D5DFEA] transition-all shadow-xs flex flex-col items-center text-center justify-between gap-2.5"
              >
                <PartnerLogoTile
                  name={client.organisation}
                  logo={client.logo}
                  initials={client.initials}
                  size="md"
                />
                <div>
                  <div className="font-display text-[15px] font-semibold text-[#0F1A2B] leading-tight">
                    {client.organisation}
                  </div>
                  <div className="text-[11px] text-[#2B5C9E] font-semibold mt-1">
                    {client.sector}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
