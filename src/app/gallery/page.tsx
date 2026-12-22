"use client";

import { useMemo, useState } from "react";
import { Camera, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import SkeletonImage from "@/components/SkeletonMedia";
import LazyVideo from "@/components/LazyVideo";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { GALLERY_ITEMS, GalleryItem } from "@/data/aviationData";

type GalleryFilter = "All" | GalleryItem["category"];

const GALLERY_CATEGORIES: GalleryFilter[] = [
  "All",
  "Aircraft Teardown",
  "Aircraft & Engine Parts",
  "Engine Borescope",
  "MRO & Tooling",
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div>
      <PageHero
        eyebrow="OPERATIONS GALLERY"
        title="Aircraft Teardowns, Parts Supply, Borescopes & MRO Facility Visuals"
        subtitle="Explore photography and field footage across GNAT Aviation's airframe teardowns, certified spare parts inventory, borescope evaluations, and aerospace tooling fabrication."
        breadcrumb="Gallery"
        image="/images/aviation-parts-trading.jpg"
        imageAlt="Certified aircraft and engine serviceable parts staged for quality inspection"
      />

      {/* Filterable Image Gallery */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10"
          >
            <div>
              <div className="tri-accent" />
              <div className="inline-flex items-center gap-2 text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
                <Camera className="w-4 h-4 text-[#0B2545]" />
                <span>FIELD &amp; HANGAR ARCHIVE</span>
              </div>
              <h2 className="font-display text-3xl sm:text-[38px] font-semibold m-0">
                Aviation Operations Showcase
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded text-xs sm:text-sm font-semibold transition-colors ${
                    filter === cat
                      ? "bg-[#0B2545] text-white shadow-sm"
                      : "bg-[#F5F8FC] text-[#3F4A5A] border border-[#D5DFEA] hover:border-[#0B2545]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="group text-left bg-[#F5F8FC] rounded-xl border border-[#D5DFEA] hover:border-[#0B2545] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <SkeletonImage
                  src={item.image}
                  alt={item.title}
                  wrapperClassName="w-full h-[230px]"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5 flex-1">
                  <div className="text-[11px] font-semibold tracking-wider text-[#2B5C9E] uppercase mb-1">
                    {item.category}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F1A2B] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4F5B6D] leading-relaxed m-0">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video Showcase */}
      <section className="bg-[#F5F8FC] py-16 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[700px] mb-8">
            <div className="tri-accent" />
            <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              VIDEO ARCHIVE
            </div>
            <h2 className="font-display text-3xl font-semibold">
              Hangar &amp; Field Operations Reels
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <div
              data-aos="fade-right"
              className="bg-white rounded-2xl border border-[#D5DFEA] overflow-hidden shadow-sm"
            >
              <div className="bg-[#07172D]">
                <LazyVideo
                  src="/videos/gnat-aerospace-showcase.mp4"
                  poster="/images/aircraft-teardown-project.jpg"
                />
              </div>
              <div className="p-5">
                <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase mb-1">
                  01 • MRO &amp; ASSET MANAGEMENT
                </div>
                <div className="font-display text-xl font-semibold text-[#0F1A2B]">
                  Integrated Aviation Engineering Showcase
                </div>
              </div>
            </div>

            <div
              data-aos="fade-left"
              className="bg-white rounded-2xl border border-[#D5DFEA] overflow-hidden shadow-sm"
            >
              <div className="bg-[#07172D]">
                <LazyVideo
                  src="/videos/gnat-engine-operations.mp4"
                  poster="/images/borescope-inspection.jpg"
                />
              </div>
              <div className="p-5">
                <div className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase mb-1">
                  02 • BORESCOPE &amp; ON-WING RESPONSE
                </div>
                <div className="font-display text-xl font-semibold text-[#0F1A2B]">
                  Technical Surveillance &amp; Field Inspection Reel
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#07172D]/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#D5DFEA]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E6EDF5]">
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase">
                  {selected.category}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#0F1A2B] m-0">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded hover:bg-[#F5F8FC] text-[#0B2545]"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#07172D]">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[65vh] object-contain mx-auto block"
              />
            </div>
            <div className="px-6 py-4 text-sm text-[#3F4A5A]">
              {selected.caption}
            </div>
          </div>
        </div>
      )}

      <ContinueExploring
        heading="Explore Our 11 Documented Projects & 36 Partnerships"
        description="See the real fleet assignments and global aviation organisations supported by GNAT Aviation."
        primaryLabel="View Previous Projects"
        primaryHref="/projects/"
        secondaryLabel="View Our Partnerships"
        secondaryHref="/clients/"
      />

      <CTASection />
    </div>
  );
}
