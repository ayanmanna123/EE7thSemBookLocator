import { useState } from "react";
import { Sun, Moon, Menu, X, ChevronDown, ArrowRight } from "lucide-react";

function WireframeCubeMark({ className = "size-7" }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <polygon
        points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <polyline
        points="5,10.5 18,18 31,10.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line x1="18" y1="18" x2="18" y2="33" stroke="currentColor" strokeWidth="1.4" />
      <polygon
        points="18,10 25,14 25,22 18,26 11,22 11,14"
        stroke="#fa3600"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

export function Header({
  subject,
  subjects = [],
  onSelectSubject,
  activeTab,
  onChangeTab,
  isDarkMode,
  onToggleTheme,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "search", label: "TOPIC FINDER" },
    { id: "toc", label: "ATLAS" },
    { id: "page", label: "PAGES" },
    { id: "materials", label: "STUDY MATERIAL" },
  ];

  const handleNavClick = (tabId) => {
    onChangeTab(tabId);
    setMobileMenuOpen(false);
  };

  const showSubjectPicker =
    activeTab !== "home" && activeTab !== "materials" && subjects.length > 1;

  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur-sm border-b border-border transition-colors">
      <div className="flex h-[60px] w-full items-stretch justify-between">
        {/* Left Half: Wireframe Cube Mark + Bold Uppercase Wordmark (+ Subject Picker inside tool views) */}
        <div className="flex items-center gap-4 pl-4 sm:pl-6 pr-3 min-w-0">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            aria-label="Go to EE7 Atlas landing page"
            className="flex items-center gap-2.5 text-foreground hover:text-brand transition-colors shrink-0 cursor-pointer"
          >
            <WireframeCubeMark className="size-7 shrink-0" />
            <span className="font-heading text-base sm:text-lg font-bold uppercase tracking-[-0.02em] whitespace-nowrap">
              EE7 ATLAS
            </span>
          </button>

          {showSubjectPicker && (
            <div className="hidden sm:flex items-center border-l border-border pl-4 h-full min-w-0">
              <div className="relative inline-flex items-center min-w-0">
                <select
                  value={subject?.id}
                  onChange={(e) => onSelectSubject(e.target.value)}
                  aria-label="Select textbook subject"
                  title={subject?.bookTitle || subject?.name}
                  className="appearance-none bg-transparent border border-border hover:border-foreground pl-2.5 pr-7 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground cursor-pointer outline-none transition-colors focus:border-brand max-w-[190px] md:max-w-[230px] truncate"
                >
                  {subjects.map((sub) => (
                    <option
                      key={sub.id}
                      value={sub.id}
                      className="bg-popover text-popover-foreground"
                    >
                      {sub.shortName ? `${sub.shortName} — ${sub.name}` : sub.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 size-3.5 text-muted-foreground" />
              </div>
            </div>
          )}
        </div>

        {/* Right Half: Flush Hairline-Bordered Architectural Grid Cells */}
        <div className="hidden lg:flex items-stretch shrink-0">
          <nav
            role="tablist"
            aria-label="Primary Navigation"
            className="flex items-stretch"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center justify-center border-l border-border px-5 xl:px-6 font-mono text-[12px] font-medium uppercase tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "bg-foreground text-background"
                      : "text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[2px] bg-brand"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Theme Toggle Cell */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            title={isDarkMode ? "Light Theme" : "Dark Theme"}
            className="flex w-[60px] items-center justify-center border-l border-border text-foreground hover:bg-secondary/80 transition-colors cursor-pointer"
          >
            {isDarkMode ? (
              <Sun className="size-4 text-brand" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>

          {/* Heron-style Vermilion CTA Cell (Label Top-Left, Arrow Bottom-Right) */}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "ai"}
            onClick={() => handleNavClick("ai")}
            className={`group relative flex w-[168px] flex-col justify-between border-l border-border px-4 py-2 text-left font-mono text-[12px] font-medium uppercase tracking-wide transition-colors cursor-pointer ${
              activeTab === "ai"
                ? "bg-brand text-white"
                : "text-brand hover:bg-brand hover:text-white"
            }`}
          >
            <span className="leading-none">AI LOCATOR</span>
            <span className="flex justify-end leading-none">
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-stretch shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            className="flex w-[54px] items-center justify-center border-l border-border text-foreground hover:bg-secondary/70 cursor-pointer"
          >
            {isDarkMode ? (
              <Sun className="size-4 text-brand" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex w-[54px] items-center justify-center border-l border-border bg-foreground text-background cursor-pointer"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background divide-y divide-border">
          {showSubjectPicker && (
            <div className="p-3 bg-secondary/40">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">
                Active Textbook
              </label>
              <select
                value={subject?.id}
                onChange={(e) => onSelectSubject(e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 font-mono text-xs uppercase text-foreground outline-none focus:border-brand"
              >
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.shortName ? `${sub.shortName} — ${sub.name}` : sub.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {[
            { id: "home", label: "HOME" },
            ...navItems,
            { id: "ai", label: "AI LOCATOR", isBrand: true },
          ].map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center justify-between px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? "bg-foreground text-background"
                    : item.isBrand
                    ? "text-brand hover:bg-brand hover:text-white"
                    : "text-foreground hover:bg-secondary/70"
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight className="size-3.5" />
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
