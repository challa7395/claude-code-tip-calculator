import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

async function fillBill(user: ReturnType<typeof userEvent.setup>, amount: string) {
  const input = screen.getByLabelText('Bill')
  await user.clear(input)
  await user.click(input)
  await user.type(input, amount)
  await user.tab()
}

async function fillTip(user: ReturnType<typeof userEvent.setup>, percent: string) {
  const input = screen.getByLabelText('Tip')
  await user.clear(input)
  await user.type(input, percent)
}

async function fillPeople(user: ReturnType<typeof userEvent.setup>, count: string) {
  const input = screen.getByLabelText('Number of people')
  await user.clear(input)
  await user.type(input, count)
  await user.tab()
}

describe('App rendering', () => {
  it('shows the page title', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Tip Calculator' })).toBeInTheDocument()
  })

  it('split section is open by default', () => {
    render(<App />)
    expect(screen.getByLabelText('Number of people')).toBeInTheDocument()
  })

  it('shows all main field labels', () => {
    render(<App />)
    expect(screen.getByText('Bill')).toBeInTheDocument()
    expect(screen.getByText('Tip')).toBeInTheDocument()
    expect(screen.getByText('Tip Amount')).toBeInTheDocument()
    expect(screen.getByText('Total')).toBeInTheDocument()
  })

  it('shows split section labels when open', () => {
    render(<App />)
    expect(screen.getByText('Number of people')).toBeInTheDocument()
    expect(screen.getByText('Tip per person')).toBeInTheDocument()
    expect(screen.getByText('Total per person')).toBeInTheDocument()
  })
})

describe('Bill + Tip calculations', () => {
  it('Bill=100, Tip=15 → Tip Amount=15.00, Total=115.00', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillBill(user, '100')
    await fillTip(user, '15')
    expect(screen.getByDisplayValue('15.00')).toBeInTheDocument()
    expect(screen.getByDisplayValue('115.00')).toBeInTheDocument()
  })

  it('Bill=200, Tip=0 → Tip Amount=0.00, Total=200.00', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillBill(user, '200')
    await fillTip(user, '0')
    expect(screen.getByRole('textbox', { name: 'Tip Amount' })).toHaveValue('0.00')
    expect(screen.getByRole('textbox', { name: 'Total' })).toHaveValue('200.00')
  })

  it('Bill=50.50, Tip=10 → Tip Amount=5.05, Total=55.55', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillBill(user, '50.50')
    await fillTip(user, '10')
    expect(screen.getByDisplayValue('5.05')).toBeInTheDocument()
    expect(screen.getByDisplayValue('55.55')).toBeInTheDocument()
  })
})

describe('Split bill calculations', () => {
  it('Bill=120, Tip=20, People=3 → Tip/person=8.00, Total/person=48.00', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillBill(user, '120')
    await fillTip(user, '20')
    await fillPeople(user, '3')
    expect(screen.getByDisplayValue('8.00')).toBeInTheDocument()
    expect(screen.getByDisplayValue('48.00')).toBeInTheDocument()
  })

  it('Bill=100, Tip=15, People=2 → Tip/person=7.50, Total/person=57.50', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillBill(user, '100')
    await fillTip(user, '15')
    await fillPeople(user, '2')
    expect(screen.getByDisplayValue('7.50')).toBeInTheDocument()
    expect(screen.getByDisplayValue('57.50')).toBeInTheDocument()
  })
})

describe('Input validation', () => {
  it('rejects bill > 100,000', async () => {
    const user = userEvent.setup()
    render(<App />)
    const input = screen.getByLabelText('Bill')
    await user.click(input)
    await user.type(input, '100001')
    expect(input).not.toHaveValue('100001')
  })

  it('rejects tip > 100', async () => {
    const user = userEvent.setup()
    render(<App />)
    const input = screen.getByLabelText('Tip')
    await user.type(input, '101')
    expect(input).not.toHaveValue('101')
  })

  it('rejects people > 50', async () => {
    const user = userEvent.setup()
    render(<App />)
    const input = screen.getByLabelText('Number of people')
    await user.type(input, '51')
    expect(input).not.toHaveValue('51')
  })

  it('rejects people < 2 on change', async () => {
    const user = userEvent.setup()
    render(<App />)
    const input = screen.getByLabelText('Number of people')
    await user.clear(input)
    await user.type(input, '1')
    expect(input).not.toHaveValue('1')
  })

  it('strips non-digit chars from tip input', async () => {
    const user = userEvent.setup()
    render(<App />)
    const input = screen.getByLabelText('Tip')
    await user.type(input, '15.5')
    expect(input).toHaveValue('15')
  })

  it('limits bill to 2 decimal places', async () => {
    const user = userEvent.setup()
    render(<App />)
    const input = screen.getByLabelText('Bill')
    await user.click(input)
    await user.type(input, '12.345')
    expect(input).toHaveValue('12.34')
  })
})

describe('Reset', () => {
  it('clears all fields and reopens split section', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillBill(user, '100')
    await fillTip(user, '15')
    await fillPeople(user, '3')
    await user.click(screen.getByRole('button', { name: /Are you splitting/i }))
    expect(screen.queryByLabelText('Number of people')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByLabelText('Bill')).toHaveValue('')
    expect(screen.getByLabelText('Tip')).toHaveValue('')
    expect(screen.getByLabelText('Number of people')).toHaveValue('')
  })
})
