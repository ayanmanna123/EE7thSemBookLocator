import { useState } from "react";
import { FileText, BookOpen, ExternalLink, Download, History } from "lucide-react";
import { LowPolyPattern } from "@/components/common/LowPolyPattern";
import {
  PYQ_FOLDER_URL,
  PYQ_SUBJECTS,
  getDriveViewUrl,
  getDriveDownloadUrl,
} from "@/data/pyqs";

const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1ApnKlqsl3BZAQWBDxSyY1B_kBVve6FLv?usp=sharing";

const STUDY_MATERIALS = [
  {
    id: "syllabus-sem7",
    title: "Semester VII Syllabus",
    subtitle: "MAKAUT B.Tech in Electrical Engineering (24 pages)",
    category: "Syllabus",
    url: "/sem7.pdf",
    downloadUrl: "/sem7.pdf",
    downloadName: "MAKAUT_EE_Sem7_Syllabus.pdf",
    sizeLabel: "962 KB",
    accent: "#0ea5e9",
  },
  {
    id: "org-electric-drive",
    title: "Electric Drive",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    url: getDriveViewUrl("1wIJT2OkS9N-7_IWhxM2l5aSft08AdjxS"),
    downloadUrl: getDriveDownloadUrl("1wIJT2OkS9N-7_IWhxM2l5aSft08AdjxS"),
    sizeLabel: "35.0 MB",
    accent: "#38bdf8",
  },
  {
    id: "org-computer-network",
    title: "Computer Network",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    url: getDriveViewUrl("1ivmS2z5qI0BHQ9SKW9ekutFCVqvh-6ex"),
    downloadUrl: getDriveDownloadUrl("1ivmS2z5qI0BHQ9SKW9ekutFCVqvh-6ex"),
    sizeLabel: "24.5 MB",
    accent: "#6366f1",
  },
  {
    id: "org-iot",
    title: "Internet of Things",
    subtitle: "EE 7th Semester Organizer • Google Drive",
    category: "Organizer",
    url: getDriveViewUrl("14wPywHvDG0JySQvxggZXYcwdplxIMMD3"),
    downloadUrl: getDriveDownloadUrl("14wPywHvDG0JySQvxggZXYcwdplxIMMD3"),
    sizeLabel: "30.0 MB",
    accent: "#10b981",
  },
  {
    id: "org-power-generation-economy",
    title: "Power Generation Economy",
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
    subtitle: "Other Subject / Elective Organizer • Google Drive",
    category: "Organizer",
    isOther: true,
    url: getDriveViewUrl("1QkvHTokm59lKK84_qIHLUkkrJ6sDDh-M"),
    downloadUrl: getDriveDownloadUrl("1QkvHTokm59lKK84_qIHLUkkrJ6sDDh-M"),
    sizeLabel: "40.5 MB",
    accent: "#a855f7",
  },
];

function MaterialCard({ item }) {
  const Icon = item.category === "Syllabus" ? FileText : BookOpen;

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card/95 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/60 hover:shadow-md overflow-hidden">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${item.title} PDF in new tab`}
        className="flex-1 flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        {/* Low-Poly Geometric Header Art */}
        <div className="relative h-28 w-full overflow-hidden">
          <LowPolyPattern
            seed={item.id}
            cols={6}
            rows={3}
            className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

          <div className="relative z-10 flex h-full items-start justify-between p-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/85 dark:bg-slate-950/75 backdrop-blur-md border border-white/60 dark:border-white/15 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Icon className="size-5 shrink-0" style={{ color: item.accent }} />
            </span>

            <span className="rounded-md bg-white/85 dark:bg-slate-950/75 backdrop-blur-md border border-white/60 dark:border-white/15 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:text-slate-100 shadow-sm">
              {item.sizeLabel}
            </span>
          </div>
        </div>

        {/* Text Content */}
        <div className="p-4 pb-2 space-y-1">
          <h3 className="text-base font-extrabold text-foreground leading-snug group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
            {item.title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {item.subtitle}
          </p>
        </div>
      </a>

      <div className="mx-4 mb-4 mt-2 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
        >
          <ExternalLink className="size-3.5 shrink-0" />
          <span>Open PDF</span>
        </a>

        <a
          href={item.downloadUrl}
          {...(item.downloadName
            ? { download: item.downloadName }
            : { target: "_blank", rel: "noopener noreferrer" })}
          title={`Download ${item.title} (${item.sizeLabel})`}
          aria-label={`Download ${item.title} PDF`}
          className="inline-flex items-center gap-1 rounded-lg border border-border/80 bg-secondary/70 hover:bg-secondary px-2.5 py-1 text-[11px] font-bold text-foreground transition-colors"
        >
          <Download className="size-3.5 shrink-0" />
          <span>Download</span>
        </a>
      </div>
    </div>
  );
}

function PyqSubjectCard({ sub }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/95 shadow-sm">
      {/* Low-Poly Geometric Top Strip */}
      <div className="relative h-2.5 w-full overflow-hidden">
        <LowPolyPattern
          seed={sub.id}
          cols={10}
          rows={1}
          className="h-full w-full"
        />
      </div>

      {/* Subtle Low-Poly Corner Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-28 w-52 opacity-20 dark:opacity-15"
        style={{
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      >
        <LowPolyPattern seed={sub.id} cols={5} rows={2} className="h-full w-full" />
      </div>

      <div className="relative z-10 p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="size-2.5 rounded-full shrink-0"
              style={{ backgroundColor: sub.accent }}
            />
            <h3 className="text-sm sm:text-base font-extrabold text-foreground">
              {sub.name}
            </h3>
            <span className="rounded-md border border-border/70 bg-secondary/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
              {sub.code}
            </span>
            {sub.isOther && (
              <span className="rounded-md border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                Other Subject
              </span>
            )}
          </div>
          <span className="rounded-md bg-card/80 backdrop-blur-xs border border-border/60 px-2 py-0.5 text-[11px] font-bold text-muted-foreground">
            {sub.papers.length} {sub.papers.length === 1 ? "Paper" : "Papers"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {sub.papers.map((paper, idx) => (
            <a
              key={paper.id}
              href={getDriveViewUrl(paper.id)}
              target="_blank"
              rel="noopener noreferrer"
              title={`Open ${sub.name} ${paper.year} (${paper.label}) in Chrome`}
              aria-label={`Open ${sub.name} ${paper.year} PYQ (${paper.label})`}
              className="group flex flex-col justify-between gap-1 rounded-xl border border-border/75 bg-background/80 hover:bg-sky-500/10 hover:border-sky-400/60 px-3 py-2.5 transition-all hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-sm font-extrabold text-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400">
                  {paper.year}
                </span>
                <ExternalLink className="size-3 text-muted-foreground/60 group-hover:text-sky-500 shrink-0" />
              </div>
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-muted-foreground">
                <span className="truncate">{paper.label}</span>
                <span className="shrink-0 opacity-60">#{idx + 1}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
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
    <div className="space-y-8">
      {/* Syllabus Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
            Syllabus ({syllabusItems.length})
          </span>
          <div className="flex-1 h-px bg-border/60" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {syllabusItems.map((item) => (
            <MaterialCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Organizers Section (5 Main Subjects on Top, Other Subjects Below) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
            Organizers — 5 Subjects ({mainOrganizers.length})
          </span>
          <div className="flex-1 h-px bg-border/60" />
          <a
            href={DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline shrink-0"
          >
            <ExternalLink className="size-3 shrink-0" />
            <span>Open Drive Folder</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mainOrganizers.map((item) => (
            <MaterialCard key={item.id} item={item} />
          ))}
        </div>

        {otherOrganizers.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 px-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                Other Subject Organizers ({otherOrganizers.length})
              </span>
              <div className="flex-1 h-px bg-border/50" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherOrganizers.map((item) => (
                <MaterialCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* PYQ Section (Serial Newest -> Oldest) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <History className="size-3.5 text-sky-500 dark:text-sky-400 shrink-0" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
            Previous Year Questions ({totalPyqs})
          </span>
          <div className="flex-1 h-px bg-border/60" />
          <a
            href={PYQ_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline shrink-0"
          >
            <ExternalLink className="size-3 shrink-0" />
            <span>Open PYQ Folder</span>
          </a>
        </div>

        {/* Subject Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setSelectedPyqSubject("ALL")}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold border transition-all cursor-pointer ${
              selectedPyqSubject === "ALL"
                ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white border-transparent shadow-xs"
                : "bg-secondary/60 text-foreground border-border/70 hover:bg-secondary"
            }`}
          >
            All ({totalPyqs})
          </button>

          {PYQ_SUBJECTS.map((sub) => {
            const isActive = selectedPyqSubject === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => setSelectedPyqSubject(sub.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold border transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white border-transparent shadow-xs"
                    : "bg-secondary/60 text-foreground border-border/70 hover:bg-secondary"
                }`}
              >
                <span
                  className="size-2 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? "#ffffff" : sub.accent }}
                />
                <span>{sub.name}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-white/85" : "text-muted-foreground"
                  }`}
                >
                  {sub.papers.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Serial Subject Cards (5 Main Subjects First, Other Subjects Below) */}
        <div className="space-y-4">
          {visibleMainPyqs.map((sub) => (
            <PyqSubjectCard key={sub.id} sub={sub} />
          ))}

          {visibleOtherPyqs.length > 0 && (
            <div className="space-y-3 pt-2">
              {selectedPyqSubject === "ALL" && (
                <div className="flex items-center gap-2 px-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                    Other Subjects ({visibleOtherPyqs.length})
                  </span>
                  <div className="flex-1 h-px bg-border/50" />
                </div>
              )}

              {visibleOtherPyqs.map((sub) => (
                <PyqSubjectCard key={sub.id} sub={sub} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
