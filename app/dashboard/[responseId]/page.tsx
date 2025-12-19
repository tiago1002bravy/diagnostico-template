'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { generatePDFReport } from '@/lib/utils/export'

interface Analysis {
  id: string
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
  created_at: string
}

export default function DashboardPage() {
  const params = useParams()
  const responseId = params.responseId as string
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        // First check if response exists
        const response = await fetch(`/api/responses/${responseId}`)
        const responseData = await response.json()

        if (!responseData.response) {
          setError('Resposta não encontrada')
          setLoading(false)
          return
        }

        // Try to fetch existing analysis
        const analysisResponse = await fetch(`/api/analyses/${responseId}`)
        
        if (analysisResponse.ok) {
          const { analysis: existingAnalysis } = await analysisResponse.json()
          setAnalysis(existingAnalysis)
          setLoading(false)
          return
        }

        // If not analyzed yet, trigger analysis
        if (responseData.response.status !== 'analyzed') {
          const analyzeResponse = await fetch('/api/ai/analyze', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              response_id: responseId,
            }),
          })

          if (!analyzeResponse.ok) {
            const errorData = await analyzeResponse.json().catch(() => ({}))
            throw new Error(errorData.error || 'Failed to analyze')
          }

          const { analysis: newAnalysis } = await analyzeResponse.json()
          setAnalysis(newAnalysis)
        } else {
          // Status is analyzed but analysis not found - try fetching again after a delay
          setTimeout(async () => {
            const retryResponse = await fetch(`/api/analyses/${responseId}`)
            if (retryResponse.ok) {
              const { analysis: retryAnalysis } = await retryResponse.json()
              setAnalysis(retryAnalysis)
            } else {
              setError('Análise em processamento. Recarregue a página em alguns instantes.')
            }
            setLoading(false)
          }, 2000)
          return
        }
      } catch (err) {
        console.error('Error fetching analysis:', err)
        setError('Erro ao carregar análise. Tente recarregar a página.')
      } finally {
        setLoading(false)
      }
    }

    if (responseId) {
      fetchAnalysis()
    }
  }, [responseId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Processando análise...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <a
            href="/briefing-trafego"
            className="text-gray-900 underline"
          >
            Voltar ao questionário
          </a>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-light text-gray-900 mb-2">
            Análise do Briefing
          </h1>
          <p className="text-gray-600">
            Diagnóstico completo baseado nas suas respostas
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Potencial de Mercado
            </h3>
            <div className="text-4xl font-light text-gray-900 mb-2">
              {analysis.metrics.market_potential}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gray-900 h-2 rounded-full"
                style={{
                  width: `${analysis.metrics.market_potential}%`,
                }}
              />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Prontidão para Tráfego
            </h3>
            <div className="text-4xl font-light text-gray-900 mb-2">
              {analysis.metrics.readiness_score}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gray-900 h-2 rounded-full"
                style={{
                  width: `${analysis.metrics.readiness_score}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Analysis Text */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-xl font-light text-gray-900 mb-4">
            Análise Completa
          </h2>
          <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
            {analysis.analysis_text}
          </div>
        </div>

        {/* Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Pontos Fortes
            </h3>
            <ul className="space-y-2">
              {analysis.insights.strengths.map((strength, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start">
                  <span className="text-gray-900 mr-2">•</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Oportunidades
            </h3>
            <ul className="space-y-2">
              {analysis.insights.opportunities.map((opportunity, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start">
                  <span className="text-gray-900 mr-2">•</span>
                  {opportunity}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Recomendações
            </h3>
            <ul className="space-y-2">
              {analysis.insights.recommendations.map((recommendation, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start">
                  <span className="text-gray-900 mr-2">•</span>
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Ações Disponíveis
          </h3>
          <div className="flex gap-4">
            <button
              onClick={() => {
                if (analysis) {
                  generatePDFReport(analysis)
                }
              }}
              className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors"
            >
              Baixar PDF
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
              Exportar Excel
            </button>
            <a
              href="/briefing-trafego"
              className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors inline-block"
            >
              Novo Briefing
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

