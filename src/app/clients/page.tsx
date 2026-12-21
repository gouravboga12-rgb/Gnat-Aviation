import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ClientsDirectory from "@/components/ClientsDirectory";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Customers & Industry Associations",
  description:
    "Explore GNAT Aviation's 30 industry associations and GRETEL's 6 specialized associations across commercial airlines, aircraft lessors, MRO facilities, and defense aviation.",
};

export default function ClientsPage() {
  return (
    <div>
      <PageHero
        eyebrow="CUSTOMERS & INDUSTRY ASSOCIATIONS"
        title="Trusted by airlines, lessors, MROs and defense aviation"
        subtitle="36 documented project associations spanning GNAT Aviation engine engineering programs and GRETEL redelivery, cabin refurbishment, and testing services."
        breadcrumb="Clients"
        image="/images/charter-mro-hangar.jpg"
        imageAlt="Commercial and corporate aircraft inside an MRO hangar facility"
      />

      {/* Summary Metrics Strip */}
      <section className="bg-[#EEF3F9] border-b border-[#DCE5F0] py-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-2xl border border-[#DCE5F0] shadow-[0_8px_24px_rgba(11,37,69,0.05)] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6EDF5] text-center">
            <div className="px-6 py-6" data-aos="fade-up">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545]">
                36
              </div>
              <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#2B5C9E] mt-1.5">
                Total Project Associations
              </div>
            </div>
            <div className="px-6 py-6" data-aos="fade-up" data-aos-delay="75">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545]">
                30
              </div>
              <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#2B5C9E] mt-1.5">
                GNAT Aviation Associations
              </div>
            </div>
            <div className="px-6 py-6" data-aos="fade-up" data-aos-delay="150">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545]">
                06
              </div>
              <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#2B5C9E] mt-1.5">
                GRETEL Division Associations
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClientsDirectory />

      <ContinueExploring
        heading="Explore Our Aero Engine Services"
        description="Learn how GNAT Aviation delivers borescope inspections, pre-purchase audits, overhaul oversight, and redelivery monitoring."
        primaryLabel="Explore services"
        primaryHref="/services/"
        secondaryLabel="Contact dispatch"
        secondaryHref="/contact/"
      />

      <CTASection />
    </div>
  );
}
