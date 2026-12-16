import {
  X,
  Download,
  FileText,
  FileImage,
  ExternalLink,
} from "lucide-react";

interface FilePreviewProps {
  isOpen: boolean;
  onClose: () => void;
  fileUrl: string;
  fileName: string;
  fileType: string;
}

function FilePreview({
  isOpen,
  onClose,
  fileUrl,
  fileName,
  fileType,
}: FilePreviewProps) {
  if (!isOpen) return null;

  const isImage = fileType.startsWith("image/");
  const isPDF = fileType === "application/pdf";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl max-h-[90vh] bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-3 min-w-0">
            {isImage ? (
              <FileImage className="text-[var(--accent)] shrink-0" />
            ) : (
              <FileText className="text-[var(--accent)] shrink-0" />
            )}

            <h3 className="font-semibold text-[var(--text)] truncate">
              {fileName}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={fileUrl}
              download={fileName}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg hover:bg-[var(--accent)]/10"
              title="Open or download file"
            >
              <Download size={19} />
            </a>

            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-red-500/10 text-[var(--muted)] hover:text-red-500"
              title="Close preview"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Preview Content */}
        <div className="flex-1 min-h-[300px] overflow-auto flex items-center justify-center p-4 bg-black/5">
          {isImage ? (
            <img
              src={fileUrl}
              alt={fileName}
              className="max-w-full max-h-[65vh] object-contain rounded-lg"
            />
          ) : isPDF ? (
            <iframe
              src={fileUrl}
              title={fileName}
              className="w-full h-[65vh] rounded-lg"
            />
          ) : (
            <div className="text-center">
              <FileText
                size={50}
                className="mx-auto mb-4 text-[var(--accent)]"
              />

              <p className="text-[var(--text)] mb-4">
                Preview is not available for this file type.
              </p>

              <a
                href={fileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[var(--accent)]"
              >
                Open file <ExternalLink size={16} />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilePreview;