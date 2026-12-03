import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SkeletonImage from "@/components/SkeletonMedia";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
  image?: string;
  imageAlt?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="bg-hero-aerospace text-white relative overflow-hidden border-b border-[#0B2545]">
      {/* Subtle aerospace horizon arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-36 pointer-events-none opacity-25"
      >
        <path
          d="M0,320 Q720,170 1440,295"
          fill="none"
          stroke="url(#heroArcGrad)"
          strokeWidth="1.5"
        />
        <defs>
          <linearGradient id="heroArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7CC0FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#7CC0FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F0B000" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-10 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className={image ? "lg:col-span-7 min-w-0" : "lg:col-span-12 min-w-0"}>
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#BFD3EC] mb-4 sm:mb-6 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-sm"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-white/50" />
              <span className="text-white font-semibold">{breadcrumb}</span>
            </nav>

            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-[2px] rounded-full bg-[#F0B000] shrink-0" />
              <span className="text-xs sm:text-[13px] tracking-[2.4px] sm:tracking-[2.8px] font-semibold text-[#F0B000] uppercase">
                {eyebrow}
              </span>
            </div>

            <h1 className="font-display text-[28px] sm:text-[46px] text-white font-semibold leading-[1.15] tracking-tight">
              {title}
            </h1>
            <p className="text-[16px] sm:text-[19px] leading-[1.6] text-[#DCE6F2] mt-3.5 sm:mt-4 max-w-[660px] mb-0 font-normal">
              {subtitle}
            </p>
          </div>

          {image && (
            <div className="lg:col-span-5 min-w-0">
              <div className="rounded-2xl overflow-hidden border border-white/20 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] bg-[#07172D] aspect-video relative">
                <SkeletonImage
                  src={image}
                  alt={imageAlt || title}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  dark
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/15 rounded-2xl"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
