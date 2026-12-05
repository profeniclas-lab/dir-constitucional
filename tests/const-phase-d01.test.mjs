import {authorQuestions,verifyRealBankScope} from './const-audit-data.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {MODULES,PENDING_MODULES,ALL_PLANNED_MODULES,validateCatalog} from '../js/data/modules.js';
import {DIAGNOSTICS,getDiagnosticCards} from '../js/data/diagnostics.js';
import {LESSONS,getLesson} from '../js/data/lessons.js';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {createInitialState} from '../js/core/state.js';
import {getDiagnosticSummary,saveDiagnosticAnswer,renderDiagnostic} from '../js/features/diagnostic.js';
import {renderLesson,saveLessonProgress,lessonStats} from '../js/features/lessons.js';
import {createExerciseSession,answerExercise,assessExercise,nextExercise,exerciseSummary,renderExercises} from '../js/features/exercises.js';
import {startSimulado,answerSimulado,finishSimulado,renderSimulados} from '../js/features/simulados.js';
import {startBankSession,updateBankFilter,answerBankQuestion,assessBankQuestion,renderQuestionBank} from '../js/features/banco-questoes.js';
import {renderFlashcards,startFlashStudy,flipFlashStudy,rateFlashStudy} from '../js/features/flashcards.js';
import {moduleAchievement} from '../js/features/module-achievement.js';
import {validateStateForSaving} from '../js/core/storage-safety.js';
import {isQuestionContextAvailable} from '../js/core/question-context.js';
import {readFileSync} from 'node:fs';

const node=()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]});
const filled=s=>typeof s==='string'&&s.trim().length>0;
test('catálogo completo: todos os módulos publicados',()=>{
 assert.deepEqual(validateCatalog(),[]);
 assert.deepEqual(MODULES.map(m=>m.id),['CONST-01','CONST-02','CONST-03','CONST-04','CONST-05','CONST-06','CONST-07','CONST-08','CONST-09','CONST-10','CONST-11','CONST-12','CONST-13','CONST-14','CONST-15','CONST-16','CONST-17','CONST-18','CONST-19','CONST-20','CONST-21','CONST-22','CONST-23']);
 assert.equal(ALL_PLANNED_MODULES.length,23);assert.equal(PENDING_MODULES.length,0);
 assert.equal(Object.keys(LESSONS).length,155);assert.equal(Object.keys(DIAGNOSTICS).length,23);
 assert.equal(authorQuestions(QUESTIONS).length,MODULES.reduce((n,m)=>n+4*m.subtopics.length,0));assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.equal(new Set(authorQuestions(QUESTIONS).map(q=>q.stem)).size,authorQuestions(QUESTIONS).length);
 assert.equal(new Set(authorQuestions(QUESTIONS).map(q=>q.newExample)).size,authorQuestions(QUESTIONS).length);
 assert.equal(new Set(Object.values(LESSONS).map(l=>l.id)).size,155);
 for(const m of PENDING_MODULES){assert.equal(questionsForModule(m.id).length,0);assert.equal(getDiagnosticCards(m),null);for(const t of m.subtopics)assert.equal(getLesson(t.id),null);}
});
test('Opção A: quatro questões por subtópico, duas médias e duas difíceis, uma média C/E, gabaritos e comentários íntegros',()=>{
 for(const m of MODULES){
  assert.equal(getDiagnosticCards(m).length,m.subtopics.length);
  for(const t of m.subtopics){
   const q=authorQuestions(QUESTIONS).filter(q=>q.subtopicId===t.id);
   assert.equal(q.length,4);
   assert.equal(q.filter(q=>q.difficulty==='media').length,2);
   assert.equal(q.filter(q=>q.difficulty==='dificil').length,2);
   assert.equal(q.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1);
   for(const [i,x] of q.entries()){
    assert.equal(x.id,'Q-'+t.id+'-'+String(i+1).padStart(2,'0'));
    assert.equal(x.moduleId,m.id);assert.equal(x.topic,t.title);assert.equal(x.tipo,'AUTORAL');assert.equal(x.origem,'AUTORAL_INEDITA');
    for(const key of ['stem','explanation','concept','trap','examTip','newExample','challenge','legalBasis'])assert.ok(filled(x[key]),x.id+': '+key);
    assert.ok(['ce','classica','vf','vfseq','afirmacoes','associacao','lacunas'].includes(x.type));
    assert.equal(x.options.length,x.type==='ce'?2:4);
    assert.equal(new Set(x.options).size,x.options.length);
    if(x.type==='ce')assert.deepEqual(x.options,['CERTO','ERRADO']);
    assert.ok(Number.isInteger(x.answer)&&x.answer>=0&&x.answer<x.options.length);
    assert.equal(x.optionComments.length,x.options.length);
    assert.equal(x.optionComments.filter(c=>c.startsWith('Correta: ')).length,1);
    assert.ok(x.optionComments[x.answer].startsWith('Correta: '));
    assert.ok(x.options.every(filled)&&x.optionComments.every(filled));
    assert.ok(isQuestionContextAvailable(x));
   }
   const lesson=getLesson(t.id);
   assert.equal(lesson.id,t.id);
   for(const key of ['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'])assert.ok(filled(lesson[key]),t.id+': '+key);
   const card=getDiagnosticCards(m).find(c=>c.subtopicId===t.id);
   assert.ok(filled(card.question)&&filled(card.answer));
  }
 }
 assert.equal(authorQuestions(QUESTIONS).filter(q=>q.type==='ce'&&q.answer===0).length,76);
 assert.equal(authorQuestions(QUESTIONS).filter(q=>q.type==='ce'&&q.answer===1).length,79);
});
for(const m of MODULES){
 test(m.id+' diagnóstico, aulas e nota parcial',()=>{
  const s=createInitialState(),n=node();
  renderDiagnostic(n,m.id,s);assert.match(n.innerHTML,/Virar flashcard/);assert.doesNotMatch(n.innerHTML,/data-diag-choice=/);
  renderDiagnostic(n,m.id,s,{flipped:true});assert.match(n.innerHTML,/data-diag-choice="sei"/);
  assert.equal(getDiagnosticSummary(s,m.id).score,null);
  for(const t of m.subtopics){
   assert.ok(saveDiagnosticAnswer(s,m.id,t.id,'sei'));
   renderLesson(n,m.id,t.id,s);assert.match(n.innerHTML,/Recuperação ativa/);
   renderLesson(n,m.id,t.id,s,{showAnswer:true});assert.match(n.innerHTML,/lesson-answer/);
   assert.ok(saveLessonProgress(s,t.id,'complete'));assert.ok(saveLessonProgress(s,t.id,'rating','sei'));
  }
  assert.equal(getDiagnosticSummary(s,m.id).score,100);
  assert.equal(lessonStats(s,m).completed,m.subtopics.length);
  assert.equal(moduleAchievement(s,m).earnedWeightedPoints,50);assert.ok(validateStateForSaving(s));
 });
 test(m.id+' sessão: todas as médias, seis difíceis únicas, feedback e autoavaliação',()=>{
  const s=createInitialState(),n=node(),pool=questionsForModule(m.id);
  assert.ok(createExerciseSession(s,m.id));
  const a=s.progress.exercises[m.id],picked=a.ids.map(id=>pool.find(q=>q.id===id));
  assert.equal(a.ids.length,2*m.subtopics.length+6);
  assert.equal(new Set(a.ids).size,a.ids.length);
  assert.deepEqual(picked.filter(q=>q.difficulty==='media').map(q=>q.id),authorQuestions(pool).filter(q=>q.difficulty==='media').map(q=>q.id));
  assert.equal(picked.filter(q=>q.difficulty==='dificil').length,6);
  assert.equal(new Set(picked.filter(q=>q.difficulty==='dificil').map(q=>q.subtopicId)).size,Math.min(6,m.subtopics.length));
  for(let i=0;i<a.ids.length;i++){
   const q=picked[i],order=a.optionOrders[q.id];assert.equal(new Set(order).size,q.options.length);
   assert.ok(order.every(x=>x>=0&&x<q.options.length));if(q.type==='ce')assert.deepEqual(order,[0,1]);
   assert.equal(a.cursor,i);renderExercises(n,m.id,s);assert.doesNotMatch(n.innerHTML,/exercise-feedback/);
   assert.ok(answerExercise(s,m.id,q.id,q.answer));assert.equal(nextExercise(s,m.id),false);
   renderExercises(n,m.id,s);assert.match(n.innerHTML,/Resposta correta/);assert.match(n.innerHTML,/Como foi seu desempenho/);
   assert.equal(assessExercise(s,m.id,q.id,'desconhecimento'),false);
   assert.ok(assessExercise(s,m.id,q.id,'seguro'));
   assert.ok(s.progress.reviewSchedule[q.id].dueAt);assert.equal(nextExercise(s,m.id),i<a.ids.length-1);
  }
  assert.deepEqual(exerciseSummary(s,m.id),{total:a.ids.length,answered:a.ids.length,assessed:a.ids.length,correct:a.ids.length,finished:true,score:100});
  const restored=JSON.parse(JSON.stringify(s));assert.deepEqual(restored.progress.exercises[m.id].optionOrders,a.optionOrders);assert.ok(validateStateForSaving(restored));
  assert.equal(moduleAchievement(s,m).earnedWeightedPoints,30);
 });
 test(m.id+' simulado de vinte questões distintas e correção final',()=>{
  const s=createInitialState(),n=node(),pool=questionsForModule(m.id);
  assert.equal(startSimulado(s,'modulo:'+m.id,20).ok,true);
  const a=s.progress.simulados.active;
  assert.equal(new Set(a.ids).size,20);assert.ok(a.ids.every(id=>pool.some(q=>q.id===id)));
  renderSimulados(n,s);assert.match(n.innerHTML,/As respostas só serão corrigidas após a finalização/);
  assert.equal(finishSimulado(s),false);
  for(const id of a.ids)assert.ok(answerSimulado(s,id,pool.find(q=>q.id===id).answer));
  assert.ok(finishSimulado(s));assert.equal(a.correct,20);assert.equal(a.score,100);assert.ok(validateStateForSaving(s));
 });
}
test('banco autoral filtra por subtópico e origem; avaliação alimenta revisão',()=>{
 const s=createInitialState(),n=node();
 assert.ok(updateBankFilter(s,'moduleId','CONST-01'));assert.ok(updateBankFilter(s,'subtopicId','CONST-01-001'));
 assert.ok(updateBankFilter(s,'origem','real'));verifyRealBankScope(assert,s,QUESTIONS.filter(q=>q.subtopicId==='CONST-01-001'),startBankSession);
 assert.ok(updateBankFilter(s,'origem','autoral'));assert.ok(updateBankFilter(s,'situation','nao-respondidas'));
 assert.ok(startBankSession(s));const a=s.progress.questionBank.session;
 assert.equal(a.ids.length,4);assert.ok(a.ids.every(id=>id.startsWith('Q-CONST-01-001-')));
 const q=QUESTIONS.find(q=>q.id===a.ids[0]);assert.ok(answerBankQuestion(s,q.id,q.answer));
 assert.ok(assessBankQuestion(s,q.id,'seguro'));renderQuestionBank(n,s);assert.match(n.innerHTML,/segurança/);assert.ok(validateStateForSaving(s));
});
test('flashcards reutilizam 155 diagnósticos e não alteram suas notas',()=>{
 const s=createInitialState(),n=node();renderFlashcards(n,s);assert.match(n.innerHTML,/155 subtópicos/);
 assert.ok(startFlashStudy(s));assert.equal(s.progress.flashcardStudy.session.ids.length,155);
 assert.ok(flipFlashStudy(s));assert.ok(rateFlashStudy(s,'sei'));assert.deepEqual(s.progress.diagnostics,{});assert.ok(validateStateForSaving(s));
});
test('atualização EC 142/2026 consta da aula e de questão autoral de garantias penais',()=>{
 const l=getLesson('CONST-04-007');
 assert.match(l.explanation,/EC 142\/2026/);assert.match(l.explanation,/XLVI-A, LXXX e LXXXI/);
 const q=QUESTIONS.find(q=>q.id==='Q-CONST-04-007-04');
 assert.match(q.stem,/EC 142\/2026/);assert.match(q.options[q.answer],/inciso LXXX/);
});
