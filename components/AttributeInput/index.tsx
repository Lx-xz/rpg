'use client'

import styles from './AttributeInput.module.css'

interface AttributeInputProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export default function AttributeInput({ label, value, onChange }: AttributeInputProps) {
  const handleIncrement = () => {
    const num = Number(value)
    if (num < 5) {
      onChange(String(num + 1))
    }
  }

  const handleDecrement = () => {
    const num = Number(value)
    if (num > -5) {
      onChange(String(num - 1))
    }
  }

  return (
    <div className={styles.attr}>
      <label>{label}</label>
      <div className={styles.attrControl}>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={styles.attrInput}
        />
        <div className={styles.attrBtnGroup}>
          <button type="button" onClick={handleIncrement} className={styles.attrBtn}>
            +
          </button>
          <button type="button" onClick={handleDecrement} className={styles.attrBtn}>
            −
          </button>
        </div>
      </div>
    </div>
  )
}
