import { RotateCcw } from "lucide-react";

const ResetFiltersButton = ({ hasActiveFilters, onReset }) => {
  if (!hasActiveFilters) return null;

  return (
    <button
      type="button"
      onClick={onReset}
      className="flex items-center cursor-pointer gap-2
        bg-(--bg-surface) text-(--text-secondary)
        transition-colors hover:bg-(--bg-hover)
        rounded-lg border border-(--border-color)
        px-3 py-2.5"
    >
      <RotateCcw size={18} />
      <span>Reset Filters</span>
    </button>
  );
};

export default ResetFiltersButton;
