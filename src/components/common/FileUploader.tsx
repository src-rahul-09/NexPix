import { useRef, useState } from "react";
import { UploadCloud, File, X } from "lucide-react";

interface FileUploaderProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  title?: string;
  description?: string;
}

function FileUploader({
  onFilesSelected,
  accept = "image/*,.pdf",
  multiple = false,
  maxSize = 20,
  title = "Upload your files",
  description = "Drag and drop your files here or browse",
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  const validateFiles = (files: File[]) => {
    setError("");

    const validFiles = files.filter((file) => {
      if (file.size > maxSize * 1024 * 1024) {
        setError(`${file.name} exceeds the ${maxSize}MB size limit.`);
        return false;
      }

      return true;
    });

    return multiple ? validFiles : validFiles.slice(0, 1);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    const validFiles = validateFiles(Array.from(files));

    if (validFiles.length === 0) return;

    setSelectedFiles(validFiles);
    onFilesSelected(validFiles);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);

    setSelectedFiles(updatedFiles);
    onFilesSelected(updatedFiles);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition ${
          isDragging
            ? "border-[var(--accent)] bg-[var(--accent)]/10"
            : "border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/5"
        }`}
      >
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)]">
          <UploadCloud size={32} />
        </div>

        <h3 className="text-xl font-semibold text-[var(--text)] mb-2">
          {title}
        </h3>

        <p className="text-sm text-[var(--muted)] mb-4">
          {description}
        </p>

        <span className="inline-block px-5 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium">
          Browse Files
        </span>

        <p className="text-xs text-[var(--muted)] mt-4">
          Maximum file size: {maxSize}MB
        </p>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-red-500 mt-3">{error}</p>
      )}

      {/* Selected Files */}
      {selectedFiles.length > 0 && (
        <div className="mt-5 space-y-3">
          <h4 className="text-sm font-semibold text-[var(--text)]">
            Selected Files
          </h4>

          {selectedFiles.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[var(--card)] border border-[var(--border)]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <File className="text-[var(--accent)] shrink-0" />

                <div className="min-w-0">
                  <p className="text-sm text-[var(--text)] truncate">
                    {file.name}
                  </p>

                  <p className="text-xs text-[var(--muted)]">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(index);
                }}
                className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg"
                title="Remove file"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FileUploader;