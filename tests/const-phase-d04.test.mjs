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
const mods=MODULES.slice(12,16);
test('D04: 4 módulos, 28 subtópicos, 112 itens autorais com C/E equilibrado',()=>{
 assert.deepEqual(mods.map(m=>m.id),['CONST-13','CONST-14','CONST-15','CONST-16']);
 assert.deepEqual(mods.map(m=>m.subtopics.length),[7,7,7,7]);
 const qs=authorQuestions(mods.flatMap(m=>questionsForModule(m.id)));
 assert.equal(qs.length,112);assert.equal(qs.filter(q=>q.difficulty==='media').length,56);
 assert.equal(qs.filter(q=>q.difficulty==='dificil').length,56);
 assert.equal(qs.filter(q=>q.type==='ce'&&q.answer===0).length,14);
 assert.equal(qs.filter(q=>q.type==='ce'&&q.answer===1).length,14);
 assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),['afirmacoes','associacao','ce','classica','lacunas','vf']);
 for(const m of mods)assert.deepEqual(getDiagnosticCards(m).map(c=>c.subtopicId),m.subtopics.map(t=>t.id));
 assert.equal(authorQuestions(QUESTIONS).length,MODULES.reduce((n,m)=>n+4*m.subtopics.length,0));assert.equal(PENDING_MODULES.length,0);
});
test('cada módulo D04 sorteia 20 itens: 14 médias e seis difíceis de subtópicos distintos',()=>{
 for(const m of mods)for(let i=0;i<50;i++){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id));
  const a=s.progress.exercises[m.id],picked=a.ids.map(id=>QUESTIONS.find(q=>q.id===id));
  assert.equal(a.ids.length,20);assert.equal(new Set(a.ids).size,20);
  assert.equal(picked.filter(q=>q.difficulty==='media').length,14);
  const hard=picked.filter(q=>q.difficulty==='dificil');assert.equal(hard.length,6);
  assert.equal(new Set(hard.map(q=>q.subtopicId)).size,6);
 }
});
test('Servidores: ADI 2135, EC 140 e EC 142 sem universalizar regras federais',()=>{
 const r=getLesson('CONST-13-001'),p=getLesson('CONST-13-006');
 assert.match(r.explanation,/ADI 2135/);assert.match(r.explanation,/efeitos para o futuro/);
 assert.match(r.explanation,/sem transmutação automática/);
 for(const frag of ['57/60','25 de contribuição','EC 140/2026','EC 142/2026','pensão por morte ou invalidez','LC local'])assert.ok(p.explanation.includes(frag),frag);
 assert.equal(QUESTIONS.find(q=>q.id==='Q-CONST-13-006-01').answer,1);
});
test('Congresso: controle de inteligência, limites da sustação e foro funcional',()=>{
 const l=getLesson('CONST-14-003'),i=getLesson('CONST-14-005');
 assert.match(l.explanation,/V-A: sustação/);assert.match(l.explanation,/X-A: controle e fiscalização da inteligência/);
 assert.match(i.explanation,/HC 232.627 e Inq 4.787/);assert.match(i.explanation,/em razão das funções/);
 assert.equal(QUESTIONS.find(q=>q.id==='Q-CONST-14-003-01').answer,0);
});
test('Processo legislativo: quóruns, sanção tácita e vigência da MP',()=>{
 const l=getLesson('CONST-15-003'),v=getLesson('CONST-15-004'),mp=getLesson('CONST-15-006');
 assert.match(l.explanation,/maioria absoluta/);assert.match(v.explanation,/sanção/);
 assert.match(mp.explanation,/60 dias/);assert.match(mp.explanation,/45 dias/);
 assert.equal(QUESTIONS.find(q=>q.id==='Q-CONST-15-004-01').answer,1);
});
test('Controle: EC 139, composição TCU e distinção entre LDO e LOA',()=>{
 const c=getLesson('CONST-16-003'),o=getLesson('CONST-16-006');
 assert.match(c.explanation,/EC 139\/2026/);assert.match(c.explanation,/instituições permanentes e essenciais/);
 assert.match(c.explanation,/mais de 35 e menos de 70 anos/);
 assert.match(o.concept,/instrumentos integrados/);
 assert.equal(QUESTIONS.find(q=>q.id==='Q-CONST-16-006-01').answer,1);
});
test('D04: retomada, revisão e filtro de origem preservam progresso anterior',()=>{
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
  assert.equal(restored.progress.questionBank.session.ids.length,28);
 }
});
