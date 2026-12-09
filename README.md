https://profeniclas-lab.github.io/dir-constitucional/

## Google Drive — OAuth compartilhado

A credencial OAuth Web pública já utilizada em Dir-Adm, PT-ESTUDO, INFO-ESTUDO e MAT-RACLOG-ESTUDO é reutilizada; não é necessário criar credencial ou projeto. A origem autorizada é https://profeniclas-lab.github.io (sem caminho).

- Identidade: dir-constitucional.
- Pasta: DIR-CONSTITUCIONAL.
- Arquivo: DIR-CONSTITUCIONAL-progresso.json.
- Chave local: dirConstitucional.v1.state.
- Formato de backup: dir-constitucional-progress-backup.
- Escopo: drive.file. Apenas envio/restauração por botão. Validação de identidade, confirmação, cópia anterior e verificação de conflito.
- Desconectar descarta o token da sessão; não revoga a autorização compartilhada.
- Instalação: envie apenas os arquivos do pacote para a branch nova-arquitetura do dir-constitucional, preservando as pastas. Não altere as questões, aulas ou diagnósticos.
- Após publicação, abra a página Configurações, conecte sua conta, salve um progresso e confirme o arquivo. Teste restauração em outro perfil de navegador com backup local prévio. O login real ainda não foi homologado.
- Testes: node tests/const-drive-oauth.test.mjs (API e OAuth simulados); node --test tests/const-phase-b.test.mjs (identidade, persistência, integrações e renderização).

A separação lógica impede uso de arquivos de outro aplicativo pelo motor, mas o Client ID compartilhado não constitui isolamento OAuth entre aplicativos. Nunca publique tokens nem segredos.
