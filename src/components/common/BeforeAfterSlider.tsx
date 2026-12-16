import { useState } from "react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Original",
  afterLabel = "Processed",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full overflow-hidden rounded-xl aspect-video select-none">
      {/* After Image */}
      <img
        src={afterImage}
        alt="Processed image"
        className="absolute inset-0 w-full h-full object-contain bg-black"
      />

      {/* Before Image */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={beforeImage}
          alt="Original image"
          className="absolute inset-0 w-full h-full object-contain bg-black"
          style={{ width: `${100 / (position / 100)}%` }}
        />
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 bg-black/70 text-white px-3 py-1 rounded-md text-xs">
        {beforeLabel}
      </span>

      <span className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded-md text-xs">
        {afterLabel}
      </span>

      {/* Slider */}
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        aria-label="Compare original and processed images"
      />

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-800">
          ↔
        </div>
      </div>
    </div>
  );
}

export default BeforeAfterSlider;