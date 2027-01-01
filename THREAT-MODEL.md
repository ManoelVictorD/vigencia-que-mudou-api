# Modelo de ameaças: Vigência que Mudou API

## Ativos

Dados informados pela pessoa usuária, integridade do veredito, disponibilidade da página e reputação do mantenedor.

## Ameaças, controles e testes

| Ameaça | Controle | Teste |
|---|---|---|
| Entrada hostil quebra ou injeta na página | Renderização só com textContent, sem innerHTML com dado externo, CSP com connect-src none | Suíte de qualidade e fuzz determinístico |
| Vazamento do que foi digitado | Zero rede na página, service worker só da casca, sem persistência do conteúdo | Gate visual com console silencioso e inspeção de rede |
| Fonte vencida ou número inventado | Frescor com validade e gate que falha ao vencer, não publicado explícito | Gate estático de frescor |
| Cópia do repositório para golpe | Canário A49 plantado, licença e autoria claras | Trava de canário no CI |
| Dependência comprometida | Zero dependência de runtime, ferramentas visuais com lockfile e auditoria | Auditoria de dependências e SBOM no CI |
| Regressão visual ou de acessibilidade | Baseline versionada, axe sem critical ou serious, matriz de larguras | Gate visual no CI |

## Limites

Regra local classifica sinais do recorte declarado. Não prova ausência do problema fora do recorte e não substitui a fonte original nem orientação profissional.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/tags/kt349xesmbyf6cuejpwzkftxi/payments.js (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).

## Catálogo A57 a A64 e matriz A65

Catálogo A57 a A64 aplicado: entrada validada por data e tributo,
saída só com texto, segredo fora do código, dependência auditada com
lockfile, log sem dado pessoal, erro sem vazamento, limite de corpo
e de bytes, recuperação no runbook. Matriz A65 de camadas de teste
em `docs/MATRIZ-TESTES.md`, com a fronteira de 28/02 e 01/03/2027
provada em unidade, mutação e falha de rede simulada.
