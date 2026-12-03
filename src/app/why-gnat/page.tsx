import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, TrendingDown } from "lucide-react";
import PageHero from "@/components/PageHero";
import AnimatedCounter from "@/components/AnimatedCounter";
import { DynamicGlobalNetwork3D } from "@/components/Dynamic3D";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { HERO_METRICS, WHY_GNAT } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Why GNAT",
  description:
    "Why airlines, lessors, and corporate aviation operators partner with GNAT Aviation: local Hyderabad expertise, lessor-focused oversight, 30–40% material savings, and full back-to-birth traceability.",
};

export default function WhyGnatPage() {
  return (
    <div>
      <PageHero
        eyebrow="THE GNAT ADVANTAGE"
        title="Local expertise for lessors, airlines and operators"
        subtitle="Built around India's expanding commercial fleet and connected to international MRO corridors, we safeguard engine asset value and turnaround velocity."
        breadcrumb="Why GNAT"
        image="/images/lease-redelivery-3d.jpg"
        imageAlt="Commercial aircraft turbofan mounted on transport stand"
      />

      {/* Market Context Metrics */}
      <section className="bg-[#EEF3F9] border-b border-[#DCE5F0] py-10">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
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

      {/* Four Pillars of Advantage (#FFFFFF) */}
      <section className="bg-white py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="mb-12">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              FOUR CORE DIFFERENTIATORS
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] font-semibold">
              Measurable technical and financial impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {WHY_GNAT.map((item, idx) => (
              <div
                key={item.number}
                data-aos="fade-up"
                data-aos-delay={idx * 75}
                className="p-8 rounded-md border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] bg-[#F5F8FC] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="w-[52px] h-[52px] rounded-full bg-[#0B2545] text-white flex items-center justify-center font-display text-[22px] font-semibold">
                      {item.number}
                    </div>
                    <span className="px-3 py-1 rounded bg-white border border-[#B8C7D9] text-xs font-semibold text-[#0B2545]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-relaxed text-[#3F4A5A] m-0">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach & Lessor Alignment (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              INDIA MEETS GLOBAL MRO
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] font-semibold mb-4">
              On the ground in Hyderabad, represented in every major shop
            </h2>
            <p className="text-[17px] leading-relaxed text-[#3F4A5A] mb-6">
              Flying external consultants into India for every borescope or records review adds cost and AOG delay. GNAT Aviation eliminates that friction with local RGIA presence backed by engineering teams in Dubai, the USA, and Canada.
            </p>
            <div className="space-y-3 mb-7 text-[15px]">
              <div className="flex items-start gap-3">
                <TrendingDown className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                <span>
                  Eliminates avoidable lease-end compensation and unscheduled shop tear-downs
                </span>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                <span>
                  Protects residual value for lessors, banks, and airline asset owners
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                <span>
                  Direct access to European, Middle Eastern, and North American MRO facilities
                </span>
              </div>
            </div>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3.5 rounded font-semibold transition-colors"
            >
              <span>Schedule a technical consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left">
            <DynamicGlobalNetwork3D />
          </div>
        </div>
      </section>

      <ContinueExploring
        heading="Case Studies & Market Briefs"
        description="Read real project case studies on CFM56 redeliveries, India's $5.7B MRO trajectory, and PMA/DER cost savings."
        primaryLabel="Read insights"
        primaryHref="/insights/"
        secondaryLabel="Contact us"
        secondaryHref="/contact/"
      />

      <CTASection />
    </div>
  );
}
