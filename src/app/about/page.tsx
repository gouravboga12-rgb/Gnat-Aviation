import type { Metadata } from "next";
import { Compass, Layers, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectorMarqueeShowcase from "@/components/SectorMarqueeShowcase";
import SkeletonImage from "@/components/SkeletonMedia";
import ContinueExploring from "@/components/ContinueExploring";
import { SITE_INFO, WHY_GNAT } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2015, GNAT Aviation is an integrated aviation solutions provider bringing engineering expertise, operational experience, and commercial capabilities across India, Dubai, and the USA.",
};

export default function AboutPage() {
  const integratedWhyGnat = WHY_GNAT.map((item) =>
    item.number === "01"
      ? {
          ...item,
          description:
            "Responsive technical support from aviation and engine specialists based in Hyderabad, backed by international hubs in Dubai and the USA.",
        }
      : item
  );

  return (
    <div>
      <PageHero
        eyebrow="ABOUT GNAT AVIATION"
        title="Built on Aviation Expertise. Driven by Integrated Solutions."
        subtitle="We combine decades of technical, operational and commercial aviation experience with strategic industry partnerships to simplify complex aviation challenges and deliver practical solutions across the global aviation industry."
        breadcrumb="About Us"
        image="/images/charter-mro-hangar.jpg"
        imageAlt="Commercial and corporate aviation aircraft inside an MRO hangar"
      />

      {/* Who We Are (#FFFFFF) */}
      <section className="bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
              WHO WE ARE
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight mb-6 font-semibold">
              {SITE_INFO.whoWeAreHeadline}
            </h2>
            <div className="space-y-4 text-[16.5px] leading-relaxed text-[#3F4A5A]">
              {SITE_INFO.whoWeAreParagraphs.map((paragraph) => (
                <p key={paragraph} className="m-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5" data-aos="fade-left">
            <div className="rounded-2xl overflow-hidden border border-[#D5DFEA] shadow-md">
              <SkeletonImage
                src="/images/aircraft-teardown-project.jpg"
                alt="Commercial aircraft teardown, maintenance oversight, and parts harvesting inside an MRO hangar"
                wrapperClassName="w-full h-[270px]"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#D5DFEA] shadow-sm">
              <SkeletonImage
                src="/images/aviation-parts-trading.jpg"
                alt="Serviceable aircraft and engine components inspected for global traceability"
                wrapperClassName="w-full h-[210px]"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-lg bg-[#F5F8FC] border border-[#D5DFEA] text-center">
                <div className="font-display text-2xl font-semibold text-[#0B2545]">
                  2015
                </div>
                <div className="text-xs text-[#4F5B6D] mt-1 font-semibold">
                  Founded
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[#F5F8FC] border border-[#D5DFEA] text-center">
                <div className="font-display text-2xl font-semibold text-[#0B2545]">
                  36
                </div>
                <div className="text-xs text-[#4F5B6D] mt-1 font-semibold">
                  Industry Partners
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[#F5F8FC] border border-[#D5DFEA] text-center">
                <div className="font-display text-2xl font-semibold text-[#0B2545]">
                  Global
                </div>
                <div className="text-xs text-[#4F5B6D] mt-1 font-semibold">
                  IND · DXB · USA
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Philosophy (#E6EDF5) */}
      <section className="bg-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20">
          <div data-aos="fade-up" className="max-w-[820px] mb-12">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
              OUR VISION &amp; MISSION
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight font-semibold">
              {SITE_INFO.philosophy}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              data-aos="fade-up"
              data-aos-delay="75"
              className="bg-white rounded-md p-8 border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#E6EDF5] flex items-center justify-center text-[#0B2545] mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <div className="text-xs font-semibold tracking-[2px] text-[#2B5C9E] uppercase mb-1.5">
                OUR VISION
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">
                Globally Trusted Engineering Partner
              </h3>
              <p className="text-[16.5px] leading-relaxed text-[#3F4A5A] m-0">
                {SITE_INFO.vision}
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="140"
              className="bg-white rounded-md p-8 border border-[#D5DFEA] border-t-[5px] border-t-[#F0B000] shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#FFF7E0] flex items-center justify-center text-[#0B2545] mb-5">
                <Target className="w-6 h-6" />
              </div>
              <div className="text-xs font-semibold tracking-[2px] text-[#2B5C9E] uppercase mb-1.5">
                OUR MISSION
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">
                Reliable &amp; Commercially Effective Execution
              </h3>
              <p className="text-[16.5px] leading-relaxed text-[#3F4A5A] m-0">
                {SITE_INFO.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why GNAT Integrated Inside About Us (#FFFFFF - Page 2 Row 1) */}
      <section className="bg-white py-20 border-b border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[760px] mb-12">
            <div className="tri-accent" />
            <div className="inline-flex items-center gap-2 text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              <Layers className="w-4 h-4 text-[#0B2545]" />
              <span>WHY GNAT AVIATION</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] font-semibold mb-3">
              Measurable technical and commercial advantage
            </h2>
            <p className="text-[16px] text-[#3F4A5A] m-0 leading-relaxed">
              Practical oversight rooted in India and connected globally — combining technical depth with disciplined commercial governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integratedWhyGnat.map((item, idx) => (
              <div
                key={item.number}
                data-aos="fade-up"
                data-aos-delay={idx * 65}
                className="p-6 rounded-lg border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] bg-[#F5F8FC] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-full bg-[#0B2545] text-white flex items-center justify-center font-display text-lg font-semibold">
                      {item.number}
                    </div>
                    <span className="px-2.5 py-1 rounded bg-white border border-[#B8C7D9] text-[11px] font-semibold text-[#0B2545]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2 text-[#0F1A2B]">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#3F4A5A] m-0">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer & Industry Associations With Logos (#F5F8FC - Page 2 Row 8) */}
      <section className="bg-[#F5F8FC] py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[780px] mb-10">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
              CUSTOMERS &amp; INDUSTRY PARTNERSHIPS
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight font-semibold mb-3">
              Our work across the aviation industry
            </h2>
            <p className="text-[16px] leading-relaxed text-[#3F4A5A] m-0">
              Proven technical and commercial engagements across airlines, aircraft lessors, MRO facilities, business aviation, defense operators, and our GRETEL division.
            </p>
          </div>

          <SectorMarqueeShowcase />
        </div>
      </section>

      {/* Explore Our Services (#E6EDF5 - Page 2 Row 9; bottom CTA removed per Row 10) */}
      <ContinueExploring
        eyebrow="INTEGRATED AVIATION CAPABILITIES"
        heading="Explore Our Services"
        description="Discover our integrated range of aviation services, combining technical expertise, commercial capabilities and industry resources to address your aircraft, aero engine, parts trading, asset management, MRO and engineering requirements."
        primaryLabel="Explore Our Services"
        primaryHref="/services/"
        secondaryLabel="Parts Trading Desk"
        secondaryHref="/parts-trading/"
      />
    </div>
  );
}
