'use client'

import { useState, useCallback } from 'react'
import { ProgressBar } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import {
  TextQuestionField,
  TextareaQuestionField,
  MultipleChoiceQuestionField,
  NumberQuestionField,
} from '@/components/features/questionnaire/question-types'
import { BRIEFING_TRAFEGO_QUESTIONS } from '@/lib/data/briefingTrafegoQuestions'
import { QUESTION_TYPES } from '@/lib/constants/QUESTION_TYPES'

type Answers = Record<number, string | number>

export default function BriefingTrafegoPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [errors, setErrors] = useState<Record<number, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = BRIEFING_TRAFEGO_QUESTIONS[currentStep]
  const totalQuestions = BRIEFING_TRAFEGO_QUESTIONS.length

  const handleAnswerChange = useCallback(
    (value: string | number) => {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.order]: value,
      }))
      // Clear error when user starts typing
      if (errors[currentQuestion.order]) {
        setErrors((prev) => {
          const newErrors = { ...prev }
          delete newErrors[currentQuestion.order]
          return newErrors
        })
      }
    },
    [currentQuestion.order, errors]
  )

  const validateCurrentStep = (): boolean => {
    if (currentQuestion.is_required) {
      const answer = answers[currentQuestion.order]
      if (answer === undefined || answer === '' || answer === null) {
        setErrors((prev) => ({
          ...prev,
          [currentQuestion.order]: 'Este campo é obrigatório',
        }))
        return false
      }
    }
    return true
  }

  const handleNext = () => {
    if (!validateCurrentStep()) return

    if (currentStep < totalQuestions - 1) {
      setCurrentStep((prev) => prev + 1)
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async () => {
    if (!validateCurrentStep()) return

    setIsSubmitting(true)
    try {
      // Get questionnaire ID from slug
      const response = await fetch('/api/questionnaires/briefing-trafego')
      const data = await response.json()

      if (!data.questionnaire || !data.questions) {
        throw new Error('Failed to load questionnaire')
      }

      // Map answers to question IDs
      const answersToSubmit = data.questions.map((question: any) => {
        const answer = answers[question.order_index]
        return {
          question_id: question.id,
          answer_value: answer || '',
        }
      })

      // Save response
      const saveResponse = await fetch('/api/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          questionnaire_id: data.questionnaire.id,
          answers: answersToSubmit,
        }),
      })

      if (!saveResponse.ok) {
        throw new Error('Failed to save response')
      }

      const { response: savedResponse } = await saveResponse.json()

      // Trigger AI analysis
      const analyzeResponse = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          response_id: savedResponse.id,
        }),
      })

      if (!analyzeResponse.ok) {
        throw new Error('Failed to analyze response')
      }

      // Redirect to dashboard
      window.location.href = `/dashboard/${savedResponse.id}`
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Erro ao enviar formulário. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderQuestionField = () => {
    const currentAnswer = answers[currentQuestion.order]
    const error = errors[currentQuestion.order]

    switch (currentQuestion.question_type) {
      case QUESTION_TYPES.TEXT:
        return (
          <TextQuestionField
            question={currentQuestion.question_text}
            value={(currentAnswer as string) || ''}
            onChange={handleAnswerChange}
            placeholder={currentQuestion.placeholder}
            required={currentQuestion.is_required}
            error={error}
          />
        )

      case QUESTION_TYPES.TEXTAREA:
        return (
          <TextareaQuestionField
            question={currentQuestion.question_text}
            value={(currentAnswer as string) || ''}
            onChange={handleAnswerChange}
            placeholder={currentQuestion.placeholder}
            required={currentQuestion.is_required}
            error={error}
          />
        )

      case QUESTION_TYPES.MULTIPLE_CHOICE:
        return (
          <MultipleChoiceQuestionField
            question={currentQuestion.question_text}
            value={(currentAnswer as string) || ''}
            onChange={handleAnswerChange}
            options={currentQuestion.options || []}
            required={currentQuestion.is_required}
            error={error}
          />
        )

      case QUESTION_TYPES.NUMBER:
        return (
          <NumberQuestionField
            question={currentQuestion.question_text}
            value={currentAnswer || ''}
            onChange={handleAnswerChange}
            placeholder={currentQuestion.placeholder}
            required={currentQuestion.is_required}
            error={error}
          />
        )

      case QUESTION_TYPES.URL:
        return (
          <TextQuestionField
            type="url"
            question={currentQuestion.question_text}
            value={(currentAnswer as string) || ''}
            onChange={handleAnswerChange}
            placeholder={currentQuestion.placeholder}
            required={currentQuestion.is_required}
            error={error}
          />
        )

      default:
        return null
    }
  }

  const isLastStep = currentStep === totalQuestions - 1

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8 sm:p-10">
          <div className="mb-8">
            <h1 className="text-2xl font-light text-gray-900 mb-2">
              Briefing de Tráfego
            </h1>
            <p className="text-gray-600 text-sm">
              Preencha as informações abaixo para gerar seu diagnóstico
            </p>
          </div>

          <ProgressBar
            current={currentStep + 1}
            total={totalQuestions}
            className="mb-8"
          />

          <div className="mb-8 min-h-[300px]">{renderQuestionField()}</div>

          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Anterior
            </Button>

            {isLastStep ? (
              <Button
                variant="primary"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Finalizar'}
              </Button>
            ) : (
              <Button variant="primary" onClick={handleNext}>
                Próxima
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

