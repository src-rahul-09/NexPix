import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function WelcomeSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 md:p-8">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[var(--primary)]/10 blur-3xl" />

      <div className="relative z-10 max-w-2xl">

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--primary-border)] bg-[var(--primary-soft)] px-3 py-1.5 text-xs font-medium text-[var(--cyan)]">
          <Sparkles size={14} />
          Your all-in-one productivity workspace
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
          Welcome to{" "}
          <span className="text-[var(--cyan)]">NexPix.</span>
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-secondary)] md:text-base">
          Simplify your digital workflow. Compress, convert, resize and
          optimize your images and PDFs — all in one place.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">

          <Link
            to="/image"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Explore Tools
            <ArrowRight size={17} />
          </Link>

          <Link
            to="/history"
            className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-elevated)]"
          >
            View History
          </Link>

        </div>
      </div>
    </section>
  );
}

export default WelcomeSection;
