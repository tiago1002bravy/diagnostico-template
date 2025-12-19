import { NextRequest, NextResponse } from 'next/server'
import { questionnaireApiClient } from '@/lib/api/questionnaire'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params

    if (!slug) {
      return NextResponse.json(
        { error: 'Questionnaire slug is required' },
        { status: 400 }
      )
    }

    const questionnaire = await questionnaireApiClient.getQuestionnaireBySlug(
      slug
    )

    if (!questionnaire) {
      return NextResponse.json(
        { error: 'Questionnaire not found' },
        { status: 404 }
      )
    }

    const questions =
      await questionnaireApiClient.getQuestionsByQuestionnaireId(
        questionnaire.id
      )

    return NextResponse.json({
      questionnaire,
      questions,
    })
  } catch (error) {
    console.error('Error in GET /api/questionnaires/[slug]:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

