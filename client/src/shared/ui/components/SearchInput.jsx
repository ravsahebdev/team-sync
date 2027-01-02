import { Search } from "lucide-react";
import { memo } from "react";

const SearchInput = ({
  Inputplaceholder,
  searchValue,
  onChangeHandler,
  variant = "gray",
  id,
  ariaLabel,
  inputRef,
  onKeyDown,
}) => {
  const variants = {
    golden:
      "w-[98%] rounded-lg transition focus-within:border-(--tertiary) focus-within:ring-2 focus-within:ring-(--tertiary)/20",

    gray: "w-[min(100%,420px)] md:w-100 rounded-sm transition focus-within:border-(--bg-hover) focus-within:ring-3 focus-within:ring-(--bg-hover)/20",

    full: "w-full rounded-xl transition focus-within:border-(--tertiary) focus-within:ring-2 focus-within:ring-(--tertiary)/20",
  };

  return (
    <div
      className={`flex items-center gap-4 border border-(--border-color) bg-(--bg-surface) px-3 py-2 ${variants[variant]}`}
    >
      <Search size={20} className="shrink-0 cursor-pointer" aria-hidden="true" />

      <input
        ref={inputRef}
        id={id}
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className="w-full min-w-0 bg-transparent text-(--text-primary) outline-none placeholder:text-(--text-muted)"
        type="text"
        placeholder={Inputplaceholder}
        value={searchValue}
        onChange={(e) => onChangeHandler(e.target.value)}
      />
    </div>
  );
};

export default memo(SearchInput);
