import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TipInput from './tip-input'

describe('TipInput', () => {
  it('renders the label', () => {
    render(<TipInput value="" onChange={() => {}} />)
    expect(screen.getByText('Tip')).toBeInTheDocument()
  })

  it('renders the % suffix', () => {
    render(<TipInput value="" onChange={() => {}} />)
    expect(screen.getByText('%')).toBeInTheDocument()
  })

  it('renders with the given value', () => {
    render(<TipInput value="15" onChange={() => {}} />)
    expect(screen.getByDisplayValue('15')).toBeInTheDocument()
  })

  it('calls onChange when typing', async () => {
    const onChange = vi.fn()
    render(<TipInput value="" onChange={onChange} />)
    await userEvent.type(screen.getByRole('textbox'), '1')
    expect(onChange).toHaveBeenCalled()
  })
})
