import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { CONST_REAL_LOTE_08 as lote } from '../js/data/constitucional/questoes-reais-lote-08.js';
import { CONST_REAL_LOTE_07 as anterior } from '../js/data/constitucional/questoes-reais-lote-07.js';
import { MODULES } from '../js/data/modules.js';
import { getTextoBase } from '../js/data/constitutional-texts.js';
import { auditData,isReal,authorQuestions } from './const-audit-data.mjs';
import { createInitialState } from '../js/core/state.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { exercisePool } from '../js/features/exercises.js';
import { startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion } from '../js/features/banco-questoes.js';
import { beginReview,answerReview,assessReview,renderReviewQuestion } from '../js/features/review-errors.js';
const expected='D C C A A D B C E E C'.split(' ');
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
test('F08: 11 questões reais da CE/RN, fontes e gabaritos cumulativos',()=>{
 assert.deepEqual(auditData().errors,[]);
 assert.equal(lote.length,11);assert.equal(anterior.length,20);
 assert.equal(authorQuestions(QUESTIONS).length,620);
 assert.ok(QUESTIONS.filter(isReal).length>=156);
 assert.ok(anterior.every(q=>QUESTIONS.includes(q)));
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 for(const q of lote){
  const n=q.fonte.numeroNoPDF,letra=expected[n-1],confirmado=n>=10;
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q));
  assert.equal(q.moduleId,'CONST-23');
  assert.equal(q.answer,confirmado?'CE'.indexOf(letra):letra.charCodeAt(0)-65);
  assert.equal(q.fonte.gabaritoInformado,confirmado?letra:null);
  assert.equal(q.fonte.gabaritoPDFConferido,confirmado);
  assert.equal(q.revisao.gabaritoOficial,confirmado?letra:null);
  assert.equal(q.revisao.resolucaoIndependente,letra);
  assert.equal(q.revisao.necessitaGabaritoOficial,!confirmado);
  if(confirmado){assert.deepEqual(q.options,['Certo','Errado']);assert.ok(getTextoBase(q.textoBaseId));assert.equal(q.numeroQuestao,n===10?60:59);}
  else assert.match(q.observacaoTecnicaGabarito,/Gabarito independente.*não fornecido nem confirmado/);
  assert.equal(q.optionComments.length,q.options.length);
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
 }
 assert.match(lote[0].options[0],/^A lei pune/);assert.match(lote[0].stem,/Norte\.$/);
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
});
test('F08: filtro real, alternativas permutadas, contexto e nota pós-resposta',()=>{
 const s=createInitialState(),v=node();updateBankFilter(s,'origem','real');assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.ok(lote.every(q=>session.ids.includes(q.id)));
 for(let i=0;i<session.ids.length;i++){
  const q=QUESTIONS.find(x=>x.id===session.ids[i]);assert.ok(isReal(q));
  assert.deepEqual([...session.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
  renderQuestionBank(v,s);assert.doesNotMatch(v.innerHTML,/Observação técnica sobre o gabarito/);
  if(lote.includes(q)&&q.textoBaseId)assert.match(v.innerHTML,/Com base nas disposições da Constituição/);
  assert.ok(answerBankQuestion(s,q.id,q.answer));renderQuestionBank(v,s);
  if(lote.includes(q))assert.match(v.innerHTML,/Gabarito (independente \(IA\)|oficial definitivo conferido)/);
  assert.ok(assessBankQuestion(s,q.id,'seguro'));
  if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(validateStateForSaving(s));
});
test('F08: regra histórica de alienação municipal e revisão de erro C/E preservam gabarito',()=>{
 const s=createInitialState(),v=node(),q=lote.find(x=>x.id.endsWith('Q387425'));
 assert.equal(q.answer,0);assert.equal(q.revisao.gabaritoOficial,'C');assert.match(q.observacaoTecnicaGabarito,/14\.133/);
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,1));
 renderReviewQuestion(v,s,'erros',q.id);assert.match(v.innerHTML,/14\.133/);
 assert.ok(assessReview(s,q.id,'desconhecimento'));assert.ok(s.progress.errors.some(e=>e.questionId===q.id));assert.ok(validateStateForSaving(s));
});
