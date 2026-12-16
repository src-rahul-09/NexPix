import { ChevronDown } from "lucide-react";

export interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps {
  options: DropdownOption[];
  selectedOption: string;
  onSelect: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  label?: string;
}

function Dropdown({
  options,
  selectedOption,
  onSelect,
  placeholder,
  disabled = false,
  label,
}: DropdownProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-[var(--text)] mb-2">
          {label}
        </label>
      )}

      <div className="relative">
        <select
          value={selectedOption}
          onChange={(e) => onSelect(e.target.value)}
          disabled={disabled}
          className="
            w-full appearance-none
            px-4 py-2.5 pr-10
            rounded-lg
            bg-[var(--card)]
            text-[var(--text)]
            border border-[var(--border)]
            focus:outline-none
            focus:ring-2 focus:ring-[var(--accent)]
            disabled:opacity-50
            cursor-pointer
            transition
          "
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--muted)]"
        />
      </div>
    </div>
  );
}

export default Dropdown;