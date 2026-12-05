import {authorQuestions,verifyRealBankScope} from './const-audit-data.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {ALL_PLANNED_MODULES as catalog,MODULES,PENDING_MODULES,validateCatalog,getModuleById,getSubtopicById} from '../js/data/modules.js';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {LESSONS} from '../js/data/lessons.js';
import {DIAGNOSTICS} from '../js/data/diagnostics.js';
import {createInitialState} from '../js/core/state.js';
import {renderModules} from '../js/features/modules.js';
import {startSimulado} from '../js/features/simulados.js';
import {startBankSession} from '../js/features/banco-questoes.js';
import {readFileSync} from 'node:fs';
const clone=()=>structuredClone(catalog);
test('matriz completa: 23 módulos, 155 subtópicos, IDs sequenciais e sem colisão',()=>{
 assert.equal(catalog.length,23);
 const topics=catalog.flatMap(m=>m.subtopics);
 assert.equal(topics.length,155);
 assert.equal(new Set(topics.map(t=>t.id)).size,topics.length);
 assert.deepEqual(validateCatalog(),[]);
 catalog.forEach((m,i)=>{
  assert.equal(m.id,'CONST-'+String(i+1).padStart(2,'0'));
  assert.ok(m.subtopics.length>=5);
  m.subtopics.forEach((t,j)=>assert.equal(t.id,m.id+'-'+String(j+1).padStart(3,'0')));
 });
});
test('prioridades e pré-requisitos em ordem topológica',()=>{
 const seen=new Set();
 for(const m of catalog){
  assert.ok(m.prerequisites.every(p=>seen.has(p)));
  assert.ok(['alta','media','baixa'].includes(m.priority));
  seen.add(m.id);
 }
 assert.equal(catalog.find(m=>m.id==='CONST-12').priority,'alta');
 assert.deepEqual(catalog.filter(m=>m.conditional).map(m=>m.id),['CONST-23']);
});
test('matriz preservada por congelamento',()=>{
 assert.ok(Object.isFrozen(catalog));
 for(const m of catalog){assert.ok(Object.isFrozen(m));assert.ok(Object.isFrozen(m.prerequisites));assert.ok(Object.isFrozen(m.subtopics));assert.ok(m.subtopics.every(Object.isFrozen));}
});
test('validador rejeita dados inválidos',()=>{
 for(const mutate of [
  a=>a[0].area='POR',a=>a[0].status='outro',a=>a[0].priority='outro',a=>a[0].objective='',
  a=>a[0].subtopics[0].id='CONST-02-001',a=>a[0].subtopics[1].id=a[0].subtopics[0].id,
  a=>a[0].subtopics=[],a=>a[0].prerequisites=['CONST-99'],a=>a[0].prerequisites=['CONST-01'],
  a=>a[0].prerequisites=['CONST-02'],a=>a[0].conditional=null,a=>a[1].id=a[0].id
 ]){const a=clone();mutate(a);assert.ok(validateCatalog(a).length>0);}
 assert.ok(validateCatalog(null).length);
});
test('catálogo completo entra no motor pedagógico',()=>{
 assert.equal(MODULES.length,23);assert.equal(PENDING_MODULES.length,0);
 for(const m of PENDING_MODULES){assert.equal(m.status,'planejado');assert.equal(getModuleById(m.id),null);assert.deepEqual(questionsForModule(m.id),[]);for(const t of m.subtopics)assert.equal(getSubtopicById(t.id),null);}
 assert.equal(authorQuestions(QUESTIONS).length,MODULES.reduce((n,m)=>n+4*m.subtopics.length,0));assert.equal(Object.keys(LESSONS).length,155);assert.equal(Object.keys(DIAGNOSTICS).length,23);
 const s=createInitialState();
 assert.equal(startBankSession(s),true);assert.equal(startSimulado(s,'modulo:CONST-99',20).ok,false);
});
test('catálogo completo clicável, prioridade e aviso regional',()=>{
 const node={innerHTML:''};
 renderModules(node,createInitialState());
 assert.match(node.innerHTML,/23 módulos planejados · 23 disponíveis · 0 em preparação/);
 assert.match(node.innerHTML,/Somente se previsto no edital/);
 assert.equal((node.innerHTML.match(/<article class="module-card"/g)||[]).length,0);
 assert.equal((node.innerHTML.match(/data-module-id=/g)||[]).length,23);
 assert.match(node.innerHTML,/priority-alta/);
 assert.match(node.innerHTML,/Todos os módulos cadastrados estão disponíveis/);
});
test('CSV espelha os IDs da matriz e as metas pedagógicas',()=>{
 const csv=readFileSync('docs/FASE_C_MATRIZ_CURRICULAR.csv','utf8');
 const rows=csv.trim().split(/\r?\n/).slice(1);
 assert.equal(rows.length,catalog.flatMap(m=>m.subtopics).length);
 for(const m of catalog)for(const t of m.subtopics)assert.equal(rows.filter(r=>r.includes(';'+t.id+';')).length,1);
 assert.ok(rows.every(r=>r.endsWith(';1;1;4')));
});
