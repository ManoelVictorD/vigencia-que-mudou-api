# Runbook da vigencia-que-mudou-api: regra, data e webhook

Este runbook é da API de vigências de CBS, IBS e Imposto Seletivo:
teste sem cobrança até 28/02/2027, cobrança vigente a partir de
01/03/2027 pelo acordo homologado em 21/12/2026, PIS, Cofins e IPI
seguindo em janeiro e fevereiro. A regra mora em `src/lib/nucleo.js`
e é a mesma na página, na CLI e no servidor `src/server.mjs`.

## Subida e publicação

Página: merge na main dispara `pages.yml`, que monta o site com
`public/.well-known/security.txt` em `.well-known/security.txt`.
Servidor local: `npm start` sobe em 127.0.0.1 na porta de `PORT`, com
rotas `/saude`, `/vigencia`, `/vigencias`, `/analisar` e
`/webhook/exemplo`. Antes de subir, rode `npm test`,
`npm run coverage`, `npm run mutation`, `npm run falha-rede` e o gate
visual depois de `npm ci --ignore-scripts --prefix tools-visual`.
Mudança de regra exige fonte nova com data em `FONTE_CASO`, nunca só
trocar a data no código.

## Saúde acompanhada

`uptime.yml` de hora em hora confere a página publicada e o
security.txt. No servidor, `/saude` responde o nome do serviço e
`/vigencia?tributo=CBS&data=2027-03-15` precisa devolver cobrança
vigente com a fonte do acordo. Frescor: a fonte verificada em
31/12/2026 tem validade declarada e gate que falha ao vencer; fonte
vencida pede reconferência na Agência Brasil antes de qualquer
resposta nova. Webhook de exemplo anuncia a mudança com decisão e
versão, para o consumidor saber qual regra gerou cada apuração.

## Diagnóstico de sintomas da vigência

Resposta de cobrança em janeiro de 2027: calendário do sistema
consumidor desatualizado, achado V03, ou regra editada sem fonte.
404 em `/vigencia`: tributo ou data fora do recorte publicado, a API
devolve não publicado em vez de inventar vigência, confira o formato
AAAA-MM-DD. Nota baixa no exemplo seguro: desconto de severidade ou
faixa de classificação mexidos, a mutação dirigida aponta o mutant.
Página muda sem erro no console: confira o estado carregando e o
erro de data inválida, que nomeia o campo e mantém o vazio visível.
Rede lenta do consumidor: o verificador de falha de rede prova retry
limitado e timeout visível, regra velha nunca finge resposta boa.

## Rollback da regra e da página

Página: reverta o commit na main e o `pages.yml` republica a versão
anterior, com baselines visuais do mesmo commit. Regra: reverta
`src/lib/nucleo.js` para a versão com a fonte anterior e rode
`npm test` e `npm run mutation`; o drill de rollback em
`scripts/drill-rollback.mjs` exercita o caminho com tempo medido.
Consumidor que já apurou com a regra errada precisa reapurar o
período e registrar a versão da regra usada em cada documento.

## Escalação e relato que ajuda

Responsável: Manoel Victor Duarte. Relato útil traz tributo, data da
operação, documento, calendário guardado no sistema, resposta
recebida com o código do achado e a fonte conferida. Segurança do
repositório pelo canal privado do `SECURITY.md`. Dúvida fiscal de
caso concreto é com contador e com a fonte oficial, esta API governa
a vigência no tempo e não substitui orientação fiscal.
