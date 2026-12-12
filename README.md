# P’Lúcia Artesanatos · API

API do catálogo de produtos artesanais da P’Lúcia. O serviço entrega produtos publicados para `plucia-app` e permite que as duas proprietárias gerenciem produtos e imagens com contas administrativas individuais.

O repositório está na etapa de planejamento. Os scripts, variáveis e endpoints abaixo serão disponibilizados durante a implementação.

## Stack

Node.js, TypeScript em modo estrito, Express, Prisma, PostgreSQL, Swagger/OpenAPI, JWT e Argon2id. Testes com Jest e Supertest. Validação com ESLint e Prettier. Deploy futuro em Vercel com PostgreSQL gerenciado e Vercel Blob proposto para as imagens.

## Desenvolvimento local previsto

1. Instale Node.js 24 LTS e npm 11 como base proposta. Use as versões fixadas no projeto após o bootstrap. Disponibilize PostgreSQL local ou via Docker, com bancos separados para desenvolvimento e testes.
2. Após o scaffold e o versionamento do lockfile, execute `npm ci`. Copie `.env.example` para `.env` e configure `DATABASE_URL`, `JWT_SECRET`, `APP_ORIGIN=http://localhost:5173` e `PORT=3000`. Configure as credenciais de storage apenas no ambiente que usa o serviço. O teste de integração terá conexão de banco própria.
3. Execute `npm run prisma:generate` e `npm run prisma:migrate:dev`. O seed de desenvolvimento será opcional com `npm run prisma:seed` e terá dados demonstrativos. Use `npm run prisma:admin:bootstrap` para provisionar cada conta por canal privado, conforme a documentação do script.
4. Inicie com `npm run dev`. A API local ficará em `http://localhost:3000/api/v1`, com saúde em `/api/v1/health` e Swagger UI em `/docs`. O frontend usará um proxy local para a API.

## Testes e qualidade

| Comando previsto          | Finalidade                                                                                                           |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `npm run test`            | Rodar testes unitários com Jest                                                                                      |
| `npm run test:e2e`        | Rodar testes HTTP com Supertest e PostgreSQL isolado                                                                 |
| `npm run test:coverage`   | Consolidar cobertura de código próprio em 100% de statements, branches, functions e lines, incluindo a execução HTTP |
| `npm run lint`            | Aplicar ESLint com zero avisos                                                                                       |
| `npm run format:check`    | Verificar a formatação com Prettier                                                                                  |
| `npm run typecheck`       | Verificar TypeScript                                                                                                 |
| `npm run prisma:validate` | Validar o schema Prisma                                                                                              |
| `npm run build`           | Validar o build de produção                                                                                          |

O relatório HTML de cobertura ficará em `coverage/index.html`. A CI deve validar os scripts, aplicar migrações no PostgreSQL de testes e impedir entrega abaixo dos critérios.

## Documentação

- [Arquitetura, contratos, sessão e mídia](.agents/docs/arquitetura-e-contratos.md)
- [Plano de implementação da API](.agents/plans/implementacao.md)
- [Instruções para agentes](.agents/AGENTS.md)
- O plano de produto, o protótipo e a paleta estão em `plucia-app/.agents/`.
