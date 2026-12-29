import { useState } from "react";
import { ArrowRight, Plus, Minus, Hexagon } from "lucide-react";

function Crosshair({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono text-[13px] leading-none text-foreground/60 ${className}`}
    >
      +
    </span>
  );
}

function RulerFrame({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      {/* Outer hairline ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-3 h-[6px] heron-ruler-ticks-x"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-3 h-[6px] heron-ruler-ticks-x"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 inset-y-3 w-[6px] heron-ruler-ticks-y"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 inset-y-3 w-[6px] heron-ruler-ticks-y"
      />
      {/* Corner crosshairs */}
      <Crosshair className="absolute -top-[7px] -left-[5px] z-10" />
      <Crosshair className="absolute -top-[7px] -right-[5px] z-10" />
      <Crosshair className="absolute -bottom-[7px] -left-[5px] z-10" />
      <Crosshair className="absolute -bottom-[7px] -right-[5px] z-10" />
      {children}
    </div>
  );
}

function SplitButton({
  label,
  onClick,
  variant = "outline",
  className = "",
}) {
  const isBrand = variant === "brand";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-stretch border font-mono text-[12px] font-medium uppercase tracking-wider cursor-pointer ${
        isBrand
          ? "bg-brand text-white border-brand heron-btn-brand"
          : "bg-transparent text-foreground border-border heron-btn-fill"
      } ${className}`}
    >
      <span className="flex items-center px-5 py-3 leading-none whitespace-nowrap">
        {label}
      </span>
      <span
        className={`flex w-12 items-center justify-center border-l border-dashed transition-colors ${
          isBrand
            ? "border-white/50"
            : "border-border group-hover:border-current/40"
        }`}
      >
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </button>
  );
}

function FeatureWireframe({ type }) {
  if (type === "search") {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[190px] h-auto">
        <polygon points="90,14 148,44 90,74 32,44" stroke="currentColor" strokeWidth="1" />
        <polyline points="32,44 32,76 90,106 148,76 148,44" stroke="currentColor" strokeWidth="1" />
        <line x1="90" y1="74" x2="90" y2="106" stroke="currentColor" strokeWidth="1" />
        <circle cx="90" cy="44" r="14" stroke="#fa3600" strokeWidth="1.2" />
        <line x1="100" y1="54" x2="118" y2="68" stroke="#fa3600" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === "atlas") {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[190px] h-auto">
        <polygon points="34,26 90,12 146,26 90,40" stroke="currentColor" strokeWidth="1" />
        <polygon points="34,48 90,34 146,48 90,62" stroke="currentColor" strokeWidth="1" />
        <polygon points="34,70 90,56 146,70 90,84" stroke="#fa3600" strokeWidth="1.2" />
        <polygon points="34,92 90,78 146,92 90,106" stroke="currentColor" strokeWidth="1" />
        <line x1="34" y1="26" x2="34" y2="92" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 3" />
        <line x1="146" y1="26" x2="146" y2="92" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (type === "page") {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[190px] h-auto">
        <rect x="44" y="14" width="92" height="92" stroke="currentColor" strokeWidth="1" />
        <line x1="56" y1="30" x2="124" y2="30" stroke="currentColor" strokeWidth="1" />
        <line x1="56" y1="44" x2="108" y2="44" stroke="currentColor" strokeWidth="0.8" />
        <rect x="56" y="54" width="68" height="22" stroke="#fa3600" strokeWidth="1.2" />
        <line x1="56" y1="88" x2="96" y2="88" stroke="currentColor" strokeWidth="0.8" />
        <rect x="114" y="84" width="10" height="10" fill="#fa3600" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[190px] h-auto">
      <circle cx="90" cy="60" r="38" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      <polygon points="90,24 126,60 90,96 54,60" stroke="currentColor" strokeWidth="1" />
      <circle cx="90" cy="60" r="10" stroke="#fa3600" strokeWidth="1.4" />
      <line x1="28" y1="60" x2="54" y2="60" stroke="currentColor" strokeWidth="0.8" />
      <line x1="126" y1="60" x2="152" y2="60" stroke="currentColor" strokeWidth="0.8" />
      <line x1="90" y1="10" x2="90" y2="24" stroke="currentColor" strokeWidth="0.8" />
      <line x1="90" y1="96" x2="90" y2="110" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

const FEATURES = [
  {
    tag: "INDEXED",
    index: "[01]",
    type: "search",
    title: "INSTANT TOPIC FINDER",
    desc: "Query any concept, acronym, or section across 4,760+ verified textbook index entries with sub-millisecond ranking.",
    tab: "search",
  },
  {
    tag: "STRUCTURED",
    index: "[02]",
    type: "atlas",
    title: "PARTS & CHAPTERS ATLAS",
    desc: "Walk through every textbook hierarchy — parts, chapters, sections, and nested level-4 subsections at a glance.",
    tab: "toc",
  },
  {
    tag: "PINPOINT",
    index: "[03]",
    type: "page",
    title: "PAGE INSPECTOR ENGINE",
    desc: "Enter any page number from 1 to 1,134 and immediately inspect every heading, topic, and subtopic mapped to that page.",
    tab: "page",
  },
  {
    tag: "VERIFIED",
    index: "[04]",
    type: "ai",
    title: "AI BOOK LOCATOR",
    desc: "Ask natural exam questions and let our tool-augmented AI search both Dubey & Krishnan plus CN and IoT textbooks.",
    tab: "ai",
  },
];

const BLUEPRINT_PINS = [
  {
    num: "01",
    code: "PC-EE 701",
    title: "DUAL-BOOK DRIVES SEARCH",
    detail:
      "Search G.K. Dubey (392 pp.) and R. Krishnan (626 pp.) simultaneously with automatic scope toggling and section-level precision.",
    x: "26%",
    y: "38%",
  },
  {
    num: "02",
    code: "OE-EE 702C",
    title: "FOROUZAN NETATLAS",
    detail:
      "Complete 1,134-page Computer Networks index covering 8 parts, 44 chapters, 263 sections, and 4,760+ searchable terms.",
    x: "58%",
    y: "28%",
  },
  {
    num: "03",
    code: "ARCHIVE",
    title: "ORGANIZERS & 82 PYQS",
    detail:
      "Open the 10-page MAKAUT syllabus (5 subjects), 6 Google Drive organizers, and 82 serially ordered PYQ papers (2007–2025) straight in Chrome.",
    x: "71%",
    y: "66%",
  },
];

const SUBJECT_ACCORDION = [
  {
    id: "ed-dubey",
    title: "ELECTRIC DRIVE — DUBEY",
    code: "PC-EE 701",
    desc: "Fundamentals of Electrical Drives (2nd Ed., 392 pp.). Covers dynamics, starting, braking, dc/induction/synchronous drives, traction, and industrial applications.",
    actionLabel: "OPEN DUBEY INDEX",
    subjectId: "electric-drives",
    tab: "search",
  },
  {
    id: "ed-krishnan",
    title: "ELECTRIC MOTOR DRIVES — KRISHNAN",
    code: "PC-EE 701",
    desc: "Modeling, Analysis, and Control (626 pp.). Includes block diagrams, transfer functions, state-space modeling, vector control, and all level-4 subsections.",
    actionLabel: "OPEN KRISHNAN INDEX",
    subjectId: "electric-drives-krishnan",
    tab: "search",
  },
  {
    id: "cn",
    title: "COMPUTER NETWORKS — FOROUZAN",
    code: "OE-EE 702C",
    desc: "Data Communications & Networking (1,134 pp.). Full OSI/TCP-IP stack, physical media, MAC, routing, transport, application protocols, and security.",
    actionLabel: "OPEN CN INDEX",
    subjectId: "computer-networks",
    tab: "search",
  },
  {
    id: "iot",
    title: "INTERNET OF THINGS — BAHGA & MADISETTI",
    code: "OE-EE 701B",
    desc: "A Hands-On Approach (520 pp.). Raspberry Pi, MQTT, CoAP, NETCONF/YANG, cloud analytics, Django, and smart-grid case studies.",
    actionLabel: "OPEN IOT INDEX",
    subjectId: "iot",
    tab: "search",
  },
  {
    id: "pge",
    title: "POWER GENERATION ECONOMICS",
    code: "PE-EE 701C",
    desc: "Organizer PDF + verified PYQs from 2022, 2024, and 2025 hosted on Google Drive for instant browser viewing.",
    actionLabel: "OPEN STUDY MATERIAL",
    tab: "materials",
  },
  {
    id: "pom",
    title: "PRINCIPLE OF MANAGEMENT",
    code: "HM-EE 701",
    desc: "Organizer PDF + 11 serially ordered PYQ papers spanning 2012 through 2025 (HM-EE 701 / HU601 / HU511).",
    actionLabel: "OPEN STUDY MATERIAL",
    tab: "materials",
  },
  {
    id: "others",
    title: "OTHER ELECTIVES & PYQS",
    code: "ELECTIVES",
    desc: "Includes Artificial Intelligence (16 papers), Digital Image Processing (8), Embedded System (7), EECA (2), and Control System - 3 (2).",
    actionLabel: "BROWSE ALL 82 PYQS",
    tab: "materials",
  },
];

export function LandingView({ onNavigate, onSelectSubject }) {
  const [activePin, setActivePin] = useState(BLUEPRINT_PINS[0]);
  const [openAccordion, setOpenAccordion] = useState(SUBJECT_ACCORDION[0].id);

  const marqueeItems = [
    "4,760+ INDEXED TOPICS",
    "4 FULL TEXTBOOKS",
    "82 PYQ PAPERS (2007–2025)",
    "6 DRIVE ORGANIZERS",
    "DUAL-BOOK DRIVES SEARCH",
    "INSTANT PAGE PINPOINTING",
  ];

  const handleJump = (tab, subjectId) => {
    if (subjectId && onSelectSubject) {
      onSelectSubject(subjectId);
    }
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full text-foreground">
      {/* ================================================================
       * 1. HERO VIEWPORT (Ruler-tick Frame + Schematic + Bottom Split)
       * ================================================================ */}
      <section className="border-b border-border">
        <div className="p-2.5 sm:p-4">
          <RulerFrame className="border border-border bg-card/45">
            {/* Upper Architectural Schematic Stage */}
            <div className="relative flex items-center justify-center min-h-[340px] sm:min-h-[430px] lg:min-h-[500px] px-4 py-12 overflow-hidden">
              {/* Faint background coordinate labels */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-5 left-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
              >
                FIG 01.0 — MAKAUT EE SEM-VII INDEX MAP
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-5 right-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
              >
                REV 2026.12 // VERIFIED
              </span>

              {/* Centerpiece Animated Electrical Isometric Blueprint SVG */}
              <div className="relative w-full max-w-4xl py-2">
                <svg
                  viewBox="0 0 920 340"
                  fill="none"
                  role="img"
                  aria-label="Animated isometric electrical engineering textbook blueprint diagram"
                  className="w-full h-auto text-foreground overflow-visible"
                >
                  {/* Precision Drafting Guides */}
                  <line x1="30" y1="276" x2="890" y2="276" stroke="currentColor" strokeOpacity="0.24" strokeDasharray="4 4" />
                  <line x1="460" y1="16" x2="460" y2="326" stroke="currentColor" strokeOpacity="0.16" strokeDasharray="4 6" />
                  <line x1="30" y1="150" x2="890" y2="150" stroke="currentColor" strokeOpacity="0.12" />

                  {/* Isometric Book Stack Left (Exploded Assembly — Dubey + Krishnan, grounded near baseline) */}
                  <g className="cad-float-bottom" opacity="0.92">
                    <polygon points="160,180 265,140 370,180 265,220" stroke="currentColor" strokeWidth="1.1" fill="none" strokeDasharray="3 3" />
                    <polyline points="160,180 160,220 265,260 370,220 370,180" stroke="currentColor" strokeWidth="1.2" />
                    <line x1="265" y1="220" x2="265" y2="260" stroke="currentColor" strokeWidth="1.2" />
                  </g>

                  <g className="cad-float-top" opacity="0.96">
                    <polygon points="160,124 265,84 370,124 265,164" stroke="currentColor" strokeWidth="1.2" fill="var(--heron-paper)" fillOpacity="0.55" />
                    <polyline points="160,124 160,162 265,202 370,162 370,124" stroke="currentColor" strokeWidth="1.2" />
                    <line x1="265" y1="164" x2="265" y2="202" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="262" y="121" width="6" height="6" fill="#fa3600" />
                  </g>

                  {/* Center Rotating Motor / Transformer Core (dead-center at 460, 150) */}
                  <g>
                    <circle cx="460" cy="150" r="64" stroke="currentColor" strokeWidth="1.3" />
                    <circle cx="460" cy="150" r="22" stroke="#fa3600" strokeWidth="1.2" className="cad-flux-pulse" />

                    {/* Rotating dashed stator/rotor ring */}
                    <g className="cad-spin-cw">
                      <circle cx="460" cy="150" r="48" stroke="currentColor" strokeWidth="1.1" strokeDasharray="6 4" />
                      <line x1="460" y1="98" x2="460" y2="108" stroke="currentColor" strokeWidth="1.4" />
                      <line x1="460" y1="192" x2="460" y2="202" stroke="currentColor" strokeWidth="1.4" />
                      <line x1="408" y1="150" x2="418" y2="150" stroke="currentColor" strokeWidth="1.4" />
                      <line x1="502" y1="150" x2="512" y2="150" stroke="currentColor" strokeWidth="1.4" />
                    </g>

                    {/* Counter-rotating inner rotor shaft */}
                    <g className="cad-spin-ccw">
                      <circle cx="460" cy="150" r="19" stroke="#fa3600" strokeWidth="1.8" />
                      <line x1="460" y1="131" x2="460" y2="139" stroke="#fa3600" strokeWidth="1.6" />
                      <line x1="460" y1="161" x2="460" y2="169" stroke="#fa3600" strokeWidth="1.6" />
                      <line x1="441" y1="150" x2="449" y2="150" stroke="#fa3600" strokeWidth="1.6" />
                      <line x1="471" y1="150" x2="479" y2="150" stroke="#fa3600" strokeWidth="1.6" />
                    </g>
                    <circle cx="460" cy="150" r="3.5" fill="#fa3600" />

                    {/* Horizontal signal bus wires stopping cleanly at housing edges */}
                    <line x1="370" y1="150" x2="396" y2="150" stroke="#fa3600" strokeWidth="1.3" strokeDasharray="4 3" className="cad-dash-flow" />
                    <line x1="524" y1="150" x2="555" y2="150" stroke="#fa3600" strokeWidth="1.3" strokeDasharray="4 3" className="cad-dash-flow" />

                    {/* Centered moving signal packets strictly along outer bus wires */}
                    <rect x="-2.5" y="-2.5" width="5" height="5" fill="#fa3600">
                      <animateMotion dur="1.6s" repeatCount="indefinite" path="M 370 150 L 396 150" />
                    </rect>
                    <rect x="-2.5" y="-2.5" width="5" height="5" fill="#fa3600">
                      <animateMotion dur="1.6s" begin="0.8s" repeatCount="indefinite" path="M 524 150 L 555 150" />
                    </rect>

                    {/* Winding bars & grounded pedestal resting squarely on y=276 */}
                    <path d="M430 110 L490 110 M430 190 L490 190" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.55" />
                    <rect x="444" y="214" width="32" height="62" stroke="currentColor" strokeWidth="1.1" />
                    <line x1="418" y1="276" x2="502" y2="276" stroke="currentColor" strokeWidth="1.4" />
                  </g>

                  {/* Right Isometric Network Topology Tower (bottom peak grounded on y=276) */}
                  <g opacity="0.94">
                    {/* Subtle translucent vermilion pulse highlights */}
                    <polygon points="555,91 660,131 765,91 660,51" fill="#fa3600" className="cad-layer-1" />
                    <polygon points="555,141 660,181 765,141 765,188 660,228 555,188" fill="#fa3600" className="cad-layer-2" />
                    <polygon points="555,188 660,228 765,188 765,236 660,276 555,236" fill="#fa3600" className="cad-layer-3" />

                    {/* Crisp outer wireframe edges on top of fills */}
                    <polygon points="555,91 660,51 765,91 660,131" stroke="currentColor" strokeWidth="1.2" />
                    <polyline points="555,91 555,236 660,276 765,236 765,91" stroke="currentColor" strokeWidth="1.2" />
                    <line x1="660" y1="131" x2="660" y2="276" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <polyline points="555,141 660,181 765,141" stroke="currentColor" strokeWidth="1" />
                    <polyline points="555,188 660,228 765,188" stroke="currentColor" strokeWidth="1" />

                    {/* Vertical packet centered strictly on the central spine x=660 */}
                    <rect x="-2.5" y="-2.5" width="5" height="5" fill="#fa3600">
                      <animateMotion dur="3.6s" repeatCount="indefinite" path="M 660 131 L 660 274 L 660 131" />
                    </rect>
                  </g>

                  {/* Top Callouts — Shared Horizontal Datum (center y=40, pins at exact stem top) */}
                  <g>
                    <line x1="265" y1="121" x2="265" y2="44" stroke="#fa3600" strokeWidth="1.2" strokeDasharray="4 2" className="cad-dash-flow" />
                    <rect x="261" y="36" width="8" height="8" fill="#fa3600" className="cad-pin-ping" />
                    <rect x="261" y="36" width="8" height="8" fill="#fa3600" />
                    <rect x="277" y="29" width="84" height="22" fill="#282828" />
                    <text
                      x="319"
                      y="40"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="500"
                      fontFamily="Geist Mono, monospace"
                    >
                      PC-EE 701
                    </text>
                  </g>

                  <g>
                    <line x1="660" y1="91" x2="660" y2="44" stroke="#fa3600" strokeWidth="1.2" strokeDasharray="4 2" className="cad-dash-flow" />
                    <rect x="656" y="36" width="8" height="8" fill="#fa3600" className="cad-pin-ping" style={{ animationDelay: "0.7s" }} />
                    <rect x="656" y="36" width="8" height="8" fill="#fa3600" />
                    <rect x="672" y="29" width="92" height="22" fill="#282828" />
                    <text
                      x="718"
                      y="40"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="500"
                      fontFamily="Geist Mono, monospace"
                    >
                      OE-EE 702C
                    </text>
                  </g>

                  {/* Bottom Centered Callout (mathematically aligned on x=460 centerline) */}
                  <g>
                    <line x1="460" y1="276" x2="460" y2="294" stroke="#fa3600" strokeWidth="1.2" strokeDasharray="3 3" className="cad-dash-flow" />
                    <rect x="456" y="272" width="8" height="8" fill="#fa3600" className="cad-pin-ping" style={{ animationDelay: "1.4s" }} />
                    <rect x="456" y="272" width="8" height="8" fill="#fa3600" />
                    <rect x="398" y="294" width="124" height="22" fill="#fa3600" />
                    <text
                      x="460"
                      y="305"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="500"
                      fontFamily="Geist Mono, monospace"
                    >
                      4,760+ ENTRIES
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Hero Bottom Split Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-border">
              {/* Left 7 Cols: Bold Uppercase H1 */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  EE 7TH SEMESTER // REFERENCE &amp; ARCHIVE SYSTEM
                </span>
                <h1 className="font-heading text-4xl sm:text-5xl xl:text-[54px] font-bold uppercase leading-[1.0] tracking-[-0.03em] text-foreground">
                  AN INDEX ENGINE THAT LOCATES EVERY PAGE IN SECONDS
                </h1>
              </div>

              {/* Right 5 Cols: Copy + Orange CTA Cell + Marquee Ticker */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-12 flex-1">
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center gap-3 border-b sm:border-b-0 sm:border-r border-border">
                    <p className="text-[14px] leading-[1.45] text-foreground/80">
                      Instant topic, chapter, section, and page lookup across{" "}
                      <strong className="text-foreground">Forouzan</strong>,{" "}
                      <strong className="text-foreground">Bahga &amp; Madisetti</strong>,{" "}
                      <strong className="text-foreground">Dubey</strong>, and{" "}
                      <strong className="text-foreground">Krishnan</strong> — plus syllabus,
                      organizers, and 82 PYQs.
                    </p>
                  </div>

                  {/* Heron-style Brand CTA Cell */}
                  <button
                    type="button"
                    onClick={() => handleJump("search")}
                    className="group sm:col-span-5 flex flex-col justify-between p-5 sm:p-6 min-h-[120px] text-left bg-brand text-white hover:bg-[#d92f00] transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[12px] font-medium uppercase tracking-wider leading-snug">
                      OPEN TOPIC
                      <br />
                      FINDER
                    </span>
                    <span className="flex justify-end">
                      <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </button>
                </div>

                {/* Infinite Horizontal Marquee Ticker */}
                <div className="border-t border-border overflow-hidden py-3 bg-background/70">
                  <div className="heron-marquee-track items-center">
                    {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-4 px-5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground whitespace-nowrap"
                      >
                        <span>{item}</span>
                        <Hexagon className="size-3 text-brand shrink-0" strokeWidth={1.6} />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RulerFrame>
        </div>
      </section>

      {/* ================================================================
       * 2. MISSION STATEMENT SPLIT (50 / 50 + Vermilion Circle Collage)
       * ================================================================ */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-border">
        {/* Left: Wireframe + Large Solid #fa3600 Circle */}
        <div className="relative min-h-[340px] sm:min-h-[420px] flex items-center justify-center p-8 border-b lg:border-b-0 lg:border-r border-border overflow-hidden heron-graph-bg">
          <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
            <div className="size-52 sm:size-64 rounded-full bg-brand" />
            <svg
              viewBox="0 0 280 280"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full text-foreground"
            >
              <polygon points="140,18 242,210 38,210" stroke="currentColor" strokeWidth="1.5" />
              <line x1="140" y1="18" x2="140" y2="262" stroke="currentColor" strokeWidth="1.2" />
              <line x1="20" y1="140" x2="260" y2="140" stroke="currentColor" strokeWidth="1.2" />
              <rect x="78" y="96" width="124" height="124" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="140" cy="140" r="110" stroke="currentColor" strokeWidth="0.9" />
            </svg>
          </div>
          <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            [SYS // 01] — ZERO GUESSWORK
          </span>
        </div>

        {/* Right: Statement Copy + Fill-Hover Button */}
        <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:p-16">
          <div className="space-y-6">
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              PURPOSE
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold uppercase leading-[1.03] tracking-[-0.025em] text-foreground">
              <span className="text-disable">STOP FLIPPING THROUGH </span>
              <span>1,000-PAGE PDFS. </span>
              <span className="text-disable">JUMP STRAIGHT TO THE </span>
              <span>EXACT SECTION &amp; PAGE.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <SplitButton label="TOPIC FINDER" onClick={() => handleJump("search")} />
            <SplitButton
              label="STUDY MATERIAL"
              variant="outline"
              onClick={() => handleJump("materials")}
            />
          </div>
        </div>
      </section>

      {/* ================================================================
       * 3. 4-COLUMN FEATURES GRID ([01]–[04] — Heron Problems Style)
       * ================================================================ */}
      <section className="border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border">
          <div className="lg:col-span-7 p-8 sm:p-10 lg:border-r border-border space-y-3">
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              MODULES
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold uppercase leading-[1.0] tracking-[-0.025em] text-foreground">
              FOUR TOOLS BUILT FOR FAST EXAM PREP
            </h2>
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10 flex items-end">
            <p className="text-[14px] leading-[1.5] text-foreground/75 max-w-md">
              Every module reads directly from verified table-of-contents and index JSON datasets —
              zero hallucinated pages, instant keyboard lookup, and clean print-ready hierarchy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {FEATURES.map((feat) => (
            <button
              key={feat.index}
              type="button"
              onClick={() => handleJump(feat.tab)}
              className="group relative flex flex-col text-left bg-transparent transition-colors hover:bg-card cursor-pointer"
            >
              {/* Hover crosshairs */}
              <Crosshair className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Crosshair className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Top tag + index */}
              <div className="flex items-center justify-between px-6 pt-6 pb-2 font-mono text-[11px] uppercase tracking-wider">
                <span className="text-muted-foreground group-hover:text-brand transition-colors">
                  {feat.tag}
                </span>
                <span className="text-disable">{feat.index}</span>
              </div>

              {/* Wireframe box with graph-paper hover */}
              <div className="flex items-center justify-center h-44 px-6 transition-all group-hover:heron-graph-bg text-foreground/75 group-hover:text-foreground">
                <FeatureWireframe type={feat.type} />
              </div>

              {/* Dashed internal divider + copy */}
              <div className="flex-1 flex flex-col justify-between gap-4 border-t border-dashed border-border p-6">
                <div className="space-y-2.5">
                  <h3 className="font-heading text-xl font-bold uppercase leading-[1.08] tracking-[-0.02em] text-foreground">
                    {feat.title}
                  </h3>
                  <p className="text-[13px] leading-[1.45] text-foreground/70">
                    {feat.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-foreground/80 group-hover:text-brand pt-2">
                  <span>LAUNCH</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ================================================================
       * 4. INTERSTITIAL BLUEPRINT STATEMENT BAND
       * ================================================================ */}
      <section className="border-b border-border p-2.5 sm:p-4">
        <RulerFrame className="border border-border py-20 sm:py-28 px-6 text-center bg-card/35">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4">
            [INDEX // PRECISION]
          </div>
          <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[-0.03em] leading-[0.95] text-foreground">
            EVERY PAGE. <span className="text-brand">VERIFIED.</span>
          </h2>
        </RulerFrame>
      </section>

      {/* ================================================================
       * 5. PLATFORM SHOWCASE (Interactive Pins + 4-Row Checklist + 2 Strips)
       * ================================================================ */}
      <section className="border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border">
          {/* Left 7 Cols: Interactive Blueprint with clickable #fa3600 pins */}
          <div className="lg:col-span-7 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-border">
            <RulerFrame className="border border-border bg-background heron-graph-bg min-h-[340px] sm:min-h-[380px] p-6 relative flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>INTERACTIVE SCHEMATIC</span>
                <span>[CLICK A PIN]</span>
              </div>

              {/* Pin Canvas */}
              <div className="relative my-6 h-48 sm:h-56 border border-dashed border-border bg-background/60">
                <svg viewBox="0 0 600 220" fill="none" className="w-full h-full opacity-55">
                  <rect x="40" y="30" width="190" height="160" stroke="currentColor" strokeWidth="1" />
                  <rect x="260" y="30" width="300" height="80" stroke="currentColor" strokeWidth="1" />
                  <rect x="260" y="128" width="300" height="62" stroke="currentColor" strokeWidth="1" />
                  <line x1="230" y1="70" x2="260" y2="70" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="410" y1="110" x2="410" y2="128" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="54" y="54" fontSize="11" fill="currentColor" fontFamily="Geist Mono, monospace">DRIVES LAB</text>
                  <text x="276" y="54" fontSize="11" fill="currentColor" fontFamily="Geist Mono, monospace">NETATLAS 1134PP</text>
                  <text x="276" y="152" fontSize="11" fill="currentColor" fontFamily="Geist Mono, monospace">ORGANIZERS + PYQS</text>
                </svg>

                {BLUEPRINT_PINS.map((pin) => {
                  const isActive = activePin.num === pin.num;
                  return (
                    <button
                      key={pin.num}
                      type="button"
                      onClick={() => setActivePin(pin)}
                      style={{ left: pin.x, top: pin.y }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 font-mono text-[11px] font-bold transition-all cursor-pointer border ${
                        isActive
                          ? "bg-brand text-white border-brand scale-110 z-10"
                          : "bg-foreground text-background border-foreground hover:bg-brand hover:border-brand hover:text-white"
                      }`}
                    >
                      {pin.num}
                    </button>
                  );
                })}
              </div>

              {/* Active Pin Output Box */}
              <div className="border border-border bg-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                    <span className="bg-brand text-white px-1.5 py-0.5 font-bold">
                      {activePin.num}
                    </span>
                    <span className="text-muted-foreground">{activePin.code}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold uppercase tracking-[-0.02em]">
                    {activePin.title}
                  </h3>
                  <p className="text-[13px] text-foreground/75">{activePin.detail}</p>
                </div>
              </div>
            </RulerFrame>
          </div>

          {/* Right 5 Cols: Copy + 4-row hairline checklist */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="p-8 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                ARCHITECTURE
              </span>
              <h2 className="font-heading text-3xl sm:text-[38px] font-semibold uppercase leading-[1.02] tracking-[-0.025em]">
                RUN A COMPLETE LIBRARY IN ONE TAB
              </h2>
              <p className="text-[14px] leading-[1.5] text-foreground/75">
                Designed specifically for MAKAUT Electrical Engineering 7th semester coursework.
                Switch between instant search, structured syllabus maps, and archived PYQs effortlessly.
              </p>
            </div>

            <div className="border-t border-border divide-y divide-border">
              {[
                "Simultaneous dual-book search (Dubey + Krishnan)",
                "Full level-4 nested subsection indexing",
                "Zero server latency — runs directly in memory",
                "Direct Chrome viewer links for 6 organizers & 82 PYQs",
              ].map((line, i) => (
                <div key={i} className="flex items-stretch justify-between">
                  <span className="px-6 py-4 text-[13px] font-medium text-foreground">
                    {line}
                  </span>
                  <span className="flex w-14 shrink-0 items-center justify-center border-l border-border text-brand">
                    <Hexagon className="size-4" strokeWidth={1.6} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stacked Strip [01] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border">
          <div className="lg:col-span-3 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-end gap-2">
            <span className="font-mono text-[12px] text-disable">[01]</span>
            <h3 className="font-heading text-2xl sm:text-[28px] font-semibold uppercase leading-[1.02] tracking-[-0.02em]">
              DUAL-BOOK DRIVES ENGINE
            </h3>
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border heron-graph-bg flex items-center justify-center">
            <div className="w-full max-w-md border border-border bg-background p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground border-b border-dashed border-border pb-2">
                <span>SEARCH // &quot;TRANSFER FUNCTION&quot;</span>
                <span className="text-brand font-bold">2 BOOKS</span>
              </div>
              <div className="flex items-center justify-between border border-border px-3 py-2 text-xs">
                <span className="font-semibold">Krishnan § 2.6 Block Diagram &amp; TF</span>
                <span className="font-mono text-[10px] bg-foreground text-background px-1.5 py-0.5">
                  P. 23
                </span>
              </div>
              <div className="flex items-center justify-between border border-border px-3 py-2 text-xs">
                <span className="font-semibold">Dubey § 3.3 Closed-Loop Control</span>
                <span className="font-mono text-[10px] bg-brand text-white px-1.5 py-0.5">
                  P. 35
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 flex flex-col justify-between">
            <p className="p-6 sm:p-8 text-[13px] leading-[1.5] text-foreground/75">
              Never miss a concept because it sits in the other textbook. Search both Dubey and
              Krishnan together or toggle either book individually.
            </p>
            <button
              type="button"
              onClick={() => handleJump("search", "electric-drives")}
              className="group flex items-stretch border-t border-border font-mono text-[12px] font-medium uppercase tracking-wider heron-btn-fill cursor-pointer"
            >
              <span className="flex-1 px-6 py-4 text-left">OPEN FINDER</span>
              <span className="flex w-14 items-center justify-center border-l border-dashed border-border group-hover:border-current/40">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </div>

        {/* Stacked Strip [02] */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-3 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-end gap-2">
            <span className="font-mono text-[12px] text-disable">[02]</span>
            <h3 className="font-heading text-2xl sm:text-[28px] font-semibold uppercase leading-[1.02] tracking-[-0.02em]">
              SYLLABUS, ORGANIZERS &amp; 82 PYQS
            </h3>
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border heron-graph-bg flex items-center justify-center">
            <div className="w-full max-w-md border border-border bg-background p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground border-b border-dashed border-border pb-2">
                <span>ARCHIVE // 2007–2025</span>
                <span className="text-brand font-bold">82 PAPERS</span>
              </div>
              <div className="grid grid-cols-4 gap-2 font-mono text-[11px] font-bold">
                {["2025", "2024", "2023", "2022"].map((yr) => (
                  <div
                    key={yr}
                    className="border border-border bg-card py-2 text-center hover:border-brand hover:text-brand transition-colors"
                  >
                    {yr}
                  </div>
                ))}
              </div>
              <div className="h-2 w-full bg-secondary overflow-hidden">
                <div className="h-full w-4/5 bg-foreground" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 flex flex-col justify-between">
            <p className="p-6 sm:p-8 text-[13px] leading-[1.5] text-foreground/75">
              Low-poly subject cards for your syllabus, 6 Google Drive organizers, and every EE 7th
              sem question paper sorted newest to oldest.
            </p>
            <button
              type="button"
              onClick={() => handleJump("materials")}
              className="group flex items-stretch border-t border-border font-mono text-[12px] font-medium uppercase tracking-wider heron-btn-fill cursor-pointer"
            >
              <span className="flex-1 px-6 py-4 text-left">OPEN ARCHIVE</span>
              <span className="flex w-14 items-center justify-center border-l border-dashed border-border group-hover:border-current/40">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
       * 6. SUBJECTS SPLIT ACCORDION (50 / 50 + Geometric Collage)
       * ================================================================ */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-border">
        {/* Left: Bold Geometric Collage */}
        <div className="relative min-h-[380px] border-b lg:border-b-0 lg:border-r border-border bg-secondary/70 overflow-hidden flex items-center justify-center p-10">
          <div className="absolute inset-0 heron-graph-bg opacity-60" />
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            <div className="absolute top-6 left-2 size-52 sm:size-64 rounded-full bg-brand" />
            <div className="absolute bottom-4 right-4 w-24 sm:w-28 h-52 sm:h-64 bg-brand" />
            <div className="absolute bottom-10 left-16 size-32 sm:size-40 rounded-full bg-[#e8e3d9] border border-foreground/30" />
            <svg
              viewBox="0 0 320 320"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full text-foreground"
            >
              <line x1="0" y1="160" x2="320" y2="160" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="160" y1="0" x2="160" y2="320" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <rect x="44" y="44" width="232" height="232" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </div>
          <span className="absolute top-5 left-6 font-mono text-[10px] uppercase tracking-widest text-foreground/70">
            CURRICULUM // MAKAUT 2018-19
          </span>
        </div>

        {/* Right: Border-Stacked Accordion */}
        <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              SUBJECTS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold uppercase leading-[1.0] tracking-[-0.025em]">
              BUILT FOR EVERY 7TH SEM PAPER
            </h2>
          </div>

          <div className="border-t border-b border-border divide-y divide-dashed divide-border">
            {SUBJECT_ACCORDION.map((item) => {
              const isOpen = openAccordion === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 flex-wrap min-w-0">
                      <span className="font-heading text-base sm:text-lg font-bold uppercase tracking-[-0.02em] text-foreground group-hover:text-brand transition-colors">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-muted-foreground border border-border px-1.5 py-0.5">
                        {item.code}
                      </span>
                    </div>
                    <span className="shrink-0 text-foreground/70 group-hover:text-brand">
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 space-y-3 pr-6">
                      <p className="text-[13px] leading-[1.5] text-foreground/75">
                        {item.desc}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleJump(item.tab, item.subjectId)}
                        className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-brand hover:underline cursor-pointer"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
       * 7. FINAL CTA (Dashed Coordinate Drafting Grid)
       * ================================================================ */}
      <section className="relative overflow-hidden border-b border-border py-24 sm:py-32 px-6">
        {/* Coordinate cross-grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-1/3 inset-x-0 border-t border-dashed border-border" />
          <div className="absolute bottom-1/3 inset-x-0 border-t border-dashed border-border" />
          <div className="absolute left-1/4 inset-y-0 border-l border-dashed border-border" />
          <div className="absolute right-1/4 inset-y-0 border-l border-dashed border-border" />
          <span className="hidden sm:block absolute top-6 left-[25%] pl-2 font-mono text-[10px] text-disable">
            [0,246]
          </span>
          <span className="hidden sm:block absolute top-6 right-[25%] pr-2 font-mono text-[10px] text-disable">
            [831,0]
          </span>
          <span className="hidden sm:block absolute bottom-6 left-[25%] pl-2 font-mono text-[10px] text-disable">
            [0,544]
          </span>
          <span className="hidden sm:block absolute bottom-6 right-[25%] pr-2 font-mono text-[10px] text-disable">
            [1440,544]
          </span>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            READY TO STUDY
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-foreground">
            SEE WHERE EVERY TOPIC LIVES IN YOUR BOOKS
          </h2>
          <p className="text-[15px] text-foreground/75">
            Press <kbd className="font-mono text-xs border border-border px-1.5 py-0.5 bg-card">/</kbd> anytime inside the app to focus instant search.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <SplitButton
              label="OPEN TOPIC FINDER"
              variant="brand"
              onClick={() => handleJump("search")}
            />
            <SplitButton
              label="TRY AI LOCATOR"
              onClick={() => handleJump("ai")}
            />
          </div>
        </div>
      </section>

      {/* ================================================================
       * 8. ARCHITECTURAL FOOTER + GIANT HOLLOW CAD WORDMARK
       * ================================================================ */}
      <footer className="bg-background">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 border-b border-border">
          <div className="lg:col-span-4 p-8 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between gap-6">
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold uppercase leading-[1.04] tracking-[-0.02em]">
              BUILT FOR EE 7TH SEMESTER PRECISION.
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              MAKAUT B.TECH // ELECTRICAL ENGINEERING
            </p>
          </div>

          <div className="lg:col-span-2 p-8 border-b md:border-r border-border space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              MODULES
            </div>
            <ul className="space-y-2 text-[13px] font-medium">
              <li>
                <button onClick={() => handleJump("home")} className="text-brand cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleJump("search")} className="hover:text-brand cursor-pointer">
                  Topic Finder
                </button>
              </li>
              <li>
                <button onClick={() => handleJump("toc")} className="hover:text-brand cursor-pointer">
                  Atlas
                </button>
              </li>
              <li>
                <button onClick={() => handleJump("page")} className="hover:text-brand cursor-pointer">
                  Page Inspector
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 p-8 border-b lg:border-b-0 lg:border-r border-border space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              TEXTBOOKS
            </div>
            <ul className="space-y-2 text-[13px] font-medium">
              <li>
                <button
                  onClick={() => handleJump("search", "computer-networks")}
                  className="hover:text-brand cursor-pointer text-left"
                >
                  Forouzan NetAtlas (CN)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleJump("search", "iot")}
                  className="hover:text-brand cursor-pointer text-left"
                >
                  Bahga &amp; Madisetti (IoT)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleJump("search", "electric-drives")}
                  className="hover:text-brand cursor-pointer text-left"
                >
                  Dubey Electric Drives
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleJump("search", "electric-drives-krishnan")}
                  className="hover:text-brand cursor-pointer text-left"
                >
                  Krishnan Motor Drives
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 p-8 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              ARCHIVE
            </div>
            <ul className="space-y-2 text-[13px] font-medium">
              <li>
                <button onClick={() => handleJump("materials")} className="hover:text-brand cursor-pointer">
                  Syllabus PDF (10 pp.)
                </button>
              </li>
              <li>
                <button onClick={() => handleJump("materials")} className="hover:text-brand cursor-pointer">
                  6 Subject Organizers
                </button>
              </li>
              <li>
                <button onClick={() => handleJump("materials")} className="hover:text-brand cursor-pointer">
                  82 PYQ Papers (2007–2025)
                </button>
              </li>
              <li>
                <button onClick={() => handleJump("ai")} className="text-brand hover:underline cursor-pointer">
                  AI Book Locator →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Hollow CAD Wireframe Wordmark */}
        <div className="p-2.5 sm:p-4">
          <RulerFrame className="border border-border py-6 sm:py-10 px-4 overflow-hidden bg-card/30">
            <svg
              viewBox="0 0 1200 180"
              aria-label="EE7 ATLAS"
              className="w-full h-auto block"
            >
              <line x1="0" y1="90" x2="1200" y2="90" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="6 6" />
              <text
                x="600"
                y="142"
                textAnchor="middle"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="700"
                fontSize="158"
                letterSpacing="10"
              >
                EE7 ATLAS
              </text>
            </svg>
          </RulerFrame>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-6 py-4 border-t border-border font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>© 2026 EE7 ATLAS // BOOK LOCATOR</span>
          <span>REACT • TAILWIND • GEMINI AI</span>
        </div>
      </footer>
    </div>
  );
}
