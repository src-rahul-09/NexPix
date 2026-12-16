import type { ReactNode } from "react";

interface TooltipProps {
  children: ReactNode;
  content: string;
  position?: "top" | "bottom" | "left" | "right";
}

function Tooltip({
  children,
  content,
  position = "top",
}: TooltipProps) {
  const positions = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div className="relative inline-flex group">
      <div tabIndex={0} className="outline-none">
        {children}
      </div>

      <div
        role="tooltip"
        className={`
          absolute ${positions[position]}
          whitespace-nowrap
          px-3 py-2
          rounded-lg
          bg-[var(--text)]
          text-[var(--background)]
          text-xs font-medium
          shadow-lg
          opacity-0 invisible
          group-hover:opacity-100
          group-hover:visible
          group-focus-within:opacity-100
          group-focus-within:visible
          transition-all duration-200
          pointer-events-none
          z-50
        `}
      >
        {content}
      </div>
    </div>
  );
}

export default Tooltip;