# Testes ativos do DIR-CONSTITUCIONAL
Na Fase D — Lote 1 execute a partir da raiz:
```sh
node --test tests/const-phase-b.test.mjs tests/const-phase-c.test.mjs tests/const-phase-d01.test.mjs
```
As suítes B e C mantêm os testes de isolamento e matriz, com expectativas
atualizadas para 4 módulos publicados. A D01 verifica contratos de dados e
fluxos dos quatro módulos em estado temporário. A suíte histórica PT-* e
C03-* continua preservada como referência, não como CI constitucional.
