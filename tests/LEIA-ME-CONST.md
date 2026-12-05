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

## E04 — homologação de navegador em perfil descartável
A suíte Node possui quatro testes E04 adicionais (auditoria do Dashboard,
recuperação sem/com cópia e Drive desativado). Execute todos os testes
constitucionais com o comando acima. O workflow `.github/workflows/const-ci.yml`
executa duas tarefas: contratos Node e navegador Chromium, sem credenciais.

Para executar localmente, se houver Python 3.12 e acesso à instalação de
dependências (não é necessário para usar o aplicativo):

```sh
python -m pip install playwright==1.51.1
python -m playwright install chromium
python tests/const-browser-e04.py
```

O script usa somente servidor HTTP em 127.0.0.1, contexto novo, dados artificiais
e pasta temporária. Não aponta para GitHub Pages, não autentica no Google
Drive, não usa o progresso pessoal e não publica nada. No GitHub, consulte
Actions → DIR-CONSTITUCIONAL - homologacao após o commit do ZIP.
Os testes de navegador foram escritos e a sintaxe foi validada, mas a execução
integral continua pendente de um ambiente com Chromium instalado.
