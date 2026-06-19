import shared from '../../styles/shared.module.css'
import styles from './split-section.module.css'
import ResultField from '../result-field/result-field'
import type { SplitSectionProps } from './split-section.types'

export default function SplitSection({
  open,
  onToggle,
  people,
  onPeopleChange,
  onPeopleBlur,
  tipPerPerson,
  totalPerPerson,
}: SplitSectionProps) {
  return (
    <div className={styles.splitSection}>
      <button
        className={styles.splitToggle}
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className={`${styles.splitChevron} ${open ? styles.open : ''}`}>›</span>
        Are you splitting the bill?
      </button>

      {open && (
        <div className={styles.splitFields}>
          <div className={shared.field}>
            <label htmlFor="people">Number of people</label>
            <div className={shared.inputWrapper}>
              <input
                id="people"
                type="text"
                inputMode="numeric"
                placeholder="2"
                value={people}
                onChange={onPeopleChange}
                onBlur={onPeopleBlur}
              />
            </div>
          </div>

          <ResultField id="tip-per-person" label="Tip per person" value={tipPerPerson} />
          <ResultField id="total-per-person" label="Total per person" value={totalPerPerson} />
        </div>
      )}
    </div>
  )
}
