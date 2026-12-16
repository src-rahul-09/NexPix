import {
  Files,
  Image,
  FileText,
  HardDrive,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Processed",
    value: "128",
    description: "Files processed",
    icon: Files,
  },
  {
    title: "Images",
    value: "86",
    description: "Images optimized",
    icon: Image,
  },
  {
    title: "PDFs",
    value: "42",
    description: "PDFs processed",
    icon: FileText,
  },
  {
    title: "Storage Saved",
    value: "256 MB",
    description: "Space optimized",
    icon: HardDrive,
  },
];

function StatsCards() {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">
          Your Overview
        </h2>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          A quick look at your workspace activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--primary-border)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--cyan)]">
                  <Icon size={21} />
                </div>

                <TrendingUp
                  size={17}
                  className="text-[var(--text-muted)] transition group-hover:text-[var(--cyan)]"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm text-[var(--text-secondary)]">
                  {stat.title}
                </p>

                <h3 className="mt-1 text-2xl font-bold text-[var(--text-primary)]">
                  {stat.value}
                </h3>

                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StatsCards;
