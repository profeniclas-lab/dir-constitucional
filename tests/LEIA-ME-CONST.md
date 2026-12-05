# Testes ativos do DIR-CONSTITUCIONAL
Na Fase C execute, a partir da raiz:
```sh
node --test tests/const-phase-b.test.mjs tests/const-phase-c.test.mjs
```
A suíte B mantém as verificações de identidade, storage, backups, tema e Drive;
somente a expectativa de catálogo vazio foi atualizada para 23 módulos planejados
e nenhum publicado. A suíte C valida a matriz curricular e sua separação do
motor pedagógico. Os arquivos pt-*.test.mjs e c03-*.test.mjs são referências
históricas do PT-ESTUDO, preservadas sem alteração. Não execute a suíte antiga
por glob para homologar o catálogo constitucional. As fases seguintes
acrescentarão suítes de conteúdo e CI. Nenhum workflow foi adicionado nesta fase.
