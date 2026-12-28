import { useState, useMemo, useEffect } from "react";
import { Search, X, ArrowRight, ChevronDown } from "lucide-react";
import { PartRibbon } from "@/components/layout/PartRibbon";
import { SpotlightCard } from "@/components/cards/SpotlightCard";
import { TopicCard } from "@/components/cards/TopicCard";
import { scoreEntry } from "@/lib/searchUtils";

const SEARCH_HISTORY_KEY = "ee7th_recent_searches";

function getRecentSearches() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function SearchView({
  subject,
  subjects = [],
  allSearchData = [],
  allSubjectsDataMap = new Map(),
  tocData,
  query,
  setQuery,
  selectedPart,
  setSelectedPart,
  selectedChapter,
  setSelectedChapter,
  includeSubtopics,
  setIncludeSubtopics,
  showPageBreakdown,
  setShowPageBreakdown,
  onSelectPage,
  onSelectTopic,
  onOpenKnowMore,
  onSwitchSubject,
  onAskAi,
  searchInputRef,
}) {
  const [currentLimit, setCurrentLimit] = useState(24);
  const [recentSearches, setRecentSearches] = useState(getRecentSearches);

  // Auto-persist search queries to localStorage when user types a search term
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length >= 2) {
      const timer = setTimeout(() => {
        setRecentSearches((prev) => {
          const next = [
            trimmed,
            ...prev.filter((s) => s.toLowerCase() !== trimmed.toLowerCase()),
          ].slice(0, 8);
          try {
            localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
          } catch {
            /* ignore storage error */
          }
          return next;
        });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [query]);

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(SEARCH_HISTORY_KEY);
    } catch {
      /* ignore storage clear error */
    }
  };

  const isQuestionLike = useMemo(() => {
    const q = query.trim();
    if (!q) return false;
    return (
      q.includes("?") ||
      q.split(/\s+/).length >= 4 ||
      /^(how|why|what|where|when|explain|describe|difference|compare|which|tell|find)\b/i.test(q)
    );
  }, [query]);

  const isElectricDrives =
    subject.id === "electric-drives" ||
    subject.id === "electric-drives-krishnan";

  const companionSubjectId = isElectricDrives
    ? subject.id === "electric-drives"
      ? "electric-drives-krishnan"
      : "electric-drives"
    : null;

  const companionSubject = useMemo(
    () => subjects.find((s) => s.id === companionSubjectId),
    [subjects, companionSubjectId]
  );

  const [driveScope, setDriveScope] = useState("both"); // "both" | "active" | "companion"

  // 1. Current Subject / Dual-Book Filtered Results
  const filteredResults = useMemo(() => {
    let list = allSearchData.map((it) => ({ ...it, _sourceSubject: subject }));

    if (isElectricDrives && companionSubject) {
      const companionData = allSubjectsDataMap.get(companionSubject.id);
      const companionList = (companionData?.allSearchData || []).map((it) => ({
        ...it,
        _sourceSubject: companionSubject,
      }));

      if (driveScope === "both") {
        list = [...list, ...companionList];
      } else if (driveScope === "companion") {
        list = companionList;
      }
    }

    if (selectedPart !== "ALL") {
      list = list.filter((item) => (item.parts || []).includes(selectedPart));
    }

    if (selectedChapter !== "ALL") {
      list = list.filter((item) => (item.chapters || []).includes(selectedChapter));
    }

    const q = query.trim();
    if (q) {
      const scored = [];
      for (const item of list) {
        const s = scoreEntry(item, q, includeSubtopics);
        if (s > 0) scored.push({ item, s });
      }
      scored.sort((a, b) => b.s - a.s || (a.item.topic || "").localeCompare(b.item.topic || ""));
      return scored.map((x) => x.item);
    }

    return list;
  }, [
    allSearchData,
    selectedPart,
    selectedChapter,
    query,
    includeSubtopics,
    isElectricDrives,
    companionSubject,
    allSubjectsDataMap,
    driveScope,
    subject,
  ]);

  // 2. Cross-Subject Search Matches
  const otherSubjectsMatches = useMemo(() => {
    const q = query.trim();
    if (!q) return [];

    const matches = [];
    for (const otherSub of subjects) {
      if (otherSub.id === subject.id) continue;
      if (
        isElectricDrives &&
        driveScope === "both" &&
        (otherSub.id === "electric-drives" || otherSub.id === "electric-drives-krishnan")
      ) {
        continue;
      }

      const otherData = allSubjectsDataMap.get(otherSub.id);
      if (!otherData || !otherData.allSearchData) continue;

      const scored = [];
      for (const item of otherData.allSearchData) {
        const s = scoreEntry(item, q, includeSubtopics);
        if (s > 0) scored.push({ item, s });
      }

      if (scored.length > 0) {
        scored.sort((a, b) => b.s - a.s || (a.item.topic || "").localeCompare(b.item.topic || ""));
        matches.push({
          subject: otherSub,
          results: scored.map((x) => ({ ...x.item, _sourceSubject: otherSub })),
          count: scored.length,
        });
      }
    }
    return matches;
  }, [query, allSubjectsDataMap, subject.id, subjects, includeSubtopics, isElectricDrives, driveScope]);

  const displayedList = useMemo(() => {
    return filteredResults.slice(0, currentLimit);
  }, [filteredResults, currentLimit]);

  const topMatch = query.trim() ? filteredResults[0] : null;

  // Available chapters filtered by selected part
  const availableChapters = useMemo(() => {
    const allChaps = tocData?.chapters || [];
    if (selectedPart === "ALL") return allChaps;
    const pt = (tocData?.parts || []).find(
      (p) => `${p.id}: ${p.title}` === selectedPart || p.id === selectedPart
    );
    if (!pt) return allChaps;
    return allChaps.filter(
      (ch) =>
        ch.part_id === pt.id ||
        `${ch.part_id}: ${ch.part_title}` === selectedPart
    );
  }, [tocData, selectedPart]);

  const handleClear = () => {
    setQuery("");
    setCurrentLimit(24);
    searchInputRef?.current?.focus();
  };

  const handlePartFilterChange = (val) => {
    setSelectedPart(val);
    setSelectedChapter("ALL");
    setCurrentLimit(24);
  };

  const handleChapterFilterChange = (val) => {
    setSelectedChapter(val);
    if (val !== "ALL") {
      const ch = (tocData?.chapters || []).find(
        (c) => `${c.id}: ${c.title}` === val || c.id === val
      );
      if (ch && ch.part_id) {
        const pt = (tocData?.parts || []).find((p) => p.id === ch.part_id);
        if (pt) {
          setSelectedPart(`${pt.id}: ${pt.title}`);
        }
      }
    }
    setCurrentLimit(24);
  };

  return (
    <div className="space-y-6">
      {/* ================================================================
       * COMMAND HUB (Ruler-tick architectural search frame)
       * ================================================================ */}
      <div className="relative border border-border bg-card">
        {/* Corner crosshairs */}
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>

        {/* Top Meta Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border px-4 sm:px-5 py-2.5 bg-background/60 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-brand text-white px-1.5 py-0.5 font-bold">[01]</span>
            <span>INSTANT TOPIC FINDER // {subject?.bookTitle || subject?.name}</span>
          </div>
          <span>PRESS [ / ] TO FOCUS</span>
        </div>

        {/* Flush Architectural Search Bar */}
        <div className="relative flex items-stretch border-b border-border">
          <div className="flex w-12 shrink-0 items-center justify-center border-r border-dashed border-border text-foreground/60">
            <Search className="size-4" />
          </div>

          <input
            ref={searchInputRef}
            id="main-search-input"
            name="searchQuery"
            aria-label="Search textbook topics, formulas, or page numbers"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentLimit(24);
            }}
            placeholder="Search..."
            className="w-full bg-transparent py-4 px-4 text-base sm:text-lg font-medium text-foreground placeholder:text-disable outline-none transition-colors focus:bg-background/60"
          />

          {query.trim() && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search input"
              title="Clear search"
              className="flex w-12 shrink-0 items-center justify-center border-l border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>
          )}

          {query.trim() && (
            <button
              type="button"
              onClick={() => onOpenKnowMore(query.trim(), "")}
              aria-label="Search query across web resources"
              className="hidden sm:inline-flex items-center gap-2 shrink-0 border-l border-brand bg-brand text-white px-5 font-mono text-[11px] font-medium uppercase tracking-wider hover:bg-[#d92f00] transition-colors cursor-pointer"
            >
              <span>WEB SEARCH</span>
              <ArrowRight className="size-3.5" />
            </button>
          )}
        </div>

        {/* AI Question Prompt Bar */}
        {isQuestionLike && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border bg-brand/5 px-4 sm:px-5 py-3">
            <div className="text-xs leading-relaxed">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-brand text-white px-1.5 py-0.5 mr-2">
                AI
              </span>
              <span className="font-semibold text-foreground">Question detected. </span>
              <span className="text-foreground/75">
                Let Gemini AI locate the exact chapter, section, and page references.
              </span>
            </div>
            <button
              type="button"
              onClick={() => onAskAi?.(query.trim())}
              className="group inline-flex items-center gap-2 border border-brand bg-brand text-white px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider hover:bg-[#d92f00] transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
            >
              <span>ASK AI LOCATOR</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        )}

        {/* Recent Searches */}
        {!query.trim() && recentSearches.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap px-4 sm:px-5 py-3 border-b border-dashed border-border text-xs">
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground mr-1">
              RECENT:
            </span>
            {recentSearches.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setQuery(s)}
                className="border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground hover:border-brand hover:text-brand transition-colors cursor-pointer"
              >
                {s}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClearRecentSearches}
              className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-brand transition-colors cursor-pointer ml-1"
              title="Clear recent searches from local storage"
            >
              [CLEAR]
            </button>
          </div>
        )}

        {/* Electric Drives Dual-Book Scope Selector */}
        {isElectricDrives && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 sm:px-5 py-3 border-b border-dashed border-border bg-secondary/40">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground mr-1">
                DRIVES SCOPE:
              </span>
              {[
                { id: "both", label: "BOTH BOOKS (DUBEY + KRISHNAN)" },
                { id: "active", label: subject.name.toUpperCase() },
                ...(companionSubject
                  ? [{ id: "companion", label: companionSubject.name.toUpperCase() }]
                  : []),
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDriveScope(opt.id)}
                  className={`border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                    driveScope === opt.id
                      ? "bg-brand text-white border-brand"
                      : "bg-background text-foreground border-border hover:border-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {driveScope === "both" && (
              <span className="font-mono text-[10px] uppercase tracking-wider text-brand">
                ● DUAL-BOOK INDEX ACTIVE
              </span>
            )}
          </div>
        )}

        {/* Filters Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-background/40">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Parts Dropdown */}
            <div className="relative inline-flex items-center max-w-[180px] sm:max-w-[205px]">
              <select
                value={selectedPart}
                onChange={(e) => handlePartFilterChange(e.target.value)}
                aria-label="Filter by book part"
                title={selectedPart === "ALL" ? "All Book Parts" : selectedPart}
                className="w-full appearance-none border border-border bg-background hover:border-foreground pl-2.5 pr-7 py-1.5 font-mono text-[11px] font-medium uppercase text-foreground outline-none focus:border-brand cursor-pointer truncate transition-colors"
              >
                <option value="ALL">
                  ALL PARTS ({tocData?.parts?.length || 0})
                </option>
                {(tocData?.parts || []).map((pt) => {
                  const label = `${pt.id}: ${pt.title}`;
                  return (
                    <option key={pt.id} value={label} className="bg-popover text-popover-foreground">
                      {pt.id}: {pt.title}
                    </option>
                  );
                })}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 size-3 text-muted-foreground" />
            </div>

            {/* Chapters Dropdown */}
            <div className="relative inline-flex items-center max-w-[190px] sm:max-w-[220px]">
              <select
                value={selectedChapter}
                onChange={(e) => handleChapterFilterChange(e.target.value)}
                aria-label="Filter by chapter"
                title={selectedChapter === "ALL" ? "All Chapters" : selectedChapter}
                className="w-full appearance-none border border-border bg-background hover:border-foreground pl-2.5 pr-7 py-1.5 font-mono text-[11px] font-medium uppercase text-foreground outline-none focus:border-brand cursor-pointer truncate transition-colors"
              >
                <option value="ALL">
                  {selectedPart === "ALL"
                    ? `ALL CHAPTERS (${tocData?.chapters?.length || 0})`
                    : `CHAPTERS (${availableChapters.length})`}
                </option>
                {availableChapters.map((ch) => {
                  const label = `${ch.id}: ${ch.title}`;
                  return (
                    <option key={ch.id} value={label} className="bg-popover text-popover-foreground">
                      {ch.id}: {ch.title}
                    </option>
                  );
                })}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 size-3 text-muted-foreground" />
            </div>
          </div>

          {/* Search Checkboxes */}
          <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-wide text-muted-foreground flex-wrap">
            <label className="flex items-center gap-2 cursor-pointer hover:text-foreground transition-colors">
              <input
                type="checkbox"
                checked={includeSubtopics}
                onChange={(e) => setIncludeSubtopics(e.target.checked)}
                aria-label="Search inside subtopics"
                className="size-3.5 accent-[#fa3600] cursor-pointer"
              />
              <span>Subtopics</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-foreground transition-colors">
              <input
                type="checkbox"
                checked={showPageBreakdown}
                onChange={(e) => setShowPageBreakdown(e.target.checked)}
                aria-label="Show Part Chapter Section breakdown"
                className="size-3.5 accent-[#fa3600] cursor-pointer"
              />
              <span>Page Breakdown</span>
            </label>
          </div>
        </div>
      </div>

      {/* Part Visual Ribbon (Flush Architectural Grid) */}
      <PartRibbon
        tocData={tocData}
        selectedPart={selectedPart}
        onSelectPart={handlePartFilterChange}
        partColors={subject?.partColors}
        totalPages={subject?.totalPages}
      />

      {/* Spotlight Top Match */}
      {topMatch && (
        <SpotlightCard
          entry={topMatch}
          query={query}
          subject={subject}
          onSelectPage={onSelectPage}
          onOpenKnowMore={onOpenKnowMore}
        />
      )}

      {/* Results Status Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-y border-dashed border-border py-2.5 px-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        <div>
          {query.trim() ? (
            <span>
              FOUND <strong className="text-foreground">{filteredResults.length.toLocaleString()}</strong>{" "}
              RESULT{filteredResults.length === 1 ? "" : "S"} IN{" "}
              <strong className="text-brand">{subject.name}</strong> FOR &ldquo;
              <strong className="text-foreground">{query.trim()}</strong>&rdquo;
            </span>
          ) : (
            <span>
              SHOWING <strong className="text-foreground">{displayedList.length.toLocaleString()}</strong> /{" "}
              <strong className="text-foreground">{filteredResults.length.toLocaleString()}</strong> INDEX ENTRIES
            </span>
          )}
        </div>

        {/* Cross-subject indicator cells */}
        {otherSubjectsMatches.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {otherSubjectsMatches.map(({ subject: matchSub, count }) => (
              <button
                key={matchSub.id}
                type="button"
                onClick={() => onSwitchSubject(matchSub.id)}
                className="inline-flex items-center gap-1.5 border border-brand bg-brand/5 px-2.5 py-0.5 text-[10px] font-medium text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer"
                title={`Switch to ${matchSub.name}`}
              >
                <span>{count} IN {matchSub.shortName || matchSub.name}</span>
                <ArrowRight className="size-3" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. CASE: Current subject has 0 results, but other subjects DO have results */}
      {filteredResults.length === 0 && otherSubjectsMatches.length > 0 && (
        <div className="space-y-6 pt-1">
          <div className="border border-foreground bg-card p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-block bg-brand text-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                  FOUND IN OTHER SUBJECT
                </span>
                <h3 className="font-heading text-xl font-bold uppercase tracking-[-0.02em] text-foreground">
                  No matches in {subject.name} for &ldquo;{query.trim()}&rdquo;
                </h3>
                <p className="text-xs text-muted-foreground">
                  Verified matches found in another indexed textbook below:
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {otherSubjectsMatches.map(({ subject: matchSub, count }) => (
                  <button
                    key={matchSub.id}
                    type="button"
                    onClick={() => onSwitchSubject(matchSub.id)}
                    className="inline-flex items-center gap-2 border border-brand bg-brand text-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider hover:bg-[#d92f00] transition-colors cursor-pointer"
                  >
                    <span>SWITCH TO {matchSub.name} ({count})</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {otherSubjectsMatches.map(({ subject: matchSub, results }) => (
            <div key={matchSub.id} className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider border-b border-border pb-2">
                <div className="flex items-center gap-2">
                  <strong className="text-foreground">
                    {matchSub.name} ({matchSub.bookTitle})
                  </strong>
                  <span className="border border-border bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
                    {results.length} MATCH{results.length === 1 ? "" : "ES"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSwitchSubject(matchSub.id)}
                  className="text-brand hover:underline cursor-pointer"
                >
                  ACTIVATE →
                </button>
              </div>

              <div className="space-y-3">
                {results.slice(0, 30).map((entry, idx) => (
                  <TopicCard
                    key={idx}
                    entry={entry}
                    query={query}
                    subject={matchSub}
                    showPageBreakdown={showPageBreakdown}
                    onSelectPage={(pageNum, subId) => {
                      onSwitchSubject(subId || matchSub.id);
                      onSelectPage(pageNum, subId || matchSub.id);
                    }}
                    onSelectTopic={onSelectTopic}
                    onOpenKnowMore={onOpenKnowMore}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. CASE: 0 results anywhere */}
      {filteredResults.length === 0 && otherSubjectsMatches.length === 0 && (
        <div className="border border-dashed border-border bg-card heron-graph-bg p-12 text-center space-y-5">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            [00] // NO INDEX ENTRY FOUND
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-foreground">
            Nothing matched &ldquo;{query}&rdquo;
          </div>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Ask Gemini AI to locate this topic across all 4 textbooks or open external references:
          </p>
          <div className="flex items-center justify-center gap-3 pt-1 flex-wrap">
            <button
              type="button"
              onClick={() => onAskAi?.(query.trim())}
              className="group inline-flex items-stretch border border-brand bg-brand text-white font-mono text-[11px] font-medium uppercase tracking-wider hover:bg-[#d92f00] transition-colors cursor-pointer"
            >
              <span className="px-5 py-2.5">ASK GEMINI AI</span>
              <span className="flex w-10 items-center justify-center border-l border-dashed border-white/50">
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenKnowMore(query, "")}
              className="group inline-flex items-stretch border border-border bg-background text-foreground font-mono text-[11px] font-medium uppercase tracking-wider heron-btn-fill cursor-pointer"
            >
              <span className="px-5 py-2.5">WEB RESOURCES</span>
              <span className="flex w-10 items-center justify-center border-l border-dashed border-border group-hover:border-current/40">
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>
      )}

      {/* 5. Active Subject Results */}
      {displayedList.length > 0 && (
        <section aria-label="Search Results" className="space-y-3">
          <h2 className="sr-only">Topic Search Results</h2>
          {displayedList.map((entry, idx) => (
            <TopicCard
              key={`${entry.topic}-${entry.index_page || idx}`}
              entry={entry}
              query={query}
              subject={entry._sourceSubject || subject}
              showPageBreakdown={showPageBreakdown}
              onSelectPage={onSelectPage}
              onSelectTopic={onSelectTopic}
              onOpenKnowMore={onOpenKnowMore}
            />
          ))}
        </section>
      )}

      {/* Load More Split Button */}
      {filteredResults.length > currentLimit && (
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setCurrentLimit((prev) => prev + 50)}
            className="group inline-flex items-stretch border border-foreground bg-transparent text-foreground font-mono text-[12px] font-medium uppercase tracking-wider heron-btn-fill cursor-pointer"
          >
            <span className="px-6 py-3">
              SHOW MORE TOPICS ({(filteredResults.length - currentLimit).toLocaleString()} LEFT)
            </span>
            <span className="flex w-12 items-center justify-center border-l border-dashed border-border group-hover:border-current/40">
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      )}

      {/* 6. Other Subjects Also Matched */}
      {displayedList.length > 0 && otherSubjectsMatches.length > 0 && (
        <div className="mt-10 pt-6 border-t border-border space-y-4">
          <div className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            [ALSO FOUND IN OTHER COURSE TEXTBOOKS]
          </div>

          {otherSubjectsMatches.map(({ subject: matchSub, results }) => (
            <div
              key={matchSub.id}
              className="border border-border bg-card p-4 space-y-3"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider border-b border-dashed border-border pb-2">
                <span className="font-bold text-foreground">
                  {matchSub.name} ({results.length} MATCH{results.length === 1 ? "" : "ES"})
                </span>
                <button
                  type="button"
                  onClick={() => onSwitchSubject(matchSub.id)}
                  className="text-brand hover:underline cursor-pointer"
                >
                  SWITCH TO {matchSub.shortName || matchSub.name} →
                </button>
              </div>

              <div className="space-y-3">
                {results.slice(0, 5).map((entry, idx) => (
                  <TopicCard
                    key={idx}
                    entry={entry}
                    query={query}
                    subject={matchSub}
                    showPageBreakdown={showPageBreakdown}
                    onSelectPage={(pageNum, subId) => {
                      onSwitchSubject(subId || matchSub.id);
                      onSelectPage(pageNum, subId || matchSub.id);
                    }}
                    onSelectTopic={onSelectTopic}
                    onOpenKnowMore={onOpenKnowMore}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
