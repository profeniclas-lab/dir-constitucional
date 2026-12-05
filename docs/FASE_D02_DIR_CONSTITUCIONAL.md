# DIR-CONSTITUCIONAL — Fase D, Lote 02
**Data de elaboração:** 05/12/2026. **Branch:** nova-arquitetura.
**Commit-base:** f66879cfee826331d0c7fe07ac014c7c45a10909 (Fase C).
**Escopo:** produção pedagógica de CONST-05 a CONST-08, preservando o motor e a identidade da disciplina. Nenhum commit ou push.

## Conteúdo novo — Opção A confirmada
| Módulo | Subtópicos | Cartões | Aulas | Médias | Difíceis | Banco autoral | Exercício/tentativa |
|---|---:|---:|---:|---:|---:|---:|---:|
| CONST-05 — Remédios constitucionais | 7 | 7 | 7 | 14 | 14 | 28 | 20 |
| CONST-06 — Direitos sociais | 6 | 6 | 6 | 12 | 12 | 24 | 18 |
| CONST-07 — Nacionalidade | 6 | 6 | 6 | 12 | 12 | 24 | 18 |
| CONST-08 — Direitos políticos | 6 | 6 | 6 | 12 | 12 | 24 | 18 |
| Total novo | 25 | 25 | 25 | 50 | 50 | 100 | 74 |

Cada subtópico recebe uma aula, um flashcard diagnóstico e quatro questões: uma C/E média, uma média de formato variado e duas difíceis. As tentativas do exercício utilizam todas as médias e seis difíceis sorteadas, de subtópicos distintos; as alternativas são embaralhadas pelo motor existente. O simulado padrão mantém 20 questões. Os itens de autoavaliação, feedback, banco de erros e progresso permanecem no motor original.

Cada aula inclui objetivo, conceito, explicação, exemplo, dica, resumo e recuperação ativa. Cada questão inclui gabarito, comentários das alternativas, fundamentação, pegadinha, dica, exemplo adicional e desafio. São todas autorais inéditas, sem atribuição fictícia de banca. Distribuição técnica do lote: 35 clássicas (incluindo casos curtos), 25 C/E (10 certas, 15 erradas), 20 assertivas, 6 associações, 10 lacunas, 4 sequências V/F.

## Total acumulado
| Indicador | Lote 01 | Lote 02 | Acumulado |
|---|---:|---:|---:|
| Módulos disponíveis | 4 | 4 | 8 |
| Aulas | 27 | 25 | 52 |
| Flashcards | 27 | 25 | 52 |
| Questões autorais | 108 | 100 | 208 |
| Questões médias | 54 | 50 | 104 |
| Questões difíceis | 54 | 50 | 104 |
15 dos 23 módulos continuam planejados. Nenhuma questão real nova foi inserida.

## Atualização normativa
- CF/88, arts. 5º, LXVIII a LXXIII; 6º a 16: https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html
- EC 141/2026 (direitos sociais): https://planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm — transição para 42 horas semanais a partir de 16/12/2026, 40 horas a partir de 16/12/2027 e dois dias de repouso semanal a partir de 16/12/2026, sem redução salarial, observadas as regras da emenda. Em 05/12/2026 a primeira etapa ainda não havia começado.
- EC 142/2026 (direitos políticos): https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm — art. 15, III-A, relativo à prisão provisória durante o recolhimento.
- EC 131/2023: https://planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm — aquisição de outra nacionalidade, por si só, não é hipótese de perda da brasileira.
- Mandado de segurança: https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12016.htm
- Mandado de injunção: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13300.htm
- Habeas data: https://www.planalto.gov.br/ccivil_03/leis/l9507.htm
- Ação popular: https://www.planalto.gov.br/ccivil_03/leis/l4717.htm
- Greve: https://www.planalto.gov.br/ccivil_03/leis/l7783.htm
- Trabalho doméstico: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm
- Plebiscito e referendo: https://www.planalto.gov.br/ccivil_03/leis/l9709.htm
- Súmulas STF 629 e 630: referências sobre mandado de segurança coletivo.
As fontes normativas orientam a elaboração, e os itens contêm referências pertinentes. Revisão de mérito sistemática e calibragem empírica da dificuldade permanecem para a fase de auditoria pedagógica.

## Validação e alcance
76 testes automatizados aprovados, sem falhas, incluindo isolamento, currículo, estrutura de dados, IDs, gabaritos, formatos, cobertura, diagnóstico, aulas, execução completa dos exercícios e simulados dos oito módulos, e validações novas das emendas. O estado usado nos testes é temporário. Nenhuma alteração de appId, armazenamento, backup, Drive, tema ou UI. A conexão real ao Drive continua desativada conforme Fase B. Não houve teste visual real nem homologação final no Pages. A existência de testes não equivale a auditoria individual definitiva de mérito jurídico.
Os 12 arquivos pedagógicos do Lote 01 permanecem idênticos. Os agregadores e testes refletem os totais acumulados.

## Instalação (ZIP incremental acumulado)
O GitHub ainda estava na Fase C quando o trabalho foi iniciado. Por isso este ZIP inclui os arquivos completos necessários tanto para instalar sobre a Fase C quanto sobre o Lote 01, sem repetir a cópia do aplicativo inteiro.
1. Na branch nova-arquitetura de dir-constitucional, extraia o ZIP.
2. Adicione/substitua os arquivos completos nos mesmos caminhos relativos (veja docs/FASE_D02_MANIFESTO.json). Não envie o ZIP em si nem exclua arquivos históricos. O manifesto D01 incluído é histórico: seus hashes dos agregadores são da entrega D01.
3. Faça o commit manual e aguarde a publicação no Pages.
4. Verifique 8 módulos disponíveis e 15 em preparação; CONST-05 deve apresentar 7 cartões, 7 aulas, 20 questões por tentativa de exercício e 28 questões no banco.
5. Opcionalmente, execute na raiz: node --test tests/const-phase-*.test.mjs

## Próximo lote previsto
CONST-09 (Partidos políticos), CONST-10 (Federação e competências), CONST-11 (União, estados, DF e municípios), CONST-12 (Administração pública na Constituição). 28 subtópicos, 28 aulas, 28 cartões e 112 novas questões; previsão acumulada de 320 questões e 12 módulos disponíveis.
