# Plano de implementação · API P’Lúcia

O [desenho técnico](../docs/arquitetura-e-contratos.md) detalha os contratos propostos. As páginas e jornadas estão em `plucia-app/.agents/plans/implementacao.md`.

Os scripts npm de desenvolvimento, execução, build e qualidade já compõem a fundação. O próximo incremento técnico adiciona a persistência e os scripts Prisma. A gestão administrativa abrange o catálogo inteiro e a configuração comercial de cada produto. Use Vercel Blob privado para os arquivos oficiais.

| Etapa                    | Entrega                                                                                                                                          | Verificação                                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Fundação              | Express e TypeScript, configuração validada, scripts, Jest, Supertest, ESLint, Prettier e CI com PostgreSQL de testes. Prisma e Swagger básicos. | Subir localmente, executar migração inicial, consultar saúde e carregar OpenAPI                                                                |
| 2. Catálogo              | Modelos de produto e categoria, seed determinístico local, leituras públicas e paginação.                                                        | Testes de filtro, paginação, detalhe, ocultação de rascunhos e valores sob consulta                                                            |
| 3. Sessão                | Contas individuais, bootstrap, login com JWT, sessão, logout, rate limit e middleware de autorização.                                            | Exercitar renovação de página via frontend, cookie, revogação e códigos HTTP de autenticação e acesso                                          |
| 4. Administração e mídia | Listagem, criação, edição, arquivo e publicação. Upload, prévia, ordem, alt, capa e remoção com storage persistente.                             | Testar alterações concorrentes relevantes, falha entre storage e banco, upload inválido, regra de publicação e indisponibilidade após arquivar |
| 5. Integração e Vercel   | Contrato final sincronizado, projetos separados, rewrite de mesma origem e ambiente de preview isolado.                                          | Smoke de login, edição de foto, publicação, leitura e arquivamento em preview. Verificar migrações, backup e logs antes da publicação          |

A cada etapa, rode lint com zero avisos, Prettier, TypeScript, cobertura nas quatro métricas e build. Alterações de schema também exigem validação Prisma, migração revisável e execução HTTP contra PostgreSQL de testes. Mantenha o Swagger e o consumidor atualizados na mesma entrega de contrato.

A escolha do provedor PostgreSQL, domínio, configuração dos stores Vercel Blob, política de sessão e limites de mídia será validada até a homologação. O cadastro das proprietárias e o conteúdo comercial de produção entram na preparação do lançamento.
