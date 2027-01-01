# Auditoria especializada da vigencia-que-mudou-api

Revisão de 31/12/2026 sobre a árvore local corrigida, antes do push.
Cada auditor tem veredito e evidência conferível no repo. Auditor que
reprova corrige na mesma passada e re-verifica.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design e personalidade | PASSA | identidade própria de calendário fiscal, fundo #f4f1e8, primária #1e3a5f e acento #991b1b em `src/styles.css`, tokens e tipografia Georgia conferidos pelo design-lint, sem gêmeo de outro projeto |
| AUD-02 Layout visual | PASSA | screenshot desktop, tablet e celular e matriz de larguras em `tests/visual/`, baselines versionadas e overflow zero no gate visual |
| AUD-03 UX e navegação | PASSA | tarefa principal nos 3 viewports, estados carregando, vazio, erro de data inválida e sucesso, skip link e foco visível |
| AUD-04 Acessibilidade e performance | PASSA | axe sem critical e serious no gate visual, contraste dos tokens, budget de performance medido, forced-colors em `src/styles.css` |
| AUD-05 Front-end e código | PASSA | front sem HTML montado com dado externo, console zero em `scripts/console-check.mjs`, lint e typecheck reais |
| AUD-06 Back-end e segurança | PASSA | servidor em `src/server.mjs` com rotas nomeadas, corpo limitado a 64 KB, 404 de regra não publicada, dados de vigência com fonte e decisão, CodeQL e ZAP no CI |
| AUD-07 Full-stack e contratos | PASSA | contrato OpenAPI em `docs/openapi.json`, núcleo compartilhado entre página, CLI e servidor, webhook de mudança e fluxo ponta a ponta do exemplo de risco ao relatório |
| AUD-08 Arsenal aplicado | PASSA | cadeia referência, decisão e evidência em `docs/ESPECIALISTAS.md`, com fastapi, apisix e go-chi aplicados ao desenho da API |
| AUD-09 Cético independente | PASSA | segunda verificação tentou refutar: mutant de data sobrevivente, rede lenta aceita como regra boa e data impossível aceita na tela foram reproduzidos e corrigidos, com regressão na suíte |

Estados de UI: carregando com aria-busy, vazio com próxima ação,
erro de data com recuperação e sucesso com nota, achados e roteiro.
