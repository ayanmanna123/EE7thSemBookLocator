import { ArrowRight } from "lucide-react";

export function TocView({
  tocData,
  subject,
  onFilterByChapter,
  onSelectPage,
}) {
  const parts = tocData?.parts || [];
  const totalChapters = tocData?.chapters?.length || 0;

  return (
    <div className="space-y-8">
      {/* Top Blueprint Meta Bar */}
      <div className="relative border border-border bg-card">
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border px-4 sm:px-5 py-2.5 bg-background/60 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-brand text-white px-1.5 py-0.5 font-bold">[02]</span>
            <span>PARTS &amp; CHAPTERS ATLAS // {subject?.bookTitle || subject?.name}</span>
          </div>
          <span>
            {parts.length} PARTS • {totalChapters} CHAPTERS
          </span>
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 heron-graph-bg">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.025em] leading-[1.02] text-foreground">
            {subject?.name} — Complete Hierarchy
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            PP. 1–{subject?.totalPages || 1134}
          </span>
        </div>
      </div>

      {/* Parts Stack */}
      <div className="space-y-6">
        {parts.map((pt, ptIdx) => (
          <section
            key={pt.id}
            className="relative border border-border bg-card overflow-hidden"
          >
            {/* Part Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border px-5 sm:px-6 py-4 bg-background/70">
              <div className="flex items-center gap-3 flex-wrap min-w-0">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider bg-foreground text-background px-2 py-1 shrink-0">
                  {pt.id}
                </span>
                <span className="font-mono text-[11px] text-disable shrink-0">
                  [{String(ptIdx + 1).padStart(2, "0")}]
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold uppercase tracking-[-0.02em] text-foreground">
                  {pt.title}
                </h3>
              </div>

              <span className="font-mono text-[11px] font-medium uppercase tracking-wider border border-border bg-card px-2.5 py-1 text-foreground shrink-0 self-start sm:self-auto">
                PP. {pt.start_page}–{pt.end_page}
              </span>
            </div>

            {/* Chapters List */}
            <div className="divide-y divide-border">
              {(pt.chapters || []).map((ch) => {
                const chapLabel = `${ch.id}: ${ch.title}`;

                return (
                  <div key={ch.id} className="p-5 sm:p-6 space-y-4">
                    {/* Chapter Header Row */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <h4 className="font-heading text-base sm:text-lg font-bold tracking-[-0.015em] text-foreground">
                        <span className="font-mono text-xs uppercase text-brand mr-2">
                          {ch.id}
                        </span>
                        {ch.title}
                      </h4>

                      <div className="flex items-center gap-2 flex-wrap shrink-0">
                        <button
                          type="button"
                          onClick={() => onFilterByChapter(chapLabel)}
                          className="group inline-flex items-center gap-1.5 border border-foreground bg-transparent px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground heron-btn-fill cursor-pointer"
                        >
                          <span>INDEX TOPICS</span>
                          <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectPage(ch.start_page)}
                          className="border border-border bg-secondary px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-foreground hover:bg-brand hover:border-brand hover:text-white transition-colors cursor-pointer"
                          title="Inspect chapter start page"
                        >
                          PP. {ch.start_page}–{ch.end_page}
                        </button>
                      </div>
                    </div>

                    {/* Sections Hairline Matrix */}
                    {(ch.sections || []).length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
                        {ch.sections.map((sc) => (
                          <div
                            key={sc.id}
                            className="bg-background/80 p-3.5 space-y-2 hover:bg-background transition-colors"
                          >
                            <div className="flex items-start justify-between gap-2 text-xs font-semibold text-foreground">
                              <span className="leading-snug">
                                <span className="font-mono text-muted-foreground mr-1.5">
                                  {sc.id}
                                </span>
                                {sc.title}
                              </span>
                              <button
                                type="button"
                                onClick={() => onSelectPage(sc.start_page)}
                                className="font-mono text-[11px] font-bold uppercase text-brand hover:underline shrink-0 cursor-pointer"
                                title="Inspect section page"
                              >
                                P.{sc.start_page}
                              </button>
                            </div>

                            {/* Subsections */}
                            {(sc.subsections || []).length > 0 && (
                              <div className="space-y-1 pl-3 border-l border-dashed border-border">
                                {sc.subsections.map((sub, subIdx) => (
                                  <div
                                    key={subIdx}
                                    className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground"
                                  >
                                    <span className="truncate">
                                      {sub.id && (
                                        <span className="font-mono text-[10px] mr-1.5 text-disable">
                                          {sub.id}
                                        </span>
                                      )}
                                      {sub.title}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onSelectPage(sub.start_page)}
                                      className="font-mono text-[10px] font-semibold uppercase text-foreground/80 hover:text-brand hover:underline shrink-0 cursor-pointer"
                                      title="Inspect subsection page"
                                    >
                                      P.{sub.start_page}
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
