"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { DynamicGlobalNetwork3D } from "@/components/Dynamic3D";
import { CAPABILITIES_CATALOG, SITE_INFO } from "@/data/aviationData";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState("Submit an Enquiry");
  const [service, setService] = useState("Aircraft Technical Services");
  const [engineOrAircraft, setEngineOrAircraft] = useState(
    "Commercial Aircraft / Engines"
  );
  const [urgency, setUrgency] = useState("Routine Enquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get("type");
    const svcParam = params.get("service");
    const engParam = params.get("engine");
    if (typeParam === "Parts Enquiry") {
      setEnquiryType("Parts Enquiry");
      setService("Aircraft & Engine Parts Trading");
    } else if (typeParam === "Support") {
      setEnquiryType("Request Support");
    } else if (typeParam === "Enquiry") {
      setEnquiryType("Submit an Enquiry");
    }
    if (svcParam) setService(svcParam);
    if (engParam) setEngineOrAircraft(engParam);
  }, []);

  const buildMailtoHref = () => {
    const subject = `[GNAT ${enquiryType} / ${urgency}] ${service} — ${engineOrAircraft}`;
    const body = [
      `Enquiry Type: ${enquiryType}`,
      `Name: ${name}`,
      `Organization: ${organization}`,
      `Email: ${email}`,
      `Contact Number: ${phone}`,
      `Service Needed: ${service}`,
      `Platform / Fleet: ${engineOrAircraft}`,
      `Priority: ${urgency}`,
      "",
      "Requirement Details:",
      message,
    ].join("\n");
    return `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="CONTACT GNAT AVIATION"
        title="Submit an Enquiry or Request Technical Support"
        subtitle="Connect with our engineering, parts trading, MRO management, and asset lifecycle specialists via info@gnataviation.com across Hyderabad, Dubai, and the USA."
        breadcrumb="Contact Us"
        image="/images/charter-mro-hangar.jpg"
        imageAlt="Commercial and corporate aviation aircraft inside an MRO hangar"
      />

      <section className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Form Column */}
          <div className="lg:col-span-7" data-aos="fade-right">
            <div className="bg-white rounded-lg border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] p-7 sm:p-9 shadow-sm">
              <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
                SUBMIT AN ENQUIRY • PARTS ENQUIRY • REQUEST SUPPORT
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">
                Send your requirement to our desk
              </h2>

              <div className="flex flex-wrap gap-2 mb-6">
                {["Submit an Enquiry", "Parts Enquiry", "Request Support"].map(
                  (t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setEnquiryType(t);
                        if (t === "Parts Enquiry") {
                          setService("Aircraft & Engine Parts Trading");
                        }
                      }}
                      className={`px-3.5 py-2 rounded text-xs sm:text-sm font-semibold transition-colors ${
                        enquiryType === t
                          ? "bg-[#0B2545] text-white shadow-xs"
                          : "bg-[#F5F8FC] text-[#3F4A5A] border border-[#D5DFEA] hover:border-[#0B2545]"
                      }`}
                    >
                      {t}
                    </button>
                  )
                )}
              </div>

              {submitted ? (
                <div className="rounded-md bg-[#E6EDF5] border border-[#0B2545]/25 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0B2545] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#0F1A2B]">
                        {enquiryType} prepared for{" "}
                        {name || "your aviation team"}
                      </h3>
                      <p className="text-sm text-[#3F4A5A] mt-1 mb-0">
                        Your structured brief is ready. Select Send via Email below to transmit your enquiry directly to{" "}
                        <strong>{SITE_INFO.email}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded p-4 border border-[#D5DFEA] text-sm space-y-1 text-[#3F4A5A]">
                    <div>
                      <strong className="text-[#0B2545]">Enquiry Type:</strong>{" "}
                      {enquiryType}
                    </div>
                    <div>
                      <strong className="text-[#0B2545]">Service:</strong>{" "}
                      {service}
                    </div>
                    <div>
                      <strong className="text-[#0B2545]">Platform:</strong>{" "}
                      {engineOrAircraft}
                    </div>
                    <div>
                      <strong className="text-[#0B2545]">Priority:</strong>{" "}
                      {urgency}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 bg-[#F0B000] hover:bg-[#dfa400] text-[#0B2545] px-6 py-3 rounded font-semibold text-sm transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email ({SITE_INFO.email})</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-3 rounded border border-[#B8C7D9] text-sm font-semibold text-[#0B2545] hover:bg-white"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Airline / Lessor / Organization *
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company name"
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Work email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Direct Contact Number (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone / extension"
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Service / Capability
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      >
                        {CAPABILITIES_CATALOG.map((cap) => (
                          <option key={cap.id} value={cap.title}>
                            {cap.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-platform"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Aircraft / Engine Platform
                      </label>
                      <select
                        id="contact-platform"
                        value={engineOrAircraft}
                        onChange={(e) => setEngineOrAircraft(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      >
                        <option value="Commercial Aircraft / Engines">
                          Commercial Aircraft &amp; Engines
                        </option>
                        <option value="CFM56, LEAP, V2500">
                          Narrowbody (CFM56, LEAP, V2500)
                        </option>
                        <option value="GE90, GEnx, Trent, CF6">
                          Widebody (GE90, GEnx, Trent, CF6)
                        </option>
                        <option value="ATR / Regional / Turboprop (PW100 / PT6)">
                          Regional &amp; Turboprop (ATR / PW100 / PT6)
                        </option>
                        <option value="Business & Corporate Aviation">
                          Business &amp; Corporate Aviation
                        </option>
                        <option value="Parts / Tooling / Infrastructure">
                          Parts Trading / Tooling / Facility
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-urgency"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Priority level
                      </label>
                      <select
                        id="contact-urgency"
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      >
                        <option value="Routine Enquiry">Routine Enquiry</option>
                        <option value="Scheduled Project / Transition">
                          Scheduled Event / Transition
                        </option>
                        <option value="Urgent AOG / Parts Support">
                          Urgent AOG / Parts Support
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                    >
                      Scope, part numbers, station &amp; target schedule *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe aircraft/engine model, part numbers, station (e.g., HYD / DXB), or project scope..."
                      className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-7 py-3.5 rounded font-semibold text-[16px] transition-colors shadow-sm w-full sm:w-auto"
                  >
                    <Send className="w-4 h-4" />
                    <span>Prepare technical enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Direct Email & Offices */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-left">
            <div className="bg-[#0B2545] text-white rounded-lg p-7 shadow-lg relative overflow-hidden">
              <div className="tri-bar absolute top-0 left-0 right-0" />
              <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#F0B000] font-semibold mt-2 mb-3">
                <Mail className="w-4 h-4" />
                <span>ENGINEERING &amp; PARTS DESK</span>
              </div>
              <h3 className="font-display text-2xl text-white font-semibold mb-2">
                Direct Email Communication
              </h3>
              <p className="text-sm text-[#DCE6F2] leading-relaxed mb-5">
                For aircraft/engine technical support, parts enquiries, asset evaluations, or tooling specifications, write directly to our team:
              </p>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-3 p-4 rounded bg-white/10 hover:bg-white/15 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#F0B000] shrink-0" />
                <div>
                  <div className="text-xs text-[#A9C4E8]">Official Email Desk</div>
                  <div className="font-semibold text-white text-lg">
                    {SITE_INFO.email}
                  </div>
                </div>
              </a>
            </div>

            <div className="bg-white rounded-lg border border-[#D5DFEA] p-6 shadow-sm space-y-5">
              <h3 className="font-display text-xl font-semibold">
                Office &amp; Regional Locations
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex gap-3 items-start pb-4 border-b border-[#E6EDF5]">
                  <Building2 className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0B2545]">
                      {SITE_INFO.offices.hyderabadHq.title}
                    </div>
                    <p className="text-[#3F4A5A] mt-1 mb-0 leading-relaxed">
                      {SITE_INFO.offices.hyderabadHq.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start pb-4 border-b border-[#E6EDF5]">
                  <MapPin className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0B2545]">
                      {SITE_INFO.offices.hyderabadReg.title}
                    </div>
                    <p className="text-[#3F4A5A] mt-1 mb-0 leading-relaxed">
                      {SITE_INFO.offices.hyderabadReg.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Globe2 className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0B2545]">
                      International Regional Desks (Dubai &amp; USA)
                    </div>
                    <p className="text-[#3F4A5A] mt-1 mb-0 leading-relaxed">
                      Dubai (United Arab Emirates) &amp; United States — supporting global MRO liaison, FAA/DER repair strategy, parts sourcing, and integrated asset solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Global Engineering Network */}
      <section className="bg-white py-16 border-t border-[#E6EDF5]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="tri-accent" />
            <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
              GLOBAL CORRIDORS
            </div>
            <h2 className="font-display text-3xl sm:text-[36px] font-semibold mb-4">
              Interactive Global Operations Network
            </h2>
            <p className="text-[16px] leading-relaxed text-[#3F4A5A] mb-4">
              Operate directly with our engineering headquarters in Hyderabad and regional coordination teams in Dubai, Europe MRO hubs, and the United States.
            </p>
            <p className="text-sm text-[#4F5B6D] m-0">
              Drag to rotate the 3D globe or select any station marker inside the viewport to inspect regional capabilities.
            </p>
          </div>
          <div className="lg:col-span-6" data-aos="fade-left">
            <DynamicGlobalNetwork3D />
          </div>
        </div>
      </section>
    </div>
  );
}
