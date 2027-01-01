const PaginationArrowButton = ({
  pageCondition,
  onClickHandler,
  Icon,
  label,
}) => {
  return (
    <button
      type="button"
      disabled={pageCondition}
      onClick={onClickHandler}
      aria-label={label}
      className={`w-9.5 h-9.5 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border bg-(--pagination-bg) transition-all
      ${
        pageCondition
          ? "opacity-40 cursor-not-allowed border-(--border-color)"
          : "border-(--border-color) hover:bg-(--action-hover-bg)"
      }`}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
};

export default PaginationArrowButton;
