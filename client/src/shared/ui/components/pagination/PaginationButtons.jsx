const PaginationButtons = ({ page, pageNumber, handlePageChange }) => {
  return (
    <button
      type="button"
      onClick={() => handlePageChange(pageNumber)}
      aria-current={page === pageNumber ? "page" : undefined}
      className={
        page === pageNumber
          ? "w-9 h-9 sm:w-10  sm:h-10 rounded-lg bg-(--primary) text-white font-semibold shadow-md"
          : "w-9 h-9 sm:w-10  sm:h-10 rounded-lg border border-(--border-color) bg-(--bg-surface) text-(--text-primary) hover:bg-(--bg-hover) transition-all"
      }
    >
      {pageNumber}
    </button>
  );
};

export default PaginationButtons;
