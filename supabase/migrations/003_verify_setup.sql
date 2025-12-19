-- Verification queries - Run this to check if everything was created correctly
-- Execute each query separately to see the results

-- 1. Check if questionnaire exists
SELECT 
  '✅ Questionnaire' as status,
  slug,
  title,
  is_active
FROM questionnaires 
WHERE slug = 'briefing-trafego';

-- 2. Check total questions count (should be 15)
SELECT 
  '✅ Total Questions' as status,
  COUNT(*) as total_questions,
  CASE 
    WHEN COUNT(*) = 15 THEN '✅ CORRETO'
    ELSE '❌ FALTANDO PERGUNTAS'
  END as validation
FROM questions 
WHERE questionnaire_id = (SELECT id FROM questionnaires WHERE slug = 'briefing-trafego');

-- 3. List all questions with their details
SELECT 
  order_index as "Ordem",
  LEFT(question_text, 50) || '...' as "Pergunta (primeiros 50 chars)",
  question_type as "Tipo",
  is_required as "Obrigatória",
  CASE 
    WHEN options IS NOT NULL THEN '✅ Tem opções'
    ELSE '-'
  END as "Opções"
FROM questions
WHERE questionnaire_id = (SELECT id FROM questionnaires WHERE slug = 'briefing-trafego')
ORDER BY order_index;

-- 4. Check question 6 options (multiple choice)
SELECT 
  '✅ Question 6 (Gênero)' as status,
  order_index,
  question_text,
  options
FROM questions
WHERE questionnaire_id = (SELECT id FROM questionnaires WHERE slug = 'briefing-trafego')
AND order_index = 6;

