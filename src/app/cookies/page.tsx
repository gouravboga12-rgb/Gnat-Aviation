import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE_INFO } from "@/data/aviationData";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie notice for GNAT Aviation.",
};

export default function CookiesPage() {
  return (
    <div>
      <PageHero
        eyebrow="CORPORATE GOVERNANCE"
        title="Cookie Policy"
        subtitle="Transparency notice regarding browser storage and analytics on GNAT Aviation."
        breadcrumb="Cookies"
      />
      <section className="bg-white py-16">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 space-y-6 text-[16px] leading-relaxed text-[#3F4A5A]">
          <h2 className="font-display text-2xl font-semibold">
            Essential Technical Operation
          </h2>
          <p>
            GNAT Aviation does not deploy third-party advertising cookies, cross-site tracking pixels, or behavioral profiling tools. Essential session resources are loaded directly in your browser solely to deliver typography, interactive propulsion visuals, and responsive page navigation.
          </p>
          <p>
            If you have any questions about our digital privacy practices, please reach out to{" "}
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
