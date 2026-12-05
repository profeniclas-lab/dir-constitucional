import {authorQuestions,verifyRealBankScope} from './const-audit-data.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {MODULES} from '../js/data/modules.js';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {getLesson} from '../js/data/lessons.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary} from '../js/features/exercises.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {startBankSession,updateBankFilter} from '../js/features/banco-questoes.js';
test('D02: 25 subtópicos, 100 autorais, 50 médias e 50 difíceis, 25 C/E',()=>{
 const mods=MODULES.slice(4,8),qs=authorQuestions(mods.flatMap(m=>questionsForModule(m.id)));
 assert.deepEqual(mods.map(m=>m.id),['CONST-05','CONST-06','CONST-07','CONST-08']);
 assert.equal(mods.reduce((n,m)=>n+m.subtopics.length,0),25);
 assert.equal(qs.length,100);assert.equal(qs.filter(q=>q.difficulty==='media').length,50);
 assert.equal(qs.filter(q=>q.difficulty==='dificil').length,50);
 assert.equal(qs.filter(q=>q.type==='ce').length,25);
 for(const m of mods)assert.deepEqual(getDiagnosticCards(m).map(c=>c.subtopicId),m.subtopics.map(t=>t.id));
});
test('EC 141: texto novo, calendário de transição, remuneração e renumeração do parágrafo',()=>{
 const l=getLesson('CONST-06-002');assert.match(l.explanation,/16\/12\/2026/);assert.match(l.explanation,/16\/12\/2027/);assert.match(l.explanation,/44/);assert.match(l.explanation,/não permitem redução salarial/);
 assert.match(getLesson('CONST-06-003').concept,/§ 1º/);
 const q=QUESTIONS.find(q=>q.id==='Q-CONST-06-002-03');assert.match(q.options[q.answer],/ainda não começou/);
});
test('EC 131 e EC 142: atualizações específicas sem confundir nacionalidade e direitos políticos',()=>{
 assert.match(getLesson('CONST-07-005').explanation,/Mera aquisição de outra nacionalidade não constitui causa/);
 assert.match(getLesson('CONST-08-005').explanation,/III-A: prisão provisória durante o período de recolhimento/);
 const q=QUESTIONS.find(q=>q.id==='Q-CONST-08-005-02');assert.equal(q.options[q.answer],'prisão provisória; recolhimento');
});
test('exercícios D02: erro, autoavaliação, retomada e agendamento em estado temporário',()=>{
 for(const m of MODULES.slice(4,8)){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id));const a=s.progress.exercises[m.id];
  assert.equal(a.ids.length,2*m.subtopics.length+6);
  const q=QUESTIONS.find(q=>q.id===a.ids[0]);assert.ok(answerExercise(s,m.id,q.id,(q.answer+1)%q.options.length));
  assert.equal(nextExercise(s,m.id),false);assert.ok(assessExercise(s,m.id,q.id,'desconhecimento'));
  assert.equal(s.progress.reviewSchedule[q.id].intervalDays,1);
  const restored=JSON.parse(JSON.stringify(s));assert.ok(validateStateForSaving(restored));assert.ok(nextExercise(restored,m.id));
  assert.equal(exerciseSummary(restored,m.id).correct,0);
 }
});
test('Banco D02 distingue seus quatro módulos e origem real/autoral sem conteúdo de outra área',()=>{
 for(const m of MODULES.slice(4,8)){
  const s=createInitialState();assert.ok(updateBankFilter(s,'moduleId',m.id));assert.ok(updateBankFilter(s,'origem','real'));verifyRealBankScope(assert,s,questionsForModule(m.id),startBankSession);
  assert.ok(updateBankFilter(s,'origem','autoral'));assert.ok(startBankSession(s));assert.equal(s.progress.questionBank.session.ids.length,m.subtopics.length*4);
  assert.ok(s.progress.questionBank.session.ids.every(id=>id.startsWith('Q-'+m.id+'-')));
 }
});
