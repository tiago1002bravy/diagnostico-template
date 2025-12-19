-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Questionnaires table
CREATE TABLE questionnaires (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Questions table
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  questionnaire_id UUID NOT NULL REFERENCES questionnaires(id) ON DELETE CASCADE,
  order_index INTEGER NOT NULL,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL CHECK (question_type IN ('text', 'textarea', 'multiple_choice', 'number', 'url')),
  options JSONB,
  is_required BOOLEAN DEFAULT false,
  placeholder TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(questionnaire_id, order_index)
);

-- Questionnaire responses table
CREATE TABLE questionnaire_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  questionnaire_id UUID NOT NULL REFERENCES questionnaires(id) ON DELETE CASCADE,
  user_id UUID,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'analyzed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Question answers table
CREATE TABLE question_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  response_id UUID NOT NULL REFERENCES questionnaire_responses(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  answer_value TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(response_id, question_id)
);

-- AI analyses table
CREATE TABLE ai_analyses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  response_id UUID NOT NULL REFERENCES questionnaire_responses(id) ON DELETE CASCADE,
  analysis_text TEXT NOT NULL,
  insights JSONB,
  metrics JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(response_id)
);

-- Indexes for better performance
CREATE INDEX idx_questions_questionnaire_id ON questions(questionnaire_id);
CREATE INDEX idx_questions_order_index ON questions(questionnaire_id, order_index);
CREATE INDEX idx_responses_questionnaire_id ON questionnaire_responses(questionnaire_id);
CREATE INDEX idx_responses_status ON questionnaire_responses(status);
CREATE INDEX idx_answers_response_id ON question_answers(response_id);
CREATE INDEX idx_answers_question_id ON question_answers(question_id);
CREATE INDEX idx_analyses_response_id ON ai_analyses(response_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to update updated_at on questionnaires
CREATE TRIGGER update_questionnaires_updated_at
  BEFORE UPDATE ON questionnaires
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE questionnaires ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE questionnaire_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_analyses ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Allow public read access to active questionnaires and questions
CREATE POLICY "Allow public read access to active questionnaires"
  ON questionnaires FOR SELECT
  USING (is_active = true);

CREATE POLICY "Allow public read access to questions of active questionnaires"
  ON questions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM questionnaires
      WHERE questionnaires.id = questions.questionnaire_id
      AND questionnaires.is_active = true
    )
  );

-- RLS Policies - Allow public insert/update for responses and answers
CREATE POLICY "Allow public insert responses"
  ON questionnaire_responses FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update own responses"
  ON questionnaire_responses FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public insert answers"
  ON question_answers FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update own answers"
  ON question_answers FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public read own responses"
  ON questionnaire_responses FOR SELECT
  USING (true);

CREATE POLICY "Allow public read own answers"
  ON question_answers FOR SELECT
  USING (true);

-- RLS Policies - Allow public read/insert for analyses
CREATE POLICY "Allow public read analyses"
  ON ai_analyses FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert analyses"
  ON ai_analyses FOR INSERT
  WITH CHECK (true);

