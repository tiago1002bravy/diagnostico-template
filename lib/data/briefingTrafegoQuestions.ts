import { QuestionType } from '@/lib/constants/QUESTION_TYPES'

export interface BriefingQuestion {
  order: number
  question_text: string
  question_type: QuestionType
  options?: string[]
  placeholder?: string
  is_required: boolean
}

export const BRIEFING_TRAFEGO_QUESTIONS: BriefingQuestion[] = [
  {
    order: 1,
    question_text:
      'Por que você oferece esse serviço? Qual é o maior impacto emocional que seu trabalho traz para o cliente?',
    question_type: 'textarea',
    placeholder: 'Descreva sua motivação e o impacto emocional do seu trabalho...',
    is_required: true,
  },
  {
    order: 2,
    question_text:
      'Qual sua área específica de atuação no Direito? Tem serviços específicos que quer destacar?',
    question_type: 'text',
    placeholder: 'Ex: Direito Civil, Direito Trabalhista, etc.',
    is_required: true,
  },
  {
    order: 3,
    question_text:
      'Quantos clientes já atendeu nessa área? Tem algum caso de sucesso que gostaria de compartilhar?',
    question_type: 'number',
    placeholder: 'Número de clientes',
    is_required: true,
  },
  {
    order: 4,
    question_text: 'Qual o perfil do seu cliente ideal?',
    question_type: 'textarea',
    placeholder: 'Descreva o perfil do seu cliente ideal...',
    is_required: true,
  },
  {
    order: 5,
    question_text: 'Qual a faixa etária média dos seus clientes?',
    question_type: 'text',
    placeholder: 'Ex: 30-50 anos',
    is_required: true,
  },
  {
    order: 6,
    question_text: 'Seu público tem predominância de algum gênero?',
    question_type: 'multiple_choice',
    options: ['Masculino', 'Feminino', 'Ambos'],
    is_required: true,
  },
  {
    order: 7,
    question_text: 'Qual é o problema mais comum que seus clientes enfrentam?',
    question_type: 'textarea',
    placeholder: 'Descreva a maior dor do seu cliente...',
    is_required: true,
  },
  {
    order: 8,
    question_text:
      'Que soluções você oferece? Qual o impacto final para seus clientes?',
    question_type: 'textarea',
    placeholder: 'Descreva suas soluções e o impacto...',
    is_required: true,
  },
  {
    order: 9,
    question_text: 'Instagram',
    question_type: 'url',
    placeholder: 'https://instagram.com/seu-perfil',
    is_required: false,
  },
  {
    order: 10,
    question_text: 'Facebook',
    question_type: 'url',
    placeholder: 'https://facebook.com/seu-perfil',
    is_required: false,
  },
  {
    order: 11,
    question_text: 'Website',
    question_type: 'url',
    placeholder: 'https://seu-site.com.br',
    is_required: false,
  },
  {
    order: 12,
    question_text:
      'Descreva brevemente seu escritório e os valores que gostaria de destacar.',
    question_type: 'textarea',
    placeholder: 'Descreva seu escritório e valores...',
    is_required: true,
  },
  {
    order: 13,
    question_text:
      'Já investiu em tráfego pago? Quanto e por quanto tempo?',
    question_type: 'text',
    placeholder: 'Descreva sua experiência...',
    is_required: false,
  },
  {
    order: 14,
    question_text:
      'Como foi sua última experiência com tráfego pago? O que melhoraria?',
    question_type: 'textarea',
    placeholder: 'Avalie sua última experiência...',
    is_required: false,
  },
  {
    order: 15,
    question_text: 'Qual o orçamento diário disponível para tráfego pago?',
    question_type: 'number',
    placeholder: 'Valor em R$',
    is_required: false,
  },
]

