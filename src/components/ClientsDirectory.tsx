"use client";

import { useMemo, useState } from "react";
import { Building2, Layers, Search, ShieldCheck } from "lucide-react";
import PartnerLogoTile from "@/components/PartnerLogoTile";
import {
  AssociationSector,
  GNAT_ASSOCIATIONS,
  GRETEL_ASSOCIATIONS,
} from "@/data/aviationData";

type FilterSector = "All" | AssociationSector;

const SECTORS: FilterSector[] = [
  "All",
  "Airlines",
  "Lessors & Capital",
  "MRO & Technical",
  "Defense & Business Aviation",
];

export default function ClientsDirectory() {
  const [sector, setSector] = useState<FilterSector>("All");
  const [query, setQuery] = useState("");

  const filteredGnat = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GNAT_ASSOCIATIONS.filter((item) => {
      const matchSector = sector === "All" || item.sector === sector;
      const matchQuery =
        !q ||
        item.organisation.toLowerCase().includes(q) ||
        item.nature.toLowerCase().includes(q);
      return matchSector && matchQuery;
    });
  }, [sector, query]);

  return (
    <>
      {/* 1. GNAT Aviation — 30 Associations (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div data-aos="fade-up" className="mb-10">
            <div className="tri-accent" />
            <div className="text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              SECTION 01 • AERO ENGINE &amp; FLEET CONSULTANCY
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-[38px] font-semibold leading-tight">
                  GNAT Aviation — 30 Industry Associations
                </h2>
                <p className="text-[16px] text-[#3F4A5A] mt-2 mb-0 max-w-[700px]">
                  Proven project experience supporting commercial airlines, global aircraft lessors, defense aviation, business jet operators, and engine MRO organizations.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#E6EDF5] text-[#0B2545] text-sm font-semibold">
                <Building2 className="w-4 h-4 text-[#0B2545]" />
                <span>Showing {filteredGnat.length} of 30</span>
              </span>
            </div>
          </div>

          {/* Interactive Filters & Search */}
          <div
            data-aos="fade-up"
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {SECTORS.map((s) => {
                const active = sector === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSector(s)}
                    className={`px-3.5 py-2 rounded text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#0B2545] text-white shadow-sm"
                        : "bg-[#F5F8FC] text-[#3F4A5A] border border-[#D5DFEA] hover:border-[#0B2545]"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#4F5B6D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search organisation or scope..."
                aria-label="Search organisations or project scope"
                className="w-full pl-10 pr-4 py-2 rounded border border-[#B8C7D9] bg-white text-sm text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
              />
            </div>
          </div>

          {/* Visual Partner Logo Wall */}
          {filteredGnat.length > 0 && (
            <div
              data-aos="fade-up"
              className="mb-10 bg-[#F5F8FC] rounded-xl border border-[#D5DFEA] p-5 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold tracking-[2px] text-[#2B5C9E] uppercase">
                  Partner &amp; Client Logo Showcase
                </span>
                <span className="text-xs text-[#4F5B6D]">
                  {filteredGnat.length} organisation
                  {filteredGnat.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3.5">
                {filteredGnat.map((item, idx) => (
                  <div
                    key={`wall-${item.no}`}
                    data-aos="zoom-in-up"
                    data-aos-delay={(idx % 6) * 45}
                    className="bg-white rounded-lg border border-[#D5DFEA] p-3 flex flex-col items-center justify-between gap-2 hover:border-[#0B2545] hover:shadow-sm transition-all"
                  >
                    <PartnerLogoTile
                      name={item.organisation}
                      logo={item.logo}
                      initials={item.initials}
                      size="md"
                    />
                    <div className="text-[12px] font-semibold text-[#0F1A2B] text-center leading-tight">
                      {item.organisation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Desktop & Tablet Structured Directory Table */}
          <div
            data-aos="fade-up"
            className="hidden md:block rounded-xl border border-[#D5DFEA] overflow-hidden shadow-sm"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B2545] text-white text-sm">
                  <th className="py-3.5 px-5 font-semibold w-16">No.</th>
                  <th className="py-3.5 px-4 font-semibold w-32">Logo</th>
                  <th className="py-3.5 px-5 font-semibold w-64">Organisation</th>
                  <th className="py-3.5 px-5 font-semibold">
                    Nature of project association
                  </th>
                  <th className="py-3.5 px-5 font-semibold w-48">Sector</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EDF5] text-[15px]">
                {filteredGnat.map((row, idx) => (
                  <tr
                    key={row.no}
                    className={`${
                      idx % 2 === 0 ? "bg-white" : "bg-[#F5F8FC]/65"
                    } hover:bg-[#E6EDF5]/55 transition-colors`}
                  >
                    <td className="py-3 px-5 font-mono text-sm font-semibold text-[#2B5C9E]">
                      {String(row.no).padStart(2, "0")}
                    </td>
                    <td className="py-2.5 px-4">
                      <PartnerLogoTile
                        name={row.organisation}
                        logo={row.logo}
                        initials={row.initials}
                        size="sm"
                      />
                    </td>
                    <td className="py-3 px-5 font-semibold text-[#0F1A2B]">
                      {row.organisation}
                    </td>
                    <td className="py-3 px-5 text-[#3F4A5A]">{row.nature}</td>
                    <td className="py-3 px-5">
                      <span className="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-[#E6EDF5] text-[#0B2545]">
                        {row.sector}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredGnat.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 px-5 text-center text-[#4F5B6D]"
                    >
                      No associations matched your search. Clear the filter to view all 30 organisations.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (Zero Horizontal Scroll) */}
          <div className="md:hidden space-y-3">
            {filteredGnat.map((row, idx) => (
              <div
                key={row.no}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
                className="rounded-lg border border-[#D5DFEA] border-l-4 border-l-[#0B2545] bg-[#F5F8FC] p-4 flex items-start gap-3.5"
              >
                <PartnerLogoTile
                  name={row.organisation}
                  logo={row.logo}
                  initials={row.initials}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-semibold text-[#2B5C9E]">
                      #{String(row.no).padStart(2, "0")}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-white border border-[#D5DFEA] text-[#0B2545]">
                      {row.sector}
                    </span>
                  </div>
                  <div className="font-display text-lg font-semibold text-[#0F1A2B]">
                    {row.organisation}
                  </div>
                  <p className="text-sm text-[#3F4A5A] mt-1 mb-0">{row.nature}</p>
                </div>
              </div>
            ))}
            {filteredGnat.length === 0 && (
              <div className="p-6 text-center rounded-lg border border-[#D5DFEA] text-sm text-[#4F5B6D]">
                No associations matched your search.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. GRETEL — 6 Associations (#F5F8FC) */}
      <section className="bg-[#F5F8FC] py-16 sm:py-20 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div data-aos="fade-up" className="mb-10">
            <div className="tri-accent" />
            <div className="inline-flex items-center gap-2 text-[13px] tracking-[3px] font-semibold text-[#2B5C9E] uppercase mb-2">
              <Layers className="w-4 h-4 text-[#0B2545]" />
              <span>SECTION 02 • REDELIVERY MONITORING, CABIN &amp; FABRICATION</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[38px] font-semibold leading-tight">
              GRETEL — 6 Specialized Associations
            </h2>
            <p className="text-[16px] text-[#3F4A5A] mt-2 mb-0 max-w-[740px]">
              Specialized engagements covering aircraft maintenance monitoring for lease redelivery, identification plates, fire laboratory testing, seat/nose cover fabrication, and helicopter interior refurbishment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GRETEL_ASSOCIATIONS.map((item, idx) => (
              <div
                key={item.no}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="bg-white rounded-lg p-6 border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#2B5C9E] uppercase tracking-wider">
                      ASSOCIATION 0{item.no}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#F0B000]" />
                  </div>
                  <div className="mb-4">
                    <PartnerLogoTile
                      name={item.organisation}
                      logo={item.logo}
                      initials={item.initials}
                      size="lg"
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F1A2B] mb-2">
                    {item.organisation}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3F4A5A] m-0">
                    {item.nature}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
