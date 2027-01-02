import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

import useDebounce from "./useDebounce";
import { globalSearchApi } from "../api/searchApi";

const EMPTY_RESULTS = {
  tasks: [],
  employees: [],
  departments: [],
  documents: [],
  totalResults: 0,
};

const useGlobalSearch = ({ searchValue, onChangeHandler }) => {
  const navigate = useNavigate();
  const role = useSelector((store) => store.auth.employee?.role);
  const isAdmin = role === "admin";

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const trimmedQuery = searchValue.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);

  const { data, isFetching } = useQuery({
    queryKey: ["global-search", debouncedQuery],
    queryFn: () => globalSearchApi(debouncedQuery),
    enabled: debouncedQuery.length >= 2,
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
  });

  // Ctrl+K / Cmd+K focuses global search
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Outside click closes dropdown
  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  const handleChange = (value) => {
    onChangeHandler(value);
    if (value.trim().length >= 2) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const handleNavigate = (path, state) => {
    setIsOpen(false);
    onChangeHandler("");
    if (state) {
      navigate(path, { state });
    } else {
      navigate(path);
    }
  };

  const handleClear = () => {
    onChangeHandler("");
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return {
    isAdmin,
    containerRef,
    inputRef,
    isOpen: isOpen && trimmedQuery.length >= 2,
    setIsOpen,
    trimmedQuery,
    isSearching: isFetching && debouncedQuery.length >= 2,
    results: debouncedQuery.length >= 2 ? (data ?? EMPTY_RESULTS) : EMPTY_RESULTS,
    handleChange,
    handleKeyDown,
    handleNavigate,
    handleClear,
  };
};

export default useGlobalSearch;
