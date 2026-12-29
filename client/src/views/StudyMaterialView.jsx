import { useState } from "react";
import { FileText, BookOpen, ExternalLink, Download, ArrowRight } from "lucide-react";
import { LowPolyPattern } from "@/components/common/LowPolyPattern";
import {
  PYQ_FOLDER_URL,
  PYQ_SUBJECTS,
  getDriveViewUrl,
  getDriveDownloadUrl,
} from "@/data/pyqs";

const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1ApnKlqsl3BZAQWBDxSyY1B_kBVve6FLv?usp=sharing";

const POM_NOTES_FOLDER_URL =
  "https://drive.google.com/drive/folders/1Pgc4H_ftuAUVIgYFO5ap5_50aJKwnl2X?usp=sharing";

const POM_NOTES = [
  {
    id: "pom-unit-1",
    unit: "UNIT 01",
    title: "Concept & Approaches",
    code: "HM-EE 701",
    palette: ["#fbcfe8", "#f9a8d4", "#f472b6", "#fce7f3"],
    files: [
      { label: "Unit 1 Notes", fileId: "1L4I05meMxy6cOpQfAvSonS3kh9Czg3u_" },
    ],
  },
  {
    id: "pom-unit-2",
    unit: "UNIT 02",
    title: "Planning & Decision Making",
    code: "HM-EE 701",
    palette: ["#f9a8d4", "#fda4af", "#e879a9", "#ffe4e6"],
    files: [
      { label: "Unit 2 Notes", fileId: "1PaTnEHLuISPGhawY1k04ajLy4F9FxiT-" },
    ],
  },
  {
    id: "pom-unit-3",
    unit: "UNIT 03",
    title: "Organization Design & Structure",
    code: "HM-EE 701",
    palette: ["#f5a6d3", "#c084fc", "#f4d1dc", "#e879f9"],
    files: [
      { label: "Unit 3 Notes", fileId: "16FBBHZXH77E8lJP2EggcZYkYcJLKgQOp" },
    ],
  },
  {
    id: "pom-unit-4",
    unit: "UNIT 04",
    title: "Directing & Leadership",
    code: "HM-EE 701",
    palette: ["#f472b6", "#fb7185", "#d946ef", "#fecdd3"],
    files: [
      { label: "PART A • NOTES", fileId: "1y3ZmGqJs3jVoskqPzbRI_7hwfejP082m" },
      { label: "PART B • LEADERSHIP THEORIES", fileId: "1VUj-s9kICNFi_CpB8iPv8-7lWvbAUCvL" },
    ],
  },
  {
    id: "pom-unit-5",
    unit: "UNIT 05",
    title: "Customer, Ops & Tech Mgmt",
    code: "HM-EE 701",
    palette: ["#e879a9", "#d8a4c8", "#be185d", "#fce7f3"],
    files: [
      { label: "Unit 5 Notes", fileId: "1fx1IvsnriPE2U2rnPHVDPwzNqDQPccNW" },
    ],
  },
];

const STUDY_MATERIALS = [
  {
    id: "syllabus-sem7",
    title: "Semester VII Syllabus",
    code: "MAKAUT // 10 PP.",
    subtitle: "Filtered official B.Tech Electrical Engineering syllabus covering only your 5 selected subjects (Electric Drive, Computer Network, IoT, Power Generation Economics, and Principle of Management).",
    category: "Syllabus",
    url: "/sem7.pdf",
    downloadUrl: "/sem7.pdf",
    downloadName: "MAKAUT_EE_Sem7_Syllabus.pdf",
    sizeLabel: "816 KB",
    accent: "#0ea5e9",
  },
  {
    id: "org-electric-drive",
    title: "Electric Drive",
    code: "PC-EE 701",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    isOther: false,
    url: getDriveViewUrl("1wIJT2OkS9N-7_IWhxM2l5aSft08AdjxS"),
    downloadUrl: getDriveDownloadUrl("1wIJT2OkS9N-7_IWhxM2l5aSft08AdjxS"),
    sizeLabel: "35.0 MB",
    accent: "#38bdf8",
  },
  {
    id: "org-computer-network",
    title: "Computer Network",
    code: "OE-EE 702C",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    isOther: false,
    url: getDriveViewUrl("1ivmS2z5qI0BHQ9SKW9ekutFCVqvh-6ex"),
    downloadUrl: getDriveDownloadUrl("1ivmS2z5qI0BHQ9SKW9ekutFCVqvh-6ex"),
    sizeLabel: "24.5 MB",
    accent: "#6366f1",
  },
  {
    id: "org-iot",
    title: "Internet of Things",
    code: "OE-EE 701B",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    isOther: false,
    url: getDriveViewUrl("14wPywHvDG0JySQvxggZXYcwdplxIMMD3"),
    downloadUrl: getDriveDownloadUrl("14wPywHvDG0JySQvxggZXYcwdplxIMMD3"),
    sizeLabel: "30.0 MB",
    accent: "#10b981",
  },
  {
    id: "org-power-generation-economy",
    title: "Power Generation Economy",
    code: "PE-EE 701C",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    isOther: false,
    url: getDriveViewUrl("1JEB1-0834myz2KsBh9xSH6hEruF1rYr7"),
    downloadUrl: getDriveDownloadUrl("1JEB1-0834myz2KsBh9xSH6hEruF1rYr7"),
    sizeLabel: "26.4 MB",
    accent: "#f59e0b",
  },
  {
    id: "org-principal-of-management",
    title: "Principal of Management",
    code: "HM-EE 701",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    isOther: false,
    url: getDriveViewUrl("1_Gkj1ncP8La2FGIOaOlHrZgNQCesUxKF"),
    downloadUrl: getDriveDownloadUrl("1_Gkj1ncP8La2FGIOaOlHrZgNQCesUxKF"),
    sizeLabel: "29.7 MB",
    accent: "#ec4899",
  },
  {
    id: "org-ai",
    title: "Artificial Intelligence",
    code: "OE-EE 701A",
    subtitle: "Other Subject / Elective Organizer • Google Drive",
    category: "Organizer",
    isOther: true,
    url: getDriveViewUrl("1QkvHTokm59lKK84_qIHLUkkrJ6sDDh-M"),
    downloadUrl: getDriveDownloadUrl("1QkvHTokm59lKK84_qIHLUkkrJ6sDDh-M"),
    sizeLabel: "40.5 MB",
    accent: "#a855f7",
  },
];

function SectionHeader({ index, title, meta, linkHref, linkLabel }) {
  return (
    <div className="flex items-center gap-3 pb-2 border-b border-border">
      <span className="bg-brand text-white px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
        {index}
      </span>
      <h2 className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-widest text-foreground shrink-0">
        {title}
      </h2>
      {meta && (
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-disable shrink-0">
          // {meta}
        </span>
      )}
      <div className="flex-1 h-px border-t border-dashed border-border" />
      {linkHref && (
        <a
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-brand hover:underline shrink-0"
        >
          <span>{linkLabel}</span>
          <ExternalLink className="size-3 shrink-0" />
        </a>
      )}
    </div>
  );
}

function FeaturedSyllabusCard({ item }) {
  return (
    <article className="group relative border border-border bg-card hover:border-foreground transition-colors overflow-hidden">
      {/* Corner crosshairs */}
      <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -left-[5px] z-20 font-mono text-[13px] leading-none text-foreground/60">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -right-[5px] z-20 font-mono text-[13px] leading-none text-foreground/60">+</span>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left: Sharp Low-Poly Geometric Art */}
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.title} PDF in Chrome`}
          className="md:col-span-4 relative min-h-[150px] overflow-hidden border-b md:border-b-0 md:border-r border-border block"
        >
          <LowPolyPattern
            seed={item.id}
            cols={6}
            rows={4}
            className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-start justify-between gap-2">
              <span className="flex size-10 items-center justify-center border border-foreground/20 bg-white/90 text-foreground">
                <FileText className="size-5" />
              </span>
              <span className="border border-foreground/20 bg-white/90 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                {item.sizeLabel}
              </span>
            </div>
            <span className="self-start bg-foreground text-background px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
              LOCAL PDF
            </span>
          </div>
        </a>

        {/* Right: Details + Flush Split Action Row */}
        <div className="md:col-span-8 flex flex-col justify-between">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 p-5 sm:p-6 space-y-3 block"
          >
            <div className="flex items-center gap-2 flex-wrap font-mono text-[10px] uppercase tracking-widest">
              <span className="border border-border bg-secondary px-2 py-0.5 text-foreground">
                {item.code}
              </span>
              <span className="text-muted-foreground">
                PC-EE 701 • PE-EE 701C • OE-EE 701B • OE-EE 702C • HM-EE 701
              </span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.025em] leading-tight text-foreground group-hover:text-brand transition-colors">
              {item.title}
            </h3>
            <p className="text-xs sm:text-[13px] leading-[1.5] text-foreground/75 max-w-2xl">
              {item.subtitle}
            </p>
          </a>

          {/* Flush Action Bar */}
          <div className="grid grid-cols-2 sm:flex border-t border-border">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn flex-1 flex items-center justify-between px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-wider text-white bg-brand hover:bg-[#d92f00] transition-colors"
            >
              <span>OPEN IN CHROME</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-1" />
            </a>
            <a
              href={item.downloadUrl}
              download={item.downloadName}
              className="flex items-center justify-center gap-2 border-l border-border bg-background px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground heron-btn-fill"
            >
              <Download className="size-3.5 shrink-0" />
              <span>DOWNLOAD</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function OrganizerCard({ item, indexLabel }) {
  return (
    <article className="group relative flex flex-col justify-between border border-border bg-card hover:border-foreground transition-colors overflow-hidden">
      {/* Hover Corner Crosshairs */}
      <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 z-20 font-mono text-[11px] leading-none text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 z-20 font-mono text-[11px] leading-none text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow">+</span>

      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${item.title} PDF in Chrome`}
        className="flex-1 flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {/* Sharp Low-Poly Geometric Header Band */}
        <div className="relative h-28 w-full overflow-hidden border-b border-border">
          <LowPolyPattern
            seed={item.id}
            cols={6}
            rows={3}
            className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-3.5">
            <div className="flex items-start justify-between gap-2">
              <span className="flex size-9 shrink-0 items-center justify-center border border-foreground/20 bg-white/90 text-foreground">
                <BookOpen className="size-4" style={{ color: item.accent }} />
              </span>
              <span className="border border-foreground/20 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-900">
                {item.sizeLabel}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="bg-foreground/90 text-background px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                {item.code}
              </span>
              <span className="bg-white/85 text-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                {indexLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Text Area */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-heading text-lg font-bold uppercase tracking-[-0.02em] leading-snug text-foreground group-hover:text-brand transition-colors">
              {item.title}
            </h3>
            {item.isOther && (
              <span className="border border-brand text-brand px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider">
                OTHER
              </span>
            )}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {item.isOther ? "ELECTIVE ORGANIZER // G-DRIVE" : "ORGANIZER PDF // G-DRIVE"}
          </p>
        </div>
      </a>

      {/* Flush Architectural Action Footer */}
      <div className="flex items-stretch border-t border-border bg-background/60">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/open flex-1 flex items-center justify-between px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground heron-btn-fill"
        >
          <span>OPEN PDF</span>
          <ArrowRight className="size-3.5 transition-transform group-hover/open:translate-x-0.5" />
        </a>
        <a
          href={item.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`Download ${item.title} (${item.sizeLabel})`}
          aria-label={`Download ${item.title} PDF`}
          className="flex w-12 shrink-0 items-center justify-center border-l border-dashed border-border text-foreground hover:bg-brand hover:text-white hover:border-brand transition-colors"
        >
          <Download className="size-3.5" />
        </a>
      </div>
    </article>
  );
}

function PomNoteCard({ note, indexLabel }) {
  const isMultiPart = note.files.length > 1;
  const primaryFile = note.files[0];

  return (
    <article className="group relative flex flex-col justify-between border border-border bg-card hover:border-foreground transition-colors overflow-hidden">
      {/* Hover Corner Crosshairs */}
      <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 z-20 font-mono text-[11px] leading-none text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 z-20 font-mono text-[11px] leading-none text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow">+</span>

      {/* Top clickable area opens primary PDF */}
      <a
        href={getDriveViewUrl(primaryFile.fileId)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${note.unit} ${note.title} PDF in Chrome`}
        className="flex-1 flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {/* Sharp Low-Poly Geometric Header Band */}
        <div className="relative h-24 w-full overflow-hidden border-b border-border">
          <LowPolyPattern
            seed={note.id}
            palette={note.palette}
            cols={6}
            rows={3}
            className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-3">
            <div className="flex items-start justify-between gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center border border-foreground/20 bg-white/90 text-[#ec4899]">
                <FileText className="size-4" />
              </span>
              <span className="border border-foreground/20 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-900">
                {isMultiPart ? "2 PARTS" : "1 PDF"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="bg-foreground/90 text-background px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                {note.code}
              </span>
              <span className="bg-white/85 text-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                {indexLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="p-3.5 space-y-1">
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand">
            {note.unit}
          </div>
          <h4 className="font-heading text-base font-bold uppercase tracking-[-0.02em] leading-snug text-foreground group-hover:text-brand transition-colors">
            {note.title}
          </h4>
        </div>
      </a>

      {/* Action Footer: Single PDF or Combined Unit 4 (2 Parts inside one card) */}
      {isMultiPart ? (
        <div className="border-t border-border divide-y divide-dashed divide-border bg-background/60">
          {note.files.map((f) => (
            <div key={f.fileId} className="flex items-stretch">
              <a
                href={getDriveViewUrl(f.fileId)}
                target="_blank"
                rel="noopener noreferrer"
                className="group/open flex-1 flex items-center justify-between gap-2 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground heron-btn-fill min-w-0"
              >
                <span className="truncate">{f.label}</span>
                <ArrowRight className="size-3 shrink-0 transition-transform group-hover/open:translate-x-0.5" />
              </a>
              <a
                href={getDriveDownloadUrl(f.fileId)}
                target="_blank"
                rel="noopener noreferrer"
                title={`Download ${note.unit} ${f.label}`}
                aria-label={`Download ${note.unit} ${f.label}`}
                className="flex w-10 shrink-0 items-center justify-center border-l border-dashed border-border text-foreground hover:bg-brand hover:text-white hover:border-brand transition-colors"
              >
                <Download className="size-3" />
              </a>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-stretch border-t border-border bg-background/60">
          <a
            href={getDriveViewUrl(primaryFile.fileId)}
            target="_blank"
            rel="noopener noreferrer"
            className="group/open flex-1 flex items-center justify-between px-3.5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground heron-btn-fill"
          >
            <span>OPEN PDF</span>
            <ArrowRight className="size-3.5 transition-transform group-hover/open:translate-x-0.5" />
          </a>
          <a
            href={getDriveDownloadUrl(primaryFile.fileId)}
            target="_blank"
            rel="noopener noreferrer"
            title={`Download ${note.unit} ${note.title}`}
            aria-label={`Download ${note.unit} ${note.title} PDF`}
            className="flex w-11 shrink-0 items-center justify-center border-l border-dashed border-border text-foreground hover:bg-brand hover:text-white hover:border-brand transition-colors"
          >
            <Download className="size-3.5" />
          </a>
        </div>
      )}
    </article>
  );
}

function PyqSubjectCard({ sub, indexLabel }) {
  return (
    <article className="relative overflow-hidden border border-border bg-card">
      {/* Low-Poly Geometric Top Strip */}
      <div className="relative h-2.5 w-full overflow-hidden border-b border-border">
        <LowPolyPattern
          seed={sub.id}
          cols={12}
          rows={1}
          className="h-full w-full"
        />
      </div>

      {/* Subtle Low-Poly Corner Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-0 h-24 w-56 opacity-20 dark:opacity-15"
        style={{
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      >
        <LowPolyPattern seed={sub.id} cols={5} rows={2} className="h-full w-full" />
      </div>

      <div className="relative z-10 p-4 sm:p-5 space-y-4">
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2.5 flex-wrap min-w-0">
            <span className="font-mono text-[11px] text-disable shrink-0">
              {indexLabel}
            </span>
            <h3 className="font-heading text-base sm:text-lg font-bold uppercase tracking-[-0.02em] text-foreground">
              {sub.name}
            </h3>
            <span className="border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground">
              {sub.code}
            </span>
            {sub.isOther && (
              <span className="border border-brand bg-brand/5 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-brand">
                OTHER SUBJECT
              </span>
            )}
          </div>

          <span className="border border-border bg-background/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground shrink-0">
            {sub.papers.length} {sub.papers.length === 1 ? "PAPER" : "PAPERS"}
          </span>
        </div>

        {/* Flush CAD Hairline Year Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-border border border-border">
          {sub.papers.map((paper, idx) => (
            <a
              key={paper.id}
              href={getDriveViewUrl(paper.id)}
              target="_blank"
              rel="noopener noreferrer"
              title={`Open ${sub.name} ${paper.year} (${paper.label}) in Chrome`}
              aria-label={`Open ${sub.name} ${paper.year} PYQ (${paper.label})`}
              className="group flex flex-col justify-between gap-1.5 bg-background px-3 py-2.5 transition-colors hover:bg-foreground hover:text-background"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-sm font-bold text-foreground group-hover:text-brand transition-colors">
                  {paper.year}
                </span>
                <ExternalLink className="size-3 text-disable group-hover:text-background/80 shrink-0" />
              </div>
              <div className="flex items-center justify-between gap-1 font-mono text-[10px] uppercase text-muted-foreground group-hover:text-background/70">
                <span className="truncate">{paper.label}</span>
                <span className="shrink-0 opacity-70">#{String(idx + 1).padStart(2, "0")}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export function StudyMaterialView() {
  const [selectedPyqSubject, setSelectedPyqSubject] = useState("ALL");

  const syllabusItems = STUDY_MATERIALS.filter((m) => m.category === "Syllabus");
  const mainOrganizers = STUDY_MATERIALS.filter(
    (m) => m.category === "Organizer" && !m.isOther
  );
  const otherOrganizers = STUDY_MATERIALS.filter(
    (m) => m.category === "Organizer" && m.isOther
  );
  const totalPyqs = PYQ_SUBJECTS.reduce((sum, s) => sum + s.papers.length, 0);

  const visibleMainPyqs =
    selectedPyqSubject === "ALL"
      ? PYQ_SUBJECTS.filter((s) => !s.isOther)
      : PYQ_SUBJECTS.filter((s) => !s.isOther && s.id === selectedPyqSubject);

  const visibleOtherPyqs =
    selectedPyqSubject === "ALL"
      ? PYQ_SUBJECTS.filter((s) => s.isOther)
      : PYQ_SUBJECTS.filter((s) => s.isOther && s.id === selectedPyqSubject);

  return (
    <div className="space-y-10">
      {/* ================================================================
       * [01] SYLLABUS
       * ================================================================ */}
      <section className="space-y-4">
        <SectionHeader
          index="[01]"
          title="SYLLABUS"
          meta="MAKAUT B.TECH EE SEM-VII"
        />

        <div className="space-y-4">
          {syllabusItems.map((item) => (
            <FeaturedSyllabusCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* ================================================================
       * [02] ORGANIZERS (5 Main Subjects on Top, Other Subjects Below)
       * ================================================================ */}
      <section className="space-y-5">
        <SectionHeader
          index="[02]"
          title={`ORGANIZERS — 5 SUBJECTS (${mainOrganizers.length})`}
          meta="GOOGLE DRIVE"
          linkHref={DRIVE_FOLDER_URL}
          linkLabel="DRIVE FOLDER"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mainOrganizers.map((item, idx) => (
            <OrganizerCard
              key={item.id}
              item={item}
              indexLabel={`[${String(idx + 1).padStart(2, "0")}]`}
            />
          ))}
        </div>

        {otherOrganizers.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                OTHER SUBJECT ORGANIZERS ({otherOrganizers.length})
              </span>
              <div className="flex-1 border-t border-dashed border-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherOrganizers.map((item, idx) => (
                <OrganizerCard
                  key={item.id}
                  item={item}
                  indexLabel={`[${String(mainOrganizers.length + idx + 1).padStart(2, "0")}]`}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ================================================================
       * [03] PREVIOUS YEAR QUESTIONS (82 PAPERS, SERIAL 2025 -> 2007)
       * ================================================================ */}
      <section className="space-y-5">
        <SectionHeader
          index="[03]"
          title={`PREVIOUS YEAR QUESTIONS (${totalPyqs})`}
          meta="2007–2025 SERIAL ARCHIVE"
          linkHref={PYQ_FOLDER_URL}
          linkLabel="PYQ FOLDER"
        />

        {/* Hairline Filter Matrix */}
        <div
          role="group"
          aria-label="Filter PYQs by subject"
          className="flex flex-wrap border-t border-l border-border bg-card"
        >
          <button
            type="button"
            onClick={() => setSelectedPyqSubject("ALL")}
            className={`border-r border-b border-border px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors cursor-pointer ${
              selectedPyqSubject === "ALL"
                ? "bg-brand text-white"
                : "text-foreground hover:bg-secondary"
            }`}
          >
            ALL [{totalPyqs}]
          </button>

          {PYQ_SUBJECTS.map((sub) => {
            const isActive = selectedPyqSubject === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedPyqSubject(sub.id)}
                className={`inline-flex items-center gap-2 border-r border-b border-border px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wide transition-colors cursor-pointer ${
                  isActive
                    ? "bg-foreground text-background"
                    : sub.isOther
                    ? "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                <span
                  className="size-1.5 shrink-0"
                  style={{ backgroundColor: isActive ? "#fa3600" : sub.accent }}
                />
                <span>{sub.name}</span>
                <span className={isActive ? "text-background/70 text-[10px]" : "text-disable text-[10px]"}>
                  [{sub.papers.length}]
                </span>
              </button>
            );
          })}
        </div>

        {/* Serial Subject Cards (5 Main First, Other Subjects Below) */}
        <div className="space-y-4">
          {visibleMainPyqs.map((sub, idx) => (
            <div key={sub.id} className="space-y-4">
              <PyqSubjectCard
                sub={sub}
                indexLabel={`[${String(idx + 1).padStart(2, "0")}]`}
              />

              {/* Principle of Management Notes (Unit 1–5, Unit 4 combined into 1 card) */}
              {sub.id === "principal-of-management" && (
                <div className="border border-border bg-background/60 p-4 sm:p-5 space-y-4">
                  <div className="flex items-center gap-3 pb-2 border-b border-dashed border-border">
                    <span className="bg-brand text-white px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
                      NOTES
                    </span>
                    <h4 className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-widest text-foreground shrink-0">
                      PRINCIPLE OF MANAGEMENT NOTES ({POM_NOTES.length} UNITS)
                    </h4>
                    <div className="flex-1 h-px border-t border-dashed border-border" />
                    <a
                      href={POM_NOTES_FOLDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-brand hover:underline shrink-0"
                    >
                      <span>NOTES FOLDER</span>
                      <ExternalLink className="size-3 shrink-0" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {POM_NOTES.map((note, nIdx) => (
                      <PomNoteCard
                        key={note.id}
                        note={note}
                        indexLabel={`[${String(nIdx + 1).padStart(2, "0")}]`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {visibleOtherPyqs.length > 0 && (
            <div className="space-y-4 pt-3">
              {selectedPyqSubject === "ALL" && (
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                    OTHER SUBJECTS &amp; ELECTIVES ({visibleOtherPyqs.length})
                  </span>
                  <div className="flex-1 border-t border-dashed border-border" />
                </div>
              )}

              {visibleOtherPyqs.map((sub, idx) => (
                <PyqSubjectCard
                  key={sub.id}
                  sub={sub}
                  indexLabel={`[${String(5 + idx + 1).padStart(2, "0")}]`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
