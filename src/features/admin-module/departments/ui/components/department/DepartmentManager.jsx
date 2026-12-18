import { useEffect, useRef, useState } from "react";
import { ChevronDown, Search, UserRound, Check } from "lucide-react";
import SearchInput from "../../../../../../shared/ui/components/SearchInput";

const DepartmentManager = ({
  employees = [],
  formData,
  setFormData,
  selectedManager,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  const inputClass =
    "w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-4 py-3 text-sm text-(--text-primary) outline-none transition focus:border-(--tertiary) focus:ring-2 focus:ring-(--tertiary)/20";

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const filteredEmployees = employees.filter((employee) => {
    const query = search.toLowerCase().trim();

    return (
      employee.name?.toLowerCase().includes(query) ||
      employee.email?.toLowerCase().includes(query)
    );
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearch("");
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (employee) => {
    setFormData((prev) => ({
      ...prev,
      manager: employee._id,
    }));

    setIsOpen(false);
    setSearch("");
  };

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <UserRound size={18} className="text-(--tertiary)" />
        <h3 className="font-semibold text-(--text-primary)">
          Department Leadership
        </h3>
      </div>

      <label className="mb-2 block text-sm font-medium text-(--text-secondary)">
        Select Manager <span className="text-(--danger)">*</span>
      </label>

      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setSearch("");
          }}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`${inputClass} flex items-center justify-between text-left`}
        >
          <span className={selectedManager ? "" : "text-(--text-muted)"}>
            {selectedManager?.name || "Choose a manager"}
          </span>

          <ChevronDown
            size={18}
            className={`shrink-0 text-(--text-muted) transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-xl">
            <div className="border-b border-(--border-color) p-3">
              <SearchInput
                Inputplaceholder="Search manager..."
                searchValue={search}
                onChangeHandler={setSearch}
                variant="golden"
              />
            </div>

            <div role="listbox" className="max-h-60 overflow-y-auto p-2">
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => {
                  const isSelected = formData.manager === employee._id;

                  return (
                    <button
                      key={employee._id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(employee)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-(--bg-hover) ${
                        isSelected ? "bg-(--tertiary)/10" : ""
                      }`}
                    >
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--tertiary)/10 text-sm font-semibold text-(--tertiary)">
                        {getInitials(employee.name)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-(--text-primary)">
                          {employee.name}
                        </p>
                        <p className="truncate text-xs text-(--text-muted)">
                          {employee.email}
                        </p>
                      </div>

                      {isSelected && (
                        <Check
                          size={18}
                          className="shrink-0 text-(--tertiary)"
                        />
                      )}
                    </button>
                  );
                })
              ) : (
                <p className="px-3 py-6 text-center text-sm text-(--text-muted)">
                  No employees found.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {selectedManager && (
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--tertiary)/10 font-semibold text-(--tertiary)">
            {getInitials(selectedManager.name)}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-(--text-primary)">
              {selectedManager.name}
            </p>
            <p className="truncate text-xs text-(--text-muted)">
              {selectedManager.email}
            </p>
          </div>

          <span className="rounded-full bg-(--success)/10 px-3 py-1 text-xs font-medium text-(--success)">
            Manager
          </span>
        </div>
      )}
    </section>
  );
};

export default DepartmentManager;
