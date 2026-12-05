# DIR-CONSTITUCIONAL — Fase B: isolamento de identidade
Data: 05/12/2026
Branch: nova-arquitetura
Commit base: c3acacc921668d7dbeb887da457aa85ab5327721

## Resultado
Implementação incremental local, sem commit ou push. O motor e a interface foram preservados. Nesta fase NÃO há produção curricular: o catálogo ativo está vazio deliberadamente; as estruturas de módulo e os arquivos originais de Português/Administração permanecem no repositório, porém não estão no grafo de imports ativo. Não usar os antigos pontos de entrada diretamente. Não houve remoção de arquivos.

| Identidade | Valor |
|---|---|
| App ID | dir-constitucional |
| Nome | DIR-CONSTITUCIONAL |
| Disciplina/área | Direito Constitucional / CONST |
| Estado local | dirConstitucional.v1.state |
| Recuperação | dirConstitucional.v1.state.preRestoreRecovery |
| Tema | dirConstitucional.ui.theme |
| Formato JSON | dir-constitucional-progress-backup |
| Schema | 3 |
| Pasta Drive | DIR-CONSTITUCIONAL |
| Arquivo Drive | DIR-CONSTITUCIONAL-progresso.json |

A configuração compartilhada fica em js/config/identity.js (o script mínimo de tema antes da pintura no index.html repete apenas a chave própria, conferida em teste). Exports anteriores foram mantidos. O motor não lê, migra, limpa ou escreve chaves de outras disciplinas. Estado, recuperação, reset, backup, restauração, resumo de atividades e controles de conflito verificam identidade. IDs de módulos seguem CONST-XX, subtópicos CONST-XX-YYY, questões Q-CONST-XX-... e reais Q-REAL-CONST-XX-...; IDs válidos sintaticamente podem ser usados em fixtures sem publicar conteúdo. A existência de IDs no catálogo será homologada na fase curricular. O validador não vasculha textos explicativos como IDs.

Arquivos da disciplina original em js/data/portugues/, content/, arquivos administrativos e testes antigos permanecem intocados como histórico. Os agregadores ativos estão vazios e o registro de textos-base não importa a disciplina anterior. Módulos, Dashboard e demais telas mantêm o layout; o conteúdo aparecerá na Fase C/D.
 
## Google Drive
A conexão direta está intencionalmente DESATIVADA (enabled: false e clientId vazio) em js/config/google-drive-oauth.js. Os botões ficam visíveis mas inativos; exportação/importação JSON manual continua disponível. Não copie Client ID do PT-ESTUDO. Em etapa posterior, usar Client ID OAuth público dedicado, sem client secret, confirmar origem, e só ativar depois de homologar. Nenhuma autenticação nem chamada ao Drive real foi realizada nesta fase. A seleção remota futura usa nome exclusivo, MIME, relação parental e verificação de appProperties.appId. Colisão, ausência de marcador, arquivo de outro app, alteração de versão e backup incompatível são bloqueados. A pesquisa exata detecta colisões mesmo sem marcador; conteúdo remoto só é lido após verificação. O escopo original drive.file permanece. O fluxo autenticado real ainda não está homologado.

## Validação
- Comando oficial desta fase: node --test tests/const-phase-b.test.mjs (Node 24.22.3).
- 35/35 testes aprovados, zero falhas.
- Simulação estrita de armazenamento com sentinelas de PT, INFO, ADM, MAT: qualquer acesso fora das três chaves reservadas falha. Carregamento, salvamento, recarga, conflitos, exportação, restauração, recuperação, reinício e tema testados.
- Envelopes adulterados, IDs aninhados, real sem prefixo, JSON inválido, identidade estrangeira, excesso de profundidade, incompatibilidade de recuperação: rejeitados e preservados.
- Drive desativado: controles simulados, zero requisições; validação de envelope, marcador, nome, pasta, ambiguidade e colisão em testes puros.
- 74 módulos JS no grafo ativo (inclui script de tema), zero dependências legadas ou ausentes. Renderização das telas de estudo com DOM simulado sem exceções.
- Manutenção integrada: quatro suítes aprovadas e uma pendente por ausência de conteúdo. A parte pedagógica completa deve ser repetida nas fases C/D/E. Os testes específicos antigos de PT ficam preservados como histórico e não constituem suíte de aceitação desta fase; executar apenas o arquivo const-phase-b.test.mjs.
- Navegador Chromium local ainda indisponível (binário ausente), portanto não houve homologação visual real, validação OAuth real, concorrência real entre abas nem publicação. Não confundir DOM simulado com teste de navegador.

## Instalação manual (GitHub)
1. Confirme que o destino é profeniclas-lab/dir-constitucional e a branch nova-arquitetura. Não use PT-ESTUDO.
2. Extraia o ZIP incremental; faça upload dos arquivos completos respeitando caminhos internos (index.html na raiz, js/ em sua pasta, docs/ e tests/ em suas pastas). Não envie o próprio ZIP como arquivo de aplicação. O manifesto em docs/FASE_B_MANIFESTO.json lista os caminhos novos/substituídos.
3. Confirme o commit manualmente no GitHub. Nenhum arquivo antigo precisa ser removido, e nenhum backup pessoal deve ser enviado ao repositório.
4. Abra o aplicativo publicado do DIR-CONSTITUCIONAL. Confira cabeçalho, Módulos em preparação, modo escuro e Configurações. Não permita autorização Drive nesta fase. Verifique que PT-ESTUDO continua inalterado.
5. Opcional: executar a suíte de testes da fase via Node (comando acima) em cópia local; no navegador, a área de Configurações contém diagnósticos técnicos sem escrita no progresso real.

## Próximo passo
Fase C: matriz curricular de Direito Constitucional, com IDs estáveis, módulos planejados, subtópicos, pré-requisitos e prioridades. Fase D: conteúdo completo por lotes. Fase E: homologação abrangente.
