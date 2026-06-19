import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BillInput from './bill-input'

describe('BillInput', () => {
  it('renders with placeholder 0.00', () => {
    render(<BillInput value="" onChange={() => {}} onBlur={() => {}} />)
    expect(screen.getByPlaceholderText('0.00')).toBeInTheDocument()
  })

  it('renders the label', () => {
    render(<BillInput value="" onChange={() => {}} onBlur={() => {}} />)
    expect(screen.getByText('Bill')).toBeInTheDocument()
  })

  it('shows formatted value when blurred', () => {
    render(<BillInput value="1000" onChange={() => {}} onBlur={() => {}} />)
    expect(screen.getByDisplayValue('1,000')).toBeInTheDocument()
  })

  it('shows raw value when focused', async () => {
    render(<BillInput value="1000" onChange={() => {}} onBlur={() => {}} />)
    const input = screen.getByRole('textbox')
    fireEvent.focus(input)
    expect(screen.getByDisplayValue('1000')).toBeInTheDocument()
  })

  it('calls onChange when typing', async () => {
    const onChange = vi.fn()
    render(<BillInput value="" onChange={onChange} onBlur={() => {}} />)
    await userEvent.type(screen.getByRole('textbox'), '5')
    expect(onChange).toHaveBeenCalled()
  })

  it('calls onBlur when losing focus', async () => {
    const onBlur = vi.fn()
    render(<BillInput value="" onChange={() => {}} onBlur={onBlur} />)
    const input = screen.getByRole('textbox')
    fireEvent.focus(input)
    fireEvent.blur(input)
    expect(onBlur).toHaveBeenCalled()
  })
})
