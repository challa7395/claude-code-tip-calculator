import { useState } from 'react'
import styles from './App.module.css'
import { DEFAULTS } from './constants/defaults'
import { LIMITS } from './constants/limits'
import { fmt, sanitizeBill } from './utils/format'
import BillInput from './components/bill-input/bill-input'
import TipInput from './components/tip-input/tip-input'
import ResultField from './components/result-field/result-field'
import SplitSection from './components/split-section/split-section'

export default function App() {
  const [bill, setBill] = useState(DEFAULTS.bill)
  const [tip, setTip] = useState(DEFAULTS.tip)
  const [people, setPeople] = useState(DEFAULTS.people)
  const [splitOpen, setSplitOpen] = useState(DEFAULTS.splitOpen)

  const billNum = parseFloat(bill)
  const tipNum = parseInt(tip, 10)
  const peopleNum = parseInt(people, 10)
  const tipAmount = billNum * tipNum / 100
  const total = billNum + tipAmount

  function handleBillChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = sanitizeBill(e.target.value)
    const num = parseFloat(raw)
    if (!isNaN(num) && num > LIMITS.bill.max) return
    setBill(raw)
  }

  function handleBillBlur() {
    if (bill.endsWith('.')) setBill(bill.slice(0, -1))
  }

  function handleTipChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\D/g, '')
    if (v === '') { setTip(''); return }
    const n = parseInt(v, 10)
    if (n > LIMITS.tip.max) return
    setTip(String(n))
  }

  function handlePeopleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\D/g, '')
    if (v === '') { setPeople(''); return }
    const n = parseInt(v, 10)
    if (n > LIMITS.people.max) return
    if (n < LIMITS.people.min) return
    setPeople(String(n))
  }

  function handlePeopleBlur() {
    if (people === '') return
    const n = parseInt(people, 10)
    if (n < LIMITS.people.min) setPeople(String(LIMITS.people.min))
  }

  function reset() {
    setBill(DEFAULTS.bill)
    setTip(DEFAULTS.tip)
    setPeople(DEFAULTS.people)
    setSplitOpen(DEFAULTS.splitOpen)
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Tip Calculator</h1>
      <div className={styles.card}>
        <div className={styles.twoCol}>
          <div className={styles.colLeft}>
            <BillInput value={bill} onChange={handleBillChange} onBlur={handleBillBlur} />
            <TipInput value={tip} onChange={handleTipChange} />
            <ResultField id="tip-amount" label="Tip Amount" value={fmt(tipAmount)} />
            <ResultField id="total" label="Total" value={fmt(total)} />
          </div>

          <div className={styles.colDivider} />

          <div className={styles.colRight}>
            <SplitSection
              open={splitOpen}
              onToggle={() => setSplitOpen(o => !o)}
              people={people}
              onPeopleChange={handlePeopleChange}
              onPeopleBlur={handlePeopleBlur}
              tipPerPerson={fmt(tipAmount / peopleNum)}
              totalPerPerson={fmt(total / peopleNum)}
            />
          </div>
        </div>

        <button className={styles.resetBtn} onClick={reset}>Reset</button>
      </div>
    </div>
  )
}
