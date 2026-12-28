import { useState } from "react";
import { Sun, Moon, ChevronDown, X } from "lucide-react";
import logoSvg from "@/assets/Electrical Engineering Book Locator Logo.svg";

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
    { id: "search", label: "Topic Finder", title: "Instant Topic Finder" },
    { id: "toc", label: "Atlas", title: "Parts & Chapters Atlas" },
    {
      id: "page",
      label: "Pages",
      title: `Page Inspector (1–${subject?.totalPages || 1134})`,
    },
    { id: "ai", label: "AI Locator", title: "AI Textbook Locator" },
    { id: "materials", label: "Study Material", title: "Syllabus, Organizers & PYQs" },
  ];

  const handleNavClick = (tabId) => {
    onChangeTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto relative">
        {/* True Liquid-Glass Floating Pill Navbar (premotio-inspired) */}
        <div
          className="relative flex h-14 items-center justify-between gap-2 rounded-full pl-3.5 sm:pl-5 pr-2 transition-all duration-300 border border-white/65 dark:border-white/15 bg-gradient-to-b from-white/55 via-white/35 to-white/25 dark:from-white/[0.12] dark:via-white/[0.06] dark:to-white/[0.04] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(15,23,42,0.06),0_10px_32px_-8px_rgba(15,23,42,0.12),0_0_0_1px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.25),0_12px_36px_-8px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.05)] overflow-hidden"
        >
          {/* Subtle Top Specular Glass Sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/95 dark:via-white/35 to-transparent"
          />

          {/* Left: Logo + Subject Switcher */}
          <div className="relative z-10 flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => handleNavClick("search")}
              aria-label="Go to Topic Finder home"
              className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full bg-white/85 p-0.5 border border-white/80 shadow-[0_2px_8px_rgba(15,23,42,0.08)] overflow-hidden transition-transform hover:scale-105 cursor-pointer"
            >
              <img
                src={logoSvg}
                alt="EE Book Locator Logo"
                width="36"
                height="36"
                className="size-full object-contain"
              />
            </button>

            {subjects.length > 1 ? (
              <div className="relative inline-flex items-center min-w-0">
                <select
                  value={subject?.id}
                  onChange={(e) => onSelectSubject(e.target.value)}
                  aria-label="Select textbook subject"
                  title={subject?.bookTitle || subject?.name}
                  className="appearance-none rounded-full border border-transparent hover:border-white/70 dark:hover:border-white/15 bg-transparent hover:bg-white/35 dark:hover:bg-white/10 pl-2.5 pr-6 py-1 text-xs sm:text-[13px] font-semibold tracking-tight text-foreground cursor-pointer outline-none transition-all focus:border-sky-400/50 max-w-[165px] sm:max-w-[205px] truncate"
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
                <ChevronDown className="pointer-events-none absolute right-1.5 size-3.5 text-foreground/60" />
              </div>
            ) : (
              <span className="text-sm font-semibold tracking-tight text-foreground truncate">
                {subject?.bookTitle || "Book Locator"}
              </span>
            )}
          </div>

          {/* Center: Clean Single-Row Glass Navigation Links */}
          <nav
            role="tablist"
            aria-label="Navigation Tabs"
            className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 z-10"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  title={item.title}
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "font-semibold text-foreground bg-white/75 dark:bg-white/[0.16] border border-white/80 dark:border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_rgba(15,23,42,0.08)]"
                      : "font-medium text-foreground/75 hover:text-foreground border border-transparent hover:bg-white/40 dark:hover:bg-white/[0.08]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Frosted Glass Theme Toggle + Mobile Menu */}
          <div className="relative z-10 flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
              title={isDarkMode ? "Light mode" : "Dark mode"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 dark:border-white/15 bg-white/45 dark:bg-white/[0.08] hover:bg-white/75 dark:hover:bg-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_rgba(15,23,42,0.06)] text-foreground transition-all cursor-pointer"
            >
              {isDarkMode ? (
                <Sun className="size-4 text-amber-400" />
              ) : (
                <Moon className="size-4 text-foreground/80" />
              )}
            </button>

            {/* Minimal Two-Bar Hamburger for tablet/mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/70 dark:border-white/15 bg-white/60 dark:bg-white/[0.12] hover:bg-white/80 dark:hover:bg-white/[0.2] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(15,23,42,0.08)] text-foreground transition-all active:scale-95 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="size-4" />
              ) : (
                <span className="flex flex-col gap-1.5" aria-hidden="true">
                  <span className="block h-[1.5px] w-4 rounded-full bg-current" />
                  <span className="block h-[1.5px] w-4 rounded-full bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Floating Glass Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            role="tablist"
            aria-label="Mobile Navigation Tabs"
            className="lg:hidden mt-2 rounded-3xl border border-white/65 dark:border-white/15 bg-gradient-to-b from-white/75 to-white/55 dark:from-card/85 dark:to-card/70 p-2 backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_16px_40px_-8px_rgba(15,23,42,0.18)] flex flex-col gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left rounded-2xl px-4 py-2.5 text-sm transition-all cursor-pointer ${
                    isActive
                      ? "font-semibold bg-white/85 dark:bg-white/[0.16] text-foreground border border-white/80 dark:border-white/20 shadow-xs"
                      : "font-medium text-foreground/80 hover:text-foreground border border-transparent hover:bg-white/45 dark:hover:bg-white/[0.08]"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
