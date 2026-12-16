import { Search, Bell, UserRound } from "lucide-react";

function Topbar() {
  return (
    <header className="sticky top-0 z-20 hidden h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--bg-primary)]/90 px-6 backdrop-blur-xl md:flex lg:px-8">

      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />

        <input
          type="text"
          placeholder="Search tools, files..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--cyan)]"
        />
      </div>

      {/* Right Actions */}
      <div className="ml-6 flex items-center gap-4">

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex size-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)]"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 size-2 rounded-full bg-[var(--cyan)]" />
        </button>

        <div className="flex items-center gap-3 border-l border-[var(--border)] pl-5">
          <div className="flex size-10 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--cyan)]">
            <UserRound size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Welcome User
            </p>

            <p className="text-xs text-[var(--text-muted)]">
              Free Account
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Topbar;
