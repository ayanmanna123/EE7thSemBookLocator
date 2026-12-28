export function PartRibbon({
  tocData,
  selectedPart,
  onSelectPart,
  totalPages,
}) {
  const parts = tocData?.parts || [];
  const maxPage =
    totalPages ||
    (parts.length > 0 && parts[parts.length - 1]?.end_page) ||
    1134;

  return (
    <div
      role="group"
      aria-label="Filter by book part"
      className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-t border-l border-border bg-background/60"
    >
      {/* ALL Cell */}
      <button
        type="button"
        onClick={() => onSelectPart("ALL")}
        aria-label="Show all book parts"
        className={`group relative flex flex-col justify-between border-r border-b border-border p-3 text-left transition-colors cursor-pointer ${
          selectedPart === "ALL"
            ? "bg-foreground text-background"
            : "bg-transparent text-foreground hover:bg-card hover:heron-graph-bg"
        }`}
      >
        {selectedPart === "ALL" && (
          <span aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] bg-brand" />
        )}
        <div className="flex items-center justify-between gap-1 font-mono text-[11px] font-medium uppercase">
          <span className={selectedPart === "ALL" ? "text-brand font-bold" : "text-foreground"}>
            ALL
          </span>
          <span className={selectedPart === "ALL" ? "text-background/70 text-[10px]" : "text-muted-foreground text-[10px]"}>
            1–{maxPage}
          </span>
        </div>
        <div
          className={`mt-2 text-[11px] font-semibold uppercase tracking-tight truncate ${
            selectedPart === "ALL" ? "text-background" : "text-foreground/75"
          }`}
        >
          All Book Parts
        </div>
      </button>

      {/* Part Cells */}
      {parts.map((pt) => {
        const label = `${pt.id}: ${pt.title}`;
        const isActive = selectedPart === label;
        const shortId = pt.id === "APPENDICES" ? "APPX" : pt.id;

        return (
          <button
            key={pt.id}
            type="button"
            onClick={() => onSelectPart(isActive ? "ALL" : label)}
            aria-label={`Filter by ${label}`}
            className={`group relative flex flex-col justify-between border-r border-b border-border p-3 text-left transition-colors cursor-pointer ${
              isActive
                ? "bg-foreground text-background"
                : "bg-transparent text-foreground hover:bg-card hover:heron-graph-bg"
            }`}
          >
            {isActive && (
              <span aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] bg-brand" />
            )}
            <div className="flex items-center justify-between gap-1 font-mono text-[11px] font-medium uppercase">
              <span className={isActive ? "text-brand font-bold" : "text-foreground group-hover:text-brand transition-colors"}>
                {shortId}
              </span>
              <span className={isActive ? "text-background/70 text-[10px]" : "text-muted-foreground text-[10px]"}>
                {pt.start_page}–{pt.end_page}
              </span>
            </div>
            <div
              className={`mt-2 text-[11px] font-semibold uppercase tracking-tight truncate ${
                isActive ? "text-background" : "text-foreground/75"
              }`}
              title={pt.title}
            >
              {pt.title}
            </div>
          </button>
        );
      })}
    </div>
  );
}
