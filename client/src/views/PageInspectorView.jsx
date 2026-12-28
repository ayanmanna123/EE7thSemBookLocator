import { useMemo } from "react";
import { TopicCard } from "@/components/cards/TopicCard";
import { pageMatchesNumber } from "@/lib/searchUtils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function PageInspectorView({
  subject,
  tocData,
  indexData = [],
  currentPage = 523,
  setCurrentPage,
  showPageBreakdown = true,
  onSelectTopic,
  onOpenKnowMore,
}) {
  const totalPages = subject?.totalPages || 1134;

  const handlePageChange = (val) => {
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed)) {
      const clamped = Math.max(1, Math.min(totalPages, parsed));
      setCurrentPage(clamped);
    }
  };

  // Find active Part, Chapter, Sections, Subsections for currentPage
  const locationInfo = useMemo(() => {
    let matchedPart = null;
    for (const pt of tocData?.parts || []) {
      if (currentPage >= pt.start_page && currentPage <= pt.end_page) {
        matchedPart = pt;
        break;
      }
    }

    let matchedChap = null;
    for (const ch of tocData?.chapters || []) {
      if (currentPage >= ch.start_page && currentPage <= ch.end_page) {
        matchedChap = ch;
        break;
      }
    }

    const matchedSecs = [];
    const matchedSubs = [];
    if (matchedChap) {
      for (const sc of matchedChap.sections || []) {
        if (currentPage >= sc.start_page && currentPage <= sc.end_page) {
          matchedSecs.push(sc);
          for (const sb of sc.subsections || []) {
            if (sb.start_page === currentPage) {
              matchedSubs.push(sb);
            }
          }
        }
      }
    }

    return { matchedPart, matchedChap, matchedSecs, matchedSubs };
  }, [tocData, currentPage]);

  // Find all index topics referencing this exact page number
  const topicsOnPage = useMemo(() => {
    return (indexData || []).filter(
      (entry) =>
        (entry.pages || []).some((p) => pageMatchesNumber(p, currentPage)) ||
        (entry.subtopics || []).some((s) =>
          (s.pages || []).some((p) => pageMatchesNumber(p, currentPage))
        )
    );
  }, [indexData, currentPage]);

  return (
    <div className="space-y-6">
      {/* Architectural Inspector Frame */}
      <div className="relative border border-border bg-card">
        {/* Corner crosshairs */}
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>

        {/* Meta Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border px-4 sm:px-5 py-2.5 bg-background/60 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-brand text-white px-1.5 py-0.5 font-bold">[03]</span>
            <span>PAGE INSPECTOR // {subject?.bookTitle || subject?.name}</span>
          </div>
          <span>RANGE: 1–{totalPages}</span>
        </div>

        {/* Title + Flush Stepper Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-dashed border-border">
          <div className="space-y-1">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.025em] leading-none text-foreground">
              Page <span className="text-brand">{currentPage}</span> Inspector
            </h2>
            <p className="text-xs text-muted-foreground">
              Inspect active chapter, section hierarchy, and every index topic referencing this page
            </p>
          </div>

          <div className="inline-flex items-stretch border border-border self-start sm:self-auto">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="flex items-center gap-1 border-r border-border bg-background px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-3.5 shrink-0" />
              <span>PREV</span>
            </button>

            <input
              type="number"
              min="1"
              max={totalPages}
              aria-label="Page number"
              value={currentPage}
              onChange={(e) => handlePageChange(e.target.value)}
              className="w-24 bg-card py-1.5 px-2 text-center font-mono text-base font-bold text-brand outline-none focus:bg-background"
            />

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="flex items-center gap-1 border-l border-border bg-background px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <span>NEXT</span>
              <ChevronRight className="size-3.5 shrink-0" />
            </button>
          </div>
        </div>

        {/* Range Slider */}
        <div className="px-5 sm:px-6 py-4 border-b border-border bg-background/40 space-y-2">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>P.001</span>
            <span className="font-bold text-brand">ACTIVE // P.{currentPage}</span>
            <span>P.{totalPages}</span>
          </div>
          <input
            type="range"
            min="1"
            max={totalPages}
            aria-label="Scrub page number"
            value={currentPage}
            onChange={(e) => handlePageChange(e.target.value)}
            className="w-full accent-[#fa3600] cursor-pointer h-1.5 bg-border appearance-none"
          />
        </div>

        {/* Location Hierarchy Blueprint Box */}
        <div className="p-5 sm:p-6 heron-graph-bg space-y-2.5">
          <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
            [LOCATION // P.{currentPage}]
          </div>

          <div className="font-heading text-base sm:text-xl font-bold uppercase tracking-[-0.02em] text-foreground leading-snug">
            {locationInfo.matchedPart
              ? `${locationInfo.matchedPart.id}: ${locationInfo.matchedPart.title}`
              : "FRONT MATTER"}
            {locationInfo.matchedChap && (
              <>
                <span className="font-mono text-disable mx-2">→</span>
                <span className="text-brand">
                  {locationInfo.matchedChap.id}: {locationInfo.matchedChap.title}
                </span>{" "}
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  (PP. {locationInfo.matchedChap.start_page}–{locationInfo.matchedChap.end_page})
                </span>
              </>
            )}
          </div>

          {locationInfo.matchedSecs.length > 0 && (
            <div className="font-mono text-[11px] uppercase tracking-wide text-foreground/85 flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-muted-foreground">SECTION:</span>
              {locationInfo.matchedSecs.map((s, idx) => (
                <span key={s.id} className="border border-border bg-card px-2 py-0.5">
                  {s.id} {s.title} (P.{s.start_page})
                  {idx < locationInfo.matchedSecs.length - 1 ? "" : ""}
                </span>
              ))}
            </div>
          )}

          {locationInfo.matchedSubs.length > 0 && (
            <div className="text-xs text-muted-foreground pt-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-foreground mr-1.5">
                SUBSECTIONS STARTING HERE:
              </span>
              {locationInfo.matchedSubs.map((s) => s.title).join(" • ")}
            </div>
          )}
        </div>
      </div>

      {/* Results Status Strip */}
      <div className="flex items-center justify-between border-y border-dashed border-border py-2.5 px-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        <div>
          FOUND <strong className="text-foreground">{topicsOnPage.length}</strong> INDEX TOPIC
          {topicsOnPage.length === 1 ? "" : "S"} ON{" "}
          <strong className="text-brand">PAGE {currentPage}</strong>
        </div>
      </div>

      {/* Topics List */}
      {topicsOnPage.length > 0 ? (
        <div className="space-y-3">
          {topicsOnPage.map((entry, idx) => (
            <TopicCard
              key={idx}
              entry={entry}
              query={String(currentPage)}
              subject={subject}
              showPageBreakdown={showPageBreakdown}
              onSelectPage={handlePageChange}
              onSelectTopic={onSelectTopic}
              onOpenKnowMore={onOpenKnowMore}
            />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-border bg-card heron-graph-bg p-12 text-center space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            [00] // NO DIRECT REFERENCES
          </div>
          <p className="text-xs text-foreground/75">
            No index topics directly reference Page {currentPage}. Use PREV / NEXT or the slider above.
          </p>
        </div>
      )}
    </div>
  );
}
