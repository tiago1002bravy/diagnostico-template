import { NextRequest, NextResponse } from 'next/server'
import { openaiService } from '@/lib/api/ai'
import { supabaseClient } from '@/lib/api/supabase'
import { questionnaireApiClient } from '@/lib/api/questionnaire'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { response_id } = body

    if (!response_id) {
      return NextResponse.json(
        { error: 'response_id is required' },
        { status: 400 }
      )
    }

    // Get response with answers
    const { data: response, error: responseError } = await supabaseClient
      .from('questionnaire_responses')
      .select('*')
      .eq('id', response_id)
      .single()

    if (responseError || !response) {
      return NextResponse.json(
        { error: 'Response not found' },
        { status: 404 }
      )
    }

    // Get questions
    const questions = await questionnaireApiClient.getQuestionsByQuestionnaireId(
      response.questionnaire_id
    )

    // Get answers
    const { data: answers, error: answersError } = await supabaseClient
      .from('question_answers')
      .select('*')
      .eq('response_id', response_id)

    if (answersError || !answers) {
      return NextResponse.json(
        { error: 'Answers not found' },
        { status: 404 }
      )
    }

    // Call OpenAI
    const analysis = await openaiService.analyzeBriefingResponses(
      questions,
      answers.map((a) => ({
        question_id: a.question_id,
        answer_value: a.answer_value || '',
      }))
    )

    // Save analysis to database
    const { data: analysisData, error: analysisError } = await supabaseClient
      .from('ai_analyses')
      .insert({
        response_id: response_id,
        analysis_text: analysis.analysis_text,
        insights: analysis.insights,
        metrics: analysis.metrics,
      })
      .select()
      .single()

    if (analysisError) {
      console.error('Error saving analysis:', analysisError)
      return NextResponse.json(
        { error: 'Failed to save analysis' },
        { status: 500 }
      )
    }

    // Update response status
    await supabaseClient
      .from('questionnaire_responses')
      .update({ status: 'analyzed' })
      .eq('id', response_id)

    return NextResponse.json({ analysis: analysisData }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/ai/analyze:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

