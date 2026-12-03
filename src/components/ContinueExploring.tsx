import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ContinueExploringProps {
  eyebrow?: string;
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function ContinueExploring({
  eyebrow = "RELATED CAPABILITIES",
  heading,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: ContinueExploringProps) {
  return (
    <section className="bg-[#E6EDF5] border-t border-[#D5DFEA]">
      <div
        data-aos="fade-up"
        className="max-w-[1240px] mx-auto px-5 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-6"
      >
        <div className="max-w-[660px]">
          <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
            {eyebrow}
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1A2B] mb-2">
            {heading}
          </h3>
          <p className="text-[16px] text-[#3F4A5A] m-0 leading-relaxed">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3.5 rounded font-semibold text-[15px] transition-colors shadow-sm"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F8FC] text-[#0B2545] border border-[#B8C7D9] px-5 py-3.5 rounded font-semibold text-[15px] transition-colors"
            >
              <span>{secondaryLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
