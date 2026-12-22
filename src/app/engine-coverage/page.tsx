import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cog, Layers } from "lucide-react";
import PageHero from "@/components/PageHero";
import { DynamicTurbofanEngine3D } from "@/components/Dynamic3D";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { ENGINE_FAMILIES } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Engine Coverage",
  description:
    "Explore narrowbody (CFM56, LEAP, V2500), widebody (GE90, GEnx, Trent 700/900, CF6), and regional/business (PW100, CFE738, PT6) engine platforms supported by GNAT Aviation.",
};

export default function EngineCoveragePage() {
  return (
    <div>
      <PageHero
        eyebrow="PLATFORM COVERAGE"
        title="Engine families we support across commercial and general aviation"
        subtitle="Inspect our interactive 3D propulsion model in cutaway view and review technical coverage across narrowbody, widebody, and regional/corporate powerplants."
        breadcrumb="Engine Coverage"
        image="/images/engine-cutaway-3d.jpg"
        imageAlt="High-bypass commercial turbofan engine cutaway model"
      />

      {/* Interactive 3D Propulsion Model inside clean Reference Palette (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-16 sm:py-20 border-b border-[#D5DFEA]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="inline-flex items-center gap-2 text-xs tracking-[2.5px] uppercase font-semibold text-[#2B5C9E] mb-2">
              <Layers className="w-4 h-4" />
              <span>Interactive Cutaway Inspection</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] text-[#0F1A2B] leading-tight font-semibold mb-4">
              Inspect every turbofan module in real time
            </h2>
            <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-6">
              Switch between Full Cowl and Cutaway Mode to examine the fan rotor, axial compressor stages, annular combustor, fuel nozzles, and turbine spools—each backed by GNAT Aviation&apos;s borescope, LLP tracking, and PMA/DER repair advisory.
            </p>
            <ul className="space-y-3 text-[15px] text-[#3F4A5A] mb-7">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                <span>Fan blades, spinners, acoustic liners &amp; containment cases</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                <span>LPC / HPC airfoils, bleed valves &amp; stator assemblies</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                <span>Annular combustors, swirl fuel nozzles &amp; HPT/LPT stages</span>
              </li>
            </ul>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3 rounded font-semibold transition-colors shadow-sm"
            >
              <span>Enquire for engine coverage</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7" data-aos="fade-left">
            <DynamicTurbofanEngine3D defaultCutaway />
          </div>
        </div>
      </section>

      {/* Engine Family Matrix (#FFFFFF) */}
      <section className="bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 space-y-12">
          <div data-aos="fade-up">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              TECHNICAL SPECIFICATIONS
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] font-semibold leading-tight">
              Supported engine families &amp; component scope
            </h2>
          </div>

          <div className="space-y-8">
            {ENGINE_FAMILIES.map((family, idx) => (
              <div
                key={family.id}
                data-aos="fade-up"
                data-aos-delay={idx * 75}
                className="rounded-lg border border-[#B8C7D9] border-t-[5px] border-t-[#0B2545] bg-white p-7 sm:p-9 shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5">
                    <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase">
                      {family.segment}
                    </div>
                    <h3 className="font-display text-3xl font-semibold my-2">
                      {family.name}
                    </h3>
                    <p className="text-[15px] font-semibold text-[#0B2545] mb-3">
                      {family.aircraft}
                    </p>
                    <p className="text-[15px] leading-relaxed text-[#3F4A5A] mb-5">
                      {family.summary}
                    </p>

                    <div className="space-y-2 text-sm bg-[#F5F8FC] p-4 rounded border border-[#D5DFEA]">
                      <div>
                        <span className="font-semibold text-[#0B2545]">OEMs: </span>
                        <span>{family.oems}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#0B2545]">
                          Thrust / Power:{" "}
                        </span>
                        <span>{family.thrustRange}</span>
                      </div>
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {family.models.map((m) => (
                          <span
                            key={m}
                            className="px-2.5 py-0.5 rounded bg-white border border-[#B8C7D9] text-xs font-semibold text-[#0B2545]"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-[#F5F8FC] rounded-md p-5 border border-[#D5DFEA]">
                      <h4 className="font-display text-lg font-semibold mb-3 text-[#0F1A2B]">
                        GNAT Support Capabilities
                      </h4>
                      <ul className="space-y-2.5 text-sm text-[#3F4A5A] m-0 p-0 list-none">
                        {family.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0B2545] shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#F5F8FC] rounded-md p-5 border border-[#D5DFEA]">
                      <h4 className="font-display text-lg font-semibold mb-3 text-[#0F1A2B]">
                        Critical Part Focus
                      </h4>
                      <ul className="space-y-2.5 text-sm text-[#3F4A5A] m-0 p-0 list-none">
                        {family.criticalComponents.map((comp) => (
                          <li key={comp} className="flex items-start gap-2">
                            <Cog className="w-4 h-4 text-[#F0B000] shrink-0 mt-0.5" />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="sm:col-span-2 flex items-center justify-between flex-wrap gap-4 pt-2 border-t border-[#E6EDF5]">
                      <span className="text-sm text-[#4F5B6D]">
                        Full AD/SB compliance, LLP tracing &amp; PMA/DER repair evaluation available.
                      </span>
                      <Link
                        href={`/contact/?engine=${encodeURIComponent(family.name)}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0B2545] hover:text-[#1F5FAD]"
                      >
                        <span>
                          Enquire about {family.segment.toLowerCase()} support
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContinueExploring
        heading="About GNAT Aviation & Why Operators Choose Us"
        description="See how our Hyderabad operational hub, lessor-focused oversight, and repair engineering reduce aircraft and engine lifecycle costs."
        primaryLabel="Explore About Us"
        primaryHref="/about/"
        secondaryLabel="View all services"
        secondaryHref="/services/"
      />

      <CTASection />
    </div>
  );
}
