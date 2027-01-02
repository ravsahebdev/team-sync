import {
  Building2,
  ClipboardList,
  FileText,
  Loader2,
  Users,
  X,
} from "lucide-react";

import SearchInput from "../../../shared/ui/components/SearchInput";
import useGlobalSearch from "../../../shared/hooks/useGlobalSearch";

const GlobalSearch = ({ searchValue, onChangeHandler }) => {
  const {
    isAdmin,
    containerRef,
    inputRef,
    isOpen,
    setIsOpen,
    trimmedQuery,
    isSearching,
    results,
    handleChange,
    handleKeyDown,
    handleNavigate,
    handleClear,
  } = useGlobalSearch({ searchValue, onChangeHandler });

  return (
    <div
      ref={containerRef}
      className="relative"
      onFocus={() => {
        if (trimmedQuery.length >= 2) setIsOpen(true);
      }}
    >
      <div className="relative">
        <SearchInput
          inputRef={inputRef}
          Inputplaceholder="Search workspace... (Ctrl+K)"
          ariaLabel="Search workspace"
          searchValue={searchValue}
          onChangeHandler={handleChange}
          onKeyDown={handleKeyDown}
          variant="gray"
        />

        {searchValue && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear workspace search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 flex size-6 cursor-pointer items-center justify-center rounded-md text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
          >
            <X size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          role="region"
          aria-label="Workspace search results"
          className="absolute left-0 top-full z-60 mt-2 max-h-105 w-full min-w-90 overflow-y-auto rounded-xl border border-(--border-color) bg-(--bg-surface) p-2 shadow-2xl"
        >
          {isSearching && results.totalResults === 0 ? (
            <div className="flex items-center justify-center gap-2 py-8 text-xs text-(--text-muted)">
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              <span>Searching workspace...</span>
            </div>
          ) : results.totalResults === 0 ? (
            <p className="py-8 text-center text-xs text-(--text-muted)">
              No matches found for &ldquo;{trimmedQuery}&rdquo;.
            </p>
          ) : (
            <div className="space-y-2">
              {/* Tasks */}
              {results.tasks.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-(--text-muted)">
                    Tasks
                  </p>
                  {results.tasks.map((task) => (
                    <button
                      type="button"
                      key={task._id}
                      onClick={() =>
                        handleNavigate(isAdmin ? "/home/tasks" : "/home/myTask")
                      }
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-(--row-hover-bg)"
                    >
                      <ClipboardList
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-(--tertiary)"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-(--text-primary)">
                          {task.title}
                        </p>
                        <p className="text-[11px] capitalize text-(--text-muted)">
                          {task.status} · {task.priority} priority
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Employees */}
              {results.employees.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-(--text-muted)">
                    {isAdmin ? "Employees" : "Teammates"}
                  </p>
                  {results.employees.map((emp) => (
                    <button
                      type="button"
                      key={emp._id}
                      onClick={() =>
                        handleNavigate(
                          isAdmin
                            ? `/home/edit-employee/${emp._id}`
                            : "/home/chat",
                        )
                      }
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-(--row-hover-bg)"
                    >
                      <Users
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-(--tertiary)"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-(--text-primary)">
                          {emp.name}
                        </p>
                        <p className="truncate text-[11px] text-(--text-muted)">
                          {emp.department} · {emp.email}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Departments */}
              {results.departments.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-(--text-muted)">
                    Departments
                  </p>
                  {results.departments.map((dept) => (
                    <button
                      type="button"
                      key={dept._id}
                      onClick={() => handleNavigate("/home/all-departments")}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-(--row-hover-bg)"
                    >
                      <Building2
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-(--tertiary)"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-(--text-primary)">
                          {dept.name}
                        </p>
                        <p className="truncate text-[11px] text-(--text-muted)">
                          {dept.employees?.length || 0} member(s)
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Documents */}
              {results.documents.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-(--text-muted)">
                    Documents
                  </p>
                  {results.documents.map((doc) => (
                    <button
                      type="button"
                      key={doc._id}
                      onClick={() => handleNavigate("/home/document")}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-(--row-hover-bg)"
                    >
                      <FileText
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-(--tertiary)"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-(--text-primary)">
                          {doc.title}
                        </p>
                        <p className="truncate text-[11px] capitalize text-(--text-muted)">
                          {doc.category} · {doc.originalName}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
