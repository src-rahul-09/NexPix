import {
  FileImage,
  FileText,
  Download,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

const recentFiles = [
  {
    id: 1,
    name: "profile-picture",
    extension: "JPG",
    type: "Image",
    originalSize: "4.5 MB",
    processedSize: "1.2 MB",
    date: "Today, 10:30 AM",
    icon: FileImage,
    color: "text-[var(--cyan)]",
  },
  {
    id: 2,
    name: "project-document",
    extension: "PDF",
    type: "PDF",
    originalSize: "8.2 MB",
    processedSize: "3.1 MB",
    date: "Today, 09:15 AM",
    icon: FileText,
    color: "text-purple-400",
  },
  {
    id: 3,
    name: "website-banner",
    extension: "PNG",
    type: "Image",
    originalSize: "6.8 MB",
    processedSize: "2.4 MB",
    date: "Yesterday, 06:45 PM",
    icon: FileImage,
    color: "text-[var(--cyan)]",
  },
  {
    id: 4,
    name: "assignment",
    extension: "PDF",
    type: "PDF",
    originalSize: "5.6 MB",
    processedSize: "2.0 MB",
    date: "Yesterday, 02:20 PM",
    icon: FileText,
    color: "text-purple-400",
  },
];

function RecentFiles() {
  return (
    <section>
      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            Recent Files
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Your recently processed documents and images.
          </p>
        </div>

        <Link
          to="/history"
          className="flex items-center gap-1 text-sm font-medium text-[var(--cyan)] transition hover:opacity-80"
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {/* Files Table */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]">

        {/* Desktop Header */}
        <div className="hidden grid-cols-12 gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] md:grid">
          <div className="col-span-4">File</div>
          <div className="col-span-2">Original Size</div>
          <div className="col-span-2">Processed Size</div>
          <div className="col-span-2">Date</div>
          <div className="col-span-2 text-right">Action</div>
        </div>

        {/* File Rows */}
        <div className="divide-y divide-[var(--border)]">
          {recentFiles.map((file) => {
            const Icon = file.icon;

            return (
              <div
                key={file.id}
                className="grid grid-cols-1 gap-3 px-5 py-4 transition hover:bg-[var(--bg-elevated)] md:grid-cols-12 md:items-center md:gap-4"
              >
                {/* File Information */}
                <div className="flex items-center gap-3 md:col-span-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)]">
                    <Icon size={21} className={file.color} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {file.name}.{file.extension.toLowerCase()}
                    </p>

                    <p className="text-xs text-[var(--text-muted)]">
                      {file.type} · {file.extension}
                    </p>
                  </div>
                </div>

                {/* Original Size */}
                <div className="flex justify-between text-sm md:col-span-2 md:block">
                  <span className="text-xs text-[var(--text-muted)] md:hidden">
                    Original Size
                  </span>

                  <span className="text-[var(--text-secondary)]">
                    {file.originalSize}
                  </span>
                </div>

                {/* Processed Size */}
                <div className="flex justify-between text-sm md:col-span-2 md:block">
                  <span className="text-xs text-[var(--text-muted)] md:hidden">
                    Processed Size
                  </span>

                  <span className="font-medium text-[var(--cyan)]">
                    {file.processedSize}
                  </span>
                </div>

                {/* Date */}
                <div className="flex justify-between text-sm md:col-span-2 md:block">
                  <span className="text-xs text-[var(--text-muted)] md:hidden">
                    Date
                  </span>

                  <span className="text-xs text-[var(--text-secondary)]">
                    {file.date}
                  </span>
                </div>

                {/* Action */}
                <div className="flex items-center justify-between md:col-span-2 md:justify-end">
                  <span className="flex items-center gap-1 text-xs text-green-500 md:hidden">
                    <CheckCircle2 size={14} />
                    Processed
                  </span>

                  <button
                    type="button"
                    disabled
                    title="Downloads will be available after backend integration"
                    aria-label={`Download ${file.name}`}
                    className="flex size-9 cursor-not-allowed items-center justify-center rounded-lg text-[var(--text-muted)] opacity-50"
                  >
                    <Download size={17} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default RecentFiles;
