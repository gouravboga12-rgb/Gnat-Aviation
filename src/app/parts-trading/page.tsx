import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { DynamicTurbineAirfoil3D } from "@/components/Dynamic3D";
import SkeletonImage from "@/components/SkeletonMedia";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { CAPABILITIES_CATALOG } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Parts Trading",
  description:
    "Aircraft & aero engine spare parts trading, New & USM sourcing, LLP procurement, component exchange, surplus inventory liquidation, AOG support, and full traceability verification.",
};

const PARTS_TRADING_PILLAR = CAPABILITIES_CATALOG.find(
  (c) => c.id === "aircraft-engine-parts-trading"
)!;

const PARTS_HIGHLIGHTS = [
  {
    icon: PackageCheck,
    title: "New, USM & LLP Sourcing",
    description:
      "Certified New and Used Serviceable Material (USM), rotables, consumables, and traced Life Limited Parts across commercial & regional platforms.",
  },
  {
    icon: RefreshCw,
    title: "Exchanges & Surplus Liquidation",
    description:
      "Flexible component exchange solutions, teardown harvesting, surplus stock acquisition, and aviation material remarketing.",
  },
  {
    icon: ShieldCheck,
    title: "Certification & Traceability Audit",
    description:
      "Rigorous release tag verification (FAA 8130-3, EASA Form 1, back-to-birth LLP histories) and incident-free clearance checks.",
  },
  {
    icon: Truck,
    title: "AOG Material & Global Logistics",
    description:
      "Rapid material sourcing and coordinated cross-border supply chain dispatch across India, Dubai, the USA, and partner MRO hubs.",
  },
];

export default function PartsTradingPage() {
  return (
    <div>
      <PageHero
        eyebrow="AIRCRAFT & ENGINE PARTS TRADING"
        title="Global Spare Parts, Modules, USM & Traceable Supply"
        subtitle="Supporting airlines, MRO facilities, lessors, and repair stations with certified aircraft and aero engine parts trading, exchanges, surplus remarketing, and AOG material sourcing."
        breadcrumb="Parts Trading"
        image="/images/aviation-parts-trading.jpg"
        imageAlt="Serviceable aircraft components, turbine assemblies, and avionics hardware staged for inspection"
      />

      {/* Core Overview & Visual Pair */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
              RELIABLE MATERIAL SUPPLY
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight font-semibold mb-4">
              {PARTS_TRADING_PILLAR.title}
            </h2>
            <p className="text-[16.5px] leading-relaxed text-[#3F4A5A] mb-6">
              {PARTS_TRADING_PILLAR.summary} Backed by our asset management, teardown recovery, and MRO surveillance teams, every component traded by GNAT Aviation undergoes thorough technical documentation and airworthiness verification.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact/?type=Parts+Enquiry&service=Aircraft+%26+Engine+Parts+Trading"
                className="inline-flex items-center gap-2 bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] px-6 py-3.5 rounded font-semibold text-sm transition-colors shadow-sm"
              >
                <span>Submit a Parts Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects/"
                className="inline-flex items-center gap-2 bg-[#F5F8FC] hover:bg-[#E6EDF5] text-[#0B2545] border border-[#D5DFEA] px-5 py-3.5 rounded font-semibold text-sm transition-colors"
              >
                <span>View Parts &amp; Teardown Projects</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" data-aos="fade-left">
            <div className="rounded-xl overflow-hidden border border-[#D5DFEA] shadow-sm">
              <SkeletonImage
                src="/images/aviation-parts-trading.jpg"
                alt="Inspecting serviceable aviation components and hardware trays"
                wrapperClassName="w-full h-[250px]"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#D5DFEA] shadow-sm">
              <SkeletonImage
                src="/images/aircraft-teardown-project.jpg"
                alt="Aircraft teardown project harvesting rotable and structural material"
                wrapperClassName="w-full h-[250px]"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Key Value Pillars */}
      <section className="bg-[#EEF3F9] border-y border-[#DCE5F0] py-16">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PARTS_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={idx * 65}
                className="bg-white rounded-xl border border-[#D5DFEA] border-t-4 border-t-[#0B2545] p-6 shadow-2xs"
              >
                <div className="w-11 h-11 rounded-lg bg-[#E6EDF5] text-[#0B2545] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F1A2B] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4F5B6D] leading-relaxed m-0">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 12 Parts Trading Capabilities Checklist */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[740px] mb-10">
            <div className="tri-accent" />
            <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              FULL PARTS TRADING SCOPE
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] font-semibold mb-3">
              12 Specialized Parts &amp; Supply Chain Capabilities
            </h2>
            <p className="text-[16px] text-[#3F4A5A] m-0">
              Proven on programs including ATR 72-500 and Boeing 747-400 aircraft parts trading, PW206 / PW207C / JT8D repair &amp; exchange, and turbine module procurement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PARTS_TRADING_PILLAR.capabilities.map((cap, idx) => (
              <div
                key={cap}
                data-aos="fade-up"
                data-aos-delay={(idx % 6) * 45}
                className="bg-[#F5F8FC] rounded-lg border border-[#D5DFEA] p-5 flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-full bg-[#0B2545] text-white text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="font-semibold text-[#0F1A2B] text-[15px] leading-snug">
                    {cap}
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs text-[#2B5C9E] mt-1 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Traced &amp; Audit-Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Rotor & Component Inspection Showcase */}
      <section className="bg-[#F5F8FC] py-16 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              3D ROTOR &amp; COMPONENT METROLOGY
            </div>
            <h2 className="font-display text-3xl sm:text-[34px] font-semibold mb-4">
              Blade-Level Traceability &amp; Serviceable Verification
            </h2>
            <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-5">
              From single-crystal turbine blades and fan/compressor airfoils to full rotable assemblies and LLP stacks, GNAT Aviation verifies material certification, repair history, and release tags prior to procurement or exchange.
            </p>
            <Link
              href="/contact/?type=Parts+Enquiry&service=Aircraft+%26+Engine+Parts+Trading"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3 rounded font-semibold text-sm transition-colors"
            >
              <span>Request Parts Availability</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6" data-aos="fade-left">
            <DynamicTurbineAirfoil3D />
          </div>
        </div>
      </section>

      <ContinueExploring
        heading="Explore Our Full Capabilities & Gallery"
        description="See how Parts Trading integrates with Aircraft Teardown, MRO Management, Tool Design & Manufacturing, and our 10 service pillars."
        primaryLabel="Services & Capabilities"
        primaryHref="/services/"
        secondaryLabel="Browse Operations Gallery"
        secondaryHref="/gallery/"
      />

      <CTASection
        title="Need aircraft spares, modules, or an AOG parts quote?"
        subtitle="Send part numbers, condition requirements (New / USM / OH / SV), or surplus inventory lists directly to our parts trading desk."
      />
    </div>
  );
}
