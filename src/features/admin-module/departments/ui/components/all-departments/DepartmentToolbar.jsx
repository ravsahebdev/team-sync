import { Search, SlidersHorizontal, X } from "lucide-react";

const DepartmentToolbar = ({ search, setSearch, sort, setSort }) => {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-4 sm:flex-row sm:items-center">
      <div className="relative min-w-0 flex-1">
        <Search
          size={17}
          className="absolute top-1/2 left-3 -translate-y-1/2 text-(--text-muted)"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by department or manager..."
          className="w-full rounded-lg border border-(--border-color) bg-(--bg-primary) py-2.5 pr-10 pl-10 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted) focus:border-(--tertiary)"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-(--text-muted) hover:text-(--text-primary)"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="relative sm:w-48">
        <SlidersHorizontal
          size={16}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-(--text-muted)"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full appearance-none rounded-lg border border-(--border-color) bg-(--bg-primary) py-2.5 pr-3 pl-9 text-sm text-(--text-primary) outline-none focus:border-(--tertiary)"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name: A to Z</option>
          <option value="members">Most Members</option>
        </select>
      </div>
    </div>
  );
};

export default DepartmentToolbar;
