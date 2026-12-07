import test from 'node:test';
import assert from 'node:assert/strict';
import {QUESTIONS} from '../js/data/questions.js';
import {CONST_REAL_LOTE_11 as lote} from '../js/data/constitucional/questoes-reais-lote-11.js';
import {CONST_REAL_LOTE_10 as anterior} from '../js/data/constitucional/questoes-reais-lote-10.js';
import {MODULES} from '../js/data/modules.js';
import {auditData,isReal,authorQuestions} from './const-audit-data.mjs';
import {createInitialState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {exercisePool} from '../js/features/exercises.js';
import {startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion} from '../js/features/banco-questoes.js';
import {beginReview,answerReview,assessReview,renderReviewQuestion} from '../js/features/review-errors.js';
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
const answers='B A C A E D D E E E A D E E B C A A A C E D E A D B E E B B C B A A C A A D B E'.split(' ');
test('F11: 40 questões reais e preservação integral dos lotes anteriores',()=>{
 assert.deepEqual(auditData().errors,[]);assert.equal(lote.length,40);assert.equal(anterior.length,19);
 assert.equal(authorQuestions(QUESTIONS).length,620);assert.ok(QUESTIONS.filter(isReal).length>=234);
 assert.ok(anterior.every(q=>QUESTIONS.includes(q)));assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 for(const [i,q] of lote.entries()){
  const letter=answers[i],def=[5,6,17,19,20].includes(i);
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q)); assert.equal(q.answer,(q.type==='ce'?'CE':'ABCDE').indexOf(letter));
  assert.equal(q.fonte.gabaritoPDFConferido,def);assert.equal(q.revisao.gabaritoOficial,def?letter:null);
  assert.equal(q.fonte.gabaritoInformado,def?letter:null);assert.equal(q.revisao.necessitaGabaritoOficial,!def);
  assert.equal(q.optionComments.length,q.options.length);
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
 }
 assert.equal(lote.filter(q=>q.moduleId==='CONST-16').length,16);assert.equal(lote.filter(q=>q.moduleId==='CONST-20').length,15);
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
});
test('F11: filtro real, opções embaralhadas e notas documentais somente após resposta',()=>{
 const s=createInitialState(),v=node();updateBankFilter(s,'origem','real');assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;assert.ok(lote.every(q=>session.ids.includes(q.id)));
 for(let i=0;i<session.ids.length;i++){
  const q=QUESTIONS.find(x=>x.id===session.ids[i]);assert.ok(isReal(q));assert.deepEqual([...session.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
  renderQuestionBank(v,s);assert.doesNotMatch(v.innerHTML,/Observação técnica sobre o gabarito/);
  assert.ok(answerBankQuestion(s,q.id,q.answer));renderQuestionBank(v,s);
  if(lote.includes(q))assert.match(v.innerHTML,/Gabarito (independente \(IA\)|oficial definitivo conferido)/);
  assert.ok(assessBankQuestion(s,q.id,'seguro'));if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(validateStateForSaving(s));
});
test('F11: resposta oficial D da SELECON preservada com ressalva expressa sobre C',()=>{
 const s=createInitialState(),v=node(),q=lote.find(x=>x.id.endsWith('Q4722971'));
 assert.equal(q.answer,3);assert.equal(q.revisao.resolucaoIndependente,'C/D');assert.equal(q.revisao.divergenciaGabarito,true);
 assert.match(q.observacaoTecnicaGabarito,/alternativa C também/);
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,2));renderReviewQuestion(v,s,'erros',q.id);
 assert.match(v.innerHTML,/alternativa C também/);assert.ok(assessReview(s,q.id,'pegadinha'));assert.ok(s.progress.errors.some(e=>e.questionId===q.id));assert.ok(validateStateForSaving(s));
});
