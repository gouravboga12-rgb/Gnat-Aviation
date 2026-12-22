export interface CapabilityPillar {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  introParagraphs?: string[];
  capabilities: string[];
  detailHref?: string;
}

export interface PreviousProject {
  no: number;
  projectType: string;
  description: string;
  category: "Aircraft" | "Aero Engines" | "Parts & MRO" | "Cabin & Maintenance";
  image: string;
}

export interface GalleryItem {
  id: string;
  category: "Aircraft Teardown" | "Aircraft & Engine Parts" | "Engine Borescope" | "MRO & Tooling";
  title: string;
  caption: string;
  image: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  deliverables: string[];
  metrics: { label: string; value: string }[];
  workflowSteps: { step: string; title: string; detail: string }[];
}

export interface EngineFamily {
  id: string;
  segment: "NARROWBODY" | "WIDEBODY" | "SMALL AND REGIONAL";
  name: string;
  models: string[];
  aircraft: string;
  thrustRange: string;
  oems: string;
  summary: string;
  capabilities: string[];
  criticalComponents: string[];
  defaultZone: "fan" | "compressor" | "combustor" | "turbine" | "exhaust";
}

export interface InsightArticle {
  id: string;
  category: "PROJECT" | "NEWS" | "INSIGHT";
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  gradient: string;
  keyTakeaways: string[];
  body: string[];
}

export const SITE_INFO = {
  name: "GNAT Aviation",
  eyebrow: "Aviation Engineering Solutions",
  tagline: "Integrated Aviation Engineering & Technical Support Solutions",
  heroHeadline: "Simplifying Aviation. Delivering Solutions.",
  heroSubheadline: "Integrated Aviation Technical Solutions",
  heroSummary:
    "We bring together technical expertise, industry resources and practical solutions to simplify complex aviation challenges across aircraft, aero engines and asset lifecycles.",
  philosophy:
    "Simplifying Aviation Challenges, Through Expertise, Innovation and Collaboration",
  email: "info@gnataviation.com",
  emailHref: "mailto:info@gnataviation.com",
  ceo: "Niranjan Kumar",
  whoWeAreHeadline: "GNAT AVIATION: Simplifying Aviation. Delivering Solutions.",
  whoWeAreParagraphs: [
    "GNAT Aviation is an integrated aviation solutions provider, bringing together engineering expertise, operational experience and commercial capabilities to address the diverse and evolving needs of the global aviation industry.",
    "Founded in 2015 by experienced aviation professionals, engineers and pilots, GNAT Aviation is built on a strong foundation of technical knowledge and practical industry experience. Our multidisciplinary team brings together expertise in aircraft and aero engine maintenance, airline operations, asset management, aerospace engineering, manufacturing and aviation commerce.",
    "Our business portfolio encompasses aircraft and aero engine technical services, aircraft and engine acquisition and sales, parts trading, maintenance, repair and overhaul (MRO), aircraft refurbishment, asset recovery, tooling design and engineering project development.",
    "Through strategic acquisitions, industry partnerships and an expanding international network, GNAT Aviation connects customers with the technical capabilities and commercial resources required to address complex aviation challenges.",
    "With our roots in India and a global outlook, we are committed to delivering practical, reliable and commercially effective aviation solutions, with a focus on safety, quality, integrity and customer confidence.",
    "At GNAT Aviation, our purpose extends beyond providing individual services — we strive to simplify aviation complexities and enable our customers to move forward with confidence.",
  ],
  vision:
    "To become a globally trusted aviation technical services and engineering solutions partner, recognised for technical excellence, integrity and customer confidence.",
  mission:
    "To deliver reliable, technically sound and commercially effective aviation solutions through engineering expertise, disciplined project execution and strategic industry collaboration.",
  offices: {
    hyderabadHq: {
      title: "Hyderabad Operational HQ",
      badge: "India Headquarters",
      address:
        "Sy. No. 98, 8A (1/4), Mammidipally Special Economic Zone, GMR Aerospace & Industrial Park, near Rajiv Gandhi International Airport, Hyderabad 500108, Telangana, India",
      focus:
        "On-wing technical dispatch, aircraft & engine engineering, records audit & MRO coordination.",
    },
    hyderabadReg: {
      title: "Hyderabad Registered Office",
      badge: "Corporate Registry",
      address:
        "22-44/7/A/1, Jai Bhavani Nagar, Rallaguda, Shamshabad Mandal, Hyderabad 501218, Telangana, India",
      focus:
        "Corporate administration, statutory compliance & vendor coordination.",
    },
    dubai: {
      title: "Dubai Regional Desk",
      badge: "Middle East Hub",
      address:
        "Dubai Aviation & MRO Liaison Office, Dubai, United Arab Emirates",
      focus:
        "Middle East operator support, lessor liaison, asset management & AOG response.",
    },
    usa: {
      title: "USA Engineering Desk",
      badge: "North America",
      address:
        "Technical Engineering & FAA Repair Development Liaison, United States",
      focus:
        "FAA/DER repair engineering, material sourcing, parts trading & shop visit oversight.",
    },
  },
};

export const CAPABILITIES_CATALOG: CapabilityPillar[] = [
  {
    number: "01",
    id: "aircraft-technical-services",
    title: "Aircraft Technical Services",
    shortTitle: "Aircraft Technical Services",
    summary:
      "End-to-end aircraft pre-purchase inspections, physical condition audits, records due diligence, acceptance support, and refurbishment oversight.",
    image: "/images/aircraft-technical-ppi.jpg",
    imageAlt: "Licensed aviation engineers conducting an aircraft pre-purchase physical inspection inside a hangar",
    detailHref: "/services/lease-return/",
    capabilities: [
      "Aircraft pre-purchase inspections (PPI)",
      "Aircraft physical condition assessments",
      "Aircraft technical records review",
      "Aircraft technical due diligence",
      "Aircraft acceptance and delivery support",
      "Aircraft maintenance oversight",
      "Aircraft refurbishment and modification support",
      "Aircraft operational and technical support",
    ],
  },
  {
    number: "02",
    id: "aero-engine-technical-services",
    title: "Aero Engine Technical Services",
    shortTitle: "Aero Engine Technical Services",
    summary:
      "Borescope inspections, on-wing engineering, engine performance health evaluation, repair coordination, lifecycle management, and AOG support.",
    image: "/images/borescope-inspection.jpg",
    imageAlt: "Aero engine borescope inspection and shop technical review",
    detailHref: "/services/on-wing-aog/",
    capabilities: [
      "Engine technical condition assessments",
      "Borescope inspection support (BSI)",
      "Engine performance and health assessments",
      "On-wing technical support",
      "Engine troubleshooting support",
      "Engine maintenance scope evaluation",
      "Engine repair and overhaul coordination",
      "Engine lifecycle management",
      "Aircraft on Ground (AOG) technical support",
    ],
  },
  {
    number: "03",
    id: "aircraft-engine-parts-trading",
    title: "Aircraft & Engine Parts Trading",
    shortTitle: "Parts Trading",
    summary:
      "Global sourcing, trading, exchange, liquidation, and certified traceability assessment for serviceable aircraft and aero engine components.",
    image: "/images/aviation-parts-trading.jpg",
    imageAlt: "Certified aircraft and aero engine spare parts prepared on inspection trays",
    detailHref: "/parts-trading/",
    capabilities: [
      "Aircraft spare parts trading",
      "Aero engine parts and module trading",
      "Aircraft component procurement and supply",
      "New and Used Serviceable Material (USM) sourcing",
      "Rotable and consumable parts supply",
      "Life Limited Parts (LLP) sourcing",
      "Aircraft and engine component exchange solutions",
      "Surplus inventory acquisition and liquidation",
      "Aviation material remarketing",
      "AOG material sourcing and supply support",
      "Material certification and traceability assessment",
      "Global aviation supply chain coordination",
    ],
  },
  {
    number: "04",
    id: "aircraft-engine-asset-management",
    title: "Aircraft & Engine Asset Management",
    shortTitle: "Asset Management",
    summary:
      "Acquisition and sales facilitation, lease transitions, redelivery oversight, aircraft teardowns, component harvesting, and risk evaluation.",
    image: "/images/aircraft-teardown-project.jpg",
    imageAlt: "Commercial aircraft teardown and asset recovery inside MRO hangar",
    detailHref: "/services/asset-management/",
    capabilities: [
      "Aircraft and engine acquisition support",
      "Aircraft and engine sales facilitation",
      "Asset technical evaluation",
      "Asset lifecycle management",
      "Aircraft and engine lease transition support",
      "Lease return and redelivery management",
      "Remaining-life and residual-value assessments",
      "Aircraft and engine teardown management",
      "Asset recovery and component harvesting",
      "Aircraft and engine remarketing",
      "Technical and commercial risk assessment",
    ],
  },
  {
    number: "05",
    id: "mro-management-support",
    title: "MRO Management & Support",
    shortTitle: "MRO Management & Support",
    summary:
      "Shop visit management, MRO vendor qualification, repair scope optimisation, alternate approved repair solutions, and TAT/cost control.",
    image: "/images/mro-shop-surveillance.jpg",
    imageAlt: "Engineers inspecting an open turbine core on a steel overhaul stand inside an MRO shop",
    detailHref: "/services/lifecycle-repair/",
    capabilities: [
      "Aircraft and engine maintenance management",
      "Engine shop visit management",
      "MRO identification and vendor qualification",
      "Repair and overhaul management",
      "Component repair management",
      "Maintenance scope optimisation",
      "Evaluation of alternative approved repair solutions",
      "Technical surveillance and maintenance oversight",
      "Maintenance cost optimisation",
      "Turnaround time optimisation",
      "Maintenance documentation review",
    ],
  },
  {
    number: "06",
    id: "aviation-engineering-project-management",
    title: "Aviation Engineering & Project Management",
    shortTitle: "Engineering & Project Management",
    summary:
      "Feasibility evaluations, engineering planning, technical specifications, equipment procurement, regulatory coordination, and strategic execution.",
    image: "/images/engineering-project-management.jpg",
    imageAlt: "Aerospace engineers reviewing aircraft CAD drawings and technical project schedules overlooking a hangar",
    detailHref: "/projects/",
    capabilities: [
      "Aviation project feasibility assessments",
      "Technical and commercial project evaluations",
      "Engineering project planning",
      "Project execution and management support",
      "Engineering resource coordination",
      "Technical specification development",
      "Equipment identification and procurement support",
      "Vendor qualification and technical evaluation",
      "Aviation technology integration",
      "Regulatory and certification coordination",
      "Strategic aviation project development",
    ],
  },
  {
    number: "07",
    id: "business-general-aviation",
    title: "Business & General Aviation Solutions",
    shortTitle: "Business & General Aviation",
    summary:
      "Dedicated support for corporate aircraft acquisitions, technical management, interior/exterior refurbishment, and executive charter coordination.",
    image: "/images/charter-mro-hangar.jpg",
    imageAlt: "Corporate business jet inside modern maintenance hangar",
    detailHref: "/services/mro-charter/",
    capabilities: [
      "Corporate and executive aircraft acquisition support",
      "Business aircraft technical management support",
      "Aircraft interior refurbishment solutions",
      "Aircraft exterior refurbishment coordination",
      "Aircraft maintenance and operational support",
      "Executive charter coordination",
      "Aircraft ownership and lifecycle support",
      "Customised aviation solutions",
    ],
  },
  {
    number: "08",
    id: "aviation-capability-infrastructure",
    title: "Aviation Capability & Infrastructure Development",
    shortTitle: "Capability & Infrastructure",
    summary:
      "Turnkey aircraft & aero engine MRO facility development, test cell planning, training infrastructure, and regulatory approval readiness.",
    image: "/images/infrastructure-development.jpg",
    imageAlt: "Expansive MRO hangar and acoustic test-cell aviation infrastructure facility",
    capabilities: [
      "Aircraft MRO facility development",
      "Aero engine MRO facility development",
      "Engine test facility development",
      "Aviation tooling and equipment planning",
      "Maintenance capability development",
      "Aviation training infrastructure development",
      "Flight simulation facility development",
      "Aircraft design and manufacturing project support",
      "Aviation organisational development",
      "Regulatory approval readiness and certification support",
    ],
  },
  {
    number: "09",
    id: "tool-design-manufacturing",
    title: "Tool Design & Manufacturing",
    shortTitle: "Tool Design & Manufacturing",
    summary:
      "Customised jigs, fixtures, special-purpose tooling, precision machining, assembly/disassembly tools, and Ground Support Equipment (GSE).",
    image: "/images/precision-tooling-gse.jpg",
    imageAlt: "Precision CNC-machined aerospace tooling fixtures and GSE stand",
    introParagraphs: [
      "GNAT Aviation provides customised tool design and manufacturing solutions catering to aerospace, defence and aviation MRO requirements. Our solutions encompass jigs, fixtures, special-purpose tools, assembly and disassembly tooling, inspection fixtures, and ground support equipment.",
      "From concept development and detailed engineering to precision manufacturing and functional validation, we focus on delivering reliable, efficient and application-specific tooling solutions that enhance operational productivity, safety and quality.",
    ],
    capabilities: [
      "CAD Support – 2D Drafting, 3D Modelling & Engineering Drawings",
      "Tool Design & Development",
      "Jigs & Fixtures Design and Manufacturing",
      "Special-Purpose Tooling",
      "Precision Machining & Manufacturing",
      "Aircraft & Aeroengine MRO Tooling",
      "Assembly & Disassembly Tooling",
      "Ground Support Equipment (GSE)",
      "Lifting, Handling & Transportation Equipment",
      "Inspection & Testing Fixtures",
      "Reverse Engineering & Design Optimisation",
      "Tool Validation, Refurbishment & Modification",
    ],
  },
  {
    number: "10",
    id: "other-services",
    title: "Other Services",
    shortTitle: "Other Services",
    summary:
      "Bespoke advisory, custom technical consulting, and specialized aviation support tailored to unique fleet and regulatory mandates.",
    image: "/images/bespoke-aviation-advisory.jpg",
    imageAlt: "Senior aviation engineering consultants walking a commercial aircraft ramp for fleet advisory",
    detailHref: "/contact/?service=Other+Services",
    capabilities: [
      "Custom aviation technical & commercial advisory",
      "Ad-hoc regulatory, records & engineering audits",
      "Tailored fleet transition & special-mission logistics",
    ],
  },
];

export const PREVIOUS_PROJECTS: PreviousProject[] = [
  {
    no: 1,
    projectType: "Aircraft pre-purchase inspections",
    description:
      "Pre-purchase inspection projects covering Boeing 737-800, Cessna 152/172 and Citation 550 aircraft.",
    category: "Aircraft",
    image: "/images/charter-mro-hangar.jpg",
  },
  {
    no: 2,
    projectType: "Aircraft acquisition & teardown",
    description:
      "Aircraft purchase and teardown projects involving Boeing 747-400, Boeing 737-300 and ATR 72 aircraft.",
    category: "Aircraft",
    image: "/images/aircraft-teardown-project.jpg",
  },
  {
    no: 3,
    projectType: "Aircraft & engine parts trading",
    description:
      "Parts trading assignments associated with ATR 72-500 and Boeing 747-400 aircraft.",
    category: "Parts & MRO",
    image: "/images/aviation-parts-trading.jpg",
  },
  {
    no: 4,
    projectType: "Engine MRO establishment",
    description:
      "CFM56-series engine MRO establishment project for Global Engine Maintenance.",
    category: "Parts & MRO",
    image: "/images/precision-tooling-gse.jpg",
  },
  {
    no: 5,
    projectType: "Engine overhaul",
    description:
      "Overhaul-related assignments covering CF6-80C2, PW206, PT6 and PW127 engines.",
    category: "Aero Engines",
    image: "/images/borescope-engineer.jpg",
  },
  {
    no: 6,
    projectType: "Engine repair & exchange",
    description:
      "Repair and exchange assignments involving PW206, PW207C and JT8D engines.",
    category: "Aero Engines",
    image: "/images/aviation-parts-trading.jpg",
  },
  {
    no: 7,
    projectType: "Engine borescope inspections",
    description:
      "Borescope inspection assignments covering Airbus A319/A320, CRJ200 and helicopter engine platforms.",
    category: "Aero Engines",
    image: "/images/borescope-inspection.jpg",
  },
  {
    no: 8,
    projectType: "Engine performance & technical reviews",
    description:
      "Engine performance, maintenance and repair reviews across commercial, business and rotary-wing aviation.",
    category: "Aero Engines",
    image: "/images/engine-cutaway-3d.jpg",
  },
  {
    no: 9,
    projectType: "Engine maintenance planning",
    description:
      "PT6A engine maintenance planning review for Trans Maldivian Airways.",
    category: "Aero Engines",
    image: "/images/charter-mro-hangar.jpg",
  },
  {
    no: 10,
    projectType: "Aircraft major maintenance",
    description:
      "Pre-buy inspection and major maintenance assignment involving three Cessna 152 aircraft.",
    category: "Cabin & Maintenance",
    image: "/images/hero-aviation-bg.jpg",
  },
  {
    no: 11,
    projectType: "Aircraft cabin refurbishment",
    description:
      "Cabin side panel refurbishment and overhead panel lettering for Indian Air Force Boeing 737-200 aircraft.",
    category: "Cabin & Maintenance",
    image: "/images/aircraft-teardown-project.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "teardown-hangar",
    category: "Aircraft Teardown",
    title: "Commercial Airframe Teardown & Harvesting",
    caption:
      "Structured aircraft disassembly, structural recovery, and tagged rotable component harvesting in hangar.",
    image: "/images/aircraft-teardown-project.jpg",
  },
  {
    id: "parts-inventory",
    category: "Aircraft & Engine Parts",
    title: "Certified Aircraft & Engine Parts Trading",
    caption:
      "Serviceable aircraft & aero engine modules, hydraulic actuators, and avionics LRUs staged with full release traceability.",
    image: "/images/aviation-parts-trading.jpg",
  },
  {
    id: "borescope-field",
    category: "Engine Borescope",
    title: "On-Wing Video Borescope Inspection (BSI)",
    caption:
      "High-definition compressor, combustor, and hot-section turbine borescope diagnostics for commercial and regional fleets.",
    image: "/images/borescope-inspection.jpg",
  },
  {
    id: "borescope-surveillance",
    category: "Engine Borescope",
    title: "Field Borescope & Health Assessment",
    caption:
      "On-site engineering review of gas-path serviceability limits and maintenance planning compliance.",
    image: "/images/borescope-engineer.jpg",
  },
  {
    id: "mro-hangar",
    category: "MRO & Tooling",
    title: "Aircraft MRO & Pre-Purchase Hangar Support",
    caption:
      "Pre-buy physical inspections, maintenance surveillance, and lease transition oversight across commercial and business fleets.",
    image: "/images/charter-mro-hangar.jpg",
  },
  {
    id: "tooling-gse",
    category: "MRO & Tooling",
    title: "Custom Tool Design & Precision GSE",
    caption:
      "CNC-machined aerospace jigs, calibration fixtures, and engine transport stands engineered for MRO and defence facilities.",
    image: "/images/precision-tooling-gse.jpg",
  },
  {
    id: "airframe-check",
    category: "MRO & Tooling",
    title: "Major Maintenance & Line Station Support",
    caption:
      "Scheduled check oversight and operational technical support from Hyderabad HQ and global partner facilities.",
    image: "/images/hero-aviation-bg.jpg",
  },
  {
    id: "module-architecture",
    category: "Aircraft & Engine Parts",
    title: "Propulsion Module & Rotor Assembly Verification",
    caption:
      "Life-limited part (LLP) audit, airfoil repair-versus-replace assessment, and module exchange coordination.",
    image: "/images/fan-blades.jpg",
  },
];

export const HERO_METRICS = [
  {
    value: "74%",
    numericTarget: 74,
    suffix: "%",
    label: "Of India's fleet is leased",
    detail:
      "High lease penetration requires disciplined redelivery & technical oversight.",
  },
  {
    value: "$5.7B",
    numericTarget: 5.7,
    prefix: "$",
    suffix: "B",
    decimals: 1,
    label: "India MRO demand by 2030",
    detail:
      "Rapid fleet expansion driving localized engine shop & consultancy demand.",
  },
  {
    value: "30 to 40%",
    numericTarget: 40,
    prefix: "30 to ",
    suffix: "%",
    label: "Savings with PMA/DER parts",
    detail:
      "Certified repair-versus-replace strategies lower shop visit spend.",
  },
  {
    value: "24/7",
    numericTarget: 24,
    suffix: "/7",
    label: "AOG assistance",
    detail:
      "Rapid borescope, troubleshooting & engine transition support across hubs.",
  },
];

export const SERVICES: ServiceDetail[] = [
  {
    id: "on-wing-aog",
    slug: "on-wing-aog",
    href: "/services/on-wing-aog/",
    title: "On-wing and AOG services",
    shortTitle: "On-wing and AOG",
    category: "LINE & FIELD OPERATIONS",
    image: "/images/onwing-borescope-3d.jpg",
    imageAlt: "3D aerospace view of wing-mounted turbofan engine borescope inspection",
    summary:
      "Borescope inspections, on-wing repairs, LRU troubleshooting and engine removal and replacement support.",
    description:
      "When an aircraft is grounded or approaching a scheduled check, every hour counts. Our field engineers mobilize rapidly across Indian, Middle Eastern, and international stations to diagnose engine anomalies, perform high-definition video borescope inspections (BSI), execute approved on-wing repairs, and supervise QEC builds and engine removal/installation events.",
    highlights: [
      "24/7 AOG rapid mobilization from Hyderabad, Dubai & the USA",
      "Full-engine video borescope inspections (LPC, HPC, Combustor, HPT, LPT)",
      "On-wing blade blending, seal replacement & LRU fault isolation",
      "Engine removal, QEC configuration & installation oversight",
    ],
    deliverables: [
      "Same-day borescope photo/video report with AMM defect limits assessment",
      "AOG root-cause troubleshooting log & return-to-service recommendation",
      "Pre-borescope and post-event preservation verification",
    ],
    metrics: [
      { label: "Dispatch Readiness", value: "24/7/365" },
      { label: "Regional Response", value: "< 48 hrs" },
      { label: "BSI Coverage", value: "All Stages" },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Immediate Triage & Mobilization",
        detail:
          "24/7 hotline dispatch assigns a type-rated field specialist with calibrated video borescope equipment.",
      },
      {
        step: "02",
        title: "Full-Stage Borescope & Fault Isolation",
        detail:
          "Detailed imaging across fan, compressor, combustor, and turbine stages mapped directly to AMM serviceability limits.",
      },
      {
        step: "03",
        title: "On-Wing Rectification or Removal",
        detail:
          "Execution of approved on-wing blending, LRU swaps, or full QEC engine change oversight to return aircraft to service.",
      },
    ],
  },
  {
    id: "asset-management",
    slug: "asset-management",
    href: "/services/asset-management/",
    title: "Asset management and engine health monitoring",
    shortTitle: "Asset management",
    category: "LIFECYCLE & DATA INTELLIGENCE",
    image: "/images/engine-cutaway-3d.jpg",
    imageAlt: "3D cutaway view of high-bypass turbofan internal modules",
    summary:
      "Records digitization, shop visit cost forecasting, LLP life tracking and compliance audits.",
    description:
      "Protecting high-value engine assets requires complete visibility into operational trends, life-limited part (LLP) stacks, and regulatory status. We digitize legacy paper binders into indexed back-to-birth packages, track EGT margin and ECM parameters, and model multi-year shop visit budgets for airlines and lessors.",
    highlights: [
      "Engine Condition Monitoring (ECM) & EGT margin trend analysis",
      "Complete back-to-birth LLP traceability & cycle-limit optimization",
      "Digital records vaulting, gap resolution & AD/SB compliance audits",
      "Multi-year shop visit cost forecasting & maintenance reserve modeling",
    ],
    deliverables: [
      "Audited LLP status sheet & mini-pack / dirty-fingerprints verification",
      "Shop visit forecast & EGT deterioration projection report",
      "FAA / EASA / DGCA AD & SB compliance matrix",
    ],
    metrics: [
      { label: "Traceability", value: "Back-to-Birth" },
      { label: "Compliance Scope", value: "FAA / EASA / DGCA" },
      { label: "Data Audit", value: "100% Digital" },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Records Ingestion & Digitization",
        detail:
          "Convert historical binders, FAA 8130-3 / EASA Form 1 tags, and operator logs into a structured digital vault.",
      },
      {
        step: "02",
        title: "LLP & AD/SB Traceability Audit",
        detail:
          "Reconcile serial-level cycle consumption back to OEM birth and flag open Airworthiness Directives or Service Bulletins.",
      },
      {
        step: "03",
        title: "ECM & Budget Forecasting",
        detail:
          "Monitor on-wing EGT margin and N1/N2 vibration trends to time removals accurately and build multi-year reserve forecasts.",
      },
    ],
  },
  {
    id: "lease-return",
    slug: "lease-return",
    href: "/services/lease-return/",
    title: "Lease return and engine trading",
    shortTitle: "Lease return",
    category: "TRANSITIONS & VALUATION",
    image: "/images/lease-redelivery-3d.jpg",
    imageAlt: "Commercial turbofan engine mounted on transport stand ready for redelivery",
    summary:
      "Lessor liaison, redelivery oversight, pre-purchase inspections and life-remaining valuation.",
    description:
      "With 74% of India's commercial fleet leased, smooth engine redelivery determines whether an operator avoids costly lease-end penalties. GNAT Aviation represents airlines, lessors, and financial buyers through pre-redelivery planning, technical lessor negotiation, physical/records verification, pre-purchase inspections (PPI), and green-time life-remaining valuations.",
    highlights: [
      "End-of-lease technical liaison & redelivery condition negotiation",
      "Pre-purchase inspection (PPI) physical & records due diligence",
      "Green-time engine & module life-remaining valuation",
      "End-of-lease shop visit scope alignment & ferry/stand logistics",
    ],
    deliverables: [
      "Redelivery compliance checklist & discrepancy mitigation plan",
      "Technical acceptance / handover sign-off dossier",
      "Half-life vs. full-life valuation & stub-life optimization brief",
    ],
    metrics: [
      { label: "India Leased Fleet", value: "74%" },
      { label: "Redelivery Protocol", value: "4 Pillars" },
      { label: "TAT Focus", value: "Zero Surprise" },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "T-120 Days Pre-Redelivery Baseline",
        detail:
          "Review lease return conditions, perform preliminary BSI, and identify records discrepancies well ahead of aircraft grounding.",
      },
      {
        step: "02",
        title: "Lessor Liaison & Workscope Alignment",
        detail:
          "Represent operator or lessor interests during workscope negotiations to prevent unnecessary teardown costs.",
      },
      {
        step: "03",
        title: "Physical Handover & Technical Acceptance",
        detail:
          "Oversee preservation, stand/shipping readiness, discrepancy closure, and final handover sign-off.",
      },
    ],
  },
  {
    id: "lifecycle-repair",
    slug: "lifecycle-repair",
    href: "/services/lifecycle-repair/",
    title: "Material, repair strategy and lifecycle management",
    shortTitle: "Lifecycle management",
    category: "REPAIR ENGINEERING & COST CONTROL",
    image: "/images/turbine-blade-3d.jpg",
    imageAlt: "Precision single-crystal turbine blades and rotor assembly",
    summary:
      "Repair versus replace studies, PMA/DER evaluation, TAT monitoring and invoice auditing.",
    description:
      "Uncontrolled shop visits and automatic OEM part replacement erode fleet economics. Our engineering teams in India and the United States evaluate DER repairs and FAA-PMA alternatives across fan blades, compressors, combustors, turbines, and fuel nozzles—delivering 30 to 40% material savings while preserving full regulatory airworthiness and shop turnaround discipline.",
    highlights: [
      "Repair-versus-replace engineering & scrap-rate reduction studies",
      "FAA-PMA & DER repair development evaluation across hot/cold sections",
      "Independent MRO work-scope scrubbing, gate tracking & TAT control",
      "Line-by-line final shop visit invoice auditing & warranty recovery",
    ],
    deliverables: [
      "Customized Engine Work-Scope Optimization Brief",
      "PMA/DER eligibility & lessor-approval compatibility matrix",
      "Final shop visit invoice audit & cost-avoidance summary",
    ],
    metrics: [
      { label: "Target Part Savings", value: "30 to 40%" },
      { label: "Repair Standards", value: "FAA / EASA" },
      { label: "Billing Review", value: "Line-by-Line" },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Workscope Scrub & Induction Planning",
        detail:
          "Challenge baseline MRO workscopes against operational data to tailor module-level intervention precisely.",
      },
      {
        step: "02",
        title: "PMA/DER & USM Material Engineering",
        detail:
          "Substitute high-scrap new OEM replacements with approved DER repair schemes and certified serviceable material.",
      },
      {
        step: "03",
        title: "Gate Surveillance & Final Invoice Audit",
        detail:
          "Monitor shop turnaround gates weekly and audit every labor hour, sub-tier charge, and material markup before payment.",
      },
    ],
  },
  {
    id: "mro-charter",
    slug: "mro-charter",
    href: "/services/mro-charter/",
    title: "MRO partner coordination and executive charter support",
    shortTitle: "MRO & Charter",
    category: "GLOBAL NETWORK & AVIATION SOLUTIONS",
    image: "/images/charter-mro-hangar.jpg",
    imageAlt: "Commercial narrowbody and executive jet in sunlit MRO hangar",
    summary:
      "Global MRO slot coordination, European & Asian shop liaison, plus bespoke private jet and helicopter charter logistics.",
    description:
      "Beyond engine asset engineering, GNAT Aviation connects airlines, parts suppliers, and certified engine MRO facilities across India, Europe, and North America for slot placement and technology upgrade programs. For corporate and executive aviation clients, our charter desk also coordinates private jet, helicopter, and bespoke aviation travel solutions.",
    highlights: [
      "Certified MRO slot sourcing across India, Europe & Middle East",
      "On-site shop representative surveillance & gate-review attendance",
      "Teardown oversight & serviceable material (USM) harvest management",
      "Executive jet, helicopter & special-mission air charter coordination",
    ],
    deliverables: [
      "MRO capability & slot turnaround benchmark report",
      "Weekly shop floor progress & critical-path escalation tracker",
      "Turnkey corporate charter flight itinerary & ground handling plan",
    ],
    metrics: [
      { label: "Global Hubs", value: "4 Countries" },
      { label: "MRO Network", value: "India / EU / US" },
      { label: "Charter Desk", value: "Bespoke 24/7" },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Global MRO Slot & Capability Matching",
        detail:
          "Source verified test-cell and overhaul slots across partner shops in Europe, the Middle East, Asia, and North America.",
      },
      {
        step: "02",
        title: "On-Site Representation & Teardown",
        detail:
          "Deploy shop representatives for critical module builds, QEC conversions, and high-yield USM teardowns.",
      },
      {
        step: "03",
        title: "Executive Charter & Mission Logistics",
        detail:
          "Arrange vetted private jets, helicopters, and ground handling for corporate leadership and specialized aviation operations.",
      },
    ],
  },
];

export const ENGINE_FAMILIES: EngineFamily[] = [
  {
    id: "narrowbody",
    segment: "NARROWBODY",
    name: "CFM56, LEAP, V2500",
    models: ["CFM56-5B / -7B", "CFM LEAP-1A / -1B", "IAE V2500-A5"],
    aircraft: "Airbus A320ceo / A320neo & Boeing 737NG / 737 MAX families",
    thrustRange: "22,000 – 33,000 lbf",
    oems: "CFM International (GE / Safran) & International Aero Engines",
    summary:
      "High-utilization single-aisle powerplants powering the majority of India's commercial domestic and regional international fleets. Full lifecycle support from on-wing BSI to redelivery and PMA/DER shop visit optimization.",
    capabilities: [
      "High-frequency borescope inspections & on-wing hot-section monitoring",
      "LEAP & V2500 shop visit workscope optimization & lease-end planning",
      "CFM56 green-time trading, module swap & USM/DER cost reduction",
    ],
    criticalComponents: [
      "Composite & titanium fan blades",
      "HPC airfoils & bleed valves",
      "TAPS / annular combustors & fuel nozzles",
      "HPT Stage 1 & 2 blades & shrouds",
    ],
    defaultZone: "fan",
  },
  {
    id: "widebody",
    segment: "WIDEBODY",
    name: "GE90, GEnx, Trent 700/900, CF6",
    models: [
      "GE90-115B / -94B",
      "GEnx-1B / -2B",
      "Trent 700 / 900",
      "GE CF6-80C2",
    ],
    aircraft:
      "Boeing 777, Boeing 787 Dreamliner, Airbus A330 & A380 families",
    thrustRange: "60,000 – 115,000+ lbf",
    oems: "GE Aerospace & Rolls-Royce",
    summary:
      "Long-haul high-bypass twin- and quad-aisle engines where single shop visits exceed multi-million-dollar thresholds. We protect asset value through rigorous workscope audits, LLP stacking, and lessor liaison.",
    capabilities: [
      "Multi-million-dollar shop visit scope validation & invoice auditing",
      "ETOPS reliability trend monitoring & EGT margin preservation",
      "Widebody lease transition records verification & borescope audits",
    ],
    criticalComponents: [
      "Composite wide-chord fan blades & containment cases",
      "High-pressure turbine disks & single-crystal blades",
      "FADEC & fuel metering units",
      "Core compressor modules & exhaust cones",
    ],
    defaultZone: "turbine",
  },
  {
    id: "regional-business",
    segment: "SMALL AND REGIONAL",
    name: "PW100, CFE738, PT6",
    models: ["P&WC PW127M / PW150A", "CFE738-1-1B", "P&WC PT6A / PT6T"],
    aircraft:
      "ATR 42/72, Bombardier CRJ, Dash 8, Falcon 2000 & General Aviation",
    thrustRange: "500 – 5,000+ shp / 5,900 lbf",
    oems: "Pratt & Whitney Canada & CFE Company (GE / Honeywell)",
    summary:
      "Regional turboprops and business aviation powerplants connecting tier-2/tier-3 Indian airports and corporate flight departments. Dedicated hot-section inspection (HSI), overhaul oversight, and repair development.",
    capabilities: [
      "Hot Section Inspection (HSI) & power-section borescope oversight",
      "Propeller reduction gearbox (RGB) & turbomachinery monitoring",
      "Corporate aircraft pre-buy engine evaluation & charter readiness",
    ],
    criticalComponents: [
      "Centrifugal & axial compressor impellers",
      "Reverse-flow combustor liners & fuel manifolds",
      "Power turbine rotors & reduction gearboxes",
      "PT6 gas generator & power section modules",
    ],
    defaultZone: "combustor",
  },
];

export const WHY_GNAT = [
  {
    number: "01",
    title: "Local expertise",
    description:
      "Responsive technical support from engineers based in Hyderabad, backed by hubs in Dubai and the USA.",
    metric: "< 48 Hr Regional Mobilization",
  },
  {
    number: "02",
    title: "Lessor-focused oversight",
    description:
      "Technical liaison that protects asset value, lease return conditions, and maintenance reserves through every lease event.",
    metric: "74% Leased Fleet Alignment",
  },
  {
    number: "03",
    title: "Cost savings by design",
    description:
      "Work-scope strategy, PMA/DER material planning, and line-by-line invoice auditing that lower shop visit spend by 30–40%.",
    metric: "30–40% Material Reduction",
  },
  {
    number: "04",
    title: "Complete traceability",
    description:
      "Back-to-birth LLP records digitization and full FAA, EASA, and DGCA AD/SB compliance verification.",
    metric: "100% Back-to-Birth Audit",
  },
];

export const LEASE_RETURN_PILLARS = [
  {
    step: "STEP 1",
    title: "Physical status",
    summary: "BSI and visual verification.",
    tag: "Asset assurance",
    detail:
      "Full video borescope across cold and hot sections, external QEC inspection, oil/chip detector checks, and MPA run verification.",
  },
  {
    step: "STEP 2",
    title: "Record integrity",
    summary: "Back-to-birth LLP and AD traceability.",
    tag: "Compliance verification",
    detail:
      "Audit of historical shop visit release tags (FAA 8130-3 / EASA Form 1), dirty-fingerprint LLP traces, and current AD/SB status.",
  },
  {
    step: "STEP 3",
    title: "Work scope",
    summary: "Technical liaison with lessors.",
    tag: "Cost mitigation",
    detail:
      "Negotiate mutually agreed redelivery workscopes, align PMA/DER utilization, and prevent unnecessary module teardowns.",
  },
  {
    step: "STEP 4",
    title: "Redelivery",
    summary: "Physical handover oversight.",
    tag: "TAT efficiency",
    detail:
      "Preservation checks, engine stand/shipping certification, discrepancy closure, and clean technical acceptance sign-off.",
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: "cfm56-redelivery-case-study",
    category: "PROJECT",
    date: "November 2026",
    readTime: "4 min read",
    title:
      "CFM56-5B End-of-Lease Redelivery & Workscope Optimization in Hyderabad",
    excerpt:
      "How structured pre-redelivery borescope audits and back-to-birth LLP reconciliation eliminated 18 days of transition delay for an Indian narrowbody operator.",
    image: "/images/borescope-engineer.jpg",
    gradient: "linear-gradient(135deg,#0B2545,#1F5FAD)",
    keyTakeaways: [
      "Completed dual-engine video BSI and dirty-fingerprint LLP verification 90 days ahead of lease expiry.",
      "Resolved 14 historical 8130-3 / EASA Form 1 trace gaps prior to lessor technical audit.",
      "Reduced estimated redelivery shop-visit contingency by 34% via targeted HPC & HPT blend limits.",
    ],
    body: [
      "Lease transitions in India's high-utilization A320 fleet routinely face schedule slips when engine records or borescope findings surface late in the redelivery window. For this engagement at Rajiv Gandhi International Airport, GNAT Aviation embedded a dedicated engine transition team 90 days before lease expiration.",
      "Our engineers performed full video borescope inspections alongside a complete digital reconstruction of life-limited part (LLP) back-to-birth history. Early gap identification allowed us to procure certified release documentation from prior European MRO events well ahead of physical handover.",
      "By presenting an unambiguous technical baseline to the lessor's representative, the operator avoided an unscheduled hot-section teardown and completed physical redelivery ahead of contractual deadline.",
    ],
  },
  {
    id: "india-mro-growth-2030",
    category: "NEWS",
    date: "October 2026",
    readTime: "5 min read",
    title:
      "Positioning at GMR Aerospace & Industrial Park for India's $5.7B MRO Decade",
    excerpt:
      "With 74% of India's commercial fleet under operating leases, localized engine consultancy and rapid AOG dispatch are reshaping turnaround economics.",
    image: "/images/charter-mro-hangar.jpg",
    gradient: "linear-gradient(135deg,#12386B,#2B6CB0)",
    keyTakeaways: [
      "India's MRO demand is projected to reach $5.7 billion by 2030 across narrowbody, widebody, and regional fleets.",
      "Operating from Mammidipally SEZ places GNAT engineers minutes from RGIA aircraft stands and cargo gateways.",
      "Cross-border coordination with Dubai and USA desks enables rapid regional mobilization.",
    ],
    body: [
      "Industry analyses from The Hindu BusinessLine, Alton Aviation Consultancy, and Crisil Ratings underscore a structural shift in South Asian aviation: rapid fleet induction combined with heavy reliance on global leasing structures.",
      "Historically, Indian carriers had to fly foreign technical consultants in for routine pre-purchase inspections, borescopes, and lease return oversight—adding travel lead time and currency cost. GNAT Aviation bridges that gap locally from Hyderabad's Mammidipally SEZ.",
      "Coupled with our international engineering presence in Dubai and the USA, our team delivers real-time shop floor surveillance globally while providing on-the-ground responsiveness at India's busiest aviation hubs.",
    ],
  },
  {
    id: "pma-der-repair-strategy",
    category: "INSIGHT",
    date: "September 2026",
    readTime: "6 min read",
    title:
      "Achieving 30–40% Shop Visit Material Savings via FAA-PMA & DER Repair Engineering",
    excerpt:
      "A technical framework for evaluating repair-versus-replace decisions on airfoils, combustors, and fuel nozzles without compromising lease return compliance.",
    image: "/images/turbine-blade-3d.jpg",
    gradient: "linear-gradient(135deg,#163A6B,#0B2545)",
    keyTakeaways: [
      "Material typically represents 60–70% of a mature commercial aero engine shop visit invoice.",
      "Strategic DER repairs on high-scrap airfoils, fan blades, and combustors yield 30–40% savings over new OEM parts.",
      "Always verify lease agreement PMA/DER exclusions early so cost savings never create redelivery friction.",
    ],
    body: [
      "As CFM56 and V2500 fleets mature alongside growing LEAP and GEnx inductions, controlling shop visit cost requires disciplined engineering before the engine ever enters the test cell.",
      "GNAT Aviation's India and US repair-development engineers review every high-value scrap item on the MRO preliminary findings list. Where FAA-PMA or DER repair schemes are structurally and regulatorily sound, we model lifecycle ROI and confirm lease compatibility.",
      "Combined with line-by-line shop visit invoice auditing, operators regularly capture 30 to 40% reductions in non-LLP material expenditure while maintaining full FAA/EASA airworthiness.",
    ],
  },
];

export type AssociationSector =
  | "Airlines"
  | "Lessors & Capital"
  | "MRO & Technical"
  | "Defense & Business Aviation";

export interface IndustryAssociation {
  no: number;
  organisation: string;
  nature: string;
  sector: AssociationSector;
  initials: string;
  logo?: string;
}

export const GNAT_ASSOCIATIONS: IndustryAssociation[] = [
  {
    no: 1,
    organisation: "AIESL",
    nature: "Engine repair and cabin refurbishment",
    sector: "MRO & Technical",
    initials: "AIESL",
    logo: "/images/clients/aiesl.jpg",
  },
  {
    no: 2,
    organisation: "Air Cargo Global",
    nature: "Engine repair review",
    sector: "Airlines",
    initials: "ACG",
    logo: "/images/clients/air-cargo-global.png",
  },
  {
    no: 3,
    organisation: "Air India",
    nature: "Borescope inspection, aircraft acquisition and teardown",
    sector: "Airlines",
    initials: "AI",
    logo: "/images/clients/air-india.png",
  },
  {
    no: 4,
    organisation: "Aircastle",
    nature: "Engine borescope inspection",
    sector: "Lessors & Capital",
    initials: "AC",
    logo: "/images/clients/aircastle.svg",
  },
  {
    no: 5,
    organisation: "Alterna Capital Partners",
    nature: "Aircraft pre-purchase inspection",
    sector: "Lessors & Capital",
    initials: "ACP",
    logo: "/images/clients/alterna-capital.png",
  },
  {
    no: 6,
    organisation: "Belagavi Aviation",
    nature: "Aircraft pre-purchase inspection and major maintenance",
    sector: "Defense & Business Aviation",
    initials: "BA",
  },
  {
    no: 7,
    organisation: "Carlyle Aviation Partners*",
    nature: "Engine borescope inspection",
    sector: "Lessors & Capital",
    initials: "CAP",
    logo: "/images/clients/carlyle-aviation.png",
  },
  {
    no: 8,
    organisation: "Global Engine Maintenance",
    nature: "Engine MRO establishment",
    sector: "MRO & Technical",
    initials: "GEM",
    logo: "/images/clients/global-engine-maintenance.png",
  },
  {
    no: 9,
    organisation: "GMR",
    nature: "Engine borescope inspection",
    sector: "MRO & Technical",
    initials: "GMR",
    logo: "/images/clients/gmr.png",
  },
  {
    no: 10,
    organisation: "Heritage Aviation",
    nature: "Borescope inspection and performance review",
    sector: "Defense & Business Aviation",
    initials: "HA",
    logo: "/images/clients/heritage-aviation.png",
  },
  {
    no: 11,
    organisation: "HondaJet",
    nature: "Engine performance review",
    sector: "Defense & Business Aviation",
    initials: "HJ",
    logo: "/images/clients/hondajet.png",
  },
  {
    no: 12,
    organisation: "Indiabulls",
    nature: "Engine overhaul",
    sector: "Defense & Business Aviation",
    initials: "IB",
    logo: "/images/clients/indiabulls.png",
  },
  {
    no: 13,
    organisation: "Indian Air Force",
    nature: "Engine repair and aircraft cabin refurbishment",
    sector: "Defense & Business Aviation",
    initials: "IAF",
    logo: "/images/clients/indian-air-force.png",
  },
  {
    no: 14,
    organisation: "IndiGo",
    nature: "Engine borescope inspection and performance review",
    sector: "Airlines",
    initials: "6E",
    logo: "/images/clients/indigo.png",
  },
  {
    no: 15,
    organisation: "Investec",
    nature: "Engine overhaul and aircraft teardown",
    sector: "Lessors & Capital",
    initials: "INV",
    logo: "/images/clients/investec.png",
  },
  {
    no: 16,
    organisation: "Jaypee Group",
    nature: "Engine exchange and overhaul",
    sector: "Defense & Business Aviation",
    initials: "JP",
    logo: "/images/clients/jaypee-group.png",
  },
  {
    no: 17,
    organisation: "Jet Airways",
    nature: "Engine overhaul and aircraft teardown",
    sector: "Airlines",
    initials: "9W",
    logo: "/images/clients/jet-airways.png",
  },
  {
    no: 18,
    organisation: "Jetserve",
    nature: "Engine overhaul",
    sector: "MRO & Technical",
    initials: "JSA",
    logo: "/images/clients/jetserve.webp",
  },
  {
    no: 19,
    organisation: "Jordan Airmotive",
    nature: "Engine overhaul",
    sector: "MRO & Technical",
    initials: "JALCo",
    logo: "/images/clients/jordan-airmotive.png",
  },
  {
    no: 20,
    organisation: "LMCS",
    nature: "Engine maintenance, repair and performance review",
    sector: "MRO & Technical",
    initials: "LMCS",
  },
  {
    no: 21,
    organisation: "MAB Aviation",
    nature: "Aircraft pre-purchase inspection",
    sector: "Defense & Business Aviation",
    initials: "MAB",
    logo: "/images/clients/mab-aviation.svg",
  },
  {
    no: 22,
    organisation: "OSS",
    nature: "Engine repair, exchange and overhaul",
    sector: "MRO & Technical",
    initials: "OSS",
    logo: "/images/clients/oss.png",
  },
  {
    no: 23,
    organisation: "Saurya Airlines",
    nature: "Engine borescope inspection",
    sector: "Airlines",
    initials: "SA",
    logo: "/images/clients/saurya-airlines.png",
  },
  {
    no: 24,
    organisation: "SpiceJet",
    nature: "Aircraft pre-purchase inspection",
    sector: "Airlines",
    initials: "SG",
    logo: "/images/clients/spicejet.png",
  },
  {
    no: 25,
    organisation: "Trans Maldivian Airways",
    nature: "Engine maintenance planning review",
    sector: "Airlines",
    initials: "TMA",
    logo: "/images/clients/trans-maldivian.jpg",
  },
  {
    no: 26,
    organisation: "Viking",
    nature: "Engine review",
    sector: "MRO & Technical",
    initials: "VK",
    logo: "/images/clients/viking.png",
  },
  {
    no: 27,
    organisation: "Viman Aviation",
    nature: "Aircraft teardown",
    sector: "Lessors & Capital",
    initials: "VA",
    logo: "/images/clients/viman-aviation.png",
  },
  {
    no: 28,
    organisation: "Vistara",
    nature: "Engine borescope inspection",
    sector: "Airlines",
    initials: "UK",
    logo: "/images/clients/vistara.png",
  },
  {
    no: 29,
    organisation: "VKN Aviation",
    nature: "Aircraft pre-purchase inspection",
    sector: "Defense & Business Aviation",
    initials: "VKN",
    logo: "/images/clients/vkn-aviation.png",
  },
  {
    no: 30,
    organisation: "Wiz Aviation",
    nature: "Engine performance review",
    sector: "Defense & Business Aviation",
    initials: "WIZ",
    logo: "/images/clients/wiz-aviation.png",
  },
];

export const GRETEL_ASSOCIATIONS: Omit<IndustryAssociation, "sector">[] = [
  {
    no: 1,
    organisation: "Carlyle Aviation Partners",
    nature: "Aircraft maintenance monitoring for redelivery",
    initials: "CAP",
    logo: "/images/clients/carlyle-aviation.png",
  },
  {
    no: 2,
    organisation: "Toptech Aviation",
    nature: "Aircraft maintenance monitoring for redelivery",
    initials: "TTA",
    logo: "/images/clients/toptech-aviation.png",
  },
  {
    no: 3,
    organisation: "Red Bird Aviation",
    nature: "Aircraft seat and nose cover fabrication",
    initials: "RBA",
    logo: "/images/clients/red-bird-aviation.png",
  },
  {
    no: 4,
    organisation: "FSTC",
    nature: "Aircraft identification plates and fire laboratory testing",
    initials: "FSTC",
  },
  {
    no: 5,
    organisation: "Unnat Nalanda Aviation, Ujjain",
    nature: "Aircraft identification plates and seat cover fabrication",
    initials: "UNA",
  },
  {
    no: 6,
    organisation: "Thumby Aviation",
    nature: "Helicopter interior refurbishment",
    initials: "TA",
    logo: "/images/clients/thumby-aviation.png",
  },
];
