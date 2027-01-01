import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const useModalFocus = ({
  containerRef,
  initialFocusRef,
  onClose,
  isOpen = true,
  disableEscape = false,
}) => {
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const disableEscapeRef = useRef(disableEscape);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    disableEscapeRef.current = disableEscape;
  }, [disableEscape]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;

    const focusTarget = initialFocusRef?.current ?? containerRef?.current;
    focusTarget?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (!disableEscapeRef.current) {
          onCloseRef.current?.();
        }
        return;
      }

      if (event.key !== "Tab") return;

      const container = containerRef?.current;
      if (!container) return;

      const focusableElements = container.querySelectorAll(FOCUSABLE_SELECTOR);

      if (!focusableElements.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (!container.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
        return;
      }

      if (
        event.shiftKey &&
        (activeElement === firstElement || activeElement === container)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, containerRef, initialFocusRef]);
};

export default useModalFocus;
