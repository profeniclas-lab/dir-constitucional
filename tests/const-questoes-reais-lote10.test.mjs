import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { CONST_REAL_LOTE_10 as lote } from '../js/data/constitucional/questoes-reais-lote-10.js';
import { CONST_REAL_LOTE_09 as anterior } from '../js/data/constitucional/questoes-reais-lote-09.js';
import { MODULES } from '../js/data/modules.js';
import { auditData,isReal,authorQuestions } from './const-audit-data.mjs';
import { createInitialState } from '../js/core/state.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { exercisePool } from '../js/features/exercises.js';
import { startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion } from '../js/features/banco-questoes.js';
import { beginReview,answerReview,assessReview,renderReviewQuestion } from '../js/features/review-errors.js';
const expected='B A E E B D D A C A C A C A B A A B B'.split(' ');
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
test('F10: 19 novas questões do Gran, mantendo a ocorrência compartilhada de Santa Bárbara',()=>{
 assert.deepEqual(auditData().errors,[]);
 assert.equal(lote.length,19);assert.equal(anterior.length,19);
 assert.equal(authorQuestions(QUESTIONS).length,620);
 assert.ok(QUESTIONS.filter(isReal).length>=194);
 assert.ok(anterior.every(q=>QUESTIONS.includes(q)));
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.equal(lote.filter(q=>q.id.endsWith('Q4816121')).length,1);
 assert.ok(!lote.some(q=>q.id.endsWith('Q4816141')));
 for(const q of lote){
  const n=q.fonte.numeroNoPDF,letra=expected[n-1],def=n===8,pre=false;
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q));
  assert.equal(q.answer,letra.charCodeAt(0)-65);
  assert.equal(q.fonte.gabaritoInformado,def||pre?letra:null);
  assert.equal(q.fonte.gabaritoPDFConferido,def);
  assert.equal(q.fonte.gabaritoPreliminarConferido,pre);
  assert.equal(q.revisao.gabaritoOficial,def?letra:null);
  assert.equal(q.revisao.resolucaoIndependente,letra);
  assert.equal(q.revisao.necessitaGabaritoOficial,!def);
  assert.equal(q.optionComments.length,q.options.length);
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
 }
 assert.match(lote[2].options[3],/^e que seja estável/);
 assert.equal(lote.find(q=>q.id.endsWith('Q4816121')).fonte.outrasOcorrencias[0].questaoGran,'Q4816141');
 assert.equal(lote.find(q=>q.id.endsWith('Q4300211')).fonte.disciplinaOriginal,'Direito Administrativo');
 assert.equal(lote.filter(q=>q.moduleId==='CONST-06').length,10);
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
});
test('F10: filtro real, permutações e nota documental somente depois da resposta',()=>{
 const s=createInitialState(),v=node();updateBankFilter(s,'origem','real');assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.ok(lote.every(q=>session.ids.includes(q.id)));
 for(let i=0;i<session.ids.length;i++){
  const q=QUESTIONS.find(x=>x.id===session.ids[i]);assert.ok(isReal(q));
  assert.deepEqual([...session.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
  renderQuestionBank(v,s);assert.doesNotMatch(v.innerHTML,/Observação técnica sobre o gabarito/);
  assert.ok(answerBankQuestion(s,q.id,q.answer));renderQuestionBank(v,s);
  if(lote.includes(q))assert.match(v.innerHTML,/Gabarito (independente \(IA\)|oficial definitivo conferido|oficial preliminar conferido)/);
  assert.ok(assessBankQuestion(s,q.id,'seguro'));
  if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(validateStateForSaving(s));
});
test('F10: Gabarito FUNDATEC, revisão registra erro e preserva resposta',()=>{
 const s=createInitialState(),v=node(),q=lote.find(x=>x.id.endsWith('Q4321460'));
 assert.equal(q.answer,0);assert.equal(q.revisao.situacaoJuridica,'COMPATIVEL');
 assert.match(q.observacaoTecnicaGabarito,/Gabarito oficial definitivo conferido/g);
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,1));
 renderReviewQuestion(v,s,'erros',q.id);assert.match(v.innerHTML,/Gabarito oficial definitivo conferido/g);
 assert.ok(assessReview(s,q.id,'desconhecimento'));assert.ok(s.progress.errors.some(e=>e.questionId===q.id));assert.ok(validateStateForSaving(s));
});
