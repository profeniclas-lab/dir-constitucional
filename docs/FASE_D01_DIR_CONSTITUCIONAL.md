# DIR-CONSTITUCIONAL — Fase D, Lote 01
**Data de elaboração:** 05/12/2026. **Branch:** nova-arquitetura.
**Commit-base:** f66879cfee826331d0c7fe07ac014c7c45a10909 (Fase C instalada).
**Escopo:** somente o repositório dir-constitucional. Nenhum commit/push pelo assistente.

## Produção e disponibilização
Opção A confirmada pelo usuário: 1 cartão por subtópico, 1 aula por subtópico, 4 questões autorais por subtópico (1 média C/E, 1 média variada, 2 difíceis variadas).
Cada exercício seleciona todas as médias e 6 difíceis distribuídas por subtópicos, sem duplicação dentro da tentativa. Nova tentativa pode repetir algumas difíceis previamente sorteadas. Prova simulada padrão de 20 questões permanece separada.

| ID | Módulo | Diagnósticos | Aulas | Médias | Difíceis | Total questões | Exercícios por tentativa |
|---|---|---:|---:|---:|---:|---:|---:|
| CONST-01 | Teoria da Constituição e classificações | 6 | 6 | 12 | 12 | 24 | 18 |
| CONST-02 | Poder constituinte e emendas constitucionais | 6 | 6 | 12 | 12 | 24 | 18 |
| CONST-03 | Princípios fundamentais | 6 | 6 | 12 | 12 | 24 | 18 |
| CONST-04 | Direitos e deveres individuais e coletivos | 9 | 9 | 18 | 18 | 36 | 24 |
| Total | 4 módulos | 27 | 27 | 54 | 54 | 108 | 78 |

Cada módulo tem três arquivos de dados próprios em js/data/constitucional/ (diagnostics, lessons, questions). Os agregadores foram atualizados e somente CONST-01 a CONST-04 foram marcados disponíveis. Outros 19 módulos permanecem planejados.
Cada diagnóstico tem frente e verso, com resposta fundamentada. Cada aula tem objetivo, conceito, explicação e fundamento, exemplo, dica de concurso, resumo, recuperação ativa e resposta. Cada questão tem alternativas, gabarito por índice original, comentários de todas as alternativas, explicação, conceito, pegadinha, dica, exemplo adicional e desafio. As questões são AUTORAL / AUTORAL_INEDITA; nenhuma é identificada como real.
Distribuição de tipos técnicos: 27 C/E (14 certos e 13 errados), 12 associações, 21 assertivas, 35 clássicas/contextualizadas (inclusive estudos de caso), 8 lacunas e 5 sequências V/F. O caso curto usa classica; não houve alteração do motor para novo tipo. Permutação das alternativas e chave de resposta permanecem no contrato existente.
A matriz original da Fase C foi preservada como registro histórico. A opção A substitui a proposta de uma média e três difíceis mencionada no relatório anterior, sem alterar os totais curriculares.

## Fundamentação normativa e doutrinária
- Constituição Federal compilada: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm
- Câmara dos Deputados — texto atualizado: https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html
- Emenda Constitucional 142, de 3/12/2026: https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm (incluiu, entre outros, XLVI-A, LXXX e LXXXI do art. 5º). Incorporada à aula CONST-04-007 e à questão Q-CONST-04-007-04.
- Lei 9.709/1998, art. 2º (plebiscito/referendo): https://planalto.gov.br/ccivil_03/leis/l9709.htm
- STF, ADI 2076 (preâmbulo): https://redir.stf.jus.br/paginadorpub/paginador.jsp?docID=375324&docTP=AC
- STF, RE 603616, Tema 280 (domicílio): https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=280
- Referências doutrinárias indicadas nos itens: Lassalle (sentido sociológico), Schmitt (sentido político), Kelsen (sentido jurídico), José Afonso da Silva (eficácia das normas constitucionais). Classificações são apresentadas como doutrina, não como categorias expressas na CF.
As referências são indicadas na própria explicação e nos versos dos cartões para orientar o estudo. Não se trata de material de aconselhamento jurídico para situações individuais.
A revisão de mérito pedagógico, análise de ambiguidades e calibragem empírica da dificuldade ficam sujeitas à auditoria prevista na Fase E; o teste de contratos não garante, sozinho, exatidão jurídica integral.

## Validação
- Baseline: 42 testes ativos B/C aprovados antes da produção.
- Pós-integração: 59 testes aprovados, 0 falhas (35 B, 7 C, 17 D01), verificação dos contratos, todos os subtópicos, IDs, gabaritos, comentários, disponibilidade, exercício completo com autoavaliação, simulados de 20 questões e banco/flashcards.
- O diagnóstico integrado registra cinco suítes OK; os testes usam estado temporário, não progresso real.
- Motor, arquitetura, layout e identidades de persistência/tema/Drive/backups não foram modificados. A conexão real ao Drive permanece desativada conforme Fase B.
- Observação: ao conferir os filtros atuais de Banco de Questões, constatou-se que o formato é exibido como metadado, mas não é um filtro de seleção no código atual (ao contrário da descrição anterior em conversa). Nesta fase não acrescentamos filtros nem alteramos interface, respeitando o escopo de conteúdo.
- Não houve teste visual em navegador real nem homologação final; realizar no Pages após upload.

## Instalação
1. Na branch nova-arquitetura de dir-constitucional, extrair o ZIP localmente.
2. Adicionar/substituir arquivos completos nos caminhos relativos indicados em docs/FASE_D01_MANIFESTO.json. Não apagar arquivos históricos ou enviar o ZIP como parte do aplicativo.
3. Efetuar o commit manual e aguardar Pages. Abrir Módulos: 4 disponíveis e 19 em preparação.
4. Abrir CONST-01: 6 cartões, 6 aulas, 18 questões por tentativa dos exercícios e 24 questões no banco autoral. Conferir CONST-04: 9 cartões, 9 aulas, 24 questões por tentativa e 36 no banco.
5. Opcionalmente executar o comando em tests/LEIA-ME-CONST.md na raiz com Node.js. Não executar as antigas suítes de Português para homologar a disciplina constitucional.

## Próximo lote
CONST-05 Remédios constitucionais (7 subtópicos), CONST-06 Direitos sociais (6), CONST-07 Nacionalidade (6) e CONST-08 Direitos políticos (6): 25 aulas, 25 cartões e 100 questões autorais, seguindo a Opção A. Total acumulado previsto ao final do Lote 2: 8 módulos e 208 questões.
