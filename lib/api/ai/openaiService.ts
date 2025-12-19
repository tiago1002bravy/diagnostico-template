import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface AnalysisResult {
  analysis_text: string
  insights: {
    strengths: string[]
    opportunities: string[]
    recommendations: string[]
  }
  metrics: {
    market_potential: number
    readiness_score: number
  }
}

export const openaiService = {
  async analyzeBriefingResponses(
    questions: Array<{ id: string; question_text: string; order_index: number }>,
    answers: Array<{ question_id: string; answer_value: string | number }>
  ): Promise<AnalysisResult> {
    // Map answers to questions by question_id
    const qaPairs = questions
      .sort((a, b) => a.order_index - b.order_index)
      .map((q) => {
        const answer = answers.find((a) => a.question_id === q.id)
        return {
          question: q.question_text,
          answer: answer?.answer_value || 'Não respondido',
        }
      })

    const prompt = `Você é um especialista em marketing digital e tráfego pago para advogados. Analise as respostas do briefing abaixo e forneça uma análise completa e profissional.

RESPOSTAS DO BRIEFING:
${qaPairs
  .map((qa, i) => `${i + 1}. ${qa.question}\n   Resposta: ${qa.answer}`)
  .join('\n\n')}

Forneça uma análise estruturada em JSON com o seguinte formato:
{
  "analysis_text": "Análise completa e detalhada em texto corrido (mínimo 500 palavras) sobre o perfil do advogado, público-alvo, pontos fortes, oportunidades de marketing digital, estratégias recomendadas para tráfego pago, e recomendações específicas baseadas nas respostas.",
  "insights": {
    "strengths": ["ponto forte 1", "ponto forte 2", "ponto forte 3"],
    "opportunities": ["oportunidade 1", "oportunidade 2", "oportunidade 3"],
    "recommendations": ["recomendação 1", "recomendação 2", "recomendação 3"]
  },
  "metrics": {
    "market_potential": 0-100,
    "readiness_score": 0-100
  }
}

Seja específico, profissional e acionável nas recomendações.`

    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content:
              'Você é um especialista em marketing digital e tráfego pago para advogados. Sempre responda em JSON válido.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
      })

      const content = completion.choices[0]?.message?.content

      if (!content) {
        throw new Error('No response from OpenAI')
      }

      const result = JSON.parse(content) as AnalysisResult

      return result
    } catch (error) {
      console.error('Error calling OpenAI:', error)
      throw error
    }
  },
}

