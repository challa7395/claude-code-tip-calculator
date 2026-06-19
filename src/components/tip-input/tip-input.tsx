import shared from '../../styles/shared.module.css'
import type { TipInputProps } from './tip-input.types'

export default function TipInput({ value, onChange }: TipInputProps) {
  return (
    <div className={shared.field}>
      <label htmlFor="tip">Tip</label>
      <div className={shared.inputWrapper}>
        <input
          id="tip"
          type="text"
          inputMode="numeric"
          placeholder="0"
          value={value}
          onChange={onChange}
        />
        <span className={shared.suffix}>%</span>
      </div>
    </div>
  )
}
