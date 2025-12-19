const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"]

export function toPersianNumber(num: string | number): string {
  const numStr = String(num)
  return numStr.replace(/\d/g, (digit) => persianDigits[Number.parseInt(digit)])
}

export function toEnglishNumber(str: string): string {
  return str.replace(/[۰-۹]/g, (digit) => {
    return String(persianDigits.indexOf(digit))
  })
}

export function toPersianDate(date: Date): string {
  // Simple Persian date conversion (Shamsi/Jalali calendar)
  // This is a simplified version - for production use a proper library
  const gregorianYear = date.getFullYear()
  const gregorianMonth = date.getMonth() + 1
  const gregorianDay = date.getDate()

  // Approximate conversion (not accurate for all dates)
  const persianYear = gregorianYear - 621

  return `${toPersianNumber(persianYear)}/${toPersianNumber(String(gregorianMonth).padStart(2, "0"))}/${toPersianNumber(String(gregorianDay).padStart(2, "0"))}`
}
