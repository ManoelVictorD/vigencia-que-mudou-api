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

## Especialistas por disciplina (revisão de 31/12/2026)

Departamento sem superfície é N/A justificado por superfície
inexistente, nunca por improbabilidade.

| ID | Departamento | Veredito | Evidência nas vigências |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor da data que mudou por decisão judicial, regra vigente e anterior com fonte e webhook de mudança |
| ESP-02 | Arquitetura | PASSA | núcleo puro em `src/lib/nucleo.js` compartilhado por página, CLI e servidor, sem framework pesado |
| ESP-03 | UX e design system | PASSA | identidade de calendário fiscal, tokens em `src/styles.css`, estados carregando, vazio, erro e sucesso |
| ESP-04 | Front-end | PASSA | texto apenas na renderização, CSP com connect-src none, console zero e forced-colors |
| ESP-05 | Back-end e API | PASSA | rotas nomeadas em `src/server.mjs`, OpenAPI em `docs/openapi.json`, corpo limitado, 404 honesto de regra não publicada |
| ESP-06 | Dados e BI | PASSA | vigências versionadas com fonte, decisão e validade, dicionário de dados em `docs/DICIONARIO-DE-DADOS.md` |
| ESP-07 | Mobile | PASSA | responsivo provado na matriz de larguras, manifest e service worker da casca; app de loja N/A por superfície inexistente |
| ESP-08 | Desktop | N/A | sem aplicativo desktop empacotado, superfície inexistente |
| ESP-09 | IoT e embarcado | N/A | sem firmware nem aparelho, superfície inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | Pages, uptime horário, runbook da API, drill de rollback e custo zero |
| ESP-11 | Segurança ofensiva | PASSA | fuzz de entradas hostis, mutação das regras de data e falha de rede simulada com timeout visível |
| ESP-12 | Segurança defensiva | PASSA | Gitleaks, TruffleHog, CodeQL, ZAP com fail_action, Socket, SBOM e canário A49 |
| ESP-13 | Privacidade e LGPD | PASSA | página sem rede e sem persistência do conteúdo, servidor sem guardar o corpo da análise |
| ESP-14 | QA todas as camadas | PASSA | matriz em `docs/MATRIZ-TESTES.md` com unidade, cobertura, mutação, axe, visual e console |
| ESP-15 | Performance | PASSA | orçamento de bytes medido, página leve para celular em rede móvel lenta |
| ESP-16 | Acessibilidade | PASSA | axe no gate visual, skip link, aria-live no estado, aria-invalid no erro e forced-colors |
| ESP-17 | Código limpo | PASSA | lint e typecheck executáveis, arquivos abaixo de 800 linhas |
| ESP-18 | Documentação e DX | PASSA | README com CLI e gates, OpenAPI, runbook e matriz de testes |
| ESP-19 | Release e supply chain | PASSA | Actions por SHA com `actions.lock`, Dependabot com cooldown, SBOM e atestação na release |
| ESP-20 | Observabilidade e incidente | PASSA | rota `/saude`, uptime horário, runbook com diagnóstico por sintoma e escalação |
| ESP-21 | Dados, ML e IA | N/A | sem modelo de ML ou IA própria, superfície inexistente; regras determinísticas com fonte |

## Passada ESP-08 a ESP-14 de 2027-01-01 (A204)

Registro de 2027-01-01, base 5b57df64d435, para a API de vigências versionadas de CBS, IBS e Imposto Seletivo, com regra vigente, anterior e webhook de mudança. API pública sem conta, com serviço para ensaiar recuperação.

| Disciplina | Veredito | Evidência |
| --- | --- | --- |
| ESP-08 desktop | N/A | sem Electron nem webview; API HTTP e página estática |
| ESP-09 IoT | N/A | nenhum dispositivo; busca por firmware e MQTT sem resultado |
| ESP-10 cloud e SRE | PASSA | ensaio DiRT do serviço em docs/SLO.md, com /saude e tabela congelada |
| ESP-11 ofensiva | N/A | API pública sem conta, sem senha e sem recuperação |
| ESP-12 defensiva e AppSec | PASSA | docs/REVISAO-DESENHO-SEGURANCA.md, PW.2 sobre regra não publicada e corpo limitado |
| ESP-13 privacidade e LGPD | N/A | tributo e data públicos, material colado só em memória, fronteira em PRIVACY.md |
| ESP-14 QA | PASSA | teste de ramificações de regraNaData, janela fechada, aberta e fora |

Decisão exercitada no ESP-14: regraNaData em src/lib/nucleo.js, que encontra a regra do tributo na data ou devolve nulo sem inventar vigência. Cobertura de ramificações mede alcance do teste, nunca prova de correção nem de requisito presente; ramificação não exercitada desta decisão: nenhuma conhecida após a passada.
