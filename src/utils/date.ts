export const formatDateES = (
  date: string | Date
): string => {
  const parsed = typeof date === "string" ? new Date(date) : date

  const formatted = parsed.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric"
  })

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}