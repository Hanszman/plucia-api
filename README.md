# P’Lúcia Artesanatos · API

API do catálogo da P’Lúcia Artesanatos. O projeto prevê que as duas proprietárias gerenciem categorias, produtos, preços, unidades, textos, destaques e imagens com contas individuais. PostgreSQL guarda dados e metadados. Os arquivos oficiais ficam no Vercel Blob privado. [Vercel Blob](https://vercel.com/docs/vercel-blob)

A fundação executável contém o app Express, a rota de saúde e as ferramentas de desenvolvimento, build e qualidade. Catálogo, autenticação, Swagger, banco e mídia estão especificados para as etapas de implementação.

## Stack

A fundação usa Node.js, TypeScript estrito, Express, Jest, Supertest, ESLint e Prettier. A implementação acrescentará Prisma, PostgreSQL, Swagger/OpenAPI, JWT, Argon2id e Vercel Blob. O deploy futuro será na Vercel.

## Desenvolvimento local

1. Com Node.js 24 e npm 11, execute `npm ci` e `npm run dev` na raiz de `plucia-api`. `npm run start:dev` é um atalho.
2. Consulte `http://localhost:3000/api/v1/health`. Ajuste `PORT` em `.env` conforme `.env.example` se precisar de outra porta.
3. Para executar a versão compilada, rode `npm run build` e `npm start` ou `npm run start:prod`.

## Testes e qualidade

| Comando                 | Finalidade                                                                                                           |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `npm run test`          | Rodar a suíte Jest, incluindo os testes HTTP                                                                         |
| `npm run test:watch`    | Rodar Jest em modo de observação                                                                                     |
| `npm run test:e2e`      | Rodar os testes HTTP em `test/` com Supertest                                                                        |
| `npm run test:coverage` | Consolidar cobertura de código próprio em 100% de statements, branches, functions e lines, incluindo a execução HTTP |
| `npm run lint`          | Aplicar ESLint com zero avisos                                                                                       |
| `npm run lint:fix`      | Corrigir problemas de estilo que o ESLint consegue resolver automaticamente                                          |
| `npm run format`        | Aplicar Prettier                                                                                                     |
| `npm run format:check`  | Verificar a formatação com Prettier                                                                                  |
| `npm run typecheck`     | Verificar TypeScript                                                                                                 |
| `npm run build`         | Validar o build de produção                                                                                          |
| `npm run check`         | Rodar lint, verificação de formato, cobertura, typecheck e build                                                     |

O relatório HTML fica em `coverage/index.html`. A cobertura atual mede a fundação com o teste HTTP de saúde. O entrypoint que abre a porta local é excluído da medição e validado com o comando de execução. Os scripts de banco e os testes HTTP com PostgreSQL isolado entram com a primeira migração.

## Documentação

- [Arquitetura, contratos, sessão e mídia](.agents/docs/arquitetura-e-contratos.md)
- [Plano de implementação da API](.agents/plans/implementacao.md)
- [Instruções para agentes](.agents/AGENTS.md)
- O plano de produto, o protótipo e a paleta estão em `plucia-app/.agents/`.
