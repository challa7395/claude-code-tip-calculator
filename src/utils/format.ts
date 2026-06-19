export function fmt(value: number): string {
  return isNaN(value) ? '0.00' : value.toFixed(2)
}

export function formatBillDisplay(raw: string): string {
  const num = parseFloat(raw)
  if (!raw || isNaN(num)) return raw
  const hasDecimal = raw.includes('.')
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: hasDecimal ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(num)
}

export function sanitizeBill(value: string): string {
  const stripped = value.replace(/,/g, '').replace(/[^0-9.]/g, '')
  const parts = stripped.split('.')
  if (parts.length > 1) return parts[0] + '.' + parts[1].slice(0, 2)
  return stripped
}
