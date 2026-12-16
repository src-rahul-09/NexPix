interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  label?: string;
  showValue?: boolean;
  disabled?: boolean;
}

function Slider({
  min,
  max,
  step = 1,
  value,
  onChange,
  label,
  showValue = true,
  disabled = false,
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        {label && (
          <label className="text-sm font-medium text-[var(--text)]">
            {label}
          </label>
        )}

        {showValue && (
          <span className="text-sm font-semibold text-[var(--accent)]">
            {value}
          </span>
        )}
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          background: `linear-gradient(to right, var(--accent) ${percentage}%, var(--border) ${percentage}%)`,
        }}
        className="
          w-full h-2 rounded-full appearance-none
          cursor-pointer
          disabled:opacity-50 disabled:cursor-not-allowed
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-4
          [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-[var(--accent)]
          [&::-webkit-slider-thumb]:shadow-md
        "
      />

      <div className="flex justify-between text-xs text-[var(--muted)]">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export default Slider;