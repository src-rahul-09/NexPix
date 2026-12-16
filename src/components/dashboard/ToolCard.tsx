import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ToolCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  tag?: string;
};

function ToolCard({ title, description, icon: Icon, path, tag }: ToolCardProps) {
  return (
    <a
      href={path}
      className="group relative flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary-border)] hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--cyan)] transition-transform duration-300 group-hover:scale-110">
          <Icon size={23} />
        </div>

        {tag && (
          <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-medium text-[var(--cyan)]">
            {tag}
          </span>
        )}
      </div>

      <div className="mt-5">
        <h3 className="flex items-center justify-between font-semibold text-[var(--text-primary)]">
          {title}

          <ArrowUpRight
            size={18}
            className="text-[var(--text-muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--cyan)]"
          />
        </h3>

        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
          {description}
        </p>
      </div>
    </a>
  );
}

export default ToolCard;
