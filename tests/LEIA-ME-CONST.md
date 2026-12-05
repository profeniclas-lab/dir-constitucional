# Testes ativos do DIR-CONSTITUCIONAL
Na Fase E03, a suíte adicional verifica seis pontos de mérito e detecta alteração dos contratos históricos dos itens autorais. Uma futura revisão de gabarito exige registro explícito e revisão deliberada da assinatura correspondente.
Na Fase E02 execute a partir da raiz (Node.js 22 ou superior):
```sh
node --test tests/const-phase-*.test.mjs
```
As suítes B/C/D01–D06 preservam isolamento, matriz, fluxos e distribuição da produção autoral. A auditoria E01 verifica o banco completo e aceita questões reais adicionais sem alterar as metas da Opção A. A suíte E02 cobre a triagem editorial, trajetória integrada, retomada, cálculo de aproveitamento, revisão sem duplicação, simulados gerais e XP. Os testes históricos PT-* e C03-* ficam preservados como referência, não como CI constitucional.
Para inspeção de contagens, erros e avisos estruturais, na raiz:
```sh
node --input-type=module -e "import {auditData} from './tests/const-audit-data.mjs'; const r=auditData(); console.log(JSON.stringify(r,null,2)); if(r.errors.length) process.exitCode=1"
```
A auditoria não faz leitura/escrita de progresso, autenticação Drive nem alteração de gabaritos. Sucesso técnico não substitui auditoria de mérito jurídico e homologação visual.
