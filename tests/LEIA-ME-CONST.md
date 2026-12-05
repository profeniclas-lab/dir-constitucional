# Testes ativos do DIR-CONSTITUCIONAL
Na Fase D — Lote 05 execute a partir da raiz:
```sh
node --test tests/const-phase-*.test.mjs
```
As suítes B/C/D01 preservam isolamento, matriz e fluxos, com expectativas acumuladas de 20 módulos ativos. D02, D03 e D04 continuam verificando os lotes anteriores. D05 cobre a produção de CONST-17 a CONST-20, atualizações normativas, amostragem sem repetição, filtro de origem e retomada. As suítes históricas PT-* e C03-* permanecem como referência, não como CI constitucional.
