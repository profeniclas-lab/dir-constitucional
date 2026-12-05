import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { CONST_REAL_LOTE_03 as lote } from '../js/data/constitucional/questoes-reais-lote-03.js';
import { CONST_REAL_LOTE_02 as anterior } from '../js/data/constitucional/questoes-reais-lote-02.js';
import { CONST_REAL_LOTE_01_UFT as primeiro } from '../js/data/constitucional/questoes-reais-lote-01-uft.js';
import { MODULES } from '../js/data/modules.js';
import { auditData,isReal,authorQuestions } from './const-audit-data.mjs';
import { createInitialState } from '../js/core/state.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { exercisePool } from '../js/features/exercises.js';
import { startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion } from '../js/features/banco-questoes.js';
import { beginReview,answerReview,assessReview,renderReviewQuestion } from '../js/features/review-errors.js';
const expected={CEFET:{11:'C'},UFAM:{17:'C',18:'A',28:'E',29:'A',31:'B',35:'A',37:'B'},CRA:{34:'D'}};
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
test('F03: nove questões cumulativas, gabarito e contrato de conteúdo',()=>{
 assert.deepEqual(auditData().errors,[]);
 assert.equal(lote.length,9);assert.equal(anterior.length,26);assert.equal(primeiro.length,12);
 assert.equal(authorQuestions(QUESTIONS).length,620);
 assert.ok([...anterior,...primeiro].every(q=>QUESTIONS.includes(q)));
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 for(const q of lote){
  const origem=q.fonte.identificacao.split('-')[0],letra=expected[origem][q.numeroQuestao];
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q));
  assert.equal(q.options.length,origem==='CRA'?4:5);
  assert.equal(q.answer,letra.charCodeAt(0)-65);
  assert.equal(q.revisao.resolucaoIndependente,letra);
  assert.equal(q.revisao.gabaritoOficial,origem==='CRA'?null:letra);
  assert.equal(q.fonte.gabaritoPDFConferido,true);assert.equal(q.fonte.documentosPDFConferidos,false);
  assert.equal(q.optionComments.length,q.options.length);
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
 }
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
 for(const suffix of ['UFAM2026-024','UFAM2026-030','UFAM2026-036','UFAM2026-041','UFAM2026-012','CEFET2026-014']) assert.ok(!lote.some(q=>q.id.endsWith(suffix)));
});
test('F03: filtro real e correção de alternativas permutadas',()=>{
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
test('F03: revisão de item CRA de quatro opções registra erro',()=>{
 const s=createInitialState(),v=node(),q=lote.find(x=>x.options.length===4);
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,(q.answer+1)%4));
 renderReviewQuestion(v,s,'erros',q.id);assert.match(v.innerHTML,/Gabarito preliminar conferido/);
 assert.ok(assessReview(s,q.id,'desconhecimento'));assert.ok(s.progress.errors.some(e=>e.questionId===q.id));assert.ok(validateStateForSaving(s));
});
