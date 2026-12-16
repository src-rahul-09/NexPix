import {
  File,
  FileImage,
  FileText,
  Download,
  Eye,
  Trash2,
} from "lucide-react";

export interface FileCardProps {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
  status?: "completed" | "processing" | "failed";
  onPreview?: (id: string) => void;
  onDownload?: (id: string) => void;
  onDelete?: (id: string) => void;
}

function FileCard({
  id,
  name,
  type,
  size,
  date,
  status = "completed",
  onPreview,
  onDownload,
  onDelete,
}: FileCardProps) {
  const getFileIcon = () => {
    if (type.includes("image")) return <FileImage size={25} />;
    if (type.includes("pdf")) return <FileText size={25} />;

    return <File size={25} />;
  };

  const statusStyles = {
    completed: "bg-green-500/10 text-green-500",
    processing: "bg-yellow-500/10 text-yellow-500",
    failed: "bg-red-500/10 text-red-500",
  };

  return (
    <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)]/50 transition">
      {/* File Information */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-12 h-12 shrink-0 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center">
          {getFileIcon()}
        </div>

        <div className="min-w-0">
          <h3 className="font-medium text-[var(--text)] truncate">
            {name}
          </h3>

          <p className="text-xs text-[var(--muted)] mt-1">
            {size} • {date}
          </p>
        </div>
      </div>

      {/* Status and Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <span
          className={`hidden sm:inline-block text-xs px-2 py-1 rounded-md capitalize ${statusStyles[status]}`}
        >
          {status}
        </span>

        {onPreview && (
          <button
            onClick={() => onPreview(id)}
            title="Preview"
            className="p-2 rounded-lg hover:bg-[var(--accent)]/10 text-[var(--muted)] hover:text-[var(--accent)]"
          >
            <Eye size={18} />
          </button>
        )}

        {onDownload && (
          <button
            onClick={() => onDownload(id)}
            title="Download"
            className="p-2 rounded-lg hover:bg-[var(--accent)]/10 text-[var(--muted)] hover:text-[var(--accent)]"
          >
            <Download size={18} />
          </button>
        )}

        {onDelete && (
          <button
            onClick={() => onDelete(id)}
            title="Delete"
            className="p-2 rounded-lg hover:bg-red-500/10 text-[var(--muted)] hover:text-red-500"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

export default FileCard;