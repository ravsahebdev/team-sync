import { useEffect, useId, useMemo, useRef, useState } from "react";
import { X, Search, Check, UserRoundPlus } from "lucide-react";
import useAllEmployees from "../../../../employees/hooks/useAllEmployees";

const ReassignTaskModal = ({ task, onClose, onAssign, isAssigning }) => {
  const { data: employeeData, isLoading, isError } = useAllEmployees();

  const titleId = useId();
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isAssigningRef = useRef(isAssigning);

  isAssigningRef.current = isAssigning;

  const employees = useMemo(
    () => (Array.isArray(employeeData?.employees) ? employeeData.employees : []),
    [employeeData],
  );

  const [search, setSearch] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(
    task?.assignedTo?._id || "",
  );

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      `${employee.name} ${employee.email}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [employees, search]);

  const hasChanged = selectedEmployee !== (task?.assignedTo?._id || "");

  const handleAssign = () => {
    if (!selectedEmployee || !hasChanged) return;

    onAssign(selectedEmployee);
  };

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    modalRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (!isAssigningRef.current) {
          onClose();
        }
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = modalRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusableElements?.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          document.activeElement === modalRef.current)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-110 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={!isAssigning ? onClose : undefined}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) shadow-2xl outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-(--border-color) p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-(--modal-accent-soft) p-2.5">
              <UserRoundPlus size={22} className="text-(--modal-accent)" />
            </div>

            <div>
              <h2
                id={titleId}
                className="text-lg font-semibold text-(--text-primary)"
              >
                Reassign Task
              </h2>

              <p className="text-xs text-(--text-secondary)">
                Select an employee for this task
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isAssigning}
            onClick={onClose}
            className="rounded-lg p-2 text-(--text-secondary) transition hover:bg-(--bg-hover) disabled:opacity-50"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[65vh] space-y-4 overflow-y-auto p-5">
          <div>
            <p className="mb-1 text-xs text-(--text-secondary)">TASK</p>

            <p className="text-sm font-semibold text-(--text-primary)">
              {task?.title || "Untitled Task"}
            </p>
          </div>

          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-muted)"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search employees..."
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-surface) py-2.5 pl-10 pr-4 text-sm text-(--text-primary) outline-none transition focus:border-(--modal-accent)"
            />
          </div>

          {/* Employee List */}
          <div
            role="listbox"
            aria-label="Employees"
            className="space-y-2"
          >
            {isLoading ? (
              <p className="py-8 text-center text-sm text-(--text-secondary)">
                Loading employees...
              </p>
            ) : isError ? (
              <p className="py-8 text-center text-sm text-red-500">
                Failed to load employees.
              </p>
            ) : filteredEmployees.length === 0 ? (
              <p className="py-8 text-center text-sm text-(--text-secondary)">
                No employees found.
              </p>
            ) : (
              filteredEmployees.map((employee) => {
                const isSelected = selectedEmployee === employee._id;

                return (
                  <button
                    key={employee._id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={isAssigning}
                    onClick={() => setSelectedEmployee(employee._id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? "border-(--modal-accent) bg-(--modal-accent-soft)"
                        : "border-(--border-color) hover:bg-(--bg-hover)"
                    }`}
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--modal-accent-soft) text-sm font-semibold text-(--modal-accent)">
                      {employee.name?.charAt(0)?.toUpperCase() || "E"}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-(--text-primary)">
                        {employee.name}
                      </p>

                      <p className="truncate text-xs text-(--text-secondary)">
                        {employee.email}
                      </p>
                    </div>

                    {isSelected && (
                      <Check
                        size={19}
                        className="shrink-0 text-(--modal-accent)"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-(--border-color) p-5">
          <button
            type="button"
            disabled={isAssigning}
            onClick={onClose}
            className="rounded-lg border border-(--border-color) px-4 py-2 text-sm font-medium text-(--text-primary) transition hover:bg-(--bg-hover) disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!hasChanged || !selectedEmployee || isAssigning}
            onClick={handleAssign}
            className="rounded-lg bg-(--primary-button-bg) px-4 py-2 text-sm font-semibold text-(--primary-button-text) transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isAssigning ? "Assigning..." : "Assign Employee"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReassignTaskModal;
