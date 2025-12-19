-- Insert Briefing de Tráfego questionnaire (if not exists)
INSERT INTO questionnaires (slug, title, description, is_active)
VALUES (
  'briefing-trafego',
  'Briefing de Tráfego para Advogados',
  'Questionário para diagnóstico de marketing digital focado em advogados',
  true
)
ON CONFLICT (slug) DO NOTHING;

-- Insert questions for Briefing de Tráfego
-- Using a subquery to get the questionnaire ID
INSERT INTO questions (questionnaire_id, order_index, question_text, question_type, placeholder, is_required)
SELECT 
  q.id,
  data.order_index,
  data.question_text,
  data.question_type,
  data.placeholder,
  data.is_required
FROM questionnaires q
CROSS JOIN (VALUES
  (1, 'Por que você oferece esse serviço? Qual é o maior impacto emocional que seu trabalho traz para o cliente?', 'textarea', 'Descreva sua motivação e o impacto emocional do seu trabalho...', true),
  (2, 'Qual sua área específica de atuação no Direito? Tem serviços específicos que quer destacar?', 'text', 'Ex: Direito Civil, Direito Trabalhista, etc.', true),
  (3, 'Quantos clientes já atendeu nessa área? Tem algum caso de sucesso que gostaria de compartilhar?', 'number', 'Número de clientes', true),
  (4, 'Qual o perfil do seu cliente ideal?', 'textarea', 'Descreva o perfil do seu cliente ideal...', true),
  (5, 'Qual a faixa etária média dos seus clientes?', 'text', 'Ex: 30-50 anos', true),
  (6, 'Seu público tem predominância de algum gênero?', 'multiple_choice', NULL, true),
  (7, 'Qual é o problema mais comum que seus clientes enfrentam?', 'textarea', 'Descreva a maior dor do seu cliente...', true),
  (8, 'Que soluções você oferece? Qual o impacto final para seus clientes?', 'textarea', 'Descreva suas soluções e o impacto...', true),
  (9, 'Instagram', 'url', 'https://instagram.com/seu-perfil', false),
  (10, 'Facebook', 'url', 'https://facebook.com/seu-perfil', false),
  (11, 'Website', 'url', 'https://seu-site.com.br', false),
  (12, 'Descreva brevemente seu escritório e os valores que gostaria de destacar.', 'textarea', 'Descreva seu escritório e valores...', true),
  (13, 'Já investiu em tráfego pago? Quanto e por quanto tempo?', 'text', 'Descreva sua experiência...', false),
  (14, 'Como foi sua última experiência com tráfego pago? O que melhoraria?', 'textarea', 'Avalie sua última experiência...', false),
  (15, 'Qual o orçamento diário disponível para tráfego pago?', 'number', 'Valor em R$', false)
) AS data(order_index, question_text, question_type, placeholder, is_required)
WHERE q.slug = 'briefing-trafego'
ON CONFLICT (questionnaire_id, order_index) DO NOTHING;

-- Update question 6 with options (multiple choice)
UPDATE questions
SET options = '["Masculino", "Feminino", "Ambos"]'::jsonb
WHERE questionnaire_id = (SELECT id FROM questionnaires WHERE slug = 'briefing-trafego')
AND order_index = 6;

