import shared from '../../styles/shared.module.css'
import type { ResultFieldProps } from './result-field.types'

export default function ResultField({ id, label, value }: ResultFieldProps) {
  return (
    <div className={shared.field}>
      <label htmlFor={id}>{label}</label>
      <div className={shared.inputWrapper}>
        <input
          id={id}
          type="text"
          readOnly
          value={value}
          className={shared.readonly}
        />
      </div>
    </div>
  )
}
