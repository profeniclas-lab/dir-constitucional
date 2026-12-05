import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { CONST_REAL_LOTE_04 as lote } from '../js/data/constitucional/questoes-reais-lote-04.js';
import { CONST_REAL_LOTE_02 as anterior } from '../js/data/constitucional/questoes-reais-lote-02.js';
import { CONST_REAL_LOTE_01_UFT as primeiro } from '../js/data/constitucional/questoes-reais-lote-01-uft.js';
import { MODULES } from '../js/data/modules.js';
import { auditData,isReal,authorQuestions } from './const-audit-data.mjs';
import { createInitialState } from '../js/core/state.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { exercisePool } from '../js/features/exercises.js';
import { startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion } from '../js/features/banco-questoes.js';
import { beginReview,answerReview,assessReview,renderReviewQuestion } from '../js/features/review-errors.js';
import { CONST_REAL_LOTE_03 as terceiro } from '../js/data/constitucional/questoes-reais-lote-03.js';
const expected={CRT:{26:'A',27:'C',31:'E',32:'A',33:'C',34:'E',35:'B'},IFC:{16:'C',23:'B',25:'B',26:'B',30:'D',31:'E',36:'B',37:'A',40:'E',45:'C',55:'E'},UFSC:{26:'A',34:'A',36:'C',37:'A',46:'E'}};
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
test('F04: 23 questões cumulativas, gabarito e contrato de conteúdo',()=>{
 assert.deepEqual(auditData().errors,[]);
 assert.equal(lote.length,23);assert.equal(anterior.length,26);assert.equal(primeiro.length,12);
 assert.equal(authorQuestions(QUESTIONS).length,620);
 assert.ok([...anterior,...primeiro,...terceiro].every(q=>QUESTIONS.includes(q)));
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 for(const q of lote){
  const origem=q.fonte.identificacao.split('-')[0],letra=expected[origem][q.numeroQuestao];
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q));
  assert.equal(q.options.length,5);
  assert.equal(q.answer,letra.charCodeAt(0)-65);
  assert.ok(q.revisao.resolucaoIndependente.startsWith(letra));
  assert.equal(q.revisao.gabaritoOficial,letra);
  assert.equal(q.fonte.gabaritoPDFConferido,true);assert.equal(q.fonte.documentosPDFConferidos,false);
  assert.equal(q.optionComments.length,q.options.length);
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
 }
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
 for(const suffix of ['CRT2026-028','IFC2026-011','UFSC2026-048']) assert.ok(!lote.some(q=>q.id.endsWith(suffix)));
});
test('F04: filtro real e correção de alternativas permutadas',()=>{
 const s=createInitialState(),v=node();updateBankFilter(s,'origem','real');assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.ok(lote.every(q=>session.ids.includes(q.id)));
 for(let i=0;i<session.ids.length;i++){
  const q=QUESTIONS.find(x=>x.id===session.ids[i]);assert.ok(isReal(q));
  assert.deepEqual([...session.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
  renderQuestionBank(v,s);assert.doesNotMatch(v.innerHTML,/Observação técnica sobre o gabarito/);
  assert.ok(answerBankQuestion(s,q.id,q.answer));renderQuestionBank(v,s);
  if(lote.includes(q))assert.match(v.innerHTML,/Gabarito (oficial definitivo|preliminar) conferido/);
  assert.ok(assessBankQuestion(s,q.id,'seguro'));
  if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(validateStateForSaving(s));
});
test('F04: revisão de item CRT de cinco opções registra erro',()=>{
 const s=createInitialState(),v=node(),q=lote.find(x=>x.id.endsWith("CRT2026-032"));
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,(q.answer+1)%5));
 renderReviewQuestion(v,s,'erros',q.id);assert.match(v.innerHTML,/Gabarito oficial definitivo conferido/);
 assert.ok(assessReview(s,q.id,'desconhecimento'));assert.ok(s.progress.errors.some(e=>e.questionId===q.id));assert.ok(validateStateForSaving(s));
});
