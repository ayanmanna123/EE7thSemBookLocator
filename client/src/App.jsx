import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { SUBJECTS, DEFAULT_SUBJECT_ID } from "@/config/subjects";
import { useSubjectData } from "@/hooks/useSubjectData";
import { Header } from "@/components/layout/Header";
import { SearchView } from "@/views/SearchView";
import { CustomCursor } from "@/components/common/CustomCursor";
import { AlertCircle, RefreshCw, Loader2 } from "lucide-react";

const LandingView = lazy(() =>
  import("@/views/LandingView").then((m) => ({ default: m.LandingView }))
);
const TocView = lazy(() => import("@/views/TocView").then((m) => ({ default: m.TocView })));
const PageInspectorView = lazy(() =>
  import("@/views/PageInspectorView").then((m) => ({ default: m.PageInspectorView }))
);
const AiLocatorView = lazy(() =>
  import("@/views/AiLocatorView").then((m) => ({ default: m.AiLocatorView }))
);
const StudyMaterialView = lazy(() =>
  import("@/views/StudyMaterialView").then((m) => ({ default: m.StudyMaterialView }))
);
const KnowMoreModal = lazy(() =>
  import("@/components/modals/KnowMoreModal").then((m) => ({ default: m.KnowMoreModal }))
);

export function App() {
  const [activeSubjectId, setActiveSubjectId] = useState(DEFAULT_SUBJECT_ID);
  const activeSubject =
    SUBJECTS.find((s) => s.id === activeSubjectId) || SUBJECTS[0];

  const {
    loading,
    error,
    tocData,
    indexData,
    allSearchData,
    allSubjectsDataMap,
  } = useSubjectData(SUBJECTS, activeSubjectId);

  const [activeTab, setActiveTab] = useState("home");
  const [query, setQuery] = useState("");
  const [selectedPart, setSelectedPart] = useState("ALL");
  const [selectedChapter, setSelectedChapter] = useState("ALL");
  const [includeSubtopics, setIncludeSubtopics] = useState(true);
  const [showPageBreakdown, setShowPageBreakdown] = useState(true);
  const [inspectorPage, setInspectorPage] = useState(
    activeSubject?.defaultInspectorPage || 523
  );

  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("ee7th_theme");
      if (saved !== null) return saved === "dark";
      return false; // Default: Light theme
    } catch {
      return false;
    }
  });
  const [aiInitialQuery, setAiInitialQuery] = useState("");
  const [modalState, setModalState] = useState({
    isOpen: false,
    topicText: "",
    parentTopic: "",
  });

  const searchInputRef = useRef(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("ee7th_theme", isDarkMode ? "dark" : "light");
    } catch {
      /* ignore theme persistence error */
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setActiveTab("search");
        setTimeout(() => {
          searchInputRef.current?.focus();
        }, 50);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelectPage = (pageNum, targetSubjectId) => {
    if (targetSubjectId && targetSubjectId !== activeSubjectId) {
      handleSubjectChange(targetSubjectId, true);
    }
    const currentSub =
      (targetSubjectId && SUBJECTS.find((s) => s.id === targetSubjectId)) ||
      activeSubject;
    const pg = Math.max(
      1,
      Math.min(currentSub?.totalPages || 1134, parseInt(pageNum, 10) || 1)
    );
    setInspectorPage(pg);
    setActiveTab("page");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectTopic = (topicName, targetSubjectId) => {
    if (targetSubjectId && targetSubjectId !== activeSubjectId) {
      handleSubjectChange(targetSubjectId, true);
    }
    setActiveTab("search");
    setQuery(topicName);
    setSelectedPart("ALL");
    setSelectedChapter("ALL");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFilterByChapter = (chapLabel) => {
    setActiveTab("search");
    setQuery("");
    setSelectedPart("ALL");
    setSelectedChapter(chapLabel);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenKnowMore = (topicText, parentTopic = "", targetSubjectId = "") => {
    const sub =
      (targetSubjectId && SUBJECTS.find((s) => s.id === targetSubjectId)) ||
      activeSubject;
    setModalState({
      isOpen: true,
      topicText,
      parentTopic,
      subject: sub,
    });
  };

  const handleSubjectChange = (subjectId, keepQuery = false) => {
    setActiveSubjectId(subjectId);
    if (!keepQuery) {
      setQuery("");
    }
    setSelectedPart("ALL");
    setSelectedChapter("ALL");
    const sub = SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0];
    setInspectorPage(sub.defaultInspectorPage || 1);
  };

  const handleAskAi = (promptText = "") => {
    setAiInitialQuery(promptText);
    setActiveTab("ai");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors selection:bg-brand/20 selection:text-brand">
      <CustomCursor />
      <Header
        subject={activeSubject}
        subjects={SUBJECTS}
        onSelectSubject={handleSubjectChange}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      <main className={activeTab === "home" ? "flex-1 w-full" : "flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6"}>
        {activeTab === "home" && (
          <Suspense
            fallback={
              <div className="py-24 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <Loader2 className="size-7 animate-spin text-brand" />
                <span className="font-mono text-xs uppercase tracking-wider">Loading EE7 Atlas...</span>
              </div>
            }
          >
            <LandingView
              onNavigate={setActiveTab}
              onSelectSubject={(subId) => handleSubjectChange(subId, false)}
            />
          </Suspense>
        )}

        {activeTab === "materials" && (
          <Suspense
            fallback={
              <div className="py-20 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <Loader2 className="size-8 animate-spin text-brand" />
                <span className="font-mono text-xs uppercase tracking-wider">Loading study material...</span>
              </div>
            }
          >
            <StudyMaterialView />
          </Suspense>
        )}

        {activeTab !== "home" && activeTab !== "materials" && loading && (
          <div className="py-24 flex flex-col items-center justify-center text-center space-y-5">
            <div className="size-16 border border-border bg-card p-3 flex items-center justify-center">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                aria-label="EE7 Atlas Logo"
                className="size-full text-foreground animate-pulse"
              >
                <polygon
                  points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <polyline
                  points="5,10.5 18,18 31,10.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <line x1="18" y1="18" x2="18" y2="33" stroke="currentColor" strokeWidth="1.5" />
                <polygon
                  points="18,10 25,14 25,22 18,26 11,22 11,14"
                  stroke="#fa3600"
                  strokeWidth="1.4"
                  strokeDasharray="2 2"
                />
              </svg>
            </div>
            <div className="space-y-1.5">
              <h2 className="font-heading text-lg font-bold uppercase tracking-[-0.02em] text-foreground">
                Loading {activeSubject.name}...
              </h2>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Indexing Table of Contents, Chapters &amp; Topics
              </p>
            </div>
          </div>
        )}

        {activeTab !== "home" && activeTab !== "materials" && error && !loading && (
          <div className="max-w-md mx-auto my-16 border border-brand bg-brand/5 p-6 text-center space-y-4">
            <AlertCircle className="size-7 text-brand mx-auto" />
            <h2 className="font-heading text-base font-bold uppercase tracking-[-0.015em] text-foreground">
              Failed to load subject data
            </h2>
            <p className="text-xs text-muted-foreground">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 border border-brand bg-brand px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-white hover:bg-[#d92f00] transition-colors cursor-pointer"
            >
              <RefreshCw className="size-3.5" />
              <span>RETRY</span>
            </button>
          </div>
        )}

        {activeTab !== "home" && activeTab !== "materials" && !loading && !error && (
          <Suspense
            fallback={
              <div className="py-20 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <Loader2 className="size-8 animate-spin text-sky-500" />
                <span className="text-xs font-bold">Loading view...</span>
              </div>
            }
          >
            {activeTab === "search" && (
              <SearchView
                subject={activeSubject}
                subjects={SUBJECTS}
                allSearchData={allSearchData}
                allSubjectsDataMap={allSubjectsDataMap}
                tocData={tocData}
                query={query}
                setQuery={setQuery}
                selectedPart={selectedPart}
                setSelectedPart={setSelectedPart}
                selectedChapter={selectedChapter}
                setSelectedChapter={setSelectedChapter}
                includeSubtopics={includeSubtopics}
                setIncludeSubtopics={setIncludeSubtopics}
                showPageBreakdown={showPageBreakdown}
                setShowPageBreakdown={setShowPageBreakdown}
                onSelectPage={handleSelectPage}
                onSelectTopic={handleSelectTopic}
                onOpenKnowMore={handleOpenKnowMore}
                onSwitchSubject={(subId) => handleSubjectChange(subId, true)}
                onAskAi={handleAskAi}
                searchInputRef={searchInputRef}
              />
            )}

            {activeTab === "toc" && (
              <TocView
                tocData={tocData}
                subject={activeSubject}
                onFilterByChapter={handleFilterByChapter}
                onSelectPage={handleSelectPage}
              />
            )}

            {activeTab === "page" && (
              <PageInspectorView
                subject={activeSubject}
                tocData={tocData}
                indexData={indexData}
                currentPage={inspectorPage}
                setCurrentPage={setInspectorPage}
                showPageBreakdown={showPageBreakdown}
                onSelectTopic={handleSelectTopic}
                onOpenKnowMore={handleOpenKnowMore}
              />
            )}

            {activeTab === "ai" && (
              <AiLocatorView
                subjects={SUBJECTS}
                activeSubject={activeSubject}
                allSearchData={allSearchData}
                allSubjectsDataMap={allSubjectsDataMap}
                tocData={tocData}
                onSwitchSubject={(subId) => handleSubjectChange(subId, true)}
                onSelectPage={handleSelectPage}
                onSelectTopic={handleSelectTopic}
                initialQuery={aiInitialQuery}
              />
            )}
          </Suspense>
        )}
      </main>

      <Suspense fallback={null}>
        {modalState.isOpen && (
          <KnowMoreModal
            isOpen={modalState.isOpen}
            onClose={(open) => setModalState((prev) => ({ ...prev, isOpen: open }))}
            topicText={modalState.topicText}
            parentTopic={modalState.parentTopic}
            subject={modalState.subject || activeSubject}
            allSearchData={allSearchData}
            onOpenTopic={handleOpenKnowMore}
            onAskAi={handleAskAi}
          />
        )}
      </Suspense>

      {activeTab !== "home" && (
        <footer className="border-t border-border bg-background py-5 text-xs text-muted-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider">
            <button
              type="button"
              onClick={() => {
                setActiveTab("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="hover:text-brand transition-colors cursor-pointer"
            >
              EE7 ATLAS // BOOK LOCATOR
            </button>
            <div>
              {activeSubject.name} ({activeSubject.code}) • {activeSubject.bookTitle}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
