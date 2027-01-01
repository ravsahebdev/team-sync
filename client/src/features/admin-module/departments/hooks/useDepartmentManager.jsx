import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const useDepartmentManager = ({
  employees = [],
  selectedManagerId = "",
  onSelectManager,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeOptionId, setActiveOptionId] = useState(null);

  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const searchInputRef = useRef(null);
  const listboxRef = useRef(null);
  const openFocusTargetRef = useRef("search");

  const filteredEmployees = useMemo(() => {
    const query = search.toLowerCase().trim();

    return employees.filter((employee) => {
      return (
        employee.name?.toLowerCase().includes(query) ||
        employee.email?.toLowerCase().includes(query)
      );
    });
  }, [employees, search]);

  const activeOptionExists = filteredEmployees.some(
    (employee) => employee._id === activeOptionId,
  );
  const selectedOptionExists = filteredEmployees.some(
    (employee) => employee._id === selectedManagerId,
  );
  const tabbableOptionId = activeOptionExists
    ? activeOptionId
    : selectedOptionExists
      ? selectedManagerId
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

  const handleToggle = useCallback(() => {
    if (isOpen) {
      closeDropdown();
      return;
    }

    openFocusTargetRef.current = "search";
    setSearch("");
    setIsOpen(true);
  }, [isOpen, closeDropdown]);

  const handleTriggerKeyDown = useCallback(
    (event) => {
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
    },
    [isOpen, focusInitialOption],
  );

  const handleSearchKeyDown = useCallback(
    (event) => {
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
    },
    [focusInitialOption, closeDropdown],
  );

  const handleListboxKeyDown = useCallback(
    (event) => {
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
    },
    [focusOptionByIndex, closeDropdown],
  );

  const handleDropdownBlur = useCallback(
    (event) => {
      if (
        isOpen &&
        event.relatedTarget &&
        !event.currentTarget.contains(event.relatedTarget)
      ) {
        closeDropdown();
      }
    },
    [isOpen, closeDropdown],
  );

  const handleSelect = useCallback(
    (employee) => {
      onSelectManager?.(employee._id);
      closeDropdown({ restoreFocus: true });
    },
    [onSelectManager, closeDropdown],
  );

  return {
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
  };
};

export default useDepartmentManager;
