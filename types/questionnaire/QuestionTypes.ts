import { QuestionType } from '@/lib/constants/QUESTION_TYPES'

export interface Question {
  id: string
  questionnaire_id: string
  order_index: number
  question_text: string
  question_type: QuestionType
  options?: string[] | null
  is_required: boolean
  placeholder?: string | null
}

export interface Questionnaire {
  id: string
  slug: string
  title: string
  description: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

