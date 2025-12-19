# Sistema de Diagnóstico de Marketing

Sistema de questionários dinâmicos com análise por IA para diagnóstico de marketing, focado em advogados.

## Stack Tecnológica

- **Frontend**: Next.js 14+ (App Router), React, TypeScript
- **Backend**: Next.js API Routes
- **Banco de Dados**: Supabase (PostgreSQL)
- **IA**: OpenAI API (GPT-4)
- **Deploy**: Vercel
- **UI**: Design minimalista e profissional

## Estrutura do Projeto

```
frontend/
├── app/                    # Next.js App Router
├── components/             # Componentes React
│   ├── ui/                # Componentes base de UI
│   └── features/          # Componentes de features
├── lib/                   # Utilitários e configurações
├── types/                 # TypeScript types
└── hooks/                 # Custom hooks
```

## Configuração

### 1. Instale as dependências:
```bash
yarn install
```

### 2. Configure o Supabase:

1. Crie um projeto no [Supabase](https://supabase.com)
2. Execute as migrations na ordem:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_seed_briefing_trafego.sql`

### 3. Configure as variáveis de ambiente:

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Execute o projeto:
```bash
yarn dev
```

## Questionários Disponíveis

- `/briefing-trafego` - Briefing de Tráfego para Advogados (15 perguntas)

## Fluxo do Sistema

1. **Preenchimento**: Usuário preenche o questionário passo a passo
2. **Salvamento**: Respostas são salvas no Supabase
3. **Análise**: OpenAI analisa as respostas e gera insights
4. **Dashboard**: Visualização dos resultados com métricas e recomendações

## API Routes

- `GET /api/questionnaires/[slug]` - Buscar questionário e perguntas
- `POST /api/responses` - Criar nova resposta
- `GET /api/responses/[id]` - Buscar resposta por ID
- `POST /api/ai/analyze` - Analisar resposta com OpenAI
- `GET /api/analyses/[responseId]` - Buscar análise por response ID

## Próximos Passos

- [x] Configuração do Supabase
- [x] API Routes para salvar respostas
- [x] Integração com OpenAI
- [x] Dashboard de resultados
- [ ] Sistema de exportação (PDF/Excel)
- [ ] Autenticação de usuários (opcional)
- [ ] Histórico de questionários respondidos
