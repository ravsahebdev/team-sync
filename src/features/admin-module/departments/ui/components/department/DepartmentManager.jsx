import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, UserRound, Check } from "lucide-react";
import SearchInput from "../../../../../../shared/ui/components/SearchInput";

const DepartmentManager = ({
  employees = [],
  employeesState,
  formData,
  setFormData,
  selectedManager,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeOptionId, setActiveOptionId] = useState(null);

  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const searchInputRef = useRef(null);
  const listboxRef = useRef(null);
  const openFocusTargetRef = useRef("search");

  const managerFieldId = useId();
  const labelId = `${managerFieldId}-label`;
  const triggerId = `${managerFieldId}-trigger`;
  const valueId = `${managerFieldId}-value`;
  const listboxId = `${managerFieldId}-listbox`;
  const searchId = `${managerFieldId}-search`;

  const isEmployeesLoading = Boolean(employeesState?.isLoading);
  const isEmployeesError = Boolean(
    employeesState?.isError || employeesState?.status === "error",
  );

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

  const activeOptionExists = filteredEmployees.some(
    (employee) => employee._id === activeOptionId,
  );
  const selectedOptionExists = filteredEmployees.some(
    (employee) => employee._id === formData.manager,
  );
  const tabbableOptionId = activeOptionExists
    ? activeOptionId
    : selectedOptionExists
      ? formData.manager
      : (filteredEmployees[0]?._id ?? null);

  const closeDropdown = useCallback(({ restoreFocus = false } = {}) => {
    setIsOpen(false);
    setSearch("");
    setActiveOptionId(null);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const focusOptionByIndex = useCallback((index) => {
    const items = listboxRef.current?.querySelectorAll('[role="option"]');
    if (!items?.length) return false;

    const safeIndex = ((index % items.length) + items.length) % items.length;
    items[safeIndex].focus();
    return true;
  }, []);

  const focusInitialOption = useCallback((position = "selected-or-first") => {
    const items = listboxRef.current?.querySelectorAll('[role="option"]');
    if (!items?.length) return false;

    if (position === "last") {
      items[items.length - 1].focus();
      return true;
    }

    const selectedItem = listboxRef.current?.querySelector(
      '[role="option"][aria-selected="true"]',
    );
    (selectedItem ?? items[0]).focus();
    return true;
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDropdown({ restoreFocus: true });
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, closeDropdown]);

  useEffect(() => {
    if (!isOpen) return;

    const target = openFocusTargetRef.current;

    if (target === "selected-or-first") {
      if (!focusInitialOption("selected-or-first")) {
        searchInputRef.current?.focus();
      }
      return;
    }

    if (target === "last") {
      if (!focusInitialOption("last")) {
        searchInputRef.current?.focus();
      }
      return;
    }

    searchInputRef.current?.focus();
  }, [isOpen, focusInitialOption]);

  const handleToggle = () => {
    if (isOpen) {
      closeDropdown();
      return;
    }

    openFocusTargetRef.current = "search";
    setSearch("");
    setIsOpen(true);
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        openFocusTargetRef.current = "selected-or-first";
        setSearch("");
        setIsOpen(true);
      } else if (!focusInitialOption("selected-or-first")) {
        searchInputRef.current?.focus();
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openFocusTargetRef.current = "last";
        setSearch("");
        setIsOpen(true);
      } else if (!focusInitialOption("last")) {
        searchInputRef.current?.focus();
      }
    }
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusInitialOption("selected-or-first");
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      focusInitialOption("last");
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeDropdown({ restoreFocus: true });
    }
  };

  const handleListboxKeyDown = (event) => {
    const items = listboxRef.current?.querySelectorAll('[role="option"]');
    if (!items?.length) return;

    const currentIndex = Array.from(items).indexOf(document.activeElement);

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusOptionByIndex(currentIndex === -1 ? 0 : currentIndex + 1);
        return;

      case "ArrowUp":
        event.preventDefault();
        focusOptionByIndex(
          currentIndex === -1 ? items.length - 1 : currentIndex - 1,
        );
        return;

      case "Home":
        event.preventDefault();
        focusOptionByIndex(0);
        return;

      case "End":
        event.preventDefault();
        focusOptionByIndex(items.length - 1);
        return;

      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        closeDropdown({ restoreFocus: true });
        return;

      default:
        return;
    }
  };

  const handleDropdownBlur = (event) => {
    if (
      isOpen &&
      event.relatedTarget &&
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      closeDropdown();
    }
  };

  const handleSelect = (employee) => {
    setFormData((prev) => ({
      ...prev,
      manager: employee._id,
    }));

    closeDropdown({ restoreFocus: true });
  };

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <UserRound size={18} className="text-(--tertiary)" aria-hidden="true" />
        <h3 className="font-semibold text-(--text-primary)">
          Department Leadership
        </h3>
      </div>

      <label
        id={labelId}
        htmlFor={triggerId}
        className="mb-2 block text-sm font-medium text-(--text-secondary)"
      >
        Select Manager <span className="text-(--danger)">*</span>
      </label>

      <div
        className="relative"
        ref={dropdownRef}
        onBlur={handleDropdownBlur}
      >
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          onClick={handleToggle}
          onKeyDown={handleTriggerKeyDown}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={isOpen ? listboxId : undefined}
          aria-labelledby={`${labelId} ${valueId}`}
          className={`${inputClass} flex items-center justify-between text-left`}
        >
          <span
            id={valueId}
            className={selectedManager ? "" : "text-(--text-muted)"}
          >
            {selectedManager?.name || "Choose a manager"}
          </span>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`shrink-0 text-(--text-muted) transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-xl">
            <div className="border-b border-(--border-color) p-3">
              <SearchInput
                id={searchId}
                inputRef={searchInputRef}
                ariaLabel="Search manager"
                onKeyDown={handleSearchKeyDown}
                Inputplaceholder="Search manager..."
                searchValue={search}
                onChangeHandler={setSearch}
                variant="golden"
              />
            </div>

            <div
              id={listboxId}
              ref={listboxRef}
              role="listbox"
              aria-labelledby={labelId}
              onKeyDown={handleListboxKeyDown}
              className="max-h-60 overflow-y-auto p-2"
            >
              {isEmployeesLoading ? (
                <p className="px-3 py-6 text-center text-sm text-(--text-muted)">
                  Loading employees...
                </p>
              ) : isEmployeesError ? (
                <p className="px-3 py-6 text-center text-sm text-(--text-muted)">
                  Failed to load employees.
                </p>
              ) : filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => {
                  const isSelected = formData.manager === employee._id;
                  const isTabbable = employee._id === tabbableOptionId;

                  return (
                    <button
                      key={employee._id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      tabIndex={isTabbable ? 0 : -1}
                      onFocus={() => setActiveOptionId(employee._id)}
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
                          aria-hidden="true"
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
