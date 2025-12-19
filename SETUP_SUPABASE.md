# Configuração do Supabase

## Passo a Passo

### 1. Criar Projeto no Supabase

1. Acesse [https://supabase.com](https://supabase.com)
2. Faça login ou crie uma conta
3. Clique em "New Project"
4. Preencha os dados do projeto:
   - Nome do projeto
   - Senha do banco de dados (anote essa senha!)
   - Região (escolha a mais próxima do Brasil)
5. Aguarde a criação do projeto (pode levar alguns minutos)

### 2. Acessar o SQL Editor

1. No painel do Supabase, vá em **SQL Editor** no menu lateral
2. Clique em **New Query**

### 3. Executar a Primeira Migration

1. Abra o arquivo `supabase/migrations/001_initial_schema.sql`
2. Copie TODO o conteúdo do arquivo
3. Cole no SQL Editor do Supabase
4. Clique em **Run** (ou pressione Cmd/Ctrl + Enter)
5. Aguarde a confirmação de sucesso

### 4. Executar a Segunda Migration (Seed)

1. Abra o arquivo `supabase/migrations/002_seed_briefing_trafego.sql`
2. Copie TODO o conteúdo do arquivo
3. Cole no SQL Editor do Supabase
4. Clique em **Run**
5. Aguarde a confirmação de sucesso

### 5. Verificar se as Tabelas Foram Criadas

No SQL Editor, execute:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
```

Você deve ver as seguintes tabelas:
- `questionnaires`
- `questions`
- `questionnaire_responses`
- `question_answers`
- `ai_analyses`

### 6. Verificar se o Questionário Foi Criado

Execute:

```sql
SELECT * FROM questionnaires WHERE slug = 'briefing-trafego';
```

Deve retornar 1 linha com o questionário.

### 7. Verificar se as Perguntas Foram Criadas

Execute:

```sql
SELECT COUNT(*) FROM questions WHERE questionnaire_id = (
  SELECT id FROM questionnaires WHERE slug = 'briefing-trafego'
);
```

Deve retornar 15 (número de perguntas).

### 8. Obter as Credenciais

1. No painel do Supabase, vá em **Settings** > **API**
2. Copie as seguintes informações:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (mantenha em segredo!)

### 9. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-aqui
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role-aqui
OPENAI_API_KEY=sua-chave-openai-aqui
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Troubleshooting

### Erro: "relation already exists"
- Algumas tabelas já existem. Você pode:
  1. Deletar as tabelas manualmente e executar novamente
  2. Ou comentar as linhas CREATE TABLE que já existem

### Erro: "permission denied"
- Verifique se você está usando o SQL Editor com permissões de administrador
- As RLS policies podem precisar ser ajustadas

### Erro: "duplicate key value"
- O questionário já foi criado. Você pode:
  1. Deletar o questionário existente: `DELETE FROM questionnaires WHERE slug = 'briefing-trafego';`
  2. Ou executar apenas a migration 001 se já tiver executado a 002

## Próximos Passos

Após configurar o Supabase:
1. Configure as variáveis de ambiente
2. Execute `yarn install`
3. Execute `yarn dev`
4. Acesse `http://localhost:3000/briefing-trafego`

