# DIR-CONSTITUCIONAL — Fase E04
**Homologação funcional, visual e preparação de CI — 05/12/2026**

## Base de trabalho

- Repositório: https://github.com/profeniclas-lab/dir-constitucional
- Branch: `nova-arquitetura`; HEAD confirmado por consulta Git e clone: `bcc44fbeb4986ff714151b12d4fd7bb5a447e01b` (Add files via upload).
- E03 presente nessa branch; 167 testes constitucionais passaram antes da E04.
- Nenhum commit, push ou modificação do PT-ESTUDO ou de outros repositórios.
- Pacote incremental: apenas arquivos completos novos/substituídos em relação ao HEAD acima.

## 1. Inspeção da aplicação publicada

A versão GitHub Pages abriu em navegador de teste em desktop, largura de viewport 1363 px. Foram percorridas as onze rotas principais: Dashboard, Módulos, Banco de Questões, Flashcards, Revisão, Meus Erros, Simulados, Minha Jornada, Estatísticas, Configurações e Sobre. As páginas exibiram os títulos e controles esperados; nenhuma das dez telas medidas apresentou rolagem horizontal no documento ou no elemento main. A visualização de Configurações mostrou a identidade roxa do DIR-CONSTITUCIONAL e controles de backup e Drive. Registros de console observados eram de extensão do navegador, não da aplicação.

Não foram respondidas questões, restaurados, reiniciados ou transferidos dados no site publicado. A navegação pode persistir a rota no perfil do navegador de teste. Inspeção e auditorias foram executadas sem uso do progresso pessoal do usuário.

O teste da estrutura de Configurações apresentou 11/12 e a auditoria integrada 25/27 na versão publicada ANTES das correções. Os cinco grupos de integração internos mostravam 5 aprovados, 0 falhas e 0 pendências. Foram identificadas duas causas de falso negativo:

1. **Recuperação local:** os botões só eram renderizados quando havia cópia pendente, mas a auditoria exigia sua presença mesmo numa instalação nova. Agora os dois botões ficam visíveis, desabilitados quando não existe uma cópia válida (inclusive arquivo inválido ou inacessível). O mecanismo de exportação, liberação, validação e armazenamento não foi alterado.
2. **Dashboard:** o teste procurava o botão Configurações no conteúdo do painel, enquanto a navegação está na barra lateral global. A verificação agora considera o seletor preciso na barra lateral, inclusive quando o Dashboard é renderizado em elemento destacado para auditoria. Não foi inserido botão duplicado nem movida a navegação.

As duas correções foram verificadas por testes Node de regressão. A confirmação dos totais 12/12 e 27/27 no navegador atualizado permanece condicionada à instalação e ao teste E04.

## 2. Validação do conteúdo e do motor

| Indicador | Resultado |
|---|---:|
| Módulos | 23 |
| Subtópicos | 155 |
| Aulas | 155 |
| Flashcards diagnósticos | 155 |
| Questões autorais | 620 |
| Questões reais | 0 |
| Falhas de integridade no corpus | 0 |
| Testes herdados B–E03 | 167/167 |
| Novos testes E04 | 4/4 |
| Total | 171/171 |

A suíte foi efetivamente executada com Node v24.22.3. Os testes anteriores preservam contratos de dados, gabaritos, diagnósticos, seleção de exercícios, autoavaliação, prova/simulado, revisão, isolamento de identidade, backups, recuperação, reinício e conflitos de abas em armazenamento simulado. Nenhum conteúdo pedagógico, índice de resposta, chave de armazenamento, configuração OAuth ou esquema de progresso foi alterado nesta etapa.

A E03 continua sujeita às ressalvas jurídicas já documentadas (auditoria dirigida, não certificação individual exaustiva de todas as alternativas; edição estadual mais recente não confirmada).

## 3. Teste de navegador incluído na entrega

Arquivo `tests/const-browser-e04.py`. O teste usa servidor HTTP local em loopback, novo contexto Chromium (perfil descartável), dados sintéticos e arquivos temporários. Bloqueia requisições externas. Está preparado para:
- percorrer 11 páginas nas larguras 1280, 768 e 390 px, em ambos os temas (66 combinações), e testar a preferência visual após recarregar;
- executar diagnóstico, aula, exercício, autoavaliação e retomada;
- testar filtros de origem e não respondidas, banco, erros, revisão e flashcards;
- finalizar um simulado de 20 questões;
- executar as auditorias da interface e verificar que não escrevem no progresso;
- baixar, validar e restaurar JSON, rejeitar backup externo, cancelar a restauração, verificar a cópia de recuperação;
- cancelar e confirmar reinício por módulo no perfil sintético, mantendo as chaves sentinelas das outras disciplinas.

A sintaxe Python foi validada, mas **o teste de navegador completo não foi executado**: o Chromium local não está instalado e o download do binário foi bloqueado com HTTP 403. O navegador remoto permitiu a inspeção do site publicado, não a cópia local. Assim, a inspeção desktop é real, e os testes Node são efetivamente aprovados; as interações destrutivas em perfil descartável, responsividade em mobile e modo escuro por navegador ainda precisam da execução do job em CI. Não há alegação de aprovação de um job ainda não executado.

## 4. Google Drive e backups

O painel publicado mostrou pasta DIR-CONSTITUCIONAL, arquivo DIR-CONSTITUCIONAL-progresso.json, escopo drive.file e botões corretamente desativados. Configuração atual: enabled=false e clientId vazio. Os testes unitários de isolamento, validação de backup e proteção da cópia são aprovados. Não foi realizada autenticação, transferência ou teste em dois dispositivos. Para ativação futura será necessário Client ID OAuth público dedicado, configuração das origens autorizadas e homologação com dados descartáveis. Não use credenciais dos demais apps. O backup JSON manual continua disponível.

## 5. GitHub Actions

Foi incluído `.github/workflows/const-ci.yml`, pois a branch não possuía workflow. Contém dois jobs, permissões somente leitura de conteúdo:
- contratos: Node 22, testes const-phase e auditoria global de dados;
- navegador: Python 3.12, Playwright 1.51.1 e Chromium, teste E04 em servidor local.

Dispara em push e pull request nas branches nova-arquitetura/main, e manualmente. Sintaxe YAML analisada localmente; a execução hospedada depende de o usuário publicar o arquivo (não houve commit). Instalações de navegador/dependências são apenas no runner de CI, não no aplicativo do aluno. Os testes antigos PT continuam arquivados mas não são chamados pela CI constitucional.

## 6. Instalação

1. Baixe e descompacte o ZIP E04.
2. Abra a branch nova-arquitetura no repositório DIR-CONSTITUCIONAL.
3. Adicione/substitua APENAS os arquivos do ZIP, conservando os caminhos internos. A pasta oculta .github deve ser incluída explicitamente (se a interface de upload não a mostrar, crie o arquivo pelo editor do GitHub com o caminho .github/workflows/const-ci.yml).
4. Confirme o commit manualmente.
5. Confira Actions → DIR-CONSTITUCIONAL - homologacao. Esperado: contratos verdes; navegador deve ser executado e eventuais falhas analisadas. Confira Configurações → Verificar estrutura e Executar auditoria integrada; após deploy, espera-se 12/12 e 27/27.
6. Preserve seu backup antes de atualizar; não execute restauração ou reinício no perfil principal para testar.

## 7. Estado e próximos trabalhos

E04 entregue com correções dos achados reais da inspeção desktop, regressões, inventário e automação preparada. Homologação integral fica condicionada ao resultado real do job de navegador e à configuração/teste do Drive. A arquitetura pedagógica e os 620 itens autorais estão preservados. Próxima frente após confirmação das verificações: inclusão de questões reais exclusivamente de Direito Constitucional, seguindo o contrato já preparado (classificação, fonte, imagens e textos compartilhados quando aplicáveis, gabarito oficial mesmo em divergência documentada).
