export const getInitials = (
  name,
  { maxInitials = 2, fallback = "" } = {},
) => {
  if (typeof name !== "string") {
    return fallback;
  }

  const trimmed = name.trim();
  if (!trimmed) {
    return fallback;
  }

  const limit =
    Number.isInteger(maxInitials) && maxInitials > 0 ? maxInitials : 2;

  const initials = trimmed
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, limit)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return initials || fallback;
};

export default getInitials;
