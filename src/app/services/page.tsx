import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import { DynamicTurbineAirfoil3D } from "@/components/Dynamic3D";
import LazyVideo from "@/components/LazyVideo";
import SkeletonImage from "@/components/SkeletonMedia";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { SERVICES } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore GNAT Aviation's five specialized engineering divisions: On-wing & AOG, Asset Management & ECM, Lease Return, Lifecycle & PMA/DER Repair, and MRO & Executive Charter.",
};

export default function ServicesOverviewPage() {
  return (
    <div>
      <PageHero
        eyebrow="AERO ENGINE & AVIATION SERVICES"
        title="Engine support from the wing to the shop floor"
        subtitle="Select any specialized engineering division below to view detailed technical scopes, deliverables, and operational benchmarks."
        breadcrumb="Services"
        image="/images/onwing-borescope-3d.jpg"
        imageAlt="Wing-mounted commercial turbofan engine undergoing precision borescope inspection"
      />

      {/* Services Directory Cards (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="mb-12">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              FIVE DEDICATED DIVISIONS
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] font-semibold">
              Specialized capabilities across every engine event
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((svc, idx) => (
              <article
                key={svc.id}
                data-aos="fade-up"
                data-aos-delay={idx * 75}
                className="bg-white border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] rounded-md overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all"
              >
                <SkeletonImage
                  src={svc.image}
                  alt={svc.imageAlt}
                  wrapperClassName="w-full h-[210px]"
                  className="w-full h-full object-cover"
                />
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="text-xs tracking-[2px] font-semibold text-[#2B5C9E] uppercase mb-2">
                    0{idx + 1} • {svc.category}
                  </div>
                  <h3 className="font-display text-2xl leading-snug font-semibold mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3F4A5A] mb-5 flex-1">
                    {svc.summary}
                  </p>

                  <ul className="space-y-2 text-sm text-[#3F4A5A] mb-6 p-0 list-none border-t border-[#E6EDF5] pt-4">
                    {svc.highlights.slice(0, 2).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0B2545] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={svc.href}
                    className="inline-flex items-center justify-between px-4 py-3 rounded bg-[#F5F8FC] hover:bg-[#0B2545] text-[#0B2545] hover:text-white border border-[#D5DFEA] font-semibold text-sm transition-colors"
                  >
                    <span>Open {svc.shortTitle} page</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Aerospace Operations Video Reels & Precision Engineering (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
          <div className="space-y-8">
            <div data-aos="fade-up" className="max-w-[740px]">
              <div className="tri-accent" />
              <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
                OPERATIONS IN MOTION
              </div>
              <h2 className="font-display text-3xl sm:text-[36px] font-semibold mb-3">
                End-to-end engine capability from wing to shop floor
              </h2>
              <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-0">
                Explore our lifecycle consultancy, borescope metrology, and on-wing hangar response across global stations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              <div
                data-aos="fade-right"
                className="bg-white rounded-2xl border border-[#D5DFEA] shadow-sm overflow-hidden"
              >
                <div className="bg-[#07172D]">
                  <LazyVideo
                    src="/videos/gnat-aerospace-showcase.mp4"
                    poster="/images/engine-cutaway-3d.jpg"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase mb-1">
                    01 • PROPULSION LIFECYCLE
                  </div>
                  <div className="font-display text-xl font-semibold text-[#0F1A2B]">
                    Engine Management &amp; Redelivery Showcase
                  </div>
                </div>
              </div>

              <div
                data-aos="fade-left"
                className="bg-white rounded-2xl border border-[#D5DFEA] shadow-sm overflow-hidden"
              >
                <div className="bg-[#07172D]">
                  <LazyVideo
                    src="/videos/gnat-engine-operations.mp4"
                    poster="/images/onwing-borescope-3d.jpg"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase mb-1">
                    02 • FIELD &amp; HANGAR RESPONSE
                  </div>
                  <div className="font-display text-xl font-semibold text-[#0F1A2B]">
                    On-Wing Borescope &amp; AOG Hangar Inspection
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8 border-t border-[#D5DFEA]">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              ENGINEERING PRECISION
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] font-semibold mb-4">
              Component-level repair strategy meets asset oversight
            </h2>
            <p className="text-[17px] leading-relaxed text-[#3F4A5A] mb-6">
              From single-crystal turbine airfoil evaluations to multi-year shop visit budget modeling, every service division operates under unified FAA, EASA, and DGCA airworthiness discipline.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/lifecycle-repair/"
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3 rounded font-semibold transition-colors"
              >
                <span>Explore PMA/DER &amp; Lifecycle</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/lease-return/"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#E6EDF5] text-[#0B2545] border border-[#B8C7D9] px-6 py-3 rounded font-semibold transition-colors"
              >
                <span>Explore Lease Return</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left">
            <DynamicTurbineAirfoil3D />
          </div>
          </div>
        </div>
      </section>

      <ContinueExploring
        heading="Engine Platforms Supported"
        description="Inspect narrowbody, widebody, and regional/business engine families supported by GNAT Aviation."
        primaryLabel="Explore engine coverage"
        primaryHref="/engine-coverage/"
        secondaryLabel="Contact dispatch"
        secondaryHref="/contact/"
      />

      <CTASection />
    </div>
  );
}
