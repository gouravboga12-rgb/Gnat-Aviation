import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import {
  DynamicGlobalNetwork3D,
  DynamicTurbineAirfoil3D,
  DynamicTurbofanEngine3D,
} from "@/components/Dynamic3D";
import type { EngineZoneId } from "@/components/TurbofanEngine3D";
import LazyVideo from "@/components/LazyVideo";
import SkeletonImage from "@/components/SkeletonMedia";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { LEASE_RETURN_PILLARS, SERVICES, ServiceDetail } from "@/data/aviationData";

interface ServiceDetailTemplateProps {
  service: ServiceDetail;
  visualType: "turbofan" | "turbine" | "globe";
  engineZone?: EngineZoneId;
  defaultCutaway?: boolean;
  includeLeasePillars?: boolean;
  videoSrc?: string;
  nextServiceHref: string;
  nextServiceLabel: string;
}

export default function ServiceDetailTemplate({
  service,
  visualType,
  engineZone = "all",
  defaultCutaway = false,
  includeLeasePillars = false,
  videoSrc,
  nextServiceHref,
  nextServiceLabel,
}: ServiceDetailTemplateProps) {
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        subtitle={service.summary}
        breadcrumb={service.shortTitle}
        image={service.image}
        imageAlt={service.imageAlt}
      />

      {/* Key Metrics Strip (Structured Stat Cards) */}
      <section className="bg-[#EEF3F9] border-b border-[#DCE5F0] py-8">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="bg-white rounded-2xl border border-[#DCE5F0] shadow-[0_8px_24px_rgba(11,37,69,0.05)] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6EDF5] text-center">
            {service.metrics.map((m, idx) => (
              <div
                key={m.label}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="px-6 py-6"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545]">
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#2B5C9E] mt-1.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content + Contextual 3D Visual (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 min-w-0" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              TECHNICAL OVERVIEW
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] leading-tight font-semibold mb-4">
              Scope &amp; engineering execution
            </h2>
            <p className="text-[17px] leading-relaxed text-[#3F4A5A] mb-6">
              {service.description}
            </p>

            <div className="space-y-3 mb-7">
              {service.highlights.map((item) => (
                <div key={item} className="flex items-start gap-3 text-[16px]">
                  <CheckCircle2 className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              href={`/contact/?service=${encodeURIComponent(service.shortTitle)}`}
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3.5 rounded font-semibold transition-colors shadow-sm"
            >
              <span>Request {service.shortTitle} proposal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 min-w-0" data-aos="fade-left">
            {visualType === "turbofan" && (
              <DynamicTurbofanEngine3D
                initialZone={engineZone}
                defaultCutaway={defaultCutaway}
                headerTitle={`${service.shortTitle} — 3D Engine Inspection`}
              />
            )}
            {visualType === "turbine" && <DynamicTurbineAirfoil3D />}
            {visualType === "globe" && <DynamicGlobalNetwork3D />}
          </div>
        </div>
      </section>

      {/* Execution Workflow & Client Deliverables (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 min-w-0" data-aos="fade-up">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              DELIVERY METHODOLOGY
            </div>
            <h2 className="font-display text-3xl font-semibold mb-6">
              How our engineers execute
            </h2>
            <div className="space-y-4">
              {service.workflowSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-white rounded-md p-6 border border-[#D5DFEA] border-l-4 border-l-[#0B2545] shadow-sm"
                >
                  <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] mb-1">
                    STAGE {step.step}
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3F4A5A] m-0">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 space-y-6" data-aos="fade-up" data-aos-delay="100">
            <div className="bg-white rounded-xl border border-[#D5DFEA] overflow-hidden shadow-sm">
              {videoSrc ? (
                <div className="bg-[#07172D]">
                  <LazyVideo src={videoSrc} poster={service.image} />
                </div>
              ) : (
                <SkeletonImage
                  src={service.image}
                  alt={service.imageAlt}
                  wrapperClassName="w-full h-[220px]"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold mb-4">
                  Standard Client Deliverables
                </h3>
                <ul className="space-y-3 text-[15px] text-[#3F4A5A] m-0 p-0 list-none">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <FileCheck2 className="w-4 h-4 text-[#F0B000] shrink-0 mt-1" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Four-Pillar Lease Return Protocol on Lease Return Page */}
      {includeLeasePillars && (
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div data-aos="fade-up" className="mb-10">
              <div className="tri-accent" />
              <div className="text-[13px] tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
                REDELIVERY STANDARD
              </div>
              <h2 className="font-display text-3xl sm:text-[38px] font-semibold">
                Four pillars of a smooth redelivery
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D5DFEA] rounded-md overflow-hidden">
              {LEASE_RETURN_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.step}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className={`p-7 border-t-[5px] border-t-[#0B2545] bg-white ${
                    idx < 3 ? "lg:border-r lg:border-[#D5DFEA]" : ""
                  } ${
                    idx % 2 === 0 ? "sm:border-r sm:border-[#D5DFEA]" : ""
                  } border-b lg:border-b-0 border-[#D5DFEA]`}
                >
                  <div className="text-xs font-semibold tracking-wider text-[#2B5C9E]">
                    {pillar.step}
                  </div>
                  <h3 className="font-display text-2xl font-semibold my-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#0F1A2B] mb-2">
                    {pillar.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4F5B6D] mb-4">
                    {pillar.detail}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545]">
                    <ShieldCheck className="w-4 h-4 text-[#F0B000]" />
                    <span>{pillar.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Dedicated Service Pages Directory (#FFFFFF) */}
      <section className="bg-white py-14 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <h3 className="font-display text-2xl font-semibold mb-6">
            Explore Other Service Divisions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="p-5 rounded-md border border-[#D5DFEA] border-t-4 border-t-[#0B2545] bg-[#F5F8FC] hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-semibold tracking-wider text-[#2B5C9E] uppercase mb-1.5">
                    {item.category}
                  </div>
                  <div className="font-display text-lg font-semibold text-[#0F1A2B] mb-2">
                    {item.shortTitle}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B2545]">
                  <span>View service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContinueExploring
        heading={nextServiceLabel}
        description="Continue browsing our specialized engineering divisions or review the engine families we support."
        primaryLabel="Next capability"
        primaryHref={nextServiceHref}
        secondaryLabel="All engine platforms"
        secondaryHref="/engine-coverage/"
      />

      <CTASection />
    </div>
  );
}
