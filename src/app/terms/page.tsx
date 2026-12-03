import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE_INFO } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for GNAT Aviation corporate website.",
};

export default function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="CORPORATE GOVERNANCE"
        title="Terms of Use"
        subtitle="Terms governing informational use of the GNAT Aviation website and technical publications."
        breadcrumb="Terms"
      />
      <section className="bg-white py-16">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 space-y-6 text-[16px] leading-relaxed text-[#3F4A5A]">
          <h2 className="font-display text-2xl font-semibold">
            1. Informational Scope
          </h2>
          <p>
            Materials published on this website—including industry metrics, engine platform summaries, and interactive engineering models—are provided for general informational purposes. Formal engineering workscopes, borescope certifications, and lease redelivery deliverables are governed by executed Master Services Agreements (MSAs) or signed Statements of Work.
          </p>
          <h2 className="font-display text-2xl font-semibold pt-2">
            2. Intellectual Property
          </h2>
          <p>
            The GNAT Aviation name, logo, and original technical briefs are proprietary to GNAT Aviation. Engine designations such as CFM56, LEAP, V2500, GE90, GEnx, Trent, CF6, PW100, CFE738, and PT6 remain trademarks of their respective OEMs and are referenced strictly to describe independent engineering support coverage.
          </p>
          <h2 className="font-display text-2xl font-semibold pt-2">
            3. Enquiries
          </h2>
          <p>
            All formal service engagements should be coordinated through{" "}
            <a
              href={SITE_INFO.emailHref}
              className="text-[#0B2545] font-semibold underline"
            >
              {SITE_INFO.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
