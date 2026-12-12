# AGENTS.md · plucia-api

As proprietárias editam todo o catálogo sem deploy. Inclua categorias, produtos, textos, preços, unidades, ordem, destaques, publicação e galerias nas regras de autorização e integridade. As imagens oficiais ficam no Vercel Blob privado. Textos de domínio e regras por tela estão em `plucia-app/.agents/docs/`.

## Contexto e pontos de entrada

Esta é a API do catálogo da P’Lúcia Artesanatos, consumida por `plucia-app`. Visitantes leem apenas produtos publicados. As contas administrativas são individuais e concedidas às duas proprietárias. O trabalho inicial entrega documentação. Consulte o [plano](plans/implementacao.md), a [arquitetura e os contratos](docs/arquitetura-e-contratos.md) e o [README](../README.md).

## Backend

- Use Node.js, TypeScript, Express, Prisma, PostgreSQL, Swagger/OpenAPI, Jest e JWT. Separe criação do app HTTP do entrypoint que abre a porta local. Agrupe os módulos de catálogo, autenticação e mídia por responsabilidade.
- Use rotas de delegação simples, validação na fronteira e serviços de domínio testáveis. Mantenha contratos HTTP distintos dos tipos internos do Prisma. Centralize configuração e erros HTTP. Adapte padrões do `hans-portfolio-api` ao Express.
- Centralize a autenticação e a autorização em middleware. Aplique-as também às leituras administrativas, às prévias de imagens e ao upload. Use hash Argon2id, sessão verificável e provisionamento explícito. Preserve o caso de renovação de página, o logout e a revogação.
- Atualize o schema, as migrações, o seed de desenvolvimento e os contratos conforme o impacto da mudança. Use dados determinísticos em testes. Rode integração HTTP com Jest, Supertest e PostgreSQL isolado.
- Mantenha Swagger, testes e cliente sincronizados. Teste publicação restrita, filtros, falhas de integração, permissões e consistência entre produto e imagens. Valide Prisma na CI junto das demais verificações.

## Qualidade e colaboração

- Aplique Clean Code, SOLID, SRP, DRY, KISS e YAGNI. Priorize nomes de domínio, módulos pequenos, contratos explícitos e composição. Introduza abstrações quando houver uso concreto.
- Mantenha TypeScript estrito e testes próximos ao código. Métricas obrigatórias de cobertura: exatamente 100% de statements, branches, functions e lines. Inclua arquivos executáveis desde o primeiro teste. Exclusões justificadas são para artefatos gerados, declarações sem execução e configurações sem lógica do domínio.
- Após a última alteração de código, execute `npm run check`, que reúne lint com zero avisos, Prettier, typecheck, cobertura e build. Inspecione as quatro métricas do relatório. Nas mudanças de integração, rode também os fluxos afetados entre os dois repositórios.
- Atualize testes, documentação e README quando mudar comportamento, scripts, configuração ou contratos. Mantenha os comandos documentados alinhados ao `package.json` após o bootstrap.
- Preserve os repositórios Hans como referência de leitura. Faça commits, pushes e deploys mediante autorização explícita. Trate credenciais, dados administrativos e arquivos de mídia privados como dados do ambiente.
