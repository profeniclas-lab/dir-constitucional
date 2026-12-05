import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES} from '../js/data/modules.js';
import {createInitialState,normalizeState} from '../js/core/state.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {saveDiagnosticAnswer} from '../js/features/diagnostic.js';
import {saveLessonProgress} from '../js/features/lessons.js';
import {createExerciseSession,answerExercise,assessExercise,nextExercise} from '../js/features/exercises.js';
import {updateBankFilter,startBankSession,answerBankQuestion,assessBankQuestion,nextBankQuestion,closeBankSession,renderQuestionBank} from '../js/features/banco-questoes.js';
import {beginReview,answerReview,assessReview} from '../js/features/review-errors.js';
import {startSimulado,answerSimulado,finishSimulado,moveSimulado,renderSimulados} from '../js/features/simulados.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {dashboardSummary} from '../js/features/dashboard.js';
import {buildUnifiedReviewQueue} from '../js/core/spaced-review.js';
import {questionPerformance} from '../js/core/question-performance.js';
import {recordJourneyEvent,journeySummary} from '../js/core/study-journey.js';
import {auditData} from './const-audit-data.mjs';
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
const m=MODULES[0],node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
function reload(s){assert.ok(validateStateForSaving(s));return normalizeState(JSON.parse(JSON.stringify(s)));}
const filter=(s,k,v)=>assert.ok(updateBankFilter(s,k,v),k+': '+v);
test('E02: 41 itens triados, opções equilibradas e comentários alinhados',()=>{
 const list=JSON.parse(readFileSync(new URL('../docs/FASE_E02_LOG_EDITORIAL.json',import.meta.url),'utf8'));
 assert.equal(list.length,41);
 for(const item of list){
  const q=byId.get(item.id);assert.ok(q,item.id);
  assert.equal(q.answer,item.answer,item.id);
  assert.ok(q.options[q.answer].length<=1.5*Math.max(...q.options.filter((_,i)=>i!==q.answer).map(o=>o.length)),item.id);
  assert.ok(q.optionComments[q.answer].startsWith('Correta: '));
 }
 assert.deepEqual(auditData().errors,[]);
});
test('E02: trajetória integrada, 20+30+30+20, banco distinto de exercícios e meta 75',()=>{
 let s=createInitialState();
 assert.equal(moduleAchievement(s,m).percentage,null);
 for(const t of m.subtopics){assert.ok(saveDiagnosticAnswer(s,m.id,t.id,'sei'));assert.ok(saveLessonProgress(s,t.id,'complete'));assert.ok(saveLessonProgress(s,t.id,'rating','sei'));}
 assert.equal(moduleAchievement(s,m).earnedWeightedPoints,50);
 assert.ok(createExerciseSession(s,m.id));const a=s.progress.exercises[m.id];
 for(const id of a.ids){const q=byId.get(id);assert.ok(answerExercise(s,m.id,id,q.answer));assert.ok(assessExercise(s,m.id,id,'seguro'));nextExercise(s,m.id);}
 assert.equal(moduleAchievement(s,m).earnedWeightedPoints,80);assert.equal(moduleAchievement(s,m).bankStats.answered,0);
 assert.ok(dashboardSummary(s).completed.some(x=>x.module.id===m.id));
 assert.ok(!dashboardSummary(s).pending.some(x=>x.module.id===m.id));
 filter(s,'moduleId',m.id);filter(s,'origem','autoral');assert.ok(startBankSession(s));
 const id=s.progress.questionBank.session.ids[0],q=byId.get(id);
 assert.ok(answerBankQuestion(s,id,q.answer));assert.ok(assessBankQuestion(s,id,'seguro'));
 s=reload(s);const r=moduleAchievement(s,m);
 assert.equal(r.earnedWeightedPoints,100);assert.equal(r.bankStats.answered,1);
 assert.equal(r.bankStats.score,100);assert.ok(r.bankStats.coverage<5);
});
test('E02: banco, retomada com ordem persistida e autoavaliação sem tentativa duplicada',()=>{
 let s=createInitialState();filter(s,'moduleId','CONST-02');filter(s,'origem','autoral');filter(s,'situation','nao-respondidas');assert.ok(startBankSession(s));
 const a=s.progress.questionBank.session,id=a.ids[0],q=byId.get(id),orders=structuredClone(a.orders),n=node();
 renderQuestionBank(n,s);assert.doesNotMatch(n.innerHTML,/qb-feedback-head/);
 assert.ok(answerBankQuestion(s,id,(q.answer+1)%q.options.length));assert.equal(nextBankQuestion(s),false);
 s=reload(s);assert.deepEqual(s.progress.questionBank.session.orders,orders);assert.equal(s.progress.questionBank.session.answers[id],(q.answer+1)%q.options.length);
 assert.ok(assessBankQuestion(s,id,'desconhecimento'));assert.equal(s.progress.adaptiveReview['question:'+id].attempts,1);
 assert.equal(s.progress.reviewSchedule[id].intervalDays,1);assert.equal(assessBankQuestion(s,id,'pegadinha'),false);
 assert.ok(nextBankQuestion(s));assert.ok(closeBankSession(s));assert.ok(startBankSession(s));assert.ok(!s.progress.questionBank.session.ids.includes(id));
 assert.equal(s.progress.errors.filter(e=>e.questionId===id).length,1);
});
test('E02: revisão recupera erro sem duplicar a fila e preserva registro do Banco',()=>{
 const s=createInitialState();filter(s,'moduleId',m.id);filter(s,'origem','autoral');assert.ok(startBankSession(s));
 const id=s.progress.questionBank.session.ids[0],q=byId.get(id);
 assert.ok(answerBankQuestion(s,id,(q.answer+1)%q.options.length));assert.ok(assessBankQuestion(s,id,'desconhecimento'));assert.ok(closeBankSession(s));
 const bank=structuredClone(s.progress.questionHistory[id].bankAttempt);
 assert.ok(beginReview(s,id));assert.ok(answerReview(s,id,q.answer));assert.ok(assessReview(s,id,'seguro'));
 assert.equal(s.progress.adaptiveReview['question:'+id].attempts,2);
 assert.deepEqual(s.progress.questionHistory[id].bankAttempt,bank);
 assert.equal(buildUnifiedReviewQueue(s).filter(x=>x.itemId===id).length,1);
 const p=questionPerformance([q],s);assert.equal(p.answered,1);assert.equal(p.correct,1);
 assert.ok(validateStateForSaving(s));
});
test('E02: 50 simulados gerais equilibrados, sem duplicações, com 20 módulos distintos',()=>{
 for(let i=0;i<50;i++){
  const s=createInitialState();assert.ok(startSimulado(s,'todas',20).ok);const a=s.progress.simulados.active;
  assert.equal(a.ids.length,20);assert.equal(new Set(a.ids).size,20);assert.equal(Object.keys(a.distribution.byModule).length,20);
  for(const id of a.ids){const q=byId.get(id);assert.equal(a.orders[id].length,q.options.length);assert.equal(new Set(a.orders[id]).size,q.options.length);if(q.type==='ce')assert.deepEqual(a.orders[id],[0,1]);}
 }
});
test('E02: simulado retoma respostas e ordem, revela correção somente ao finalizar',()=>{
 let s=createInitialState();assert.ok(startSimulado(s,'modulo:CONST-09',20).ok);
 const a=s.progress.simulados.active,id=a.ids[0],q=byId.get(id);
 assert.ok(answerSimulado(s,id,(q.answer+1)%q.options.length));assert.ok(moveSimulado(s,1));assert.equal(finishSimulado(s),false);
 const original=structuredClone(a);s=reload(s);assert.deepEqual(s.progress.simulados.active,original);
 const n=node();renderSimulados(n,s);assert.match(n.innerHTML,/As respostas só serão corrigidas após a finalização/);
 for(const id of a.ids.slice(1))assert.ok(answerSimulado(s,id,byId.get(id).answer));
 assert.ok(finishSimulado(s));assert.equal(s.progress.simulados.active.correct,19);assert.equal(s.progress.simulados.active.score,95);
 assert.equal(s.progress.simulados.history.length,1);assert.equal(finishSimulado(s),false);
 assert.ok(validateStateForSaving(s));
});
test('E02: jornada não duplica XP e não altera aproveitamento',()=>{
 const s=createInitialState(),now=new Date(2026,11,5,12),before=moduleAchievement(s,m);
 const lesson={type:'lesson',itemId:m.subtopics[0].id},question={type:'question',itemId:'Q-CONST-01-001-01'};
 assert.ok(recordJourneyEvent(s,lesson,now));assert.equal(recordJourneyEvent(s,lesson,now),false);
 assert.ok(recordJourneyEvent(s,question,now));assert.equal(recordJourneyEvent(s,question,now),false);
 assert.equal(journeySummary(s,now).totalXP,25);assert.deepEqual(moduleAchievement(s,m),before);
 assert.ok(validateStateForSaving(s));assert.equal(journeySummary(reload(s),now).totalXP,25);
});
