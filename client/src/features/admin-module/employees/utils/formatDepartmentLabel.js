export const formatDepartmentLabel = (name) => {
  const text = typeof name === "string" ? name.trim() : "";
  if (!text) return "";
  if (text !== text.toLowerCase()) return text;
  return text.replace(/(^|\s)\S/g, (match) => match.toUpperCase());
};
