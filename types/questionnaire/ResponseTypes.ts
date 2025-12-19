export interface QuestionAnswer {
  question_id: string
  answer_value: string | number | string[]
}

export interface QuestionnaireResponse {
  id: string
  questionnaire_id: string
  status: 'in_progress' | 'completed' | 'analyzed'
  answers: QuestionAnswer[]
  created_at: string
  completed_at?: string | null
}

