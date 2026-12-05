import test from 'node:test';
import assert from 'node:assert/strict';
import {QUESTIONS} from '../js/data/questions.js';
import {CONST_REAL_LOTE_01_UFT as lote} from '../js/data/constitucional/questoes-reais-lote-01-uft.js';
import {MODULES} from '../js/data/modules.js';
import {auditData,isReal,authorQuestions} from './const-audit-data.mjs';
import {createInitialState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {exercisePool} from '../js/features/exercises.js';
import {startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion} from '../js/features/banco-questoes.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
import {beginReview,answerReview,assessReview,renderReviewQuestion} from '../js/features/review-errors.js';
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
const ids=lote.map(q=>q.id);
const expected={14:'B',21:'C',22:'A',23:'E',26:'C',27:'D',28:'B',29:'D',30:'A',46:'A',47:'D',48:'C'};
test('F01: importação cumulativa, contrato pedagógico e metadados documentais',()=>{
 const audit=auditData();assert.deepEqual(audit.errors,[]);
 assert.equal(audit.totals.authors,620);assert.equal(audit.totals.modules,23);
 assert.equal(audit.totals.subtopics,155);assert.equal(lote.length,12);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 for(const q of lote){
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q));assert.equal(q.options.length,5);
  assert.equal(q.answer,expected[q.numeroQuestao].charCodeAt(0)-65);
  assert.equal(q.revisao.resolucaoIndependente,expected[q.numeroQuestao]);
  assert.equal(q.revisao.gabaritoOficial,null);assert.equal(q.fonte.situacaoGabarito,'PRELIMINAR_INFORMADO_NO_TXT');
  assert.equal(q.optionComments.length,5);assert.ok(q.optionComments[q.answer].startsWith('Correta no gabarito:'));
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
  assert.ok(q.revisao.fontesJuridicas.every(s=>s.startsWith('https://')));
 }
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
 assert.equal(authorQuestions(QUESTIONS).length,620);
});
test('F01: filtros, permutações, histórico e autoavaliações reais',()=>{
 const s=createInitialState();const v=node();
 updateBankFilter(s,'origem','real');assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.ok(ids.every(id=>session.ids.includes(id)));
 assert.ok(session.ids.every(id=>isReal(QUESTIONS.find(q=>q.id===id))));
 for(let i=0;i<session.ids.length;i++){
  const q=QUESTIONS.find(q=>q.id===session.ids[i]);
  assert.deepEqual([...session.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
  renderQuestionBank(v,s);assert.doesNotMatch(v.innerHTML,/Observação técnica sobre o gabarito/);
  if(ids.includes(q.id)){
   const correct=i!==0,choice=correct?q.answer:(q.answer+1)%q.options.length;
   assert.ok(answerBankQuestion(s,q.id,choice));renderQuestionBank(v,s);
   assert.match(v.innerHTML,/Gabarito provisório informado no TXT/);assert.match(v.innerHTML,/Como foi seu desempenho nesta questão/);
   assert.ok(assessBankQuestion(s,q.id,correct?'seguro':'interpretacao'));
   assert.equal(s.progress.questionHistory[q.id].bankAttempt.lastAnswer,choice);
  }else{
   assert.ok(answerBankQuestion(s,q.id,q.answer));assert.ok(assessBankQuestion(s,q.id,'seguro'));
  }
  if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(validateStateForSaving(s));
 const a=createInitialState();updateBankFilter(a,'moduleId','CONST-12');updateBankFilter(a,'subtopicId','CONST-12-008');updateBankFilter(a,'origem','real');
 assert.ok(startBankSession(a));assert.ok(a.progress.questionBank.session.ids.every(id=>QUESTIONS.find(q=>q.id===id).subtopicId==='CONST-12-008'));
 assert.ok(lote.filter(q=>q.subtopicId==='CONST-12-008').every(q=>a.progress.questionBank.session.ids.includes(q.id)));
});
test('F01: simulado e revisão mantêm correção dos itens reais',()=>{
 const s=createInitialState(),v=node();const q=lote.find(x=>x.numeroQuestao===28);
 const num=Math.min(40,QUESTIONS.filter(x=>x.moduleId===q.moduleId).length);
 assert.ok(startSimulado(s,'modulo:'+q.moduleId,num).ok);
 // A sessão seleciona o banco inteiro do módulo nesta versão; futuras ampliações podem exceder 40.
 const a=s.progress.simulados.active;
 if(!a.ids.includes(q.id)){a.ids[0]=q.id;a.orders[q.id]=[0,1,2,3,4];}
 for(const id of a.ids)assert.ok(answerSimulado(s,id,QUESTIONS.find(x=>x.id===id).answer));
 assert.ok(finishSimulado(s));assert.equal(a.score,100);
 renderSimulados(v,s);assert.match(v.innerHTML,/Gabarito provisório informado no TXT/);
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,(q.answer+1)%5));
 renderReviewQuestion(v,s,'erros',q.id);assert.match(v.innerHTML,/Gabarito provisório informado no TXT/);
 assert.equal(assessReview(s,q.id,'desconhecimento'),true);
 assert.ok(s.progress.errors.some(e=>e.questionId===q.id));
 assert.ok(validateStateForSaving(s));
});
