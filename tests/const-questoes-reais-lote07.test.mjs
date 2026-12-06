import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { CONST_REAL_LOTE_07 as lote } from '../js/data/constitucional/questoes-reais-lote-07.js';
import { CONST_REAL_LOTE_06 as anterior } from '../js/data/constitucional/questoes-reais-lote-06.js';
import { MODULES } from '../js/data/modules.js';
import { auditData,isReal,authorQuestions } from './const-audit-data.mjs';
import { createInitialState } from '../js/core/state.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { exercisePool } from '../js/features/exercises.js';
import { startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion } from '../js/features/banco-questoes.js';
import { beginReview,answerReview,assessReview,renderReviewQuestion } from '../js/features/review-errors.js';
const expected='C D D A C C E D B A B E A D C A B E C B'.split(' ');
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
test('F07: lote real cumulativo sem gabarito oficial, classificação e integridade',()=>{
 assert.deepEqual(auditData().errors,[]);
 assert.equal(lote.length,20);assert.equal(anterior.length,14);
 assert.equal(authorQuestions(QUESTIONS).length,620);
 assert.ok(QUESTIONS.filter(isReal).length>=145);
 assert.ok(anterior.every(q=>QUESTIONS.includes(q)));
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 for(const q of lote){
  const letra=expected[q.fonte.numeroNoPDF-1];
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q));
  assert.ok([4,5].includes(q.options.length));
  assert.equal(q.answer,letra.charCodeAt(0)-65);
  assert.equal(q.fonte.gabaritoInformado,null);
  assert.equal(q.fonte.gabaritoPDFConferido,false);
  assert.equal(q.revisao.gabaritoOficial,null);
  assert.equal(q.revisao.resolucaoIndependente,letra);
  assert.equal(q.revisao.necessitaGabaritoOficial,true);
  assert.match(q.observacaoTecnicaGabarito,/Gabarito independente.*não fornecido nem confirmado/);
  assert.equal(q.optionComments.length,q.options.length);
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
 }
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
});
test('F07: filtro real, permutação das alternativas, nota provisória somente após resposta',()=>{
 const s=createInitialState(),v=node();updateBankFilter(s,'origem','real');assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.ok(lote.every(q=>session.ids.includes(q.id)));
 for(let i=0;i<session.ids.length;i++){
  const q=QUESTIONS.find(x=>x.id===session.ids[i]);assert.ok(isReal(q));
  assert.deepEqual([...session.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
  renderQuestionBank(v,s);assert.doesNotMatch(v.innerHTML,/Observação técnica sobre o gabarito/);
  assert.ok(answerBankQuestion(s,q.id,q.answer));renderQuestionBank(v,s);
  if(lote.includes(q))assert.match(v.innerHTML,/Gabarito independente \(IA\)/);
  assert.ok(assessBankQuestion(s,q.id,'seguro'));
  if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(validateStateForSaving(s));
});
test('F07: ressalvas explicitadas; revisão independente mantém resposta provisória e progressão',()=>{
 const s=createInitialState(),v=node(),q=lote.find(x=>x.id.endsWith('Q4362550'));
 assert.equal(q.answer,3);assert.match(q.observacaoTecnicaGabarito,/Ressalva técnica/);
 assert.equal(q.revisao.situacaoJuridica,'RESSALVA_INTERPRETATIVA');
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,0));
 renderReviewQuestion(v,s,'erros',q.id);assert.match(v.innerHTML,/art\. 1º, § 2º/);
 assert.ok(assessReview(s,q.id,'desconhecimento'));assert.ok(s.progress.errors.some(e=>e.questionId===q.id));assert.ok(validateStateForSaving(s));
});
