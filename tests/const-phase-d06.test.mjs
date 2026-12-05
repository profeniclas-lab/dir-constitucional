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
const mods=MODULES.slice(20);
const q=id=>QUESTIONS.find(x=>x.id===id);
test('D06: três módulos, 21 subtópicos, 84 autorais, matriz integralmente publicada',()=>{
 assert.deepEqual(mods.map(m=>m.id),['CONST-21','CONST-22','CONST-23']);
 assert.deepEqual(mods.map(m=>m.subtopics.length),[6,8,7]);
 const qs=authorQuestions(mods.flatMap(m=>questionsForModule(m.id)));
 assert.equal(qs.length,84);assert.equal(qs.filter(q=>q.difficulty==='media').length,42);
 assert.equal(qs.filter(q=>q.difficulty==='dificil').length,42);
 assert.equal(qs.filter(q=>q.type==='ce'&&q.answer===0).length,10);
 assert.equal(qs.filter(q=>q.type==='ce'&&q.answer===1).length,11);
 assert.deepEqual([...new Set(qs.map(q=>q.type))].sort(),['afirmacoes','associacao','ce','classica','lacunas','vf']);
 for(const m of mods)assert.deepEqual(getDiagnosticCards(m).map(c=>c.subtopicId),m.subtopics.map(t=>t.id));
 assert.equal(authorQuestions(QUESTIONS).length,MODULES.reduce((n,m)=>n+4*m.subtopics.length,0));assert.equal(PENDING_MODULES.length,0);assert.equal(mods[2].conditional,true);
});
test('D06: 150 sorteios com todas as médias e seis difíceis de subtópicos distintos',()=>{
 for(const m of mods)for(let i=0;i<50;i++){
  const s=createInitialState();assert.ok(createExerciseSession(s,m.id));
  const a=s.progress.exercises[m.id],picked=a.ids.map(q);
  assert.equal(a.ids.length,2*m.subtopics.length+6);assert.equal(new Set(a.ids).size,a.ids.length);
  assert.equal(picked.filter(x=>x.difficulty==='media').length,2*m.subtopics.length);
  const hard=picked.filter(x=>x.difficulty==='dificil');assert.equal(hard.length,6);
  assert.equal(new Set(hard.map(x=>x.subtopicId)).size,6);
 }
});
test('Medidas excepcionais e ADI 6457: controle e vedação de poder moderador',()=>{
 assert.match(getLesson('CONST-21-001').explanation,/24 horas/);
 assert.match(getLesson('CONST-21-002').explanation,/sucessivas prorrogações/);
 assert.match(getLesson('CONST-21-004').explanation,/ADI 6457/);
 assert.match(q('Q-CONST-21-003-04').options[q('Q-CONST-21-003-04').answer],/cessar imediatamente/);
});
test('EC 142: PRF ampliada, revogação ferroviária, SUSP e requisitos municipais',()=>{
 const a=getLesson('CONST-21-005'),b=getLesson('CONST-21-006');
 for(const frag of ['EC 142/2026','ferrovias e hidrovias','144-A','144-B','revogados'])assert.ok(a.explanation.includes(frag));
 for(const frag of ['acreditação','receita própria','atribuições sobrepostas','controle externo pelo MP'])assert.ok(b.explanation.includes(frag));
 assert.match(q('Q-CONST-21-005-04').options[q('Q-CONST-21-005-04').answer],/Polícia Rodoviária Federal/);
});
test('Ordem social: seguridade, saúde universal, assistência e educação',()=>{
 assert.match(getLesson('CONST-22-003').explanation,/90 dias/);
 assert.match(getLesson('CONST-22-004').explanation,/universal e igualitário/);
 assert.match(getLesson('CONST-22-005').explanation,/EC 140\/2026/);
 assert.match(getLesson('CONST-22-006').explanation,/4 aos 17 anos/);
 assert.equal(q('Q-CONST-22-005-01').answer,1);
});
test('RN: ADI 7085 e Resolução 212/2026 afastam sucessão definitiva sem eleição',()=>{
 const l=getLesson('CONST-23-005');
 for(const frag of ['ADI 7085','Resolução ALRN 212/2026','até 30 dias','6 de janeiro'])assert.ok(l.explanation.includes(frag));
 assert.match(q('Q-CONST-23-005-04').options[q('Q-CONST-23-005-04').answer],/eleição indireta pela ALRN/);
});
test('RN: composição TCE, controle de políticas públicas e competência TJ',()=>{
 const a=getLesson('CONST-23-007'),b=getLesson('CONST-23-006');
 assert.match(a.explanation,/55-A/);assert.match(a.explanation,/sete conselheiros/);
 assert.match(b.explanation,/PEC 3\/2026/);
 assert.match(q('Q-CONST-23-007-04').options[q('Q-CONST-23-007-04').answer],/Assembleia Legislativa/);
});
test('D06: retomada, revisão, filtros e preservação de progresso anterior',()=>{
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
