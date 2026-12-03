"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import SkeletonImage from "@/components/SkeletonMedia";
import ContinueExploring from "@/components/ContinueExploring";
import CTASection from "@/components/CTASection";
import { INSIGHTS, InsightArticle } from "@/data/aviationData";

type FilterType = "ALL" | "PROJECT" | "NEWS" | "INSIGHT";

export default function InsightsPage() {
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(
    null
  );

  const visibleArticles =
    filter === "ALL"
      ? INSIGHTS
      : INSIGHTS.filter((a) => a.category === filter);

  return (
    <div>
      <PageHero
        eyebrow="PROJECTS, NEWS & INSIGHTS"
        title="Field briefs, MRO economics and lease transition case studies"
        subtitle="Technical perspectives from our Hyderabad, Dubai, US, and Canadian engineering desks on aero engine lifecycle management and repair strategy."
        breadcrumb="Insights"
        image="/images/turbine-blade-3d.jpg"
        imageAlt="Precision single-crystal turbine blades and rotor disc"
      />

      <section className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-wrap items-center justify-between gap-4 mb-10"
          >
            <div className="flex flex-wrap gap-2">
              {(["ALL", "PROJECT", "NEWS", "INSIGHT"] as FilterType[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${
                      filter === cat
                        ? "bg-[#0B2545] text-white"
                        : "bg-white text-[#3F4A5A] border border-[#D5DFEA] hover:border-[#0B2545]"
                    }`}
                  >
                    {cat === "ALL" ? "All Briefs" : cat}
                  </button>
                )
              )}
            </div>
            <span className="text-sm text-[#4F5B6D]">
              Showing {visibleArticles.length} technical publication
              {visibleArticles.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="space-y-8">
            {visibleArticles.map((article, idx) => (
              <article
                key={article.id}
                data-aos="fade-up"
                data-aos-delay={idx * 75}
                className="bg-white rounded-lg border border-[#D5DFEA] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <SkeletonImage
                    src={article.image}
                    alt={article.title}
                    wrapperClassName="w-full h-[240px] lg:h-full min-h-[240px]"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-3">
                      <span className="px-2.5 py-1 rounded bg-[#E6EDF5] text-[#0B2545] tracking-wider">
                        {article.category}
                      </span>
                      <span className="text-[#4F5B6D]">{article.date}</span>
                      <span className="inline-flex items-center gap-1 text-[#4F5B6D]">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-snug mb-3">
                      {article.title}
                    </h2>
                    <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-5">
                      {article.excerpt}
                    </p>

                    <div className="bg-[#F5F8FC] rounded p-4 border border-[#D5DFEA] mb-6">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#2B5C9E] mb-2">
                        Key Engineering Takeaways
                      </div>
                      <ul className="space-y-1.5 text-sm text-[#3F4A5A] m-0 p-0 list-none">
                        {article.keyTakeaways.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0B2545] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-5 py-2.5 rounded font-semibold text-sm transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Read full technical brief</span>
                    </button>
                    <Link
                      href="/contact/"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#1F5FAD]"
                    >
                      <span>Discuss a similar project</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Brief Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-[#08192F]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-lg max-w-[760px] w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-[#D5DFEA]">
            <div className="tri-bar" />
            <div className="p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded bg-[#E6EDF5] text-[#0B2545]">
                    {selectedArticle.category}
                  </span>
                  <span className="text-[#4F5B6D]">{selectedArticle.date}</span>
                  <span className="text-[#4F5B6D]">
                    {selectedArticle.readTime}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="p-1.5 rounded border border-[#D5DFEA] text-[#0B2545] hover:bg-[#F5F8FC]"
                  aria-label="Close brief"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2
                id="article-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold leading-snug mb-5"
              >
                {selectedArticle.title}
              </h2>

              <div className="space-y-4 text-[16px] leading-relaxed text-[#3F4A5A] mb-6">
                {selectedArticle.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="bg-[#F5F8FC] rounded p-5 border border-[#D5DFEA] mb-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2B5C9E] mb-2.5">
                  Summary Takeaways
                </div>
                <ul className="space-y-2 text-sm text-[#0F1A2B] m-0 p-0 list-none">
                  {selectedArticle.keyTakeaways.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0B2545] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 rounded border border-[#B8C7D9] text-[#0B2545] font-semibold text-sm hover:bg-[#F5F8FC]"
                >
                  Close
                </button>
                <Link
                  href="/contact/"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 rounded bg-[#0B2545] text-white font-semibold text-sm hover:bg-[#12386B]"
                >
                  Speak with our team
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <ContinueExploring
        heading="Ready to Discuss Your Engine Event?"
        description="Connect directly with our Hyderabad, Dubai, USA, or Canada desks for rapid AOG dispatch or scheduled redelivery planning."
        primaryLabel="Contact engineering desk"
        primaryHref="/contact/"
        secondaryLabel="Explore services"
        secondaryHref="/services/"
      />

      <CTASection />
    </div>
  );
}
