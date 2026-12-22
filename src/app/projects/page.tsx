"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FolderKanban, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import { DynamicGlobalNetwork3D } from "@/components/Dynamic3D";
import SkeletonImage from "@/components/SkeletonMedia";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import {
  INSIGHTS,
  InsightArticle,
  PREVIOUS_PROJECTS,
  PreviousProject,
} from "@/data/aviationData";

type ProjectFilter =
  | "All"
  | PreviousProject["category"];

const CATEGORIES: ProjectFilter[] = [
  "All",
  "Aircraft",
  "Aero Engines",
  "Parts & MRO",
  "Cabin & Maintenance",
];

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectFilter>("All");
  const [selectedBrief, setSelectedBrief] = useState<InsightArticle | null>(
    null
  );

  const visibleProjects = useMemo(() => {
    if (category === "All") return PREVIOUS_PROJECTS;
    return PREVIOUS_PROJECTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <div>
      <PageHero
        eyebrow="PROJECT EXPERIENCE"
        title="Proven Track Record Across Aircraft, Engines, MRO & Refurbishment"
        subtitle="Eleven documented engineering, teardown, parts trading, MRO establishment, borescope, overhaul, and major maintenance assignments across global fleets."
        breadcrumb="Projects"
        image="/images/aircraft-teardown-project.jpg"
        imageAlt="Commercial aircraft project and teardown oversight inside MRO hangar"
      />

      {/* Documented Previous Projects Showcase (#F5F8FC - Page 5 Table) */}
      <section className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10"
          >
            <div className="max-w-[700px]">
              <div className="tri-accent" />
              <div className="inline-flex items-center gap-2 text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
                <FolderKanban className="w-4 h-4 text-[#0B2545]" />
                <span>PREVIOUS PROJECTS (11 ASSIGNMENTS)</span>
              </div>
              <h2 className="font-display text-3xl sm:text-[38px] font-semibold mb-2">
                Representative Project Portfolio
              </h2>
              <p className="text-[16px] text-[#3F4A5A] m-0">
                Filter our completed mandates across commercial narrowbody, widebody, regional turboprop, corporate jet, and military transport fleets.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded text-xs sm:text-sm font-semibold transition-colors ${
                    category === cat
                      ? "bg-[#0B2545] text-white shadow-sm"
                      : "bg-white text-[#3F4A5A] border border-[#D5DFEA] hover:border-[#0B2545]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.no}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="bg-white rounded-xl border border-[#D5DFEA] border-t-4 border-t-[#0B2545] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <SkeletonImage
                  src={project.image}
                  alt={project.projectType}
                  wrapperClassName="w-full h-[185px]"
                  className="w-full h-full object-cover"
                />
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-mono font-semibold text-[#2B5C9E]">
                        PROJECT {String(project.no).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-[#EEF3F9] text-[#0B2545] border border-[#D5DFEA]">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#0F1A2B] mb-2">
                      {project.projectType}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-[#3F4A5A] m-0">
                      {project.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Complete Tabular Register */}
          <div
            data-aos="fade-up"
            className="bg-white rounded-xl border border-[#D5DFEA] overflow-hidden shadow-sm"
          >
            <div className="px-6 py-4 bg-[#EEF3F9] border-b border-[#D5DFEA] flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-lg font-semibold text-[#0F1A2B]">
                Complete Project Register
              </span>
              <span className="text-xs font-semibold text-[#2B5C9E]">
                Showing {visibleProjects.length} of {PREVIOUS_PROJECTS.length} assignments
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B2545] text-white text-sm">
                    <th className="py-3.5 px-5 font-semibold w-16">No.</th>
                    <th className="py-3.5 px-5 font-semibold w-64">Project Type</th>
                    <th className="py-3.5 px-5 font-semibold">Project Description</th>
                    <th className="py-3.5 px-5 font-semibold w-44">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EDF5] text-[15px]">
                  {visibleProjects.map((row, idx) => (
                    <tr
                      key={row.no}
                      className={idx % 2 === 0 ? "bg-white" : "bg-[#F5F8FC]/65"}
                    >
                      <td className="py-3.5 px-5 font-mono text-xs font-semibold text-[#2B5C9E]">
                        {String(row.no).padStart(2, "0")}
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-[#0F1A2B]">
                        {row.projectType}
                      </td>
                      <td className="py-3.5 px-5 text-[#3F4A5A]">
                        {row.description}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="inline-block px-2.5 py-1 rounded bg-[#EEF3F9] border border-[#D5DFEA] text-xs font-semibold text-[#0B2545]">
                          {row.category}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies & Technical Briefs (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" className="max-w-[740px] mb-10">
            <div className="tri-accent" />
            <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              ENGINEERING BRIEFS &amp; INSIGHTS
            </div>
            <h2 className="font-display text-3xl font-semibold">
              Deep-Dive Field &amp; Strategy Publications
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {INSIGHTS.map((article, idx) => (
              <article
                key={article.id}
                data-aos="fade-up"
                data-aos-delay={idx * 65}
                className="bg-[#F5F8FC] rounded-xl border border-[#D5DFEA] overflow-hidden flex flex-col justify-between p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs font-semibold mb-3">
                    <span className="px-2.5 py-1 rounded bg-white border border-[#D5DFEA] text-[#0B2545]">
                      {article.category}
                    </span>
                    <span className="text-[#4F5B6D] inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F1A2B] mb-2.5 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#3F4A5A] leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedBrief(article)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] hover:text-[#1F5FAD]"
                >
                  <span>Read technical brief</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Modal */}
      {selectedBrief && (
        <div
          className="fixed inset-0 z-50 bg-[#07172D]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#D5DFEA]">
            <div className="sticky top-0 bg-white border-b border-[#E6EDF5] px-6 py-4 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold tracking-wider text-[#2B5C9E] uppercase">
                {selectedBrief.category} • {selectedBrief.date}
              </span>
              <button
                type="button"
                onClick={() => setSelectedBrief(null)}
                className="p-1.5 rounded hover:bg-[#F5F8FC] text-[#0B2545]"
                aria-label="Close brief"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1A2B]">
                {selectedBrief.title}
              </h3>
              <div className="space-y-3 text-[15.5px] leading-relaxed text-[#3F4A5A]">
                {selectedBrief.body.map((para) => (
                  <p key={para} className="m-0">
                    {para}
                  </p>
                ))}
              </div>
              <div className="bg-[#F5F8FC] rounded-lg p-4 border border-[#D5DFEA]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2B5C9E] mb-2">
                  Key Takeaways
                </div>
                <ul className="space-y-1.5 text-sm text-[#3F4A5A] m-0 p-0 list-none">
                  {selectedBrief.keyTakeaways.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0B2545] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 flex justify-end">
                <Link
                  href="/contact/"
                  onClick={() => setSelectedBrief(null)}
                  className="inline-flex items-center gap-2 bg-[#0B2545] text-white px-5 py-2.5 rounded font-semibold text-sm"
                >
                  <span>Discuss Similar Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Project Delivery Footprint (3D Globe) */}
      <section className="bg-[#EEF3F9] py-16 border-t border-[#DCE5F0]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              GLOBAL PROJECT FOOTPRINT
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] font-semibold mb-4">
              Multi-Region Fleet, MRO &amp; Teardown Coordination
            </h2>
            <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-0">
              Our project teams coordinate pre-purchase inspections, aircraft teardowns, borescopes, and engine overhauls across India, Dubai, partner European MRO shops, and the United States.
            </p>
          </div>
          <div className="lg:col-span-6" data-aos="fade-left">
            <DynamicGlobalNetwork3D />
          </div>
        </div>
      </section>

      <ContinueExploring
        heading="Explore Our Visual Operations Gallery & Partnerships"
        description="Browse teardown, parts, borescope, and tooling media or explore our 36 customer and industry associations."
        primaryLabel="Open Gallery"
        primaryHref="/gallery/"
        secondaryLabel="Our Partnerships"
        secondaryHref="/clients/"
      />

      <CTASection />
    </div>
  );
}
