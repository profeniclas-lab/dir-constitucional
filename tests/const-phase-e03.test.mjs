import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {QUESTIONS} from '../js/data/questions.js';
import {LESSONS} from '../js/data/lessons.js';
import {DIAGNOSTICS} from '../js/data/diagnostics.js';
import {authorQuestions,auditData} from './const-audit-data.mjs';
const questions=new Map(QUESTIONS.map(q=>[q.id,q]));
const lesson=id=>LESSONS[id].explanation;
const q=id=>questions.get('Q-'+id);
const diag=id=>DIAGNOSTICS[id.slice(0,8)].find(x=>x.subtopicId===id).back;
test('E03: os 620 itens da E02 conservam enunciado, alternativas, ordem, resposta e metadados de sessão',()=>{
 const snapshot=JSON.parse(readFileSync(new URL('../docs/FASE_E03_CONTRATOS.json',import.meta.url))).questoes;
 const authors=authorQuestions(QUESTIONS);
 assert.equal(snapshot.length,620);
 assert.equal(authors.length,620);
 for(const {id,sha256} of snapshot){
  const item=questions.get(id);
  assert.ok(item,id);
  const data=Object.fromEntries(['id','moduleId','subtopicId','stem','options','answer','type','difficulty'].map(k=>[k,item[k]]));
  assert.equal(createHash('sha256').update(JSON.stringify(data)).digest('hex'),sha256,id);
 }
});
test('E03: júri e tratados de direitos humanos distinguem literalidade e jurisprudência',()=>{
 assert.match(lesson('CONST-04-007'),/Tema 1068/);
 assert.match(q('CONST-04-007-03').explanation,/execução da pena após condenação pelo júri/);
 assert.match(lesson('CONST-04-009'),/acima da legislação ordinária e abaixo da Constituição/);
 assert.match(diag('CONST-04-009'),/supralegal/);
 assert.match(q('CONST-04-009-03').legalBasis,/466\.343/);
});
test('E03: remédios constitucionais têm referência legal e jurisprudencial precisa',()=>{
 assert.match(lesson('CONST-05-003'),/Súmulas 629 e 630/);
 assert.match(q('CONST-05-003-03').legalBasis,/Súmulas 629 e 630/);
 assert.match(lesson('CONST-05-005'),/parágrafo único, I–III/);
 assert.match(q('CONST-05-005-04').explanation,/parágrafo único, I \(pedido de acesso\)/);
});
test('E03: controle externo municipal atualizado em consonância com módulo de fiscalização',()=>{
 assert.match(lesson('CONST-11-003'),/EC 139\/2026/);
 assert.match(lesson('CONST-11-003'),/extinção e instalação/);
 assert.match(lesson('CONST-16-003'),/EC 139\/2026/);
 assert.match(q('CONST-11-003-03').legalBasis,/EC 139\/2026/);
});
test('E03: chefia do MPDFT não é nomeação pelo Governador do DF',()=>{
 assert.match(lesson('CONST-19-002'),/Presidente da República, não pelo Governador do DF/);
 assert.match(diag('CONST-19-002'),/Presidente da República/);
 assert.match(q('CONST-19-002-01').legalBasis,/LC 75\/1993, art\. 156/);
});
test('E03: integridade dos conteúdos após complementações',()=>{
 const result=auditData();
 assert.deepEqual(result.errors,[]);
 assert.equal(result.totals.modules,23);
 assert.equal(result.totals.lessons,155);
 assert.equal(result.totals.diagnostics,155);
 assert.equal(result.totals.authors,620);
});
