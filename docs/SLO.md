# SLO

Página estática sem backend: disponibilidade é a do GitHub Pages, orçamento de performance medido em gate, console silencioso como critério de qualidade.

## Ensaio de recuperação de desastre (DiRT), 2027-01-01

ESP-10 da A204, aplicada porque há serviço: src/server.mjs responde
/saude, /vigencia, /vigencias, /analisar e /webhook/exemplo, e quem
integra apuração depende da resposta certa na virada de regra.
Ensaio periódico planejado, trimestral e a cada mudança de vigência
publicada: derrubar ficticiamente o processo em janela de menor
demanda e medir a volta pela rota /saude, servir tabela de vigência
congelada do commit anterior e conferir que /vigencia responde a
regra antiga com a versão declarada, e cortar a dependência de rede
externa provando que a resposta nasce da tabela embutida.

Regras de engajamento escritas antes: emergência real de apuração
prevalece e aborta o ensaio na hora; critério de parada imediata é
resposta errada de vigência para qualquer tributo do recorte, ou
/saude fora do ar por mais de 5 minutos fora do combinado. Papéis:
quem comanda declara início e fim, quem comunica avisa integradores
pelo webhook de exemplo versionado, quem observa compara comportamento
com o esperado e registra ponto único de falha achado. Cada achado
vira correção com dono e prazo e novo ensaio prova a correção; o
registro fica neste arquivo com data e resultado.
