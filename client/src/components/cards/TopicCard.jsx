import { Fragment } from "react";
import { HighlightText } from "@/components/common/HighlightText";
import { getAllUniquePages, pageMatchesNumber } from "@/lib/searchUtils";
import { ArrowRight } from "lucide-react";

export function TopicCard({
  entry,
  query = "",
  subject,
  showPageBreakdown = true,
  onSelectPage,
  onSelectTopic,
  onOpenKnowMore,
}) {
  const q = query.trim().toLowerCase();
  const isExact = q && (entry.topic || "").toLowerCase() === q;
  const directPages = entry.pages || [];
  const allPages = getAllUniquePages(entry);

  const cardSubject = entry._sourceSubject || subject;
  const targetSubId = cardSubject?.id || subject?.id;
  const searchUrls = cardSubject?.getSearchUrls
    ? cardSubject.getSearchUrls(entry.topic)
    : null;

  return (
    <article
      className={`group relative border bg-card transition-colors ${
        isExact
          ? "border-brand"
          : "border-border hover:border-foreground"
      }`}
    >
      {/* Subtle hover corner crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[7px] -left-[4px] font-mono text-[11px] leading-none text-brand opacity-0 group-hover:opacity-100 transition-opacity"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[7px] -right-[4px] font-mono text-[11px] leading-none text-brand opacity-0 group-hover:opacity-100 transition-opacity"
      >
        +
      </span>

      {/* Left Accent Rail (brand for exact match / Krishnan, foreground for others) */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-[3px] ${
          isExact
            ? "bg-brand"
            : entry._sourceSubject?.id === "electric-drives-krishnan"
            ? "bg-brand/70"
            : "bg-foreground/25 group-hover:bg-brand transition-colors"
        }`}
      />

      <div className="p-5 sm:p-6 pl-6 sm:pl-7">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-heading text-lg sm:text-xl font-bold tracking-[-0.02em] leading-tight text-foreground break-words">
                <HighlightText text={entry.topic} query={query} />
              </h3>

              {/* Book Origin Tag */}
              {entry._sourceSubject && (
                <span
                  className={`border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                    entry._sourceSubject.id === "electric-drives-krishnan"
                      ? "border-brand text-brand bg-brand/5"
                      : "border-foreground text-foreground bg-secondary/70"
                  }`}
                >
                  {entry._sourceSubject.shortName || entry._sourceSubject.bookTitle}
                </span>
              )}

              {entry.isToc ? (
                <span className="border border-brand/50 bg-brand/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-brand">
                  {entry.tocKind}
                </span>
              ) : (
                <span className="border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
                  IDX P.{entry.index_page || entry.pages?.[0] || ""}
                </span>
              )}
            </div>

            {/* Meta Chips */}
            <div className="flex items-center gap-1.5 flex-wrap font-mono text-[10px] uppercase tracking-wider">
              {(entry.parts || []).map((pt, idx) => (
                <span
                  key={idx}
                  className="border border-border/80 bg-background px-2 py-0.5 text-muted-foreground"
                >
                  {pt}
                </span>
              ))}
              {(entry.chapters || []).map((ch, idx) => (
                <span
                  key={idx}
                  className="border border-border/80 bg-secondary/60 px-2 py-0.5 text-foreground/85"
                >
                  {ch}
                </span>
              ))}
            </div>

            {/* Web Actions Row */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <button
                type="button"
                onClick={() => onOpenKnowMore(entry.topic, "", targetSubId)}
                className="border border-foreground bg-foreground text-background px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider hover:bg-brand hover:border-brand hover:text-white transition-colors cursor-pointer"
                title="Read live topic explanation & explore resources"
              >
                KNOW MORE
              </button>

              {searchUrls && (
                <>
                  {[
                    { label: "GOOGLE", href: searchUrls.google },
                    { label: "WIKI", href: searchUrls.wikipedia },
                    { label: "YOUTUBE", href: searchUrls.youtube },
                    { label: "TUTORIALS", href: searchUrls.gfg },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-border bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:border-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Direct Page Jump Cells */}
          <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              {directPages.map((p, idx) => {
                const firstPg = parseInt(String(p).split(/[-–]/)[0], 10) || 1;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectPage(firstPg, targetSubId)}
                    className={`border px-2.5 py-1 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      directPages.length > 1
                        ? "border-foreground bg-background text-foreground hover:bg-brand hover:border-brand hover:text-white"
                        : "border-border bg-secondary text-foreground hover:bg-brand hover:border-brand hover:text-white"
                    }`}
                    title={`Inspect Page ${p} in ${cardSubject?.bookTitle || "textbook"}`}
                  >
                    P.{p}
                  </button>
                );
              })}
            </div>

            {entry.subtopics && entry.subtopics.length > 0 && allPages.length > directPages.length && (
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground max-w-xs text-left sm:text-right">
                ALL {allPages.length} PP.: <span className="text-foreground font-semibold">{allPages.join(", ")}</span>
              </div>
            )}
          </div>
        </div>

        {/* Cross-References (See / See Also) */}
        {(entry.see || entry.see_also) && (
          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground border-t border-dashed border-border pt-2.5 flex-wrap font-mono uppercase">
            {entry.see && (
              <span className="inline-flex items-center gap-1.5">
                <span>SEE:</span>
                <button
                  type="button"
                  onClick={() => onSelectTopic(entry.see, targetSubId)}
                  className="font-semibold text-brand hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{entry.see}</span>
                  <ArrowRight className="size-3" />
                </button>
              </span>
            )}
            {entry.see_also && (
              <span className="inline-flex items-center gap-1.5">
                <span>SEE ALSO:</span>
                <button
                  type="button"
                  onClick={() => onSelectTopic(entry.see_also, targetSubId)}
                  className="font-semibold text-brand hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{entry.see_also}</span>
                  <ArrowRight className="size-3" />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Page Trail Breakdown */}
        {showPageBreakdown && entry.page_details && entry.page_details.length > 0 && (
          <div className="mt-3.5 border border-dashed border-border bg-background/70 p-3 space-y-1.5 text-xs">
            {entry.page_details.map((pd, idx) => {
              const firstPg = parseInt(String(pd.page).split(/[-–]/)[0], 10) || 1;
              const crumbs = [
                pd.part ? (
                  <span key="pt" className="text-muted-foreground">
                    {pd.part}
                  </span>
                ) : null,
                pd.chapter ? (
                  <strong key="ch" className="text-foreground font-semibold">
                    {pd.chapter}
                  </strong>
                ) : null,
                pd.section ? (
                  <span key="sec" className="text-brand font-medium">
                    {pd.section}
                  </span>
                ) : null,
                pd.subsection ? (
                  <span key="sub" className="text-foreground/75 italic">
                    {pd.subsection}
                  </span>
                ) : null,
              ].filter(Boolean);

              return (
                <div key={idx} className="flex items-start gap-2 leading-relaxed">
                  <button
                    type="button"
                    onClick={() => onSelectPage(firstPg, targetSubId)}
                    className="font-mono text-[11px] font-bold uppercase text-brand hover:underline shrink-0 cursor-pointer"
                  >
                    P.{pd.page}:
                  </button>
                  <div className="flex items-center gap-1.5 flex-wrap text-muted-foreground">
                    {crumbs.map((crumb, cIdx) => (
                      <Fragment key={cIdx}>
                        {crumb}
                        {cIdx < crumbs.length - 1 && <span className="text-disable">→</span>}
                      </Fragment>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Subtopics Grid */}
        {entry.subtopics && entry.subtopics.length > 0 && (
          <div className="mt-4 space-y-2.5 border-t border-dashed border-border pt-3.5">
            <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              SUBTOPICS [{String(entry.subtopics.length).padStart(2, "0")}]
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
              {entry.subtopics.map((sub, sIdx) => {
                const subMatched =
                  q &&
                  ((sub.topic || "").toLowerCase().includes(q) ||
                    `${entry.topic} ${sub.topic}`.toLowerCase().includes(q) ||
                    (/^\d+$/.test(q) &&
                      (sub.pages || []).some((p) =>
                        pageMatchesNumber(p, parseInt(q, 10))
                      )));

                return (
                  <div
                    key={sIdx}
                    className={`p-2.5 text-xs transition-colors ${
                      subMatched
                        ? "bg-brand/10 text-foreground"
                        : "bg-card hover:bg-secondary/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-foreground flex-1">
                        <span className="font-mono text-disable mr-1.5">↳</span>
                        <HighlightText text={sub.topic} query={query} />
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {(sub.pages || []).map((p, pIdx) => {
                          const firstPg = parseInt(String(p).split(/[-–]/)[0], 10) || 1;
                          return (
                            <button
                              key={pIdx}
                              type="button"
                              onClick={() => onSelectPage(firstPg, targetSubId)}
                              className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-bold text-foreground hover:bg-brand hover:border-brand hover:text-white transition-colors cursor-pointer"
                            >
                              P.{p}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => onOpenKnowMore(sub.topic, entry.topic, targetSubId)}
                          className="border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted-foreground hover:border-foreground hover:text-foreground transition-colors cursor-pointer"
                          title="Know more about subtopic"
                        >
                          INFO
                        </button>
                      </div>
                    </div>

                    {sub.see && (
                      <div className="mt-1 font-mono text-[10px] uppercase text-muted-foreground">
                        SEE:{" "}
                        <button
                          type="button"
                          onClick={() => onSelectTopic(sub.see, targetSubId)}
                          className="font-semibold text-brand hover:underline cursor-pointer"
                        >
                          {sub.see}
                        </button>
                      </div>
                    )}

                    {sub.page_details && sub.page_details.length > 0 && (
                      <div className="mt-1 font-mono text-[10px] text-muted-foreground truncate">
                        {sub.page_details
                          .map((d) => `${d.chapter}${d.section ? ` • ${d.section}` : ""}`)
                          .filter((v, i, a) => a.indexOf(v) === i)
                          .join(" | ")}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
