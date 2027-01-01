const DATE_FORMAT_OPTIONS = {
  day: "2-digit",
  month: "short",
  year: "numeric",
};

export const formatTaskDate = (
  date,
  {
    emptyFallback = "N/A",
    invalidFallback = "Invalid Date",
    locale = "en-IN",
  } = {},
) => {
  if (!date) return emptyFallback;

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return invalidFallback;

  return parsedDate.toLocaleDateString(locale, DATE_FORMAT_OPTIONS);
};
