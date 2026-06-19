import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ResultField from './result-field'

describe('ResultField', () => {
  it('renders the label', () => {
    render(<ResultField id="tip" label="Tip Amount" value="15.00" />)
    expect(screen.getByText('Tip Amount')).toBeInTheDocument()
  })

  it('renders the value in the input', () => {
    render(<ResultField id="tip" label="Tip Amount" value="15.00" />)
    const input = screen.getByDisplayValue('15.00')
    expect(input).toBeInTheDocument()
  })

  it('input is read-only', () => {
    render(<ResultField id="tip" label="Tip Amount" value="15.00" />)
    const input = screen.getByDisplayValue('15.00')
    expect(input).toHaveAttribute('readOnly')
  })

  it('renders 0.00 as a valid value', () => {
    render(<ResultField id="total" label="Total" value="0.00" />)
    expect(screen.getByDisplayValue('0.00')).toBeInTheDocument()
  })

  it('input has correct id', () => {
    render(<ResultField id="total" label="Total" value="10.00" />)
    expect(document.getElementById('total')).toBeInTheDocument()
  })
})
