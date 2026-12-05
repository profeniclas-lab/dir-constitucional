# DIR-CONSTITUCIONAL — Fase C: estrutura curricular

**Data:** 05/12/2026. **Branch:** `nova-arquitetura`. **Commit-base:** `67ddea1edfc08ce7adb2fdbd5c5bafb483b3ff92`.

## 1. Resultado e escopo

- A Fase B foi identificada no repositório: todos os hashes do manifesto B coincidiram com o clone do commit-base. Os 35 testes originais passaram antes da edição.
- 23 módulos planejados, 155 subtópicos, 0 módulos disponíveis, 0 aulas, 0 diagnósticos e 0 questões publicados. Os 22 módulos gerais têm 148 subtópicos; os 7 do módulo regional são condicionais ao edital.
- Meta inicial: 155 aulas, 155 cartões de diagnóstico e 620 questões autorais (incluindo módulo condicional); sem este módulo, 148 aulas, 148 cartões, 592 questões. Não representam itens já produzidos.
- Área única CONST; IDs estáveis CONST-XX, CONST-XX-YYY; questões autorais Q-CONST-XX-YYY-NN e reais Q-REAL-CONST-... .
- Nenhuma alteração de identidade, persistência, Google Drive, tema, esquema de progresso, regras de aproveitamento ou motor. O conteúdo original permanece preservado e inativo. Sem commit/push ou alteração no PT-ESTUDO.

## 2. Matriz de módulos

| ID | Módulo | Prioridade | Subtópicos | Meta autoral | Pré-requisitos |
|---|---|---|---:|---:|---|
| CONST-01 | Teoria da Constituição e classificações | alta | 6 | 24 | — |
| CONST-02 | Poder constituinte e emendas constitucionais | alta | 6 | 24 | CONST-01 |
| CONST-03 | Princípios fundamentais | alta | 6 | 24 | CONST-01 |
| CONST-04 | Direitos e deveres individuais e coletivos | alta | 9 | 36 | CONST-03 |
| CONST-05 | Remédios constitucionais | alta | 7 | 28 | CONST-04 |
| CONST-06 | Direitos sociais | alta | 6 | 24 | CONST-04 |
| CONST-07 | Nacionalidade | média | 6 | 24 | CONST-04 |
| CONST-08 | Direitos políticos | média | 6 | 24 | CONST-03, CONST-07 |
| CONST-09 | Partidos políticos | baixa | 5 | 20 | CONST-08 |
| CONST-10 | Organização federativa e competências | alta | 7 | 28 | CONST-03 |
| CONST-11 | União, Estados, DF e Municípios | média | 7 | 28 | CONST-10 |
| CONST-12 | Administração pública na Constituição | alta | 9 | 36 | CONST-03, CONST-10 |
| CONST-13 | Servidores públicos | alta | 7 | 28 | CONST-12 |
| CONST-14 | Poder Legislativo | média | 7 | 28 | CONST-03, CONST-10 |
| CONST-15 | Processo legislativo | média | 7 | 28 | CONST-02, CONST-14 |
| CONST-16 | Fiscalização e Tribunais de Contas | média | 7 | 28 | CONST-12, CONST-14 |
| CONST-17 | Poder Executivo | média | 6 | 24 | CONST-03, CONST-10 |
| CONST-18 | Poder Judiciário | média | 7 | 28 | CONST-03, CONST-10 |
| CONST-19 | Funções essenciais à Justiça | média | 6 | 24 | CONST-18 |
| CONST-20 | Controle de constitucionalidade | média | 7 | 28 | CONST-01, CONST-02, CONST-18 |
| CONST-21 | Defesa do Estado e segurança pública | baixa | 6 | 24 | CONST-03, CONST-10 |
| CONST-22 | Ordem social e econômica | média | 8 | 32 | CONST-06, CONST-16 |
| CONST-23 | Constituição do Rio Grande do Norte | baixa | 7 | 28 | CONST-10, CONST-11, CONST-12, CONST-13, CONST-14, CONST-17, CONST-18 |

O arquivo `docs/FASE_C_MATRIZ_CURRICULAR.csv` contém todos os 155 subtópicos, IDs, objetivos, fundamentos indicativos, prioridades e requisitos.

## 3. Critérios de seleção e fontes

A prioridade é uma decisão pedagógica qualitativa, não frequência estatística de provas. Alta indica núcleo prioritário para concursos de nível médio e administrativos; média amplia a cobertura; baixa indica complementação dependente do edital. A prioridade dos subtópicos inicialmente acompanha a do módulo e pode ser refinada com banco de questões reais. Não implica exclusão de tópicos de prioridade baixa se exigidos em edital.

Amostra consultada na definição:

- UFRN, edital 22/2025, Assistente em Administração: [programa oficial Comperve](https://comperve.ufrn.br/conteudo/concursos/ufrn_2025_22_23/documentos/programas_estudo/edital22-2025/PROGRAMA-V-B-C%C3%B3digo_101_%24%23_Assistente_em_Administra%C3%A7%C3%A3o.pdf#page=1) — art. 37, princípios constitucionais.
- Câmara de Parnamirim, 2019, Agente Administrativo: [edital retificado Comperve](https://comperve.ufrn.br/conteudo/concursos/camara_parnamirim_201901/documentos/edital_retificado_20190614.pdf#page=21) — art. 37, caput.
- Prefeitura de Tibau/RN, 2026: [edital oficial](https://tibau.rn.gov.br/wp-content/uploads/2026/04/EDITAL-DO-CONCURSO-PUBLICO-DA-PREFEITURA-DE-TIBAU_RN-%E2%80%93-No-01_2026.pdf#page=33) — teoria, classificações, poder constituinte, eficácia e interpretação constitucional.
- Concurso unificado RN 2026 (DETRAN/CEASA/IPERN): [edital estadual](https://www.transparencia.rn.gov.br/docs/concursos/2026/EDITAL%20DE%20ABERTURA%20-%20processo%20sei%2002910001.001901-2026-91%20-%20CONCURSO%20P%C3%9ABLICO%20UNIFICADO%20N%C2%BA%200012026%20-%20DETRAN%20-%20CEASA%20-%20IPERN.pdf) — referência complementar de escopo, com cargos e programas distintos.
- CREF, 2022, Auxiliar Administrativo: [retificação Comperve](https://comperve.ufrn.br/conteudo/concursos/cref_2022/documentos/retificacao01_20220201.pdf#page=1) — direitos constitucionais e administração pública, contribuições e fiscalização.
- Base normativa: [CF/1988 compilada, Planalto](https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm) e [legislação estadual, Assembleia Legislativa do RN](https://www.al.rn.leg.br/legislacao/legislacao-estadual).
 
A amostra não é levantamento exaustivo de editais; não foram atribuídas frequências nem cobertura garantida para todo concurso (inclusive IFRN, UERN, TJ, MP ou Defensoria). Referências de artigos são guias para a redação posterior; cada aula e questão deverá verificar redação vigente, emendas, ADCT e jurisprudência pertinente, registrando fonte e data. Não foi realizada auditoria jurídica de aulas nesta fase, pois não foram criadas.

### Fronteiras entre módulos

- 01: teoria e interpretação; 02: reforma constitucional; 15: procedimento das demais espécies legislativas (emenda pode ser revisada sem duplicar seu conteúdo principal).
- 04: direitos fundamentais e garantias gerais; 05: remédios e cabimento. Ações de controle concentrado ficam no 20.
- 10: repartição de competências; 11: organização dos entes e intervenção. A repartição reaparece em casos sem duplicar questões.
- 12: regras gerais de administração pública constitucional, concurso, ingresso, acumulação; 13: regime, estabilidade, perda de cargo e previdência específica dos servidores. Licitação/improbidade ficam no recorte constitucional, sem reproduzir cursos de legislação infraconstitucional.
- 16: fiscalização, orçamento e controles; 22: ordem econômica, social e contribuições relacionadas à seguridade.
- 23: somente quando o edital exigir Constituição do RN; manter planejado até decisão de produção. Não substituir a CF por regras estaduais.

## 4. Contratos e implementação

- `js/data/modules.js`: catálogo imutável, metadados (id, area, title, priority, objective, prerequisites, status, legalBasis, conditional, subtopics), consultas ativas preservadas, validação de área, IDs, título/objetivo/fundamento, prioridades, status, condição, vínculo, mínimo de 5 subtópicos, pré-requisitos existentes e acíclicos.
- `js/features/modules.js`: cards existentes para módulos em preparação, com prioridade e aviso condicional; nenhum card pendente abre aula. Catálogo ativo continua vazio, sem impacto nas métricas ou seleção de sessões.
- Não foram introduzidos dados fictícios, questão de teste no banco, aula parcial ou mudança de fluxo. Os pré-requisitos são orientação de sequência, não bloqueios adicionais na navegação.
- `tests/const-phase-b.test.mjs`: somente expectativa curricular atualizada. `tests/const-phase-c.test.mjs`: sete novos testes. `tests/LEIA-ME-CONST.md`: comandos atualizados.

## 5. Plano de produção da Fase D

Lotes de quatro módulos, em ordem curricular: 01–04; 05–08; 09–12; 13–16; 17–20; 21–22 (23 apenas se aprovado/necessário). A prioridade de estudo não exige seguir rigidamente a ordem de produção.

Cada subtópico: um cartão diagnóstico, aula paginada com fundamento, exemplos inéditos e revisão, quatro questões autorais (1 média C/E e 3 difíceis variando os sete formatos). Cada módulo tem pelo menos cinco subtópicos, portanto a meta inicial contempla pelo menos 20 questões e mais de seis difíceis por módulo. O motor seleciona as médias e seis difíceis na aprendizagem; o banco mantém origem real/autoral e filtros. A publicação depende de validação completa dos vínculos, gabaritos e conteúdo. Questões reais entram depois, sem atribuir falsa origem.

## 6. Validação

- Node: 42/42 testes aprovados (35 regressões B e 7 verificações C).
- A matriz contém 23 IDs únicos, 155 subtópicos únicos, sequência estável, pré-requisitos em ordem topológica, nenhuma dependência circular, duplicação ou vínculo inválido.
- Testes de renderização verificam 23 cards pendentes não clicáveis, prioridade e aviso regional. Banco e simulado vazios não iniciam sessão.
- Testes anteriores de isolamento, tema, restauração, backup, Drive simulado e grafo ativo permanecem aprovados.
- Sem homologação visual em navegador real nem conexão ao Drive real. Drive segue desativado e sem Client ID até a configuração exclusiva. A produção e homologação pedagógica ficam para fases D/E.

## 7. Instalação manual

1. Na branch `nova-arquitetura` de dir-constitucional, confira se o commit-base ou equivalente da Fase B permanece.
2. Extraia o ZIP incremental. Preserve todos os caminhos relativos; substitua/adicione os arquivos correspondentes nas pastas existentes. Não apague arquivos legados nem envie o ZIP inteiro como arquivo do aplicativo.
3. Consulte o manifesto do pacote, efetue o commit manual no GitHub e aguarde a atualização do Pages.
4. Abra Módulos: devem constar 23 planejados, 0 disponíveis e 23 em preparação; CONST-23 deve indicar condição do edital. Banco, diagnóstico, simulados e estatísticas não devem receber conteúdo planejado.
5. Opcional: execute `node --test tests/const-phase-b.test.mjs tests/const-phase-c.test.mjs` na raiz do repositório quando houver Node disponível.

**Próxima etapa:** Fase D — Lote 1 (CONST-01 a CONST-04), somente após aplicação deste pacote.
