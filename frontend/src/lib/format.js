export const percent = (value) => `${Number(value || 0).toFixed(1)}%`;

export const formatDateTime = (value) => {
  if (!value) return "Not available";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
};
