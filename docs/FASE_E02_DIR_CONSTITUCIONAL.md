# DIR-CONSTITUCIONAL — Fase E02: revisão editorial e regressões funcionais

Data: 05/12/2026. Repositório https://github.com/profeniclas-lab/dir-constitucional, branch nova-arquitetura. HEAD consultado: 69e5efa842d7866483788bd0ddaa3867eccc7b1f (Add files via upload, D06). A E01 ainda não constava no HEAD; foi aplicada localmente a partir do ZIP previamente entregue. Pacote cumulativo E01+E02, compatível também com a instalação da E01. Nenhum commit/push e nenhuma alteração no PT-ESTUDO.

## 1. Resultados editoriais

- 41 das 620 questões autorais revisadas (as 41 sinalizadas na E01); as 579 restantes preservadas integralmente.
- 41 questões com alternativas revisadas, 41 explicações aprimoradas, comentários das corretas atualizados e 10 enunciados reformulados visando clareza e precisão. Distratores de algumas questões foram reconstruídos com comentários coerentes (notadamente CONST-03 e CONST-10).
- 18 arquivos de banco específicos modificados; 23 módulos, 155 aulas, 155 diagnósticos, 310 médias e 310 difíceis mantidos. Nenhuma questão adicionada ou removida; nenhum item real publicado.
- 620 IDs, vínculos, formatos, dificuldade, ordem lógica dos índices, quantidade de alternativas e índices de respostas preservados. As respostas históricas originais continuam computáveis com o mesmo resultado. Sessões antigas passam a exibir as novas redações, mas não precisam ser reiniciadas.
- Antes: 41/465 itens não C/E excediam a razão 1,5 entre o comprimento da correta e o maior distrator (8,8%). Depois: 0/465. É apenas um indicador editorial, não prova ausência de pistas semânticas ou validação jurídica.
- Fundamentos jurídicos existentes preservados. A revisão não constitui nova verificação de vigência, nem confirma todos os gabaritos. A E03 deve efetuar esta tarefa e registrar alterações justificadas, se necessárias.

| Módulo | Questões revisadas |
|---|---:|
| CONST-02 | 2 |
| CONST-03 | 2 |
| CONST-04 | 4 |
| CONST-05 | 3 |
| CONST-06 | 1 |
| CONST-07 | 3 |
| CONST-09 | 1 |
| CONST-10 | 3 |
| CONST-11 | 1 |
| CONST-12 | 1 |
| CONST-13 | 2 |
| CONST-15 | 2 |
| CONST-16 | 2 |
| CONST-18 | 2 |
| CONST-19 | 2 |
| CONST-20 | 2 |
| CONST-22 | 4 |
| CONST-23 | 4 |
| Total | 41 |

## 2. Exemplo de melhoria (Q-CONST-03-004-04)

Antes, a alternativa correta (redução das desigualdades sociais e regionais) concorria com asilo político, não intervenção e pluralismo político. As alternativas misturavam categorias e a correta destacava-se pelo comprimento.

Depois, o enunciado enfatiza o critério de redução das disparidades regionais de acesso a serviços. Os quatro itens passam a representar objetivos do art. 3º: sociedade livre, justa e solidária; redução de desigualdades; desenvolvimento nacional; bem de todos sem discriminação. A explicação distingue o objetivo específico de possíveis efeitos mais amplos do programa. Índice correto mantido em B (antes de embaralhar). O log JSON contém as redações completas anterior/posterior das 41 questões e seus respectivos gabaritos.

## 3. Regressões funcionais

| Cenário | Resultado |
|---|---|
| Base remota D06 | 149/149 |
| Aplicação da E01 e validação do contrato de dados | 154/154 (validação herdada) |
| E02: sete novos testes e suíte integral | 161/161 |
| Cópia descartável com 23 questões real-sintéticas adicionais | 161/161 |
| Trajetória integrada: diagnóstico, aulas, exercícios e banco | Aprovada |
| Pesos 20/30/30/20; nota parcial; 75 pontos | Aprovada |
| Aproveitamento do banco separado de cobertura e de exercício | Aprovada |
| Retomada do banco com ordem e resposta persistidas | Aprovada |
| Autoavaliação obrigatória; filtro não respondidas | Aprovada |
| Revisão sem duplicar tentativa, fila ou erro | Aprovada |
| 50 simulados gerais de 20 itens distribuídos em 20 módulos distintos | Aprovada |
| Retomada de simulado; 19/20 = 95; correção somente após finalizar | Aprovada |
| XP da jornada independente da nota; sem duplicação do evento | Aprovada |
| Tema/backup/identidade em testes existentes com memória simulada | Aprovada |

Os testes usam estado artificial isolado e persistência simulada (serialização/normalização), e não escrevem em dados reais do estudante. A execução não prova comportamento de todos os cliques no navegador, responsividade ou OAuth real; ficam para E04. O Drive segue desativado, sem Client ID configurado.

## 4. Escopo, instalação e preservação

O ZIP contém exclusivamente arquivos completos adicionados/substituídos em relação ao HEAD D06; também instala por cima da E01. Inclui os testes e inventários da E01, 18 bancos revisados, sete novos testes num único arquivo, log editorial e relatório. Os manifestos anteriores são históricos; o E02 lista hashes das versões atuais, exceto o próprio manifesto. O inventário de triagem E01 representa o estado histórico anterior à revisão. Nenhum arquivo de motor, interface, CSS, configuração, armazenamento, validadores, aulas ou diagnósticos foi alterado. Nenhuma migração é necessária.

1. Extraia o ZIP, mantenha as pastas desde a raiz do repositório e adicione/substitua os arquivos correspondentes na branch nova-arquitetura.
2. Faça o commit manual no GitHub. Não envie o ZIP como arquivo único.
3. Opcionalmente, com Node.js 22+, execute na raiz: `node --test tests/const-phase-*.test.mjs`.
4. Esperado: 161 testes aprovados; 620 autorais, 23 módulos disponíveis, 155 aulas e 155 flashcards diagnósticos.

## 5. Próximas etapas

E03 — auditoria jurídica de mérito: validar os fundamentos, legislação atual, jurisprudência, lições, diagnósticos, gabaritos e alternativas; casos ambíguos ou desatualizados exigem correção documentada. Se houver correção fundamentada de gabarito, revisar também a expectativa histórica do teste E02 e decidir como tratar a pontuação anterior, sem reindexar silenciosamente respostas. E04 — homologação definitiva visual e funcional, persistência em navegador, backups, Drive controlado e CI. Posteriormente: questões reais.

**Estado:** E02 concluída quanto à revisão editorial dirigida pela triagem E01 e às regressões automatizadas. Não é homologação definitiva do mérito jurídico das 620 questões.
