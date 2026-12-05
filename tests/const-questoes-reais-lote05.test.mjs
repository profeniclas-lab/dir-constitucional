import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../js/data/questions.js';
import { CONST_REAL_LOTE_05 as lote } from '../js/data/constitucional/questoes-reais-lote-05.js';
import { CONST_REAL_LOTE_04 as anterior } from '../js/data/constitucional/questoes-reais-lote-04.js';
import { MODULES } from '../js/data/modules.js';
import { auditData,isReal,authorQuestions } from './const-audit-data.mjs';
import { createInitialState } from '../js/core/state.js';
import { validateStateForSaving } from '../js/core/storage-safety.js';
import { exercisePool } from '../js/features/exercises.js';
import { startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank,nextBankQuestion } from '../js/features/banco-questoes.js';
import { beginReview,answerReview,assessReview,renderReviewQuestion } from '../js/features/review-errors.js';
import { getTextoBase } from '../js/data/constitutional-texts.js';
import { renderQuestionContext } from '../js/core/question-context.js';
const expected={UFRJ:{4:'C',9:'E',10:'C',11:'E',12:'C',14:'D',15:'D',17:'B',19:'A',20:'C',37:'D',39:'C',47:'B',48:'A'},PROCON:{38:'B'},CRMV:{41:'E',42:'C',43:'C',44:'C',45:'E',46:'E',47:'C',48:'E',49:'C',50:'E',51:'E',52:'C',53:'C',54:'E',55:'C',56:'E',57:'C',58:'C',59:'E',61:'E',62:'E',63:'C',64:'E',65:'E',67:'C',68:'E'}};
const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
test('F05: dados cumulativos e gabaritos C/E e múltipla escolha',()=>{
 assert.deepEqual(auditData().errors,[]);
 assert.equal(lote.length,41);assert.equal(anterior.length,23);
 assert.equal(authorQuestions(QUESTIONS).length,620);
 assert.ok(anterior.every(q=>QUESTIONS.includes(q)));
 assert.ok(QUESTIONS.filter(isReal).length>=111);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 for(const q of lote){
  const origem=q.fonte.identificacao.split('-')[0],letra=expected[origem][q.numeroQuestao];
  assert.ok(QUESTIONS.includes(q));assert.ok(isReal(q));
  assert.equal(q.options.length,origem==='CRMV'?2:5);
  assert.equal(q.answer,origem==='CRMV'?'CE'.indexOf(letra):letra.charCodeAt(0)-65);
  assert.equal(q.fonte.gabaritoInformado,letra);
  assert.equal(q.fonte.gabaritoPDFConferido,origem!=='PROCON');
  assert.equal(q.optionComments.length,q.options.length);
  assert.equal(q.topic,MODULES.find(m=>m.id===q.moduleId).subtopics.find(t=>t.id===q.subtopicId).title);
  for(const k of ['concept','trap','examTip','newExample','challenge','legalBasis','observacaoTecnicaGabarito'])assert.ok(q[k]?.trim());
 }
 assert.equal(lote.filter(q=>q.revisao.divergenciaGabarito).length,2);
 assert.ok(lote.filter(q=>q.revisao.divergenciaGabarito).every(q=>q.answer===0&&q.revisao.resolucaoIndependente==='E'));
 for(const m of MODULES)assert.equal(exercisePool(m.id).length,4*m.subtopics.length);
 assert.ok(!lote.some(q=>/UFRJ2026-0(18|38)$/.test(q.id)));
});
test('F05: filtro real e correção com permutação de alternativas',()=>{
 const s=createInitialState(),v=node();updateBankFilter(s,'origem','real');assert.ok(startBankSession(s));
 const session=s.progress.questionBank.session;
 assert.ok(lote.every(q=>session.ids.includes(q.id)));
 for(let i=0;i<session.ids.length;i++){
  const q=QUESTIONS.find(x=>x.id===session.ids[i]);assert.ok(isReal(q));
  assert.deepEqual([...session.orders[q.id]].sort((a,b)=>a-b),q.options.map((_,i)=>i));
  renderQuestionBank(v,s);assert.doesNotMatch(v.innerHTML,/Observação técnica sobre o gabarito/);
  assert.ok(answerBankQuestion(s,q.id,q.answer));renderQuestionBank(v,s);
  if(lote.includes(q))assert.match(v.innerHTML,/Gabarito (oficial definitivo conferido|definitivo informado no TXT)/);
  assert.ok(assessBankQuestion(s,q.id,'seguro'));
  if(i<session.ids.length-1)assert.ok(nextBankQuestion(s));
 }
 assert.ok(validateStateForSaving(s));
});
test('F05: contexto compartilhado e divergência exibida depois da resposta',()=>{
 const qs=lote.filter(q=>q.textoBaseId);
 assert.equal(qs.length,5);assert.equal(new Set(qs.map(q=>q.textoBaseId)).size,1);
 assert.ok(getTextoBase(qs[0].textoBaseId));
 assert.match(renderQuestionContext(qs[0]),/Um cidadão apresentou um requerimento/);
 const s=createInitialState(),v=node(),q=lote.find(x=>x.id.endsWith('CRMV2026-053'));
 assert.ok(beginReview(s,q.id));assert.ok(answerReview(s,q.id,1));
 renderReviewQuestion(v,s,'erros',q.id);assert.match(v.innerHTML,/Resolução independente: E/);
 assert.ok(assessReview(s,q.id,'desconhecimento'));assert.ok(s.progress.errors.some(e=>e.questionId===q.id));assert.ok(validateStateForSaving(s));
});
