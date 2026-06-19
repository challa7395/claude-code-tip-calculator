import { describe, it, expect } from 'vitest'
import { fmt, formatBillDisplay, sanitizeBill } from './format'

describe('fmt', () => {
  it('formats a whole number to 2 decimal places', () => {
    expect(fmt(15)).toBe('15.00')
  })

  it('formats a decimal to 2 decimal places', () => {
    expect(fmt(7.5)).toBe('7.50')
  })

  it('returns 0.00 for NaN', () => {
    expect(fmt(NaN)).toBe('0.00')
  })

  it('formats zero', () => {
    expect(fmt(0)).toBe('0.00')
  })

})

describe('formatBillDisplay', () => {
  it('returns empty string unchanged', () => {
    expect(formatBillDisplay('')).toBe('')
  })

  it('returns non-numeric string unchanged', () => {
    expect(formatBillDisplay('abc')).toBe('abc')
  })

  it('formats an integer', () => {
    expect(formatBillDisplay('100')).toBe('100')
  })

  it('formats a decimal', () => {
    expect(formatBillDisplay('1234.56')).toBe('1,234.56')
  })

  it('adds thousands separators to large numbers', () => {
    expect(formatBillDisplay('100000')).toBe('100,000')
  })

  it('preserves trailing zero when input has decimal', () => {
    expect(formatBillDisplay('50.50')).toBe('50.50')
  })
})

describe('sanitizeBill', () => {
  it('strips commas', () => {
    expect(sanitizeBill('1,000')).toBe('1000')
  })

  it('strips non-numeric characters', () => {
    expect(sanitizeBill('$100')).toBe('100')
  })

  it('allows a single decimal point', () => {
    expect(sanitizeBill('12.34')).toBe('12.34')
  })

  it('caps at 2 decimal digits', () => {
    expect(sanitizeBill('12.345')).toBe('12.34')
  })

  it('keeps trailing decimal point', () => {
    expect(sanitizeBill('12.')).toBe('12.')
  })

  it('strips extra decimal points', () => {
    expect(sanitizeBill('12.3.4')).toBe('12.3')
  })

  it('returns empty string for empty input', () => {
    expect(sanitizeBill('')).toBe('')
  })
})
