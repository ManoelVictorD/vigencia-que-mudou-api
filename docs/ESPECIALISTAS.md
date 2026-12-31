# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| fastapi/fastapi | contrato OpenAPI explícito mesmo com servidor Node enxuto | docs/openapi.json e rotas em src/server.mjs |
| apache/apisix (varredura 2026-12-31, A108) | gateway e versionamento: vigência versionada com webhook de mudança | payloadWebhook e VIGENCIAS em src/lib/nucleo.js |
| go-chi/chi (varredura 2026-12-31, A108) | roteador pequeno e legível, sem framework pesado | src/server.mjs com rotas nomeadas e 404 explícito |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.
