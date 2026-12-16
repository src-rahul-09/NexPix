interface ToggleProps {
  isOn: boolean;
  onToggle: () => void;
  disabled?: boolean;
  label?: string;
  description?: string;
}

function Toggle({
  isOn,
  onToggle,
  disabled = false,
  label,
  description,
}: ToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {(label || description) && (
        <div>
          {label && (
            <p className="text-sm font-medium text-[var(--text)]">
              {label}
            </p>
          )}

          {description && (
            <p className="text-xs text-[var(--muted)] mt-1">
              {description}
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        disabled={disabled}
        onClick={onToggle}
        className={`
          relative inline-flex h-6 w-11 shrink-0 items-center
          rounded-full transition-colors duration-200
          focus:outline-none focus:ring-2
          focus:ring-[var(--accent)] focus:ring-offset-2
          focus:ring-offset-[var(--card)]
          disabled:opacity-50 disabled:cursor-not-allowed
          ${isOn ? "bg-[var(--accent)]" : "bg-[var(--border)]"}
        `}
      >
        <span
          className={`
            inline-block h-4 w-4 rounded-full bg-white shadow
            transition-transform duration-200
            ${isOn ? "translate-x-6" : "translate-x-1"}
          `}
        />
      </button>
    </div>
  );
}

export default Toggle;