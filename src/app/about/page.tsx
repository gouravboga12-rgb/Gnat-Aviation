import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  ShieldCheck,
  Target,
  UserCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { DynamicGlobalNetwork3D } from "@/components/Dynamic3D";
import LazyVideo from "@/components/LazyVideo";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { SITE_INFO } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GNAT Aviation—headquartered at GMR Aerospace & Industrial Park in Hyderabad with offices in Dubai, the USA, and Canada, led by CEO Niranjan Kumar.",
};

export default function AboutPage() {
  const officeList = [
    SITE_INFO.offices.hyderabadHq,
    SITE_INFO.offices.hyderabadReg,
    SITE_INFO.offices.dubai,
    SITE_INFO.offices.northAmerica,
  ];

  return (
    <div>
      <PageHero
        eyebrow="ABOUT GNAT AVIATION"
        title="Specialized aero engine engineering rooted in India, connected globally"
        subtitle="We combine deep commercial and general aviation engineering experience with rapid local execution across India, the Middle East, Europe, and North America."
        breadcrumb="About Us"
        image="/images/charter-mro-hangar.jpg"
        imageAlt="Commercial narrowbody and executive aircraft inside an MRO hangar"
      />

      {/* Company Profile (#FFFFFF) */}
      <section className="bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
              WHO WE ARE
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight mb-5 font-semibold">
              Built for airlines, lessors, MROs and corporate flight departments
            </h2>
            <p className="text-[17px] leading-relaxed mb-4">
              GNAT Aviation is an aviation consultancy and aero engine lifecycle management company headquartered at the Mammidipally Special Economic Zone inside GMR Aerospace &amp; Industrial Park—adjacent to Rajiv Gandhi International Airport in Hyderabad, India.
            </p>
            <p className="text-[17px] leading-relaxed mb-6">
              Operating across commercial narrowbody/widebody fleets and regional/executive aircraft, our engineering teams bridge technical rigor with commercial asset protection. From 24/7 on-wing borescope inspections to FAA/EASA repair development and complex end-of-lease redeliveries, we eliminate surprises at every engine event.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded bg-[#F5F8FC] border border-[#D5DFEA]">
                <div className="font-display text-2xl font-semibold text-[#0B2545]">
                  36
                </div>
                <div className="text-sm text-[#4F5B6D] mt-1">
                  GNAT &amp; GRETEL industry associations
                </div>
              </div>
              <div className="p-4 rounded bg-[#F5F8FC] border border-[#D5DFEA]">
                <div className="font-display text-2xl font-semibold text-[#0B2545]">
                  4 Countries
                </div>
                <div className="text-sm text-[#4F5B6D] mt-1">
                  India, UAE (Dubai), USA &amp; Canada
                </div>
              </div>
              <div className="p-4 rounded bg-[#F5F8FC] border border-[#D5DFEA]">
                <div className="font-display text-2xl font-semibold text-[#0B2545]">
                  FAA / EASA
                </div>
                <div className="text-sm text-[#4F5B6D] mt-1">
                  Regulatory &amp; DGCA compliance rigor
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="rounded-2xl overflow-hidden border border-[#D5DFEA] shadow-[0_20px_50px_-12px_rgba(11,37,69,0.2)] bg-[#07172D]">
              <LazyVideo
                src="/videos/gnat-engine-operations.mp4"
                poster="/images/onwing-borescope-3d.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission (#E6EDF5) */}
      <section className="bg-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20">
          <div data-aos="fade-up" className="max-w-[700px] mb-12">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
              VISION AND MISSION
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight font-semibold">
              Engineering clarity, asset preservation and customer empowerment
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
              <h3 className="font-display text-2xl font-semibold mb-3">
                Our Vision
              </h3>
              <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-4">
                To establish India&apos;s premier independent aero engine engineering and asset consultancy center—empowering operators and lessors worldwide with localized expertise, transparent cost control, and world-class repair innovation.
              </p>
              <ul className="space-y-2 text-[15px] text-[#3F4A5A]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B2545]" />
                  <span>
                    Localize high-skill engine consultancy inside India&apos;s $5.7B MRO market
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B2545]" />
                  <span>
                    Bridge Indian, Middle Eastern, European &amp; North American MRO ecosystems
                  </span>
                </li>
              </ul>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="140"
              className="bg-white rounded-md p-8 border border-[#D5DFEA] border-t-[5px] border-t-[#F0B000] shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#FFF7E0] flex items-center justify-center text-[#0B2545] mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">
                Our Mission
              </h3>
              <div className="space-y-4 text-[16px] leading-relaxed text-[#3F4A5A]">
                <p className="m-0">&ldquo;{SITE_INFO.mission[0]}&rdquo;</p>
                <p className="m-0">&ldquo;{SITE_INFO.mission[1]}&rdquo;</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#D5DFEA] text-sm font-semibold text-[#0B2545]">
                Committed to zero-compromise airworthiness, traceability, and turnaround velocity.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Standards (#FFFFFF) */}
      <section className="bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5" data-aos="fade-right">
              <div className="bg-[#0B2545] text-white rounded-lg p-8 shadow-lg relative overflow-hidden">
                <div className="tri-bar absolute top-0 left-0 right-0" />
                <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#F0B000] font-semibold mt-2 mb-3">
                  <UserCheck className="w-4 h-4" />
                  <span>Leadership</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-white font-semibold mb-2">
                  {SITE_INFO.ceo}
                </h3>
                <div className="text-[#A9C4E8] font-semibold text-sm mb-5">
                  Founder &amp; Chief Executive Officer
                </div>
                <p className="text-[15px] leading-relaxed text-[#DCE6F2] mb-5">
                  With deep engineering experience spanning global commercial airline fleets and executive aviation operations, Niranjan Kumar leads GNAT Aviation&apos;s multidisciplinary specialists across India, Dubai, the USA, and Canada—delivering disciplined engine MRO cost optimization and rapid operator support.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-1 rounded bg-white/10 text-white">
                    Commercial &amp; General Aviation
                  </span>
                  <span className="px-3 py-1 rounded bg-white/10 text-white">
                    Engine Repair Strategy
                  </span>
                  <span className="px-3 py-1 rounded bg-white/10 text-white">
                    Lease Asset Advisory
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7" data-aos="fade-left">
              <div className="tri-accent" />
              <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
                REGULATORY &amp; TECHNICAL STANDARDS
              </div>
              <h2 className="font-display text-3xl sm:text-[36px] leading-tight mb-6 font-semibold">
                Every inspection and repair backed by auditable precision
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 rounded-md border border-[#D5DFEA] bg-[#F5F8FC]">
                  <ShieldCheck className="w-6 h-6 text-[#0B2545] mb-3" />
                  <h4 className="font-display text-lg font-semibold text-[#0F1A2B] mb-1.5">
                    FAA, EASA &amp; DGCA Alignment
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3F4A5A] m-0">
                    All PMA/DER evaluations, AD/SB compliance audits, and workscopes align strictly with international airworthiness authorities.
                  </p>
                </div>
                <div className="p-5 rounded-md border border-[#D5DFEA] bg-[#F5F8FC]">
                  <Award className="w-6 h-6 text-[#0B2545] mb-3" />
                  <h4 className="font-display text-lg font-semibold text-[#0F1A2B] mb-1.5">
                    Back-to-Birth Traceability
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3F4A5A] m-0">
                    Complete dirty-fingerprint LLP verification, FAA 8130-3 / EASA Form 1 reconciliation, and digital records preservation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Global Network & Offices (#F5F8FC) */}
      <section className="bg-[#F5F8FC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20">
          <div data-aos="fade-up" className="mb-12">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-3">
              GLOBAL FOOTPRINT
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] leading-tight font-semibold">
              Offices &amp; operational corridors
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5" data-aos="fade-right">
              <DynamicGlobalNetwork3D />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {officeList.map((office, idx) => (
                <div
                  key={office.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 75}
                  className="bg-white rounded-md p-6 border border-[#D5DFEA] border-l-4 border-l-[#0B2545] shadow-sm"
                >
                  <div className="mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-[#E6EDF5] text-[#0B2545]">
                      {idx < 2 ? (
                        <Building2 className="w-3.5 h-3.5" />
                      ) : (
                        <Globe2 className="w-3.5 h-3.5" />
                      )}
                      {office.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">
                    {office.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#0F1A2B] mb-2">
                    {office.address}
                  </p>
                  <p className="text-xs text-[#4F5B6D] m-0">{office.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-7 py-3.5 rounded font-semibold transition-colors"
            >
              <span>Connect with our Hyderabad or international desk</span>
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        heading="Explore Our 36 Customers & Industry Associations"
        description="Review project associations across Air India, IndiGo, Vistara, SpiceJet, Indian Air Force, Aircastle, Carlyle Aviation Partners, and GRETEL."
        primaryLabel="View clients & associations"
        primaryHref="/clients/"
        secondaryLabel="View services"
        secondaryHref="/services/"
      />

      <CTASection />
    </div>
  );
}
