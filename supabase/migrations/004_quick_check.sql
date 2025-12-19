-- Quick check - Run this single query to see everything at once

WITH questionnaire_check AS (
  SELECT id, slug, title, is_active
  FROM questionnaires 
  WHERE slug = 'briefing-trafego'
),
questions_check AS (
  SELECT 
    COUNT(*) as total,
    COUNT(CASE WHEN options IS NOT NULL THEN 1 END) as with_options
  FROM questions
  WHERE questionnaire_id = (SELECT id FROM questionnaire_check)
)
SELECT 
  '📊 RESUMO DA CONFIGURAÇÃO' as info,
  (SELECT slug FROM questionnaire_check) as questionnaire_slug,
  (SELECT title FROM questionnaire_check) as questionnaire_title,
  (SELECT total FROM questions_check) as total_questions,
  (SELECT with_options FROM questions_check) as questions_with_options,
  CASE 
    WHEN (SELECT total FROM questions_check) = 15 THEN '✅ TUDO OK!'
    ELSE '⚠️ VERIFICAR - Deve ter 15 perguntas'
  END as status;
