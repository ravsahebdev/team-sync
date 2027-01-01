import { useId } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import SearchInput from "../../../../../../shared/ui/components/SearchInput";

const DepartmentToolbar = ({ search, setSearch, sort, setSort }) => {
  const toolbarId = useId();
  const searchId = `${toolbarId}-search`;
  const sortId = `${toolbarId}-sort`;

  return (
    <div className="flex flex-col gap-2.5 rounded-xl border border-(--border-color) bg-(--bg-surface) p-4 sm:flex-row sm:items-center">
      <div className="relative min-w-0 flex-1">
        <SearchInput
          id={searchId}
          ariaLabel="Search departments by name or manager"
          searchValue={search}
          onChangeHandler={setSearch}
          Inputplaceholder="Search by department or manager..."
          variant="golden"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear department search"
            className="absolute top-1/2 right-3 -translate-y-1/2 text-(--text-muted) hover:text-(--text-primary)"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="relative w-[98%] sm:w-48">
        <label htmlFor={sortId} className="sr-only">
          Sort departments
        </label>

        <SlidersHorizontal
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-(--text-muted)"
        />

        <select
          id={sortId}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full appearance-none rounded-lg border border-(--border-color) bg-(--bg-primary) py-2.5 pr-3 pl-9 text-sm text-(--text-primary) outline-none"
        >
          <option
            className="bg-(--bg-surface) text-(--text-primary)"
            value="newest"
          >
            Newest First
          </option>
          <option
            className="bg-(--bg-surface) text-(--text-primary)"
            value="oldest"
          >
            Oldest First
          </option>
          <option
            className="bg-(--bg-surface) text-(--text-primary)"
            value="name"
          >
            Name: A to Z
          </option>
          <option
            className="bg-(--bg-surface) text-(--text-primary)"
            value="members"
          >
            Most Members
          </option>
        </select>
      </div>
    </div>
  );
};

export default DepartmentToolbar;
