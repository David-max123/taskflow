export const formatDueDate = (dateString) => {
  const date = new Date(`${dateString}T00:00:00`);
  const currentYear = new Date().getFullYear();

  return date.toLocaleDateString(
    "en-US",
    date.getFullYear() === currentYear
      ? {
          month: "short",
          day: "numeric",
        }
      : {
          month: "short",
          day: "numeric",
          year: "numeric",
        },
  );
};
