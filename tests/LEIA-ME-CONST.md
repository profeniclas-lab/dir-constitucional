# Testes ativos do DIR-CONSTITUCIONAL
Na Fase D — Lote 3 execute a partir da raiz:
```sh
node --test tests/const-phase-*.test.mjs
```
As suítes B/C/D01 preservam as verificações de isolamento, matriz e fluxos, com expectativas acumuladas de 12 módulos ativos. D02 continua verificando o lote anterior; D03 acrescenta cobertura do lote 03, atualizações normativas e sorteio para módulos com menos de seis subtópicos. As suítes históricas PT-* e C03-* permanecem como referência, não como CI constitucional.
