import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SplitSection from './split-section'

const defaultProps = {
  open: true,
  onToggle: () => {},
  people: '2',
  onPeopleChange: () => {},
  onPeopleBlur: () => {},
  tipPerPerson: '7.50',
  totalPerPerson: '57.50',
}

describe('SplitSection', () => {
  it('renders the toggle button', () => {
    render(<SplitSection {...defaultProps} />)
    expect(screen.getByText('Are you splitting the bill?')).toBeInTheDocument()
  })

  it('hides fields when open=false', () => {
    render(<SplitSection {...defaultProps} open={false} />)
    expect(screen.queryByLabelText('Number of people')).not.toBeInTheDocument()
  })

  it('shows fields when open=true', () => {
    render(<SplitSection {...defaultProps} open={true} />)
    expect(screen.getByLabelText('Number of people')).toBeInTheDocument()
  })

  it('renders result fields when open', () => {
    render(<SplitSection {...defaultProps} />)
    expect(screen.getByText('Tip per person')).toBeInTheDocument()
    expect(screen.getByText('Total per person')).toBeInTheDocument()
  })

  it('shows correct tipPerPerson value', () => {
    render(<SplitSection {...defaultProps} />)
    expect(screen.getByDisplayValue('7.50')).toBeInTheDocument()
  })

  it('shows correct totalPerPerson value', () => {
    render(<SplitSection {...defaultProps} />)
    expect(screen.getByDisplayValue('57.50')).toBeInTheDocument()
  })

  it('calls onToggle when button is clicked', async () => {
    const onToggle = vi.fn()
    render(<SplitSection {...defaultProps} onToggle={onToggle} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('calls onPeopleChange when typing in people input', async () => {
    const onPeopleChange = vi.fn()
    render(<SplitSection {...defaultProps} people="" onPeopleChange={onPeopleChange} />)
    await userEvent.type(screen.getByLabelText('Number of people'), '3')
    expect(onPeopleChange).toHaveBeenCalled()
  })

  it('calls onPeopleBlur when people input loses focus', async () => {
    const onPeopleBlur = vi.fn()
    render(<SplitSection {...defaultProps} onPeopleBlur={onPeopleBlur} />)
    const input = screen.getByLabelText('Number of people')
    await userEvent.click(input)
    await userEvent.tab()
    expect(onPeopleBlur).toHaveBeenCalled()
  })

  it('toggle button has correct aria-expanded', () => {
    const { rerender } = render(<SplitSection {...defaultProps} open={false} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
    rerender(<SplitSection {...defaultProps} open={true} />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })
})
