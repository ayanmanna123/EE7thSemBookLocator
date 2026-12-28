import { useState, useRef, useEffect, useCallback } from "react";
import {
  Search,
  BookOpen,
  Video,
  Code,
  FileText,
  GraduationCap,
  Key,
  RotateCcw,
  Trash2,
  ArrowRight,
  ExternalLink,
  Hexagon,
} from "lucide-react";
import {
  askGeminiTextbookLocator,
  getGeminiApiKey,
  setGeminiApiKey,
  hasGeminiApiKey,
} from "@/services/geminiService";

function ExternalResourceGrid({ topic, subject }) {
  if (!topic || !topic.trim()) return null;
  const cleanTopic = topic.trim();

  const searchUrls = subject?.getSearchUrls
    ? subject.getSearchUrls(cleanTopic)
    : {
        cleanTopic,
        expanded: cleanTopic,
        google: `https://www.google.com/search?q=${encodeURIComponent(`${cleanTopic} ${subject?.name || ""}`)}`,
        wikipedia: `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(cleanTopic)}`,
        youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${cleanTopic} lecture`)}`,
        gfg: `https://www.google.com/search?q=${encodeURIComponent(`site:geeksforgeeks.org ${cleanTopic}`)}`,
        scholar: `https://scholar.google.com/scholar?q=${encodeURIComponent(cleanTopic)}`,
        ietf: `https://www.google.com/search?q=${encodeURIComponent(`site:datatracker.ietf.org ${cleanTopic}`)}`,
      };

  const standardsLabel = subject?.id?.includes("drive")
    ? "NPTEL / Video Lectures"
    : "IETF / RFC Standards";

  const resources = [
    { label: "Google Search", href: searchUrls.google, Icon: Search },
    { label: "Wikipedia", href: searchUrls.wikipedia, Icon: BookOpen },
    { label: "YouTube Lectures", href: searchUrls.youtube, Icon: Video },
    { label: "GeeksforGeeks", href: searchUrls.gfg, Icon: Code },
    { label: standardsLabel, href: searchUrls.ietf, Icon: FileText },
    { label: "Google Scholar", href: searchUrls.scholar, Icon: GraduationCap },
  ];

  return (
    <div className="space-y-2">
      <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        [WEB &amp; VIDEO LEARNING OPTIONS]
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
        {resources.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Search ${cleanTopic} on ${label}`}
            className="group flex items-center justify-between gap-2 bg-background px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <Icon className="size-3.5 shrink-0 text-brand" />
              <span className="truncate">{label}</span>
            </span>
            <ExternalLink className="size-3 text-disable group-hover:text-background/70 shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}

const AI_HISTORY_STORAGE_KEY = "ee7th_ai_locator_queries";

function getStoredHistory() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(AI_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error("Failed to load stored queries from localStorage:", e);
    return [];
  }
}

export function AiLocatorView({
  subjects = [],
  activeSubject,
  allSearchData = [],
  allSubjectsDataMap,
  tocData: _tocData,
  onSwitchSubject,
  onSelectPage,
  initialQuery = "",
}) {
  const [query, setQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(getStoredHistory);
  const [apiKey, setApiKeyState] = useState(getGeminiApiKey());
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const [agentSteps, setAgentSteps] = useState([]);
  const [currentSearchingTopic, setCurrentSearchingTopic] = useState("");

  const inputRef = useRef(null);
  const resultsEndRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  // Sync all queries to localStorage whenever history changes
  useEffect(() => {
    try {
      localStorage.setItem(
        AI_HISTORY_STORAGE_KEY,
        JSON.stringify(history.slice(0, 50))
      );
    } catch (e) {
      console.error("Failed to save queries to localStorage:", e);
    }
  }, [history]);

  const handleAsk = useCallback(
    async (promptToAsk) => {
      const q = (promptToAsk || query).trim();
      if (!q) return;

      if (!hasGeminiApiKey()) {
        setShowKeyModal(true);
        return;
      }

      setLoading(true);
      setError(null);
      setAgentSteps([]);
      setCurrentSearchingTopic(q);

      try {
        const response = await askGeminiTextbookLocator(
          q,
          activeSubject,
          allSearchData,
          allSubjectsDataMap,
          (stepInfo) => {
            setAgentSteps((prev) => [...prev, stepInfo]);
          }
        );
        const newEntry = {
          id: Date.now(),
          question: q,
          subjectId: activeSubject?.id,
          subjectTitle: activeSubject?.name || activeSubject?.title,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          date: new Date().toLocaleDateString([], {
            month: "short",
            day: "numeric",
          }),
          data: response,
        };

        setHistory((prev) => [
          newEntry,
          ...prev.filter(
            (item) => item.question.trim().toLowerCase() !== q.toLowerCase()
          ),
        ]);
        setQuery("");
        setTimeout(() => {
          resultsEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } catch (err) {
        console.error("Gemini Error:", err);
        setError(err.message || "Failed to communicate with Gemini API");
      } finally {
        setLoading(false);
      }
    },
    [query, activeSubject, allSearchData, allSubjectsDataMap]
  );

  // Auto-run if initialQuery passed from search view
  useEffect(() => {
    if (initialQuery && initialQuery.trim() && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      const timer = setTimeout(() => {
        handleAsk(initialQuery.trim());
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [handleAsk, initialQuery]);

  const handleSaveKey = () => {
    setGeminiApiKey(tempKey);
    setApiKeyState(tempKey);
    setShowKeyModal(false);
  };

  const handleClearHistory = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all stored queries from local storage?"
      )
    ) {
      setHistory([]);
      try {
        localStorage.removeItem(AI_HISTORY_STORAGE_KEY);
      } catch {
        /* ignore storage clear error */
      }
    }
  };

  const handleDeleteEntry = (idToDelete) => {
    setHistory((prev) => prev.filter((item) => item.id !== idToDelete));
  };

  const connected = hasGeminiApiKey();

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* ================================================================
       * [04] AI COMMAND FRAME (Heron CAD Drafting Blueprint)
       * ================================================================ */}
      <div className="relative border border-border bg-card">
        {/* Corner crosshairs */}
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -top-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -left-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-[7px] -right-[5px] font-mono text-[13px] leading-none text-foreground/60">+</span>

        {/* Meta Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border px-4 sm:px-5 py-2.5 bg-background/60 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-brand text-white px-1.5 py-0.5 font-bold">[04]</span>
            <span>AI BOOK LOCATOR // TOOL-AUGMENTED INDEX SEARCH</span>
          </div>
          <span>MAX 5 ITERATIONS</span>
        </div>

        {/* Title Row + API Key Cell */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-dashed border-border heron-graph-bg">
          <div className="space-y-1 min-w-0">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.025em] leading-[1.02] text-foreground">
              Textbook Page &amp; Chapter Pinpointer
            </h2>
            {activeSubject && (
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground truncate">
                FOCUSED ON:{" "}
                <strong className="text-brand">{activeSubject.name}</strong>{" "}
                ({activeSubject.bookTitle})
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setTempKey(apiKey);
              setShowKeyModal(true);
            }}
            className="self-start sm:self-auto shrink-0 whitespace-nowrap inline-flex items-center gap-2 border border-border bg-background px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground hover:border-foreground transition-colors cursor-pointer"
          >
            <Key className="size-3.5 text-brand shrink-0" />
            <span>{connected ? "API CONNECTED" : "SET API KEY"}</span>
            <span
              className={`size-2 shrink-0 ${
                connected ? "bg-emerald-500" : "bg-brand animate-pulse"
              }`}
            />
          </button>
        </div>

        {/* Subject Switcher Matrix */}
        {subjects && subjects.length > 1 && (
          <div className="flex items-stretch flex-wrap border-b border-border bg-background/60">
            <span className="flex items-center px-4 py-2 border-r border-border font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              TARGET
            </span>
            {subjects.map((sub) => {
              const isSelected = activeSubject?.id === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onSwitchSubject?.(sub.id)}
                  title={sub.name}
                  className={`border-r border-border px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-foreground text-background"
                      : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {sub.shortName || sub.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Flush Prompt Input Bar */}
        <div className="flex flex-col sm:flex-row items-stretch border-b border-border">
          <div className="relative flex flex-1 items-center">
            <Search className="absolute left-4 size-4 text-foreground/60 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAsk();
                }
              }}
              placeholder={`Ask where any topic is in ${activeSubject?.name || "the textbook"}...`}
              className="w-full bg-transparent py-4 pl-11 pr-4 text-sm sm:text-base font-medium text-foreground placeholder:text-disable outline-none focus:bg-background/60 transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={() => handleAsk()}
            disabled={loading || !query.trim()}
            className="group flex items-stretch justify-center sm:border-l border-t sm:border-t-0 border-brand bg-brand text-white font-mono text-[12px] font-medium uppercase tracking-wider hover:bg-[#d92f00] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
          >
            <span className="flex items-center gap-2 px-6 py-3.5">
              {loading ? (
                <>
                  <RotateCcw className="size-3.5 animate-spin" />
                  <span>LOCATING...</span>
                </>
              ) : (
                <span>FIND PAGES</span>
              )}
            </span>
            {!loading && (
              <span className="flex w-11 items-center justify-center border-l border-dashed border-white/50">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            )}
          </button>
        </div>

        {/* Recent Stored Queries Strip */}
        {history.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap px-4 sm:px-5 py-3 bg-background/40">
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground mr-1">
              RECENT [{history.length}]:
            </span>
            {history.slice(0, 6).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setQuery(item.question)}
                title="Click to fill into prompt box"
                className="group inline-flex items-center gap-1 border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground hover:border-brand hover:text-brand transition-colors cursor-pointer"
              >
                <span className="truncate max-w-[200px]">{item.question}</span>
                <span className="text-[10px] opacity-0 group-hover:opacity-100">↑</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error Banner */}
      {error && (
        <div className="border border-brand bg-brand/5 p-4 space-y-2">
          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand">
            [ERROR] // LOCATION LOOKUP FAILED
          </div>
          <p className="text-xs text-foreground/85">{error}</p>
          <button
            type="button"
            onClick={() => setShowKeyModal(true)}
            className="font-mono text-[11px] font-medium uppercase tracking-wider text-brand hover:underline cursor-pointer"
          >
            CHECK OR UPDATE GEMINI API KEY →
          </button>
        </div>
      )}

      {/* Live Agentic Search Timeline */}
      {loading && (
        <div className="border border-foreground bg-card overflow-hidden">
          <div className="flex items-center justify-between gap-3 bg-foreground text-background px-4 sm:px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="inline-flex items-center gap-2">
              <span className="size-2 bg-brand animate-pulse" />
              <span>AI AGENTIC SEARCH ACTIVE</span>
            </span>
            {currentSearchingTopic && (
              <span className="text-background/80 truncate max-w-[260px]">
                &ldquo;{currentSearchingTopic}&rdquo;
              </span>
            )}
          </div>

          <div className="p-5 space-y-5">
            {currentSearchingTopic && (
              <ExternalResourceGrid
                topic={currentSearchingTopic}
                subject={activeSubject}
              />
            )}

            <div className="space-y-2">
              {agentSteps.length === 0 ? (
                <div className="flex items-center gap-2.5 border border-dashed border-border bg-background p-3.5 font-mono text-xs text-muted-foreground">
                  <RotateCcw className="size-3.5 animate-spin text-brand shrink-0" />
                  <span>Analyzing question and formulating initial textbook keywords...</span>
                </div>
              ) : (
                agentSteps.map((s, idx) => (
                  <div
                    key={idx}
                    className="border border-border bg-background p-3 text-xs space-y-1.5"
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      {s.step && (
                        <span className="bg-brand text-white px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                          STEP {String(s.step).padStart(2, "0")}
                        </span>
                      )}
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {s.type?.replace("_", " ")}
                      </span>
                      <span className="font-medium text-foreground">{s.text}</span>
                    </div>
                    {s.matches && s.matches.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        <span className="font-mono text-[10px] uppercase text-muted-foreground">
                          MATCHES:
                        </span>
                        {s.matches.slice(0, 4).map((m, mIdx) => (
                          <span
                            key={mIdx}
                            className="border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] text-foreground"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stored History Control Bar */}
      {history.length > 0 && (
        <div className="flex items-center justify-between gap-3 border-y border-dashed border-border py-2.5 px-1">
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            STORED QUERIES [{history.length}]
          </span>

          <button
            type="button"
            onClick={handleClearHistory}
            className="inline-flex items-center gap-1.5 border border-border bg-card px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground hover:border-brand hover:text-brand transition-colors cursor-pointer"
            title="Clear all stored queries from local storage"
          >
            <Trash2 className="size-3" />
            <span>CLEAR ALL</span>
          </button>
        </div>
      )}

      {/* Q&A Results Stream */}
      <div className="space-y-6" ref={resultsEndRef}>
        {history.map((entry) => {
          const { question, timestamp, date, data } = entry;
          const { quickAnswer, citations = [], keyPages = [] } = data || {};

          return (
            <article
              key={entry.id}
              className="border border-border bg-card overflow-hidden"
            >
              {/* Question Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border px-5 py-3.5 bg-background/70">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="bg-foreground text-background px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
                    QUERY
                  </span>
                  <h3 className="font-heading text-base sm:text-lg font-bold tracking-[-0.015em] text-foreground truncate">
                    {question}
                  </h3>
                </div>
                <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {date ? `${date} • ` : ""}
                    {timestamp}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteEntry(entry.id)}
                    aria-label="Delete stored query"
                    title="Delete this query"
                    className="border border-border p-1 text-muted-foreground hover:border-brand hover:text-brand transition-colors cursor-pointer"
                  >
                    <Trash2 className="size-3" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Verified Tool Search Strip */}
                {data?.searchedTerms && data.searchedTerms.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap border border-dashed border-border bg-background/60 px-3 py-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand">
                      VERIFIED INDEX:
                    </span>
                    {data.searchedTerms.map((term, tIdx) => (
                      <span
                        key={tIdx}
                        className="border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-foreground"
                      >
                        &ldquo;{term}&rdquo;
                      </span>
                    ))}
                    {data.stepCount && (
                      <span className="font-mono text-[10px] uppercase text-disable">
                        [{data.stepCount} CALL{data.stepCount === 1 ? "" : "S"}]
                      </span>
                    )}
                  </div>
                )}

                {/* Direct Textbook Location Box */}
                {quickAnswer && (
                  <div className="border-l-[3px] border-brand border-y border-r border-border bg-brand/5 p-4 text-xs sm:text-sm font-medium text-foreground leading-relaxed">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand block mb-1">
                      TEXTBOOK LOCATION
                    </span>
                    <span>
                      {typeof quickAnswer === "string"
                        ? quickAnswer
                            .replace(/^\{[\s\S]*?"(?:quickAnswer|answer)"\s*:\s*"/i, "")
                            .replace(/",\s*"citations"[\s\S]*$/i, "")
                            .replace(/\\"/g, '"')
                        : quickAnswer}
                    </span>
                  </div>
                )}

                {/* External Web & Video Options */}
                <ExternalResourceGrid topic={question} subject={activeSubject} />

                {/* Exact Citation Reference Cards */}
                {citations.length > 0 ? (
                  <div className="space-y-3">
                    <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                      EXACT TEXTBOOK CITATIONS [{citations.length}]
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {citations.map((cite, cIdx) => {
                        const matchedSub =
                          subjects.find((s) => s.id === cite.subjectId) ||
                          activeSubject;
                        const pageNum = parseInt(cite.page, 10) || 1;

                        return (
                          <div
                            key={cIdx}
                            className="flex flex-col justify-between border border-border bg-background overflow-hidden hover:border-foreground transition-colors"
                          >
                            <div className="p-4 space-y-2.5">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span className="bg-foreground text-background px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                                  {cite.subjectName || matchedSub?.name}
                                </span>
                                <span className="border border-brand bg-brand/10 px-2 py-0.5 font-mono text-xs font-bold text-brand">
                                  P. {cite.pageRange || cite.page}
                                </span>
                              </div>

                              <div className="font-heading text-sm font-bold uppercase tracking-[-0.01em] text-foreground">
                                {cite.bookTitle}
                              </div>

                              <div className="text-xs space-y-1">
                                {cite.chapter && (
                                  <div className="font-semibold text-foreground">
                                    {cite.chapter}
                                  </div>
                                )}
                                {cite.section && (
                                  <div className="font-mono text-[11px] text-brand">
                                    § {cite.section}
                                  </div>
                                )}
                              </div>

                              {(cite.details || cite.topicsCovered || cite.relevance) && (
                                <p className="text-[11px] text-muted-foreground pt-2 border-t border-dashed border-border leading-relaxed">
                                  {cite.details || cite.topicsCovered || cite.relevance}
                                </p>
                              )}
                            </div>

                            <div className="flex items-stretch border-t border-border bg-card">
                              <button
                                type="button"
                                onClick={() => {
                                  if (
                                    cite.subjectId &&
                                    cite.subjectId !== activeSubject.id
                                  ) {
                                    onSwitchSubject(cite.subjectId);
                                  }
                                  onSelectPage(pageNum, cite.subjectId);
                                }}
                                className="group/btn flex-1 flex items-center justify-between px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground heron-btn-fill cursor-pointer"
                              >
                                <span>OPEN P.{cite.page}</span>
                                <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                              </button>

                              {cite.subjectId &&
                                cite.subjectId !== activeSubject.id && (
                                  <button
                                    type="button"
                                    onClick={() => onSwitchSubject(cite.subjectId)}
                                    className="border-l border-dashed border-border px-3 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
                                  >
                                    SWITCH
                                  </button>
                                )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-brand bg-brand/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs text-foreground/85">
                      No specific reference cards were pinpointed. Try rephrasing or search in the Topic Finder.
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAsk(question)}
                      className="shrink-0 border border-brand bg-brand text-white px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider hover:bg-[#d92f00] transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      RETRY
                    </button>
                  </div>
                )}

                {/* Key Pages Checklist */}
                {keyPages.length > 0 && (
                  <div className="border border-border bg-background/70 p-4 space-y-2.5">
                    <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                      KEY PAGE REFERENCES [{keyPages.length}]
                    </div>
                    <ul className="space-y-1.5">
                      {keyPages.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="text-xs text-foreground/90 flex items-start gap-2"
                        >
                          <Hexagon
                            className="size-3 text-brand mt-0.5 shrink-0"
                            strokeWidth={1.8}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Empty State */}
      {history.length === 0 && !loading && (
        <div className="border border-dashed border-border bg-card heron-graph-bg p-12 text-center space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            [STANDBY // AWAITING QUERY]
          </div>
          <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-foreground">
            Ask Any Topic or Exam Question
          </h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
            Gemini AI searches the verified textbook index to return exact Book Titles, Chapters,
            Sections, and Page Numbers with 1-click jumps into the Page Inspector.
          </p>
        </div>
      )}

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md border border-foreground bg-card overflow-hidden">
            <div className="flex items-center justify-between bg-foreground text-background px-5 py-3 font-mono text-[11px] uppercase tracking-wider">
              <span className="inline-flex items-center gap-2">
                <Key className="size-3.5 text-brand" />
                <span>GEMINI API CONFIGURATION</span>
              </span>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-muted-foreground leading-relaxed">
                Your API key is stored locally in your browser and used solely to query Gemini for
                verified textbook index references.
              </p>

              <div className="space-y-1.5">
                <label className="block font-mono text-[10px] font-medium uppercase tracking-widest text-foreground">
                  GOOGLE GEMINI API KEY
                </label>
                <input
                  type="password"
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  placeholder="AIzaSy... or AQ.Ab8..."
                  className="w-full border border-border bg-background px-3.5 py-2.5 text-xs font-mono text-foreground outline-none focus:border-brand transition-colors"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowKeyModal(false)}
                  className="border border-border bg-background px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground hover:bg-secondary transition-colors cursor-pointer"
                >
                  CANCEL
                </button>
                <button
                  type="button"
                  onClick={handleSaveKey}
                  className="border border-brand bg-brand px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-white hover:bg-[#d92f00] transition-colors cursor-pointer"
                >
                  SAVE &amp; CONNECT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
