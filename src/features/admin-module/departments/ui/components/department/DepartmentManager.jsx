import { useCallback, useId } from "react";
import { ChevronDown, UserRound, Check } from "lucide-react";
import SearchInput from "../../../../../../shared/ui/components/SearchInput";
import { getInitials } from "../../../../../../shared/utils/getInitials";
import useDepartmentManager from "../../../hooks/useDepartmentManager";

const DepartmentManager = ({
  employees = [],
  employeesState,
  formData,
  setFormData,
  selectedManager,
}) => {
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

  const handleSelectManager = useCallback(
    (managerId) => {
      setFormData((prev) => ({
        ...prev,
        manager: managerId,
      }));
    },
    [setFormData],
  );

  const {
    isOpen,
    search,
    setSearch,
    filteredEmployees,
    tabbableOptionId,
    setActiveOptionId,
    dropdownRef,
    triggerRef,
    searchInputRef,
    listboxRef,
    handleToggle,
    handleTriggerKeyDown,
    handleSearchKeyDown,
    handleListboxKeyDown,
    handleDropdownBlur,
    handleSelect,
  } = useDepartmentManager({
    employees,
    selectedManagerId: formData.manager,
    onSelectManager: handleSelectManager,
  });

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
