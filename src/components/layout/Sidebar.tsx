import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import {
  ChevronLeft,
  FileText,
  History,
  Image,
  LayoutDashboard,
  Menu,
  Settings,
  X,
  Sparkles,
  User,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--cyan)]">
        <Sparkles size={22} />
      </div>

      {!collapsed && (
        <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          NEX<span className="text-[var(--cyan)]">PIX</span>
        </span>
      )}
    </div>
  );
}

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigation = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "PDF Tools",
      path: "/pdf",
      icon: FileText,
    },
    {
      name: "Image Tools",
      path: "/image",
      icon: Image,
    },
    {
      name: "History",
      path: "/history",
      icon: History,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
    {
      name: "About",
      path: "/about",
      icon: User,
    }
  ];

  // Close mobile sidebar with Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling when mobile sidebar is open
  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--bg-secondary)] px-4 md:hidden">
        <Logo />

        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMobileOpen}
          aria-controls="app-sidebar"
          className="flex size-10 items-center justify-center rounded-xl text-[var(--text-primary)] transition hover:bg-[var(--bg-elevated)]"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        id="app-sidebar"
        aria-label="Application sidebar"
        aria-modal={isMobileOpen ? "true" : undefined}
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh flex-col
          border-r border-[var(--border)]
          bg-[var(--bg-secondary)]
          transition-all duration-300 ease-in-out

          ${isCollapsed ? "w-20 p-3" : "w-64 p-5"}

          ${
            isMobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }

          md:sticky md:top-0 md:h-screen md:shrink-0
        `}
      >
        {/* Sidebar Header */}
        <div className="mb-10 flex h-10 shrink-0 items-center justify-between">
          <div className="min-w-0">
            <div className="md:hidden">
              <Logo />
            </div>

            <div className="hidden md:block">
              <Logo collapsed={isCollapsed} />
            </div>
          </div>

          {/* Desktop Collapse */}
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-pressed={isCollapsed}
            className="hidden size-8 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] md:flex"
          >
            <ChevronLeft
              size={19}
              className={`transition-transform duration-300 ${
                isCollapsed ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Mobile Close */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close navigation menu"
            className="flex size-9 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="flex-1">
          <p
            className={`mb-4 px-3 text-xs font-semibold tracking-widest text-[var(--text-muted)] ${
              isCollapsed ? "md:hidden" : ""
            }`}
          >
            WORKSPACE
          </p>

          <ul className="flex flex-col gap-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsMobileOpen(false)}
                    title={isCollapsed ? item.name : undefined}
                    className={({ isActive }) => `
                      group relative flex items-center gap-3
                      rounded-xl border px-4 py-3
                      transition-all duration-200

                      ${
                        isCollapsed
                          ? "md:justify-center md:px-2"
                          : ""
                      }

                      ${
                        isActive
                          ? "border-[var(--primary-border)] bg-[var(--primary-soft)] text-[var(--primary)]"
                          : "border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                      }
                    `}
                  >
                    <Icon
                      size={20}
                      className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />

                    <span
                      className={`whitespace-nowrap text-sm font-medium ${
                        isCollapsed ? "md:hidden" : ""
                      }`}
                    >
                      {item.name}
                    </span>

                    {/* Collapsed Tooltip */}
                    {isCollapsed && (
                      <span className="pointer-events-none absolute left-full z-[60] ml-3 hidden whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] opacity-0 shadow-xl transition-opacity group-hover:opacity-100 md:block">
                        {item.name}
                      </span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <p
            className={`mb-3 px-3 text-xs font-semibold tracking-widest text-[var(--text-muted)] ${
              isCollapsed ? "md:hidden" : ""
            }`}
          >
            PREFERENCES
          </p>

          <div
            className={`flex items-center ${
              isCollapsed ? "md:justify-center" : "justify-between"
            }`}
          >
            {!isCollapsed && (
              <span className="text-sm text-[var(--text-secondary)]">
                Appearance
              </span>
            )}

            <ThemeToggle />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;