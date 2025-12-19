import { clsx } from 'clsx'

export interface MultipleChoiceQuestionFieldProps {
  question: string
  value: string
  onChange: (value: string) => void
  options: string[]
  required?: boolean
  error?: string
}

export const MultipleChoiceQuestionField = ({
  question,
  value,
  onChange,
  options,
  required,
  error,
}: MultipleChoiceQuestionFieldProps) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        {question}
      </label>
      <div className="space-y-2">
        {options.map((option) => (
          <label
            key={option}
            className={clsx(
              'flex items-center px-4 py-3 border rounded-md cursor-pointer transition-colors',
              {
                'border-gray-900 bg-gray-50': value === option,
                'border-gray-300 hover:border-gray-400': value !== option,
                'border-red-300': error && value !== option,
              }
            )}
          >
            <input
              type="radio"
              name={question}
              value={option}
              checked={value === option}
              onChange={(e) => onChange(e.target.value)}
              required={required}
              className="mr-3 text-gray-900 focus:ring-gray-900"
            />
            <span className="text-gray-900">{option}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

