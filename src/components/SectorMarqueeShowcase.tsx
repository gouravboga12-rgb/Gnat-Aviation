import Link from "next/link";
import type { CSSProperties } from "react";
import {
  GNAT_ASSOCIATIONS,
  GRETEL_ASSOCIATIONS,
} from "@/data/aviationData";

interface MarqueeItem {
  id: string;
  organisation: string;
  nature: string;
  initials: string;
  logo?: string;
}

interface SectorTrack {
  id: string;
  title: string;
  items: MarqueeItem[];
  durationSec: number;
  direction?: "right" | "left";
}

const SECTOR_TRACKS: SectorTrack[] = [
  {
    id: "airlines",
    title: "Airlines",
    durationSec: 44,
    direction: "right",
    items: GNAT_ASSOCIATIONS.filter((item) => item.sector === "Airlines").map(
      (item) => ({
        id: `gnat-${item.no}`,
        organisation: item.organisation,
        nature: item.nature,
        initials: item.initials,
        logo: item.logo,
      })
    ),
  },
  {
    id: "lessors",
    title: "Lessors and capital",
    durationSec: 34,
    direction: "right",
    items: GNAT_ASSOCIATIONS.filter(
      (item) => item.sector === "Lessors & Capital"
    ).map((item) => ({
      id: `gnat-${item.no}`,
      organisation: item.organisation,
      nature: item.nature,
      initials: item.initials,
      logo: item.logo,
    })),
  },
  {
    id: "mro",
    title: "MRO and technical",
    durationSec: 46,
    direction: "right",
    items: GNAT_ASSOCIATIONS.filter(
      (item) => item.sector === "MRO & Technical"
    ).map((item) => ({
      id: `gnat-${item.no}`,
      organisation: item.organisation,
      nature: item.nature,
      initials: item.initials,
      logo: item.logo,
    })),
  },
  {
    id: "defense-business",
    title: "Defense and business aviation",
    durationSec: 48,
    direction: "right",
    items: GNAT_ASSOCIATIONS.filter(
      (item) => item.sector === "Defense & Business Aviation"
    ).map((item) => ({
      id: `gnat-${item.no}`,
      organisation: item.organisation,
      nature: item.nature,
      initials: item.initials,
      logo: item.logo,
    })),
  },
  {
    id: "gretel",
    title: "GRETEL division",
    durationSec: 36,
    direction: "right",
    items: GRETEL_ASSOCIATIONS.map((item) => ({
      id: `gretel-${item.no}`,
      organisation: item.organisation,
      nature: item.nature,
      initials: item.initials,
      logo: item.logo,
    })),
  },
];

function MarqueeAssociationCard({
  item,
  isDuplicate = false,
}: {
  item: MarqueeItem;
  isDuplicate?: boolean;
}) {
  return (
    <Link
      href="/clients/"
      tabIndex={isDuplicate ? -1 : undefined}
      className="w-[152px] sm:w-[230px] md:w-[250px] shrink-0 bg-white rounded-lg border border-[#D5DFEA] hover:border-[#0B2545] hover:shadow-sm p-2.5 sm:p-4 flex flex-col justify-between transition-all"
    >
      <div className="flex flex-col items-center text-center sm:items-stretch sm:text-left">
        {item.logo ? (
          <div className="w-28 h-12 sm:w-full sm:h-[68px] rounded-md border border-[#E6EDF5] bg-white px-2.5 py-1.5 sm:px-4 sm:py-2.5 flex items-center justify-center overflow-hidden">
            <img
              src={item.logo}
              alt={`${item.organisation} logo`}
              className="max-w-full max-h-full w-auto h-auto object-contain block"
            />
          </div>
        ) : (
          <div
            aria-label={`${item.organisation} monogram`}
            className="w-28 h-12 sm:w-full sm:h-[68px] rounded-md border border-[#C8D6E8] bg-[#EEF3F9] px-2.5 py-1.5 sm:px-4 sm:py-2.5 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#F0B000]" />
              <span className="font-display font-semibold tracking-wider text-[#0B2545] text-xs sm:text-sm">
                {item.initials}
              </span>
            </div>
          </div>
        )}

        <div className="mt-2 sm:mt-3 text-[12px] sm:text-[15px] font-semibold text-[#0F1A2B] leading-tight">
          {item.organisation}
        </div>
        <p className="mt-1 text-[11px] sm:text-[13px] text-[#4F5B6D] leading-snug line-clamp-2 m-0">
          {item.nature}
        </p>
      </div>
    </Link>
  );
}

export default function SectorMarqueeShowcase() {
  return (
    <div className="space-y-6">
      {SECTOR_TRACKS.map((track, idx) => {
        const trackClass =
          track.direction === "left"
            ? "marquee-track-left"
            : "marquee-track-right";
        const trackStyle = {
          "--marquee-duration": `${track.durationSec}s`,
        } as CSSProperties;

        return (
          <div
            key={track.id}
            data-aos="fade-up"
            data-aos-delay={(idx % 3) * 60}
            className="bg-white rounded-2xl border border-[#D5DFEA] shadow-xs p-3.5 sm:p-6 overflow-hidden"
          >
            <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
              <h3 className="font-display text-[17px] sm:text-2xl font-semibold text-[#0F1A2B] leading-tight m-0">
                {track.title}
              </h3>
              <span className="inline-flex items-center px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#F5F8FC] border border-[#D5DFEA] text-[11px] sm:text-xs font-semibold text-[#2B5C9E] whitespace-nowrap shrink-0">
                {track.items.length}{" "}
                {track.items.length === 1 ? "organisation" : "organisations"}
              </span>
            </div>

            <div className="marquee-viewport relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-3 sm:w-14 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-3 sm:w-14 bg-gradient-to-l from-white to-transparent z-10" />

              <div
                style={trackStyle}
                className={`flex w-max items-stretch ${trackClass}`}
              >
                <div className="flex shrink-0 items-stretch gap-2.5 pr-2.5 sm:gap-4 sm:pr-4">
                  {track.items.map((item) => (
                    <MarqueeAssociationCard key={item.id} item={item} />
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="marquee-duplicate-set flex shrink-0 items-stretch gap-2.5 pr-2.5 sm:gap-4 sm:pr-4"
                >
                  {track.items.map((item) => (
                    <MarqueeAssociationCard
                      key={`${item.id}-dup`}
                      item={item}
                      isDuplicate
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
