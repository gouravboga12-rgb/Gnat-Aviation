import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import PageHero from "@/components/PageHero";
import {
  DynamicTurbineAirfoil3D,
  DynamicTurbofanEngine3D,
} from "@/components/Dynamic3D";
import SkeletonImage from "@/components/SkeletonMedia";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { CAPABILITIES_CATALOG, SERVICES } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Explore GNAT Aviation's 10 integrated aviation service & capability pillars spanning Aircraft Technical Services, Aero Engine Technical Services, Parts Trading, Asset Management, MRO Support, Infrastructure Development, and Tool Design & Manufacturing.",
};

export default function ServicesOverviewPage() {
  return (
    <div>
      <PageHero
        eyebrow="SERVICES & CAPABILITIES"
        title="Integrated Aviation Engineering & Technical Support Solutions"
        subtitle="Ten comprehensive service pillars spanning aircraft and aero engine technical services, parts trading, asset management, MRO oversight, infrastructure development, and custom tool design & manufacturing."
        breadcrumb="Services & Capabilities"
        image="/images/aircraft-teardown-project.jpg"
        imageAlt="Commercial aircraft maintenance, teardown, and MRO engineering hangar"
      />

      {/* Quick Jump Directory Bar */}
      <section className="bg-[#EEF3F9] border-b border-[#DCE5F0] py-6">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="text-xs font-semibold tracking-[2px] text-[#2B5C9E] uppercase mb-3">
            JUMP TO SERVICE AREA (10 PILLARS)
          </div>
          <div className="flex flex-wrap gap-2">
            {CAPABILITIES_CATALOG.map((cap) => (
              <a
                key={cap.id}
                href={`#${cap.id}`}
                className="px-3 py-1.5 rounded-md bg-white hover:bg-[#0B2545] text-[#0B2545] hover:text-white border border-[#D5DFEA] text-xs font-semibold transition-colors"
              >
                <span className="font-mono text-[#2B5C9E] mr-1">
                  {cap.number}.
                </span>
                {cap.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 10 Service & Capability Pillars */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
          {CAPABILITIES_CATALOG.map((cap, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={cap.id}
                id={cap.id}
                data-aos="fade-up"
                className="scroll-mt-28 bg-[#F5F8FC] rounded-2xl border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] overflow-hidden shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-4 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <SkeletonImage
                      src={cap.image}
                      alt={cap.imageAlt}
                      wrapperClassName="w-full h-[220px] lg:h-full min-h-[240px]"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between bg-white ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold tracking-[2px] text-[#2B5C9E] uppercase">
                          SERVICE {cap.number}
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#EEF3F9] text-[#0B2545] border border-[#D5DFEA]">
                          {cap.capabilities.length} Capabilities
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1A2B] mb-3">
                        {cap.title}
                      </h2>

                      {cap.introParagraphs ? (
                        <div className="space-y-3 text-[15px] leading-relaxed text-[#3F4A5A] mb-5">
                          {cap.introParagraphs.map((p) => (
                            <p key={p} className="m-0">
                              {p}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[15.5px] leading-relaxed text-[#3F4A5A] mb-5">
                          {cap.summary}
                        </p>
                      )}

                      <div className="bg-[#F5F8FC] rounded-xl border border-[#E6EDF5] p-4 sm:p-5">
                        <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase mb-3">
                          Capabilities &amp; Scope
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 m-0 p-0 list-none text-sm text-[#0F1A2B]">
                          {cap.capabilities.map((item, cIdx) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#0B2545] shrink-0 mt-0.5" />
                              <span>
                                <span className="text-[#4F5B6D] font-mono text-xs mr-1.5">
                                  {cIdx + 1}.
                                </span>
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E6EDF5] flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/contact/?service=${encodeURIComponent(cap.title)}`}
                        className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-5 py-2.5 rounded font-semibold text-sm transition-colors"
                      >
                        <span>Enquire about {cap.shortTitle}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {cap.detailHref && !cap.detailHref.startsWith("/contact") && (
                        <Link
                          href={cap.detailHref}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#1F5FAD] transition-colors"
                        >
                          <span>Dedicated Practice View</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Deep-Dive Practice Links */}
      <section className="bg-[#F5F8FC] py-16 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="mb-8">
            <div className="tri-accent" />
            <div className="inline-flex items-center gap-2 text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              <Wrench className="w-4 h-4 text-[#0B2545]" />
              <span>TECHNICAL PRACTICE BRIEFS</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              Dedicated Practice Guides &amp; Workflows
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc, idx) => (
              <Link
                key={svc.id}
                href={svc.href}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="group bg-white rounded-lg border border-[#D5DFEA] hover:border-[#0B2545] p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-semibold tracking-wider text-[#2B5C9E] uppercase mb-1.5">
                    {svc.category}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F1A2B] mb-2">
                    {svc.shortTitle}
                  </h3>
                  <p className="text-sm text-[#4F5B6D] leading-relaxed mb-4">
                    {svc.summary}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] group-hover:text-[#1F5FAD]">
                  <span>View practice details</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Propulsion & Component Visualization */}
      <section className="bg-[#07172D] text-white py-16 sm:py-20 border-t border-[#12386B]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[760px] mb-10">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-[2px] bg-[#F0B000]" />
              <span className="text-xs tracking-[3px] font-semibold text-[#F0B000] uppercase">
                INTERACTIVE 3D ENGINEERING LAB
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] font-semibold text-white mb-3">
              Explore Propulsion Architecture &amp; Rotor Assembly Geometry
            </h2>
            <p className="text-[16px] leading-relaxed text-[#DCE6F2] m-0">
              Inspect multi-spool gas-path sections, rotating fan/compressor blades, and high-pressure turbine airfoil assemblies in real-time 3D.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7" data-aos="fade-right">
              <DynamicTurbofanEngine3D defaultCutaway />
            </div>
            <div className="lg:col-span-5" data-aos="fade-left">
              <DynamicTurbineAirfoil3D />
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring
        heading="Explore Our Parts Trading & Project Experience"
        description="Browse our dedicated aircraft & engine parts trading desk or review our 11 documented project assignments across global fleets."
        primaryLabel="Open Parts Trading"
        primaryHref="/parts-trading/"
        secondaryLabel="View Previous Projects"
        secondaryHref="/projects/"
      />

      <CTASection />
    </div>
  );
}
