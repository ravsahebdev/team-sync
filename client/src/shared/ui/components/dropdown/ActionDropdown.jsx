import { useEffect, useId, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";

const ActionDropdown = ({ actions = [], title = "Actions" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownDirection, setDropdownDirection] = useState("down");
  const menuId = useId();

  const actionRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event) => {
      if (actionRef.current && !actionRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  const handleToggle = () => {
    const rect = actionRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;

    setDropdownDirection(spaceBelow < 180 ? "up" : "down");
    setIsOpen((prev) => !prev);
  };

  const handleActionClick = (action) => {
    setIsOpen(false);
    action.onClick?.();
  };

  return (
    <div className="relative flex justify-center" ref={actionRef}>
      {/* Action Button */}
      <button
        type="button"
        title={title}
        aria-label={title}
        aria-expanded={isOpen}
        onClick={handleToggle}
        className="rounded-full p-3 transition-colors hover:bg-(--bg-hover) cursor-pointer"
      >
        <MoreVertical size={20} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={`absolute right-11 z-50 w-48 overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-surface) py-1 shadow-xl ${
            dropdownDirection === "up" ? "bottom-full -mb-2" : "top-full -mt-2"
          }`}
        >
          {actions.map((action, index) => {
            const Icon = action.icon;
            const reasonId =
              action.disabled && action.disabledReason
                ? `${menuId}-reason-${index}`
                : undefined;

            return (
              <div key={action.label}>
                {action.divider && (
                  <div className="my-1 border-t border-(--border-color)" />
                )}

                <button
                  type="button"
                  disabled={action.disabled}
                  aria-describedby={reasonId}
                  onClick={() => handleActionClick(action)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    action.danger
                      ? "text-red-500 hover:bg-red-500/10"
                      : "text-(--text-primary) hover:bg-(--bg-hover)"
                  }`}
                >
                  {Icon && <Icon size={17} />}
                  {action.label}
                </button>

                {reasonId && (
                  <p
                    id={reasonId}
                    className="px-4 pb-2 text-xs text-(--text-secondary)"
                  >
                    {action.disabledReason}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ActionDropdown;
