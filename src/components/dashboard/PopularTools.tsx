import {
  Image,
  FileText,
  Minimize2,
  RefreshCw,
  Combine,
  Scissors,
} from "lucide-react";

import ToolCard from "./ToolCard";

const popularTools = [
  {
    title: "Image Compressor",
    description: "Reduce image file size without unnecessarily sacrificing quality.",
    icon: Image,
    path: "/image/compress",
    tag: "Popular",
  },
  {
    title: "PDF Compressor",
    description: "Reduce PDF size for easier sharing and storage.",
    icon: FileText,
    path: "/pdf/compress",
  },
  {
    title: "Image Resizer",
    description: "Resize images to your preferred dimensions.",
    icon: Minimize2,
    path: "/image/resize",
  },
  {
    title: "Image Converter",
    description: "Convert images between popular file formats.",
    icon: RefreshCw,
    path: "/image/convert",
  },
  {
    title: "PDF Merger",
    description: "Combine multiple PDF documents into one file.",
    icon: Combine,
    path: "/pdf/merge",
  },
  {
    title: "PDF Splitter",
    description: "Extract specific pages from your PDF documents.",
    icon: Scissors,
    path: "/pdf/split",
  },
];

function PopularTools() {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            Popular Tools
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Your essential tools, all in one place.
          </p>
        </div>

        <span className="text-xs font-medium text-[var(--text-muted)]">
          06 Tools
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {popularTools.map((tool) => (
          <ToolCard key={tool.title} {...tool} />
        ))}
      </div>
    </section>
  );
}

export default PopularTools;
