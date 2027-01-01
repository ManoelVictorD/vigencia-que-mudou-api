# Revisão de desenho contra requisitos de segurança, Vigência que Mudou API

PW.2 do SSDF 1.1 (A204, ESP-12), 2027-01-01, sobre o HEAD base, por
revisor que não montou a tabela de vigências, com lint, typecheck,
testes e CodeQL como processo automatizado.

Desenho conferido: a API responde regra por tributo e data a partir
de tabela versionada com fonte e decisão que mudou; data sem regra
publicada devolve não publicado com erro nomeado, nunca vigência
inventada. Rota de análise limita corpo a 64 KiB, destrói conexão
acima do teto e responde JSON inválido sem vazar pilha. Material
colado fica na memória do processo e some ao fechar; nenhum cookie,
nenhum rastreador.

Risco do modelo: sistema do cliente apurar com calendário velho e
cobrar CBS antes de 01/03/2027. Resposta do desenho: achado alto
nomeado quando o calendário informado difere da data do acordo.
Achado da revisão: nenhum requisito descumprido; janela fechada e
aberta da vigência provadas por ramificação nesta passada.
