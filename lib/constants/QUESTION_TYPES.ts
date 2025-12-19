export const QUESTION_TYPES = {
  TEXT: 'text',
  TEXTAREA: 'textarea',
  MULTIPLE_CHOICE: 'multiple_choice',
  NUMBER: 'number',
  URL: 'url',
} as const

export type QuestionType = typeof QUESTION_TYPES[keyof typeof QUESTION_TYPES]

