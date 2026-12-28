import { useState } from "react";
import { HighlightText } from "@/components/common/HighlightText";
import { getAllUniquePages } from "@/lib/searchUtils";
import { Copy, Check, ArrowRight } from "lucide-react";

export function SpotlightCard({
  entry,
  query = "",
  subject,
  onSelectPage,
  onOpenKnowMore,
}) {
  const [copied, setCopied] = useState(false);

  if (!query || !entry) return null;

  const allPages = getAllUniquePages(entry);
  const directPages =
    entry.pages && entry.pages.length > 0 ? entry.pages : allPages.slice(0, 8);

  if (allPages.length === 0 && !entry.see) return null;

  const cardSubject = entry._sourceSubject || subject;
  const targetSubId = cardSubject?.id || subject?.id;
  const searchUrls = cardSubject?.getSearchUrls
    ? cardSubject.getSearchUrls(entry.topic)
    : null;

  const handleCopy = () => {
    navigator.clipboard.writeText(allPages.join(", "));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative border border-foreground bg-card overflow-hidden">
      {/* Vermilion Top Strip */}
      <div className="flex items-center justify-between gap-2 bg-brand text-white px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider">
        <span>[00] // INSTANT TOP MATCH</span>
        <span>
          {allPages.length} PAGE REF{allPages.length === 1 ? "" : "S"}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Topic + Meta + Actions */}
        <div className="lg:col-span-8 p-5 sm:p-6 space-y-3 border-b lg:border-b-0 lg:border-r border-dashed border-border">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.025em] leading-[1.05] text-foreground">
            <HighlightText text={entry.topic} query={query} />
          </h3>

          <div className="flex items-center gap-1.5 flex-wrap font-mono text-[10px] uppercase tracking-wider">
            {(entry.parts || []).map((pt, idx) => (
              <span
                key={idx}
                className="border border-border bg-secondary px-2 py-0.5 text-foreground/80"
              >
                {pt}
              </span>
            ))}
            {(entry.chapters || []).map((ch, idx) => (
              <span
                key={idx}
                className="border border-border bg-background px-2 py-0.5 text-foreground"
              >
                {ch}
              </span>
            ))}
          </div>

          {allPages.length > directPages.length && (
            <div className="text-xs text-muted-foreground">
              <span className="font-mono text-[10px] uppercase tracking-wider text-foreground">
                ALL PAGES ({entry.subtopics?.length || 0} SUBTOPICS):{" "}
              </span>
              <span className="font-mono text-brand font-bold">
                {allPages.join(", ")}
              </span>
            </div>
          )}

          {/* Web Actions */}
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <button
              type="button"
              onClick={() => onOpenKnowMore(entry.topic, "", targetSubId)}
              className="group inline-flex items-center gap-1.5 border border-foreground bg-foreground text-background px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider hover:bg-brand hover:border-brand hover:text-white transition-colors cursor-pointer"
            >
              <span>KNOW MORE</span>
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </button>

            {searchUrls && (
              <>
                {[
                  { label: "GOOGLE", href: searchUrls.google },
                  { label: "WIKI", href: searchUrls.wikipedia },
                  { label: "YOUTUBE", href: searchUrls.youtube },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground/80 hover:border-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Right Side: Direct Pages + Copy All */}
        <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-4 heron-graph-bg">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              DIRECT PAGE JUMP
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {directPages.map((p, idx) => {
                const firstPg = parseInt(String(p).split(/[-–]/)[0], 10) || 1;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectPage(firstPg, targetSubId)}
                    className="border border-foreground bg-background px-3 py-1.5 font-mono text-sm font-bold text-foreground hover:bg-brand hover:border-brand hover:text-white transition-colors cursor-pointer"
                    title={`Inspect Page ${p}`}
                  >
                    P. {p}
                  </button>
                );
              })}
            </div>
          </div>

          {allPages.length > 0 && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex w-full items-center justify-center gap-2 border border-border bg-background px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground heron-btn-fill cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-brand" />
                  <span>COPIED ALL ({allPages.length})</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>COPY ALL PAGES ({allPages.length})</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
