"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { SITE_INFO } from "@/data/aviationData";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("On-wing and AOG");
  const [engineFamily, setEngineFamily] = useState("CFM56, LEAP, V2500");
  const [urgency, setUrgency] = useState("Routine Enquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const svcParam = params.get("service");
    const engParam = params.get("engine");
    if (svcParam) setService(svcParam);
    if (engParam) setEngineFamily(engParam);
  }, []);

  const buildMailtoHref = () => {
    const subject = `[GNAT Quote / ${urgency}] ${service} — ${engineFamily}`;
    const body = [
      `Name: ${name}`,
      `Organization: ${organization}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service Needed: ${service}`,
      `Engine Family: ${engineFamily}`,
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
        eyebrow="CONTACT & 24/7 AOG DISPATCH"
        title="Talk to an aero engine specialist"
        subtitle="Send us your engine event, borescope request, lease return schedule, or AOG requirement. Our Hyderabad, Dubai, and North American desks respond promptly."
        breadcrumb="Contact"
        image="/images/hero-engine.jpg"
        imageAlt="Commercial aircraft turbofan engine intake and fan blades"
      />

      <section className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Form Column */}
          <div className="lg:col-span-7" data-aos="fade-right">
            <div className="bg-white rounded-lg border border-[#D5DFEA] border-t-[5px] border-t-[#0B2545] p-7 sm:p-9 shadow-sm">
              <div className="text-xs tracking-[2.5px] font-semibold text-[#2B5C9E] uppercase mb-2">
                REQUEST A QUOTE OR TECHNICAL BRIEFING
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-6">
                Submit your engine requirement
              </h2>

              {submitted ? (
                <div className="rounded-md bg-[#E6EDF5] border border-[#0B2545]/25 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0B2545] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#0F1A2B]">
                        Enquiry prepared for {name || "your engineering team"}
                      </h3>
                      <p className="text-sm text-[#3F4A5A] mt-1 mb-0">
                        Your technical summary is ready below. Select Send via Email to transmit your formatted scope directly to our engineering desk, or call our 24/7 AOG operations line for immediate dispatch.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded p-4 border border-[#D5DFEA] text-sm space-y-1 text-[#3F4A5A]">
                    <div>
                      <strong className="text-[#0B2545]">Service:</strong> {service}
                    </div>
                    <div>
                      <strong className="text-[#0B2545]">Engine Family:</strong>{" "}
                      {engineFamily}
                    </div>
                    <div>
                      <strong className="text-[#0B2545]">Priority:</strong> {urgency}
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
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#12386B] text-white px-6 py-3 rounded font-semibold text-sm transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F0B000]" />
                      <span>Call 24/7 AOG: {SITE_INFO.phone}</span>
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
                        placeholder="e.g. Rajesh Verma"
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
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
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
                        Service required
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      >
                        <option value="On-wing and AOG">On-wing &amp; AOG</option>
                        <option value="Asset management">
                          Asset management &amp; ECM
                        </option>
                        <option value="Lease return">
                          Lease return &amp; trading
                        </option>
                        <option value="Lifecycle management">
                          PMA/DER &amp; lifecycle
                        </option>
                        <option value="MRO & Charter">
                          MRO coordination &amp; Charter
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-engine"
                        className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                      >
                        Engine family
                      </label>
                      <select
                        id="contact-engine"
                        value={engineFamily}
                        onChange={(e) => setEngineFamily(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded border border-[#B8C7D9] bg-white text-[#0F1A2B] focus:outline-none focus:border-[#0B2545]"
                      >
                        <option value="CFM56, LEAP, V2500">
                          Narrowbody (CFM56, LEAP, V2500)
                        </option>
                        <option value="GE90, GEnx, Trent 700/900, CF6">
                          Widebody (GE90, GEnx, Trent, CF6)
                        </option>
                        <option value="PW100, CFE738, PT6">
                          Regional &amp; Corporate (PW100, CFE738, PT6)
                        </option>
                        <option value="Other / Charter">
                          Other / Executive Charter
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
                        <option value="Scheduled Shop Visit">
                          Scheduled Event / Lease Return
                        </option>
                        <option value="24/7 Urgent AOG">24/7 Urgent AOG</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                    >
                      Scope, station / airport &amp; engine serial details *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe engine model, station (e.g., HYD / DEL / DXB), target schedule, or borescope/redelivery scope..."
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

          {/* Right Direct Dispatch & Offices */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-left">
            <div className="bg-[#0B2545] text-white rounded-lg p-7 shadow-lg relative overflow-hidden">
              <div className="tri-bar absolute top-0 left-0 right-0" />
              <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#F0B000] font-semibold mt-2 mb-3">
                <AlertTriangle className="w-4 h-4" />
                <span>24/7 AOG Hotline</span>
              </div>
              <h3 className="font-display text-2xl text-white font-semibold mb-2">
                Immediate Engine Dispatch
              </h3>
              <p className="text-sm text-[#DCE6F2] leading-relaxed mb-5">
                For aircraft on ground, emergency borescope mobilization, or time-critical LRU/QEC assistance, contact our engineering desk directly:
              </p>
              <div className="space-y-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3 p-3.5 rounded bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#F0B000]" />
                  <div>
                    <div className="text-xs text-[#A9C4E8]">24/7 Direct Line</div>
                    <div className="font-semibold text-white text-lg">
                      {SITE_INFO.phone}
                    </div>
                  </div>
                </a>
                <a
                  href={SITE_INFO.emailHref}
                  className="flex items-center gap-3 p-3.5 rounded bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#F0B000]" />
                  <div>
                    <div className="text-xs text-[#A9C4E8]">Engineering Desk</div>
                    <div className="font-semibold text-white">
                      {SITE_INFO.email}
                    </div>
                  </div>
                </a>
              </div>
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
                      International Engineering Desks
                    </div>
                    <p className="text-[#3F4A5A] mt-1 mb-0 leading-relaxed">
                      Dubai (United Arab Emirates), United States, and Canada — supporting global MRO surveillance, FAA/DER repair strategy, and sub-48-hour regional dispatch.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
