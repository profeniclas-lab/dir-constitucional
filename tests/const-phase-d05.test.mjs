import {authorQuestions,verifyRealBankScope} from './const-audit-data.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {MODULES,PENDING_MODULES} from '../js/data/modules.js';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {getLesson} from '../js/data/lessons.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {createInitialState} from '../js/core/state.js';
import {createExerciseSession,answerExercise,assessExercise,nextExercise} from '../js/features/exercises.js';
import {startBankSession,updateBankFilter} from '../js/features/banco-questoes.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
const mods=MODULES.slice(16,20);
const q=id=>QUESTIONS.find(x=>x.id===id);
test('D05: quatro módulos, 26 subtópicos, 104 autorais e equilíbrio C/E',()=>{
 assert.deepEqual(mods.map(m=>m.id),['CONST-17','CONST-18','CONST-19','CONST-20']);
 assert.deepEqual(mods.map(m=>m.subtopics.length),[6,7,6,7]);
 const qs=authorQuestions(mods.flatMap(m=>questionsForModule(m.id)));
 assert.equal(qs.length,104);assert.equal(qs.filter(q=>q.difficulty==='media').length,52);
 assert.equal(qs.filter(q=>q.difficulty==='dificil').length,52);
 assert.equal(qs.filter(q=>q.type==='ce'&&q.answer===0).length,13);
 assert.equal(qs.filter(q=>q.type==='ce'&&q.answer===1).length,13);
 assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),['afirmacoes','associacao','ce','classica','lacunas','vf']);
 for(const m of mods)assert.deepEqual(getDiagnosticCards(m).map(c=>c.subtopicId),m.subtopics.map(t=>t.id));
 assert.equal(authorQuestions(QUESTIONS).length,MODULES.reduce((n,m)=>n+4*m.subtopics.length,0));assert.equal(PENDING_MODULES.length,0);
});
test('D05: 200 sorteios com todas as médias e seis difíceis distintas',()=>{
 for(const m of mods)for(let i=0;i<50;i++){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id));
  const a=s.progress.exercises[m.id],picked=a.ids.map(id=>q(id));
  assert.equal(a.ids.length,2*m.subtopics.length+6);assert.equal(new Set(a.ids).size,a.ids.length);
  assert.equal(picked.filter(q=>q.difficulty==='media').length,2*m.subtopics.length);
  const hard=picked.filter(q=>q.difficulty==='dificil');assert.equal(hard.length,6);
  assert.equal(new Set(hard.map(q=>q.subtopicId)).size,6);
 }
});
test('Executivo: EC 111 (posse), dupla vacância, delegação e EC 142',()=>{
 const e=getLesson('CONST-17-002'),c=getLesson('CONST-17-003');
 for(const frag of ['05/01/2027','90 dias','30 dias','período restante'])assert.ok(e.explanation.includes(frag));
 for(const frag of ['XXIX','Política Nacional de Inteligência','art. 49, X-A','XXV, primeira parte'])assert.ok(c.explanation.includes(frag));
 assert.match(q('Q-CONST-17-002-04').options[q('Q-CONST-17-002-04').answer],/90 dias contados da última vaga/);
 assert.equal(q('Q-CONST-17-003-01').answer,0);
});
test('Judiciário: EC 122 e regulamentação da relevância do REsp em 2026',()=>{
 const f=getLesson('CONST-18-003'),j=getLesson('CONST-18-004');
 assert.match(f.explanation,/Onze ministros/);
 for(const frag of ['Lei 15.484/2026','03/09/2026','55/2026','2/3','relevância presumida'])assert.ok(j.explanation.includes(frag));
 assert.match(q('Q-CONST-18-003-02').options[q('Q-CONST-18-003-02').answer],/Mais de 35 e menos de 70 anos/);
});
test('CNJ e CNMP: EC 142, composição e limites de competência',()=>{
 const a=getLesson('CONST-18-007'),b=getLesson('CONST-19-003');
 assert.match(a.explanation,/15 membros/);assert.match(b.explanation,/14 membros/);
 for(const l of [a,b]){assert.match(l.explanation,/EC 142/);assert.match(l.explanation,/49, V-A/);}
 for(const id of ['Q-CONST-18-007-04','Q-CONST-19-003-04'])assert.match(q(id).options[q(id).answer],/Congresso pode sustar/);
});
test('Controle de constitucionalidade: SV 10, objetos e efeitos, Tema 484',()=>{
 assert.match(getLesson('CONST-20-003').explanation,/949/);assert.match(getLesson('CONST-20-003').explanation,/SV 10/);
 assert.match(getLesson('CONST-20-004').explanation,/ADC somente federal/);
 assert.match(getLesson('CONST-20-005').explanation,/leis municipais e anteriores à CF/);
 assert.match(getLesson('CONST-20-006').explanation,/2\/3 dos membros do STF \(8 votos\)/);
 assert.match(getLesson('CONST-20-007').explanation,/reprodução obrigatória/);
 assert.match(q('Q-CONST-20-006-04').options[q('Q-CONST-20-006-04').answer],/oito votos necessários/);
});
test('D05: retomada, revisão, filtro autoral e progresso anterior',()=>{
 for(const m of mods){
  const s=createInitialState();assert.ok(createExerciseSession(s,'CONST-01'));
  const before=JSON.stringify(s.progress.exercises['CONST-01']);
  assert.ok(createExerciseSession(s,m.id));const a=s.progress.exercises[m.id],item=q(a.ids[0]);
  assert.ok(answerExercise(s,m.id,item.id,(item.answer+1)%item.options.length));assert.equal(nextExercise(s,m.id),false);
  assert.ok(assessExercise(s,m.id,item.id,'desconhecimento'));assert.equal(s.progress.reviewSchedule[item.id].intervalDays,1);
  const restored=JSON.parse(JSON.stringify(s));assert.ok(validateStateForSaving(restored));assert.ok(nextExercise(restored,m.id));
  assert.equal(JSON.stringify(restored.progress.exercises['CONST-01']),before);
  assert.ok(updateBankFilter(restored,'moduleId',m.id));assert.ok(updateBankFilter(restored,'origem','real'));verifyRealBankScope(assert,restored,questionsForModule(m.id),startBankSession);
  assert.ok(updateBankFilter(restored,'origem','autoral'));assert.ok(startBankSession(restored));
  assert.equal(restored.progress.questionBank.session.ids.length,4*m.subtopics.length);
 }
});
