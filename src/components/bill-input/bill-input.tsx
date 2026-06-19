import { useState } from 'react'
import shared from '../../styles/shared.module.css'
import { formatBillDisplay } from '../../utils/format'
import type { BillInputProps } from './bill-input.types'

export default function BillInput({ value, onChange, onBlur }: BillInputProps) {
  const [focused, setFocused] = useState(false)

  function handleBlur() {
    setFocused(false)
    onBlur()
  }

  return (
    <div className={shared.field}>
      <label htmlFor="bill">Bill</label>
      <div className={shared.inputWrapper}>
        <input
          id="bill"
          type="text"
          inputMode="decimal"
          placeholder="0.00"
          value={focused ? value : formatBillDisplay(value)}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          onChange={onChange}
        />
      </div>
    </div>
  )
}
