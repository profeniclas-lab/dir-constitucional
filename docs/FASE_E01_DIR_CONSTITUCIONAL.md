# DIR-CONSTITUCIONAL — Fase E01: auditoria estrutural e inventário pedagógico

Data: 05/12/2026. Repositório: https://github.com/profeniclas-lab/dir-constitucional. Branch: nova-arquitetura. HEAD consultado: `69e5efa842d7866483788bd0ddaa3867eccc7b1f` (Add files via upload). D06 integralmente instalado, sem necessidade de acumular ZIP anterior. Nenhum commit, push ou alteração no PT-ESTUDO.

## 1. Escopo e resultados
Início da Fase E conforme plano aprovado: E01 auditoria de contratos e inventário; E02 revisão editorial e regressões funcionais; E03 mérito jurídico e gabaritos; E04 homologação visual/funcional, backup e CI. Nesta entrega, somente testes e documentação; todos os 69 arquivos específicos de conteúdo, todos os arquivos ativos JS/HTML/CSS/configuração e dados permanecem idênticos ao HEAD. Os IDs de progresso não mudam.

| Indicador | Encontrado |
|---|---:|
| Módulos disponíveis | 23/23 |
| Subtópicos | 155 |
| Aulas completas | 155 |
| Flashcards diagnósticos | 155 |
| Questões autorais | 620 |
| Questões reais | 0 |
| Médias autorais | 310 |
| Difíceis autorais | 310 |
| Erros estruturais | 0 |
| Avisos estruturais pelo validador | 0 |
| Testes da base remota | 149/149 |
| Testes após E01 | 154/154 |
| Testes com 23 questões sintéticas extras (uma por módulo, só em cópia descartável) | 154/154 |

## 2. Inventário por módulo
Aulas e diagnóstico: uma unidade de cada por subtópico. Exercício: todas as médias autorais (duas por subtópico) mais seis difíceis sorteadas; nenhum real entra nos exercícios. Todos têm banco suficiente para simulado de 20 itens distintos. CONST-09 tem exatamente 20 itens: o simulado por módulo pode alterar a ordem, mas não a seleção até ampliar o banco. CONST-23 permanece condicional ao edital.

| ID | Módulo | Subtópicos | Autorais | Exercício por sessão |
|---|---|---:|---:|---:|
| CONST-01 | Teoria da Constituição e classificações | 6 | 24 | 18 |
| CONST-02 | Poder constituinte e emendas constitucionais | 6 | 24 | 18 |
| CONST-03 | Princípios fundamentais | 6 | 24 | 18 |
| CONST-04 | Direitos e deveres individuais e coletivos | 9 | 36 | 24 |
| CONST-05 | Remédios constitucionais | 7 | 28 | 20 |
| CONST-06 | Direitos sociais | 6 | 24 | 18 |
| CONST-07 | Nacionalidade | 6 | 24 | 18 |
| CONST-08 | Direitos políticos | 6 | 24 | 18 |
| CONST-09 | Partidos políticos | 5 | 20 | 16 |
| CONST-10 | Organização federativa e competências | 7 | 28 | 20 |
| CONST-11 | União, Estados, DF e Municípios | 7 | 28 | 20 |
| CONST-12 | Administração pública na Constituição | 9 | 36 | 24 |
| CONST-13 | Servidores públicos | 7 | 28 | 20 |
| CONST-14 | Poder Legislativo | 7 | 28 | 20 |
| CONST-15 | Processo legislativo | 7 | 28 | 20 |
| CONST-16 | Fiscalização e Tribunais de Contas | 7 | 28 | 20 |
| CONST-17 | Poder Executivo | 6 | 24 | 18 |
| CONST-18 | Poder Judiciário | 7 | 28 | 20 |
| CONST-19 | Funções essenciais à Justiça | 6 | 24 | 18 |
| CONST-20 | Controle de constitucionalidade | 7 | 28 | 20 |
| CONST-21 | Defesa do Estado e segurança pública | 6 | 24 | 18 |
| CONST-22 | Ordem social e econômica | 8 | 32 | 22 |
| CONST-23 | Constituição do Rio Grande do Norte | 7 | 28 | 20 |
| Total | 23 módulos | 155 | 620 | 448 (uma sessão por módulo) |

## 3. Formatos, dificuldade e alternativas
Formatos técnicos: C/E 155; múltipla escolha (inclui casos curtos) 211; assertivas 112; associação 54; lacunas 47; V/F 41. O formato caso curto está representado no tipo classica, não possui contador separado no motor. Posições originais das respostas não C/E: A 107, B 121, C 130, D 107 (465 no total). C/E: 76 certas e 79 erradas, mantendo ordem convencional. O embaralhamento das demais alternativas é preservado. Dificuldades são classificações pedagógicas, não medidas estatísticas de prova.

## 4. Contratos verificados
- Catálogo, IDs únicos e vínculos entre módulo, subtópico, aula, diagnóstico e questão; pré-requisitos acíclicos; nenhum módulo pendente.
- Aulas com oito campos preenchidos; uma frente e verso por subtópico; Opção A com exatamente 4 autorais: 1 C/E média, 1 média de outro formato, 2 difíceis. Todos os IDs e referências preservados.
- Alternativas não vazias e sem duplicações textuais após normalização; índice válido; quantidade e ordem C/E; comentários autorais alinhados com gabarito por marcação; enunciados e exemplos autorais sem duplicação textual observada. Não significa que a alternativa seja juridicamente correta.
- Grafo de imports ativos a partir do HTML, 143 arquivos JS na base, sem referências ativas às dependências legadas de Português; verificação sintática via Node e existência de scripts/estilos/imagens referenciados diretamente no HTML. Arquivos históricos permanecem fora do grafo.
- Contrato de material compartilhado e imagem: registro por ID, blocos válidos, referências existentes, caminhos restritos e existência física dos arquivos. Banco atual não possui textos-base nem materiais reais; cenários sintéticos testam aceitação e recusa. Não substitui validação de legibilidade visual ou fidelidade à prova real.
- As suítes históricas constitucionais verificam identidade exclusiva, progressos, diagnóstico, exercício, simulado, banco, revisão e backup local simulado. Os testes antigos PT e C03 não fazem parte da suíte constitucional ativa.

## 5. Preparação para questões reais
Testes antigos exigiam total de 620 no banco e origem real vazia, ou número fixo de módulos JS. Alterados para computar quantitativo autoral a partir da matriz, conferir unicidade global, validar conteúdos autorais separadamente e testar filtros reais com o conjunto realmente publicado; mantidos testes de regressão pedagógica. O filtro de origem é exercitado em cópia do estado porque uma sessão ativa bloqueia alteração de filtros por desenho. Teste adicional em cópia descartável com 23 itens real-sintéticos e cinco opções em cada confirma 154/154 testes sem mudar os arquivos de produção. Nenhum desses itens foi incluído no repositório, no pacote ou contabilizado como questão de concurso. A classificação metadados de banca/prova e fidelidade ao gabarito oficial serão conferidas quando houver questões reais efetivas, não nesta entrega.

## 6. Triagem editorial para E02
41 das 465 questões não C/E (8,8%) possuem resposta correta com mais de 1,5 vez o número de caracteres do maior distrator. O CSV de triagem indica os IDs e razões: é um critério objetivo de priorização, não um diagnóstico de erro. Revisar paralelismo, plausibilidade, enunciados negativos e casos de respostas longas juridicamente necessárias. Não alterar automaticamente gabarito nem encurtar fundamento. O próximo lote deve conferir distratores e explicações, bem como regressões funcionalmente relevantes. Em E03, verificar mérito das aulas, diagnósticos, questões e fundamento em fontes oficiais atualizadas, especialmente Constituição do RN e alterações normativas citadas na D06. E04 inclui teste de navegador desktop/mobile e backup/Drive controlado. Drive real segue desativado com Client ID vazio; nenhuma conta real foi usada.

## 7. Instalação
O ZIP E01 contém somente arquivos completos de testes e documentação relativos à raiz do repositório. Extraia, adicione/substitua mantendo caminhos e faça commit manual em nova-arquitetura. Não exclua arquivos anteriores. Execute na raiz com Node.js 22+:
```sh
node --test tests/const-phase-*.test.mjs
```
Resultado esperado: 154 aprovados. O inventário CSV tem as contagens por módulo, dificuldades e formatos; o CSV de triagem lista os 41 candidatos a revisão. Manifesto E01 identifica o HEAD-base e SHA-256 dos arquivos do ZIP (exceto ele próprio). Manifestos anteriores são históricos. Não houve alteração de appId, chaves de armazenamento, backup, tema, Drive ou validadores do aplicativo.

**Estado:** E01 concluída tecnicamente; homologação definitiva e mérito jurídico ainda pendentes. Próxima entrega E02.
