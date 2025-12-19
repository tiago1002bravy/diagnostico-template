import { supabaseClient } from '../supabase'
import { Questionnaire, Question } from '@/types/questionnaire/QuestionTypes'

export const questionnaireApiClient = {
  async getQuestionnaireBySlug(slug: string): Promise<Questionnaire | null> {
    const { data, error } = await supabaseClient
      .from('questionnaires')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single()

    if (error) {
      console.error('Error fetching questionnaire:', error)
      return null
    }

    return data
  },

  async getQuestionsByQuestionnaireId(
    questionnaireId: string
  ): Promise<Question[]> {
    const { data, error } = await supabaseClient
      .from('questions')
      .select('*')
      .eq('questionnaire_id', questionnaireId)
      .order('order_index', { ascending: true })

    if (error) {
      console.error('Error fetching questions:', error)
      return []
    }

    return data || []
  },
}

