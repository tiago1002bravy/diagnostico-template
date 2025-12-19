import { InputField } from '@/components/ui/input'
import { InputHTMLAttributes } from 'react'

export interface TextQuestionFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  question: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  error?: string
}

export const TextQuestionField = ({
  question,
  value,
  onChange,
  placeholder,
  required,
  error,
  type = 'text',
  ...props
}: TextQuestionFieldProps) => {
  return (
    <InputField
      type={type}
      label={question}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      error={error}
      {...props}
    />
  )
}

