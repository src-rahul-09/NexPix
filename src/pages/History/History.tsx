import { useEffect, useMemo, useState } from "react";

import {
  History as HistoryIcon,
  Search,
  Image,
  FileText,
  Trash2,
  Clock,
  Filter,
  Files,
} from "lucide-react";

type FileType = "image" | "pdf";

type ProcessingStatus = "completed" | "failed";

interface HistoryItem {
  id: string;
  name: string;
  type: FileType;
  operation: string;
  originalSize: number;
  processedSize: number;
  date: string;
  status: ProcessingStatus;
}

type FilterType = "all" | "image" | "pdf";

function History() {
  const [files, setFiles] = useState<HistoryItem[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const storedHistory = localStorage.getItem("nexpix_history");

    if (storedHistory) {
      try {
        setFiles(JSON.parse(storedHistory));
      } catch {
        localStorage.removeItem("nexpix_history");
        setFiles([]);
      }
    }
  };

  const filteredFiles = useMemo(() => {
    return files.filter((file) => {
      const matchesSearch = file.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" || file.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [files, search, filter]);

  const deleteFile = (id: string) => {
    const updatedFiles = files.filter((file) => file.id !== id);

    setFiles(updatedFiles);

    localStorage.setItem(
      "nexpix_history",
      JSON.stringify(updatedFiles)
    );
  };

  const clearHistory = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete all processing history?"
    );

    if (!confirmed) return;

    setFiles([]);
    localStorage.removeItem("nexpix_history");
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getSavedSize = (original: number, processed: number) => {
    if (original <= 0) return "—";

    const percentage = ((original - processed) / original) * 100;

    return `${percentage.toFixed(1)}%`;
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <div className="mb-2 flex items-center gap-3">
            <HistoryIcon
              size={28}
              className="text-[var(--primary)]"
            />

            <h1 className="text-3xl font-bold text-[var(--text-primary)]">
              Processing History
            </h1>
          </div>

          <p className="text-[var(--text-secondary)]">
            Keep track of your previously processed files.
          </p>
        </div>

        {files.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-2 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Clear History
          </button>
        )}

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <HistoryStat
          title="Total Files"
          value={files.length}
          icon={Files}
        />

        <HistoryStat
          title="Images"
          value={files.filter((file) => file.type === "image").length}
          icon={Image}
        />

        <HistoryStat
          title="PDF Files"
          value={files.filter((file) => file.type === "pdf").length}
          icon={FileText}
        />

      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />

          <input
            type="text"
            placeholder="Search files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
          />

        </div>

        <div className="flex items-center gap-2">

          <Filter
            size={18}
            className="text-[var(--text-muted)]"
          />

          {(["all", "image", "pdf"] as FilterType[]).map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2.5 text-sm capitalize transition ${
                filter === item
                  ? "bg-[var(--primary)] text-white"
                  : "border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--primary)]"
              }`}
            >
              {item === "all" ? "All Files" : item}
            </button>
          ))}

        </div>

      </div>

      {/* File List */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]">

        <div className="border-b border-[var(--border)] px-6 py-4">
          <h2 className="font-semibold text-[var(--text-primary)]">
            Recent Activity
          </h2>
        </div>

        {filteredFiles.length === 0 ? (

          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">

            <div className="mb-4 rounded-2xl bg-[var(--primary-soft)] p-5">
              <Clock
                size={32}
                className="text-[var(--primary)]"
              />
            </div>

            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              {files.length === 0
                ? "No processing history yet"
                : "No matching files found"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-[var(--text-muted)]">
              {files.length === 0
                ? "Your processed images and PDFs will appear here once you start using NexPix tools."
                : "Try changing your search or selecting another filter."}
            </p>

          </div>

        ) : (

          <div className="divide-y divide-[var(--border)]">

            {filteredFiles.map((file) => (

              <div
                key={file.id}
                className="flex flex-col gap-4 p-5 transition hover:bg-[var(--bg-elevated)] sm:flex-row sm:items-center sm:justify-between"
              >

                <div className="flex min-w-0 items-center gap-4">

                  <div className="rounded-xl bg-[var(--primary-soft)] p-3">
                    {file.type === "image" ? (
                      <Image className="text-[var(--primary)]" />
                    ) : (
                      <FileText className="text-[var(--primary)]" />
                    )}
                  </div>

                  <div className="min-w-0">

                    <h3 className="truncate font-medium text-[var(--text-primary)]">
                      {file.name}
                    </h3>

                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {file.operation} ·{" "}
                      {new Date(file.date).toLocaleString()}
                    </p>

                  </div>

                </div>

                <div className="flex flex-wrap items-center gap-5 sm:justify-end">

                  <div className="text-sm">
                    <p className="text-[var(--text-muted)]">
                      File Size
                    </p>

                    <p className="mt-1 text-[var(--text-primary)]">
                      {formatSize(file.originalSize)}
                    </p>
                  </div>

                  <div className="text-sm">
                    <p className="text-[var(--text-muted)]">
                      Processed
                    </p>

                    <p className="mt-1 text-[var(--text-primary)]">
                      {formatSize(file.processedSize)}
                    </p>
                  </div>

                  <div className="text-sm">
                    <p className="text-[var(--text-muted)]">
                      Saved
                    </p>

                    <p className="mt-1 text-green-400">
                      {getSavedSize(
                        file.originalSize,
                        file.processedSize
                      )}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      file.status === "completed"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {file.status}
                  </span>

                  <button
                    onClick={() => deleteFile(file.id)}
                    aria-label={`Delete ${file.name} from history`}
                    className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

interface HistoryStatProps {
  title: string;
  value: number;
  icon: React.ElementType;
}

function HistoryStat({
  title,
  value,
  icon: Icon,
}: HistoryStatProps) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-5">

      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-[var(--text-secondary)]">
          {title}
        </p>

        <Icon
          size={20}
          className="text-[var(--primary)]"
        />
      </div>

      <h3 className="text-2xl font-bold text-[var(--text-primary)]">
        {value}
      </h3>

    </div>
  );
}

export default History;