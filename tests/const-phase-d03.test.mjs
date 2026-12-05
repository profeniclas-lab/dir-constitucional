import {authorQuestions,verifyRealBankScope} from './const-audit-data.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {MODULES, PENDING_MODULES} from '../js/data/modules.js';
import {QUESTIONS, questionsForModule} from '../js/data/questions.js';
import {getLesson} from '../js/data/lessons.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession,answerExercise,assessExercise,nextExercise} from '../js/features/exercises.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {startBankSession,updateBankFilter} from '../js/features/banco-questoes.js';

const mods=MODULES.slice(8,12);
test('D03: quatro módulos, 28 subtópicos e 112 autorais',()=>{
 assert.deepEqual(mods.map(m=>m.id),['CONST-09','CONST-10','CONST-11','CONST-12']);
 assert.deepEqual(mods.map(m=>m.subtopics.length),[5,7,7,9]);
 const qs=authorQuestions(mods.flatMap(m=>questionsForModule(m.id)));
 assert.equal(qs.length,112);
 assert.equal(qs.filter(q=>q.difficulty==='media').length,56);
 assert.equal(qs.filter(q=>q.difficulty==='dificil').length,56);
 assert.equal(qs.filter(q=>q.type==='ce').length,28);
 assert.equal(qs.filter(q=>q.type==='ce'&&q.answer===0).length,15);
 assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),['afirmacoes','associacao','ce','classica','lacunas','vf']);
 for(const m of mods)assert.deepEqual(getDiagnosticCards(m).map(c=>c.subtopicId),m.subtopics.map(t=>t.id));
 assert.equal(authorQuestions(QUESTIONS).length,MODULES.reduce((n,m)=>n+4*m.subtopics.length,0));assert.equal(PENDING_MODULES.length,0);
});
test('CONST-09: 16 questões por exercício; seis difíceis únicas cobrindo os cinco subtópicos em 50 sorteios',()=>{
 const m=mods[0],pool=questionsForModule(m.id);
 for(let i=0;i<50;i++){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id));
  const a=s.progress.exercises[m.id],picked=a.ids.map(id=>pool.find(q=>q.id===id));
  assert.equal(a.ids.length,16);assert.equal(new Set(a.ids).size,16);
  const hard=picked.filter(q=>q.difficulty==='dificil');assert.equal(hard.length,6);
  assert.equal(new Set(hard.map(q=>q.subtopicId)).size,5);
  assert.equal(picked.filter(q=>q.difficulty==='media').length,10);
 }
});
test('cláusula de desempenho: transição de 2026 diferencia-se da regra definitiva de 2030',()=>{
 const l=getLesson('CONST-09-005');
 for(const fragment of ['2,5%','1,5%','13 deputados','3%','2%','15 deputados','2030'])assert.ok(l.explanation.includes(fragment));
 const q=QUESTIONS.find(q=>q.id==='Q-CONST-09-005-04');assert.match(q.options[q.answer],/via dos votos/);
});
test('EC 142/2026: três espécies de competências e respectivos artigos atualizados',()=>{
 const p=getLesson('CONST-10-003'),c=getLesson('CONST-10-004'),l=getLesson('CONST-10-005');
 assert.match(p.explanation,/XXXI sobre normas gerais da atividade de inteligência/);
 assert.match(c.explanation,/XIII, XIV e XV/);
 assert.match(l.explanation,/XVII a XX/);
 assert.match(QUESTIONS.find(q=>q.id==='Q-CONST-10-003-01').stem,/inteligência/);
 assert.equal(QUESTIONS.find(q=>q.id==='Q-CONST-10-003-01').answer,0);
 assert.match(QUESTIONS.find(q=>q.id==='Q-CONST-10-005-02').options[QUESTIONS.find(q=>q.id==='Q-CONST-10-005-02').answer],/Segurança pública e defesa social/);
});
test('EC 138/2025: professor mais outro cargo de qualquer natureza; compatibilidade de horários preservada',()=>{
 const l=getLesson('CONST-12-006');
 assert.match(l.explanation,/qualquer natureza/);assert.match(l.concept,/compatibilidade de horários/);
 const q=QUESTIONS.find(q=>q.id==='Q-CONST-12-006-04');
 assert.match(q.options[q.answer],/não impede a acumulação/);
 assert.equal(q.legalBasis.includes('EC 138/2025'),true);
});
test('banco autoral D03, retomada e autoavaliação sem contaminar módulos anteriores',()=>{
 for(const m of mods){
  const s=createInitialState();assert.ok(createExerciseSession(s,'CONST-01'));
  const before=JSON.stringify(s.progress.exercises['CONST-01']);
  assert.ok(createExerciseSession(s,m.id));const a=s.progress.exercises[m.id],q=QUESTIONS.find(q=>q.id===a.ids[0]);
  assert.ok(answerExercise(s,m.id,q.id,(q.answer+1)%q.options.length));assert.equal(nextExercise(s,m.id),false);
  assert.ok(assessExercise(s,m.id,q.id,'desconhecimento'));assert.equal(s.progress.reviewSchedule[q.id].intervalDays,1);
  const restored=JSON.parse(JSON.stringify(s));assert.ok(validateStateForSaving(restored));assert.ok(nextExercise(restored,m.id));
  assert.equal(JSON.stringify(restored.progress.exercises['CONST-01']),before);
  assert.ok(updateBankFilter(restored,'moduleId',m.id));assert.ok(updateBankFilter(restored,'origem','real'));verifyRealBankScope(assert,restored,questionsForModule(m.id),startBankSession);
  assert.ok(updateBankFilter(restored,'origem','autoral'));assert.ok(startBankSession(restored));
  assert.equal(restored.progress.questionBank.session.ids.length,m.subtopics.length*4);
 }
});
