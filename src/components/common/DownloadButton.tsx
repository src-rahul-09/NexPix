import { Download, Loader2 } from "lucide-react";

interface DownloadButtonProps {
  url: string;
  filename: string;
  isLoading?: boolean;
  disabled?: boolean;
  label?: string;
}

function DownloadButton({
  url,
  filename,
  isLoading = false,
  disabled = false,
  label = "Download",
}: DownloadButtonProps) {
  const handleDownload = async () => {
    if (!url) return;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();

      link.remove();
      URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Download error:", error);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={disabled || isLoading || !url}
      className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] text-white font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : (
        <Download size={18} />
      )}

      {isLoading ? "Preparing..." : label}
    </button>
  );
}

export default DownloadButton;