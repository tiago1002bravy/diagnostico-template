import { clsx } from 'clsx'

export interface ProgressBarProps {
  current: number
  total: number
  className?: string
}

export const ProgressBar = ({ current, total, className }: ProgressBarProps) => {
  const percentage = Math.min(100, Math.max(0, (current / total) * 100))

  return (
    <div className={clsx('w-full', className)}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-gray-600">
          Pergunta {current} de {total}
        </span>
        <span className="text-sm text-gray-600">{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-gray-900 h-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

