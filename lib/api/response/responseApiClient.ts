import { supabaseClient } from '../supabase'
import {
  QuestionnaireResponse,
  QuestionAnswer,
} from '@/types/questionnaire/ResponseTypes'

export interface CreateResponseData {
  questionnaire_id: string
  answers: Array<{
    question_id: string
    answer_value: string | number
  }>
}

export const responseApiClient = {
  async createResponse(
    data: CreateResponseData
  ): Promise<QuestionnaireResponse | null> {
    // Create response
    const { data: response, error: responseError } = await supabaseClient
      .from('questionnaire_responses')
      .insert({
        questionnaire_id: data.questionnaire_id,
        status: 'completed',
        completed_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (responseError || !response) {
      console.error('Error creating response:', responseError)
      return null
    }

    // Create answers
    const answersToInsert = data.answers.map((answer) => ({
      response_id: response.id,
      question_id: answer.question_id,
      answer_value: String(answer.answer_value),
    }))

    const { error: answersError } = await supabaseClient
      .from('question_answers')
      .insert(answersToInsert)

    if (answersError) {
      console.error('Error creating answers:', answersError)
      // Try to delete the response if answers failed
      await supabaseClient
        .from('questionnaire_responses')
        .delete()
        .eq('id', response.id)
      return null
    }

    return {
      id: response.id,
      questionnaire_id: response.questionnaire_id,
      status: response.status as 'completed',
      answers: data.answers,
      created_at: response.created_at,
      completed_at: response.completed_at,
    }
  },

  async getResponseById(
    responseId: string
  ): Promise<QuestionnaireResponse | null> {
    const { data: response, error } = await supabaseClient
      .from('questionnaire_responses')
      .select('*')
      .eq('id', responseId)
      .single()

    if (error || !response) {
      console.error('Error fetching response:', error)
      return null
    }

    // Fetch answers
    const { data: answers, error: answersError } = await supabaseClient
      .from('question_answers')
      .select('*')
      .eq('response_id', responseId)

    if (answersError) {
      console.error('Error fetching answers:', answersError)
    }

    return {
      id: response.id,
      questionnaire_id: response.questionnaire_id,
      status: response.status as 'completed' | 'in_progress' | 'analyzed',
      answers:
        answers?.map((a) => ({
          question_id: a.question_id,
          answer_value: a.answer_value || '',
        })) || [],
      created_at: response.created_at,
      completed_at: response.completed_at,
    }
  },
}

