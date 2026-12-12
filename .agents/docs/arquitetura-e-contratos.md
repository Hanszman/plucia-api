# Arquitetura e contratos propostos

## Organização

`src/app.ts` compõe Express, middlewares e rotas para testes e deploy. O entrypoint local inicia o servidor. Separe `src/modules/catalog`, `src/modules/auth`, `src/modules/media`, `src/config` e os poucos recursos HTTP compartilhados. Controllers validam e delegam, serviços aplicam as regras, e Prisma opera a persistência. Adote contratos de entrada e saída validados no servidor, com Swagger/OpenAPI e exemplos de sucesso e erro. Use a organização do `hans-portfolio-api` como referência, com módulos nativos do Express.

## Dados

| Entidade proposta | Campos e regras                                                                                                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Category`        | ID, slug único, nome e ordem. Seed idempotente com Biscoitos, Cookies e Bonecas. Adicione Outros quando houver itens aprovados.                                                                                                                                    |
| `Product`         | ID, categoria, slug único, nome, resumo, descrição em texto simples, destaque opcional, status `DRAFT`, `PUBLISHED` ou `ARCHIVED` e timestamps. Preço opcional em centavos e unidade comercial exibível, como caixa ou peça. Valor ausente significa sob consulta. |
| `ProductImage`    | ID, produto, chave do objeto imutável, MIME, bytes, largura, altura, alt e ordem. A primeira imagem é capa. Use chaves únicas e reordenação transacional.                                                                                                          |
| `AdminUser`       | ID, e-mail único normalizado, nome, hash de senha e estado ativo. Contas individuais provisionadas de forma controlada.                                                                                                                                            |
| `AdminSession`    | ID referenciado pelo JWT, usuário, expiração e revogação. Permite invalidar logout e troca de senha no servidor.                                                                                                                                                   |

Use PascalCase para modelos Prisma, camelCase para campos e, quando necessário, mapeamento para tabelas em snake_case. Modele relações com chaves estrangeiras e unicidade no banco. Planeje índices para as consultas públicas por status, categoria e ordenação. Use validação de campos, limites, paginação estável e regra de publicação para produto com dados mínimos e capa válida. A leitura pública aplica essa fronteira em lista, detalhe e imagem. O banco armazena metadados de mídia. O storage guarda os arquivos.

### Regras de gravação do catálogo

- Categoria tem nome, slug, posição e estado ativo. O seed inicial pode sugerir categorias em desenvolvimento. Em produção, o painel permite cadastrar, editar e reordenar. Alterar o slug pode mudar links de filtros. Bloqueie desativação se a categoria contém produto publicado, até mover ou arquivar os produtos envolvidos.
- Produto tem identificação, categoria, resumo, descrição, etiqueta opcional, posição, destaque, detalhes de venda e galeria. A unidade comercial descreve o conjunto vendido por um preço. Defina modalidade explícita para valor fixo ou sob consulta. Se usar o campo de centavos como fonte canônica, valor nulo representa sob consulta e a interface deve tornar essa escolha explícita. Aceite apenas inteiro positivo dentro do limite escolhido para preço fixo.
- A primeira publicação exige categoria ativa, nome, slug único, descrição, unidade de venda, preço definido ou sob consulta e imagem de capa disponível. Produto publicado continua visível com os últimos dados salvos. Arquivar retira o item e suas imagens da leitura pública. Restaurar retorna ao estado de rascunho.
- Use versão ou revisão no produto, com atualização condicional e resposta `409` quando a edição partir de revisão antiga. A verificação deve cobrir mudanças de catálogo que afetam publicação e galeria. Decida a estratégia de ordenação das imagens e de conflitos antes de expor o contrato final. Garanta que a reordenação receba apenas IDs do produto e que a retirada da última foto de uma ficha publicada seja rejeitada.
- Valide relações e pré-condições de publicação dentro da mesma transação das gravações relevantes. Se um upload falhar, a edição existente continua válida. O PostgreSQL é a fonte dos dados exibidos na vitrine, inclusive preço e posição. A API pública não entrega revisão interna, dados das contas ou chaves privadas de storage.

## API HTTP

As rotas abaixo têm o prefixo `/api/v1`. O cliente usa `/api/v1` na mesma origem, com proxy Vite em desenvolvimento e rewrite anterior ao fallback da SPA na Vercel.

| Acesso  | Operação                                                                         | Comportamento                                                                                                            |
| ------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Público | `GET /health`                                                                    | Saúde operacional com resposta sucinta                                                                                   |
| Público | `GET /categories`                                                                | Categorias para filtros do catálogo                                                                                      |
| Público | `GET /products`                                                                  | Itens publicados, com filtros `category` por slug e `featured`, paginação `page` e `pageSize` e ordenação determinística |
| Público | `GET /products/:slug` e `GET /products/:slug/images/:imageId`                    | Produto publicado e arquivo associado. Devolver 404 se indisponível                                                      |
| Público | `POST /auth/login`                                                               | Autenticar e definir cookie de sessão                                                                                    |
| Admin   | `GET /admin/session` e `POST /auth/logout`                                       | Validar identidade e revogar a sessão                                                                                    |
| Admin   | `GET /admin/categories`, `POST /admin/categories`, `PATCH /admin/categories/:id` | Listar, cadastrar, editar, ordenar e desativar categorias com validação dos produtos associados                          |
| Admin   | `GET /admin/products` e `GET /admin/products/:id`                                | Listagem e detalhe com todos os status                                                                                   |
| Admin   | `POST /admin/products` e `PATCH /admin/products/:id`                             | Criar e editar produto, inclusive status, com validação de publicação. Arquivar por status                               |
| Admin   | `POST /admin/products/:id/images`                                                | Upload de uma imagem via multipart. Responder com ID e metadados gravados                                                |
| Admin   | `GET /admin/products/:id/images/:imageId`                                        | Prévia incluindo produtos em rascunho                                                                                    |
| Admin   | `PATCH /admin/products/:id/images`                                               | Salvar ordem e textos alternativos da galeria como conjunto consistente                                                  |
| Admin   | `DELETE /admin/products/:id/images/:imageId`                                     | Retirar imagem, preservando o requisito de capa de produtos publicados                                                   |

Publicação deve ser idempotente quando repetida sem alterações. Prefira manter o slug estável após publicar e defina a política de URLs antigas se permitir alterá-lo. Projete respostas explícitas de lista com registros e dados de paginação, e erros com `code`, `message` e detalhes por campo quando aplicável. Use `400` para entrada inválida, `401` para sessão ausente ou expirada, `403` para um usuário autenticado sem permissão, `404` para recurso indisponível, `409` para conflitos, `413` para limite de upload e `429` para limitação de frequência. Exponha Swagger UI em `/docs` e o documento OpenAPI em `/docs/openapi.json` no desenvolvimento e em ambientes liberados para a documentação. A topologia e o acesso serão confirmados no preview.

Listagem, detalhe e destaques compartilham os dados públicos. Recomenda-se paginação de 12 itens por padrão, com limite máximo explícito e desempate por ID depois da posição. Use `category` na API e `categoria` na URL da interface. Para revalidar a sacola, uma leitura em lote por IDs permite confirmar publicação, preço e unidade sem depender de slugs que podem ter sido alterados. Modele no Swagger o retorno dos itens válidos e a ausência de itens indisponíveis, sem revelar dados do rascunho.

## Sessão administrativa

O padrão de referência do portfólio é login dedicado, restauração de sessão, proteção no cliente e API autorizando cada operação. Para a P’Lúcia, a proposta é manter JWT de curta duração em cookie `HttpOnly` da mesma origem, `Secure` em HTTPS e `SameSite=Lax`. O backend valida assinatura, expiração, emissor, audiência, vínculo com sessão vigente e conta ativa. Logout revoga a sessão e expira o cookie. Ao expirar, o cliente solicita novo login. Proteja requisições com efeito de escrita, incluindo login e logout, com validação de origem e política de CSRF testada contra a topologia real. Valide o cookie via rewrite em preview.

Provisione as duas contas fora do fluxo público, com e-mails exclusivos e senha provisionada por canal privado. Use hash Argon2id com salt e limitação de tentativas de login que funcione entre instâncias. Retorne erro genérico em credenciais inválidas e mantenha tokens, senhas e dados pessoais fora dos logs. Use `Cache-Control: no-store` para sessões, respostas administrativas e prévias privadas.

## Ciclo de mídia no Vercel Blob

O armazenamento de objetos referido como “S3 da Vercel” será o Vercel Blob privado. Integre pela SDK `@vercel/blob`. Vincule o store ao projeto da API e mantenha credenciais só no servidor. O PostgreSQL registra chave imutável do objeto, MIME, bytes, dimensões, texto alternativo, vínculo e posição. Use stores separados para preview e produção e um substituto controlado nos testes. [Vercel Blob](https://vercel.com/docs/vercel-blob)

Adote como limite proposto 3 MB para o arquivo recebido e para a foto normalizada, com margem para multipart. Aceite JPEG, PNG e WebP, valide assinatura, MIME real, dimensões e limite de pixels e normalize orientação e metadados. Defina dimensões e qualidade de saída com fotos representativas. O navegador pode reduzir arquivos maiores antes do envio. Se o uso exigir originais maiores, avalie upload direto com tokens curtos emitidos a sessões autorizadas. [Vercel Functions · Limites](https://vercel.com/docs/functions/limitations) · [Vercel Blob · Client uploads](https://vercel.com/docs/vercel-blob/client-upload)

Na substituição, envie a nova imagem, salve a ordem e a capa e depois remova a antiga. Use chaves novas por upload e faça a gravação dos metadados após a confirmação do storage. Trate falha de persistência com compensação e registre operações de limpeza para nova tentativa. Ao remover uma imagem, primeiro consolide a alteração no banco e depois remova o objeto sem referência, com tratamento idempotente. Falhas intermediárias devem preservar uma capa existente ou manter o produto em rascunho.

A prévia exige sessão. A entrega pública consulta a relação da imagem com o produto publicado e lê o Blob no servidor. Comece com revalidação ou sem cache público até verificar a latência aceitável entre arquivar o produto e retirar a imagem do acesso público. O storage de preview usa credenciais e objetos próprios. [Vercel Blob · Private Storage](https://vercel.com/docs/vercel-blob/private-storage)

## Deploy e operação

A Vercel suporta Express como uma função Node. Para PostgreSQL gerenciado, configure conexões compatíveis com pooling no runtime e use a conexão apropriada do provedor para migrações via `prisma migrate deploy` em etapa controlada. Gere Prisma Client no build. Isole credenciais, banco e mídia entre desenvolvimento, preview e produção. Valide o fluxo publicação → catálogo → arquivamento no preview, além de rollback e restauração do banco. [Express na Vercel](https://vercel.com/docs/frameworks/backend/express) · [Prisma na Vercel](https://www.prisma.io/docs/orm/prisma-client/deployment/serverless/deploy-to-vercel)

## Scripts da etapa de persistência

Os scripts de qualidade e execução já estão no `package.json`. Ao adicionar Prisma e os primeiros modelos, acrescente os scripts abaixo e atualize `.env.example` e o README. Testes de integração com banco devem usar um PostgreSQL isolado e aplicar as migrações antes da suíte. Use a versão de Prisma selecionada para definir o arquivo de configuração, parâmetros de conexão e comandos de seed.

| Script previsto                                                        | Comportamento                                                                                   |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `prisma:generate`, `prisma:validate`, `prisma:format`                  | Gerar cliente, validar schema e formatar schema                                                 |
| `prisma:migrate:dev`, `prisma:migrate:deploy`, `prisma:migrate:status` | Criar e aplicar migração local, aplicar migrações versionadas por ambiente e consultar o estado |
| `prisma:studio`                                                        | Inspecionar apenas o banco local ou o ambiente explicitamente selecionado                       |
| `prisma:seed`                                                          | Carregar dados de demonstração determinísticos no ambiente local ou de testes                   |
| `prisma:admin:bootstrap`                                               | Provisionar ou atualizar as contas individuais com hash seguro, via configuração privada        |

Introduza `DATABASE_URL`, a conexão de teste, `JWT_SECRET`, `APP_ORIGIN` e a credencial de Blob nas etapas correspondentes. Faça a CI usar `npm ci` e `npm run check`, acrescentando a validação Prisma e a preparação do banco quando as migrações existirem.
