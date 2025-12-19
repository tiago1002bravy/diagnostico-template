import { NextRequest, NextResponse } from 'next/server'
import { supabaseClient } from '@/lib/api/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { responseId: string } }
) {
  try {
    const { responseId } = params

    if (!responseId) {
      return NextResponse.json(
        { error: 'Response ID is required' },
        { status: 400 }
      )
    }

    const { data: analysis, error } = await supabaseClient
      .from('ai_analyses')
      .select('*')
      .eq('response_id', responseId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // No analysis found
        return NextResponse.json(
          { error: 'Analysis not found' },
          { status: 404 }
        )
      }
      console.error('Error fetching analysis:', error)
      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      )
    }

    return NextResponse.json({ analysis })
  } catch (error) {
    console.error('Error in GET /api/analyses/[responseId]:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

