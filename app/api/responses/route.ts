import { NextRequest, NextResponse } from 'next/server'
import { responseApiClient } from '@/lib/api/response'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { questionnaire_id, answers } = body

    if (!questionnaire_id || !answers || !Array.isArray(answers)) {
      return NextResponse.json(
        { error: 'questionnaire_id and answers array are required' },
        { status: 400 }
      )
    }

    const response = await responseApiClient.createResponse({
      questionnaire_id,
      answers,
    })

    if (!response) {
      return NextResponse.json(
        { error: 'Failed to create response' },
        { status: 500 }
      )
    }

    return NextResponse.json({ response }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/responses:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

