# Vigência que Mudou API

API livre de vigências versionadas de CBS, IBS e Imposto Seletivo: regra vigente, regra anterior, fonte, decisão que mudou e webhook de mudança.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

Em 21/12/2026 o ministro Dias Toffoli homologou acordo que adia o início da cobrança de CBS, IBS e Imposto Seletivo para 01/03/2027; janeiro e fevereiro seguem com PIS, Cofins e IPI como meses de teste, e as datas de campos de IBS e CBS na nota fiscal não mudam (Agência Brasil via Compucenter e SabeSistemas, atualizado em 22/12/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/vigencia-que-mudou-api/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/vigencia-que-mudou-api.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: Agência Brasil via Compucenter e SabeSistemas, atualizado em 22/12/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/tags/kt349xesmbyf6cuejpwzkftxi/payments.js (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
