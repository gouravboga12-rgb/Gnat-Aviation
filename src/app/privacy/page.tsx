import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE_INFO } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for GNAT Aviation website and technical enquiries.",
};

export default function PrivacyPage() {
  return (
    <div>
      <PageHero
        eyebrow="CORPORATE GOVERNANCE"
        title="Privacy Policy"
        subtitle="How GNAT Aviation safeguards contact enquiries, technical documentation, and commercial communications."
        breadcrumb="Privacy"
      />
      <section className="bg-white py-16">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 space-y-6 text-[16px] leading-relaxed text-[#3F4A5A]">
          <p>
            GNAT Aviation respects your privacy and handles all commercial, technical, and contact enquiries submitted via email or telephone with strict confidentiality.
          </p>
          <h2 className="font-display text-2xl font-semibold pt-2">
            1. Information We Collect
          </h2>
          <p>
            We collect only the contact details and engine or aircraft scope information you voluntarily provide when contacting{" "}
            <a
              href={SITE_INFO.emailHref}
              className="text-[#0B2545] font-semibold underline"
            >
              {SITE_INFO.email}
            </a>{" "}
            or calling{" "}
            <a
              href={SITE_INFO.phoneHref}
              className="text-[#0B2545] font-semibold underline"
            >
              {SITE_INFO.phone}
            </a>
            .
          </p>
          <h2 className="font-display text-2xl font-semibold pt-2">
            2. Use of Technical &amp; Commercial Records
          </h2>
          <p>
            Any engine serial numbers, borescope reports, LLP records, or lease schedules shared with GNAT Aviation are used exclusively to evaluate, scope, and deliver requested aviation consultancy and MRO advisory services.
          </p>
          <h2 className="font-display text-2xl font-semibold pt-2">
            3. Privacy Enquiries
          </h2>
          <p>
            For questions regarding confidentiality or data handling, contact our Hyderabad headquarters at{" "}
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
