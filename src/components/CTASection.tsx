import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { SITE_INFO } from "@/data/aviationData";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export default function CTASection({
  title = "Connecting Expertise. Simplifying Aviation.",
  subtitle = "Send us your aircraft, aero engine, parts trading, MRO, or tooling requirement. Our technical desk responds promptly across India, Dubai, and the USA.",
}: CTASectionProps) {
  return (
    <section className="bg-hero-aerospace text-white relative overflow-hidden">
      <div className="tri-bar" />
      <div
        data-aos="fade-up"
        className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 flex flex-wrap items-center justify-between gap-8 relative z-10"
      >
        <div className="max-w-[620px]">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-[2px] bg-[#F0B000]" />
            <span className="text-xs tracking-[3px] font-semibold text-[#F0B000] uppercase">
              AVIATION ENGINEERING DESK
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-[40px] leading-tight text-white font-semibold">
            {title}
          </h2>
          <p className="text-[17px] sm:text-[18px] leading-relaxed text-[#DCE6F2] mt-4 mb-0">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/contact/"
            className="inline-flex items-center gap-2 bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] px-7 py-4 rounded-lg font-semibold text-[16px] transition-colors shadow-lg"
          >
            <span>Submit an Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={SITE_INFO.emailHref}
            className="inline-flex items-center gap-2 border border-white/30 bg-white/[0.06] hover:bg-white/15 text-white px-6 py-4 rounded-lg font-semibold text-[15px] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#F0B000]" />
            <span>{SITE_INFO.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
