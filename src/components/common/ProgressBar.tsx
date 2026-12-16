import { CheckCircle, Loader2 } from "lucide-react";

interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  status?: "processing" | "completed" | "failed";
}

function ProgressBar({
  progress,
  label = "Processing...",
  showPercentage = true,
  status = "processing",
}: ProgressBarProps) {
  const safeProgress = Math.min(100, Math.max(0, progress));

  const getProgressColor = () => {
    switch (status) {
      case "completed":
        return "bg-green-500";

      case "failed":
        return "bg-red-500";

      default:
        return "bg-[var(--accent)]";
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {status === "completed" ? (
            <CheckCircle size={17} className="text-green-500" />
          ) : status === "processing" ? (
            <Loader2
              size={17}
              className="animate-spin text-[var(--accent)]"
            />
          ) : null}

          <span className="text-sm font-medium text-[var(--text)]">
            {status === "completed"
              ? "Completed"
              : status === "failed"
              ? "Failed"
              : label}
          </span>
        </div>

        {showPercentage && (
          <span className="text-sm font-semibold text-[var(--text)]">
            {Math.round(safeProgress)}%
          </span>
        )}
      </div>

      {/* Progress Track */}
      <div
        className="w-full h-2.5 rounded-full bg-[var(--border)] overflow-hidden"
        role="progressbar"
        aria-valuenow={safeProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${getProgressColor()}`}
          style={{ width: `${safeProgress}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;