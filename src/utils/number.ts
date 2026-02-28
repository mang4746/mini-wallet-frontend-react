export const formatFixedNoRound = (
  value: number | string,
  decimals: number
): string => {
  const num = typeof value === "string" ? Number(value) : value

  if (isNaN(num)) return "0." + "0".repeat(decimals)

  const factor = Math.pow(10, decimals)
  const truncated = Math.trunc(num * factor) / factor

  return truncated.toFixed(decimals)
}

export const formatMaxDecimalsNoRound = (
  value: number | string,
  decimals: number
): string => {
  if (value === null || value === undefined) return "0"

  const str = String(value)

  if (!str.includes(".")) return str

  const [integerPart, decimalPart] = str.split(".")

  if (!decimalPart) return integerPart

  const truncatedDecimals = decimalPart.slice(0, decimals)

  return truncatedDecimals.length > 0
    ? `${integerPart}.${truncatedDecimals}`
    : integerPart
}