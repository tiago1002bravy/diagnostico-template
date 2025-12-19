import { InputField } from '@/components/ui/input'

export interface NumberQuestionFieldProps {
  question: string
  value: number | string
  onChange: (value: number | string) => void
  placeholder?: string
  required?: boolean
  error?: string
  min?: number
  max?: number
}

export const NumberQuestionField = ({
  question,
  value,
  onChange,
  placeholder,
  required,
  error,
  min,
  max,
}: NumberQuestionFieldProps) => {
  return (
    <InputField
      type="number"
      label={question}
      value={value}
      onChange={(e) => {
        const val = e.target.value
        onChange(val === '' ? '' : Number(val))
      }}
      placeholder={placeholder}
      required={required}
      error={error}
      min={min}
      max={max}
    />
  )
}

