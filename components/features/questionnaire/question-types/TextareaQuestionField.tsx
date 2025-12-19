import { TextareaField } from '@/components/ui/input'

export interface TextareaQuestionFieldProps {
  question: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  error?: string
}

export const TextareaQuestionField = ({
  question,
  value,
  onChange,
  placeholder,
  required,
  error,
}: TextareaQuestionFieldProps) => {
  return (
    <TextareaField
      label={question}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      error={error}
      rows={6}
    />
  )
}

