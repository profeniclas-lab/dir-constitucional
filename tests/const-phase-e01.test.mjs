import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,dirname,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {auditData} from './const-audit-data.mjs';
import {QUESTIONS} from '../js/data/questions.js';
import {MODULES,ALL_PLANNED_MODULES} from '../js/data/modules.js';
import {LESSONS} from '../js/data/lessons.js';
import {DIAGNOSTICS} from '../js/data/diagnostics.js';
import {TEXTOS_BASE} from '../js/data/constitutional-texts.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const base=()=>({catalog:structuredClone(ALL_PLANNED_MODULES),modules:structuredClone(MODULES),lessons:structuredClone(LESSONS),diagnostics:structuredClone(DIAGNOSTICS),questions:structuredClone(QUESTIONS)});
const fixture=()=>({id:'Q-REAL-CONST-01-E01-FIXTURE-0001',moduleId:'CONST-01',subtopicId:'CONST-01-001',type:'classica',difficulty:'media',tipo:'REAL',origem:'REAL',stem:'Item fictício apenas para testar a estrutura de importação.',options:['A','B','C','D','E'],answer:1,explanation:'Texto sintético para teste, não publicado.'});
test('E01: integridade global, vínculos, contratos, textos-base e imagens',()=>{
 const r=auditData();assert.deepEqual(r.errors,[]);assert.equal(r.totals.modules,23);
 assert.equal(r.totals.lessons,r.totals.subtopics);assert.equal(r.totals.diagnostics,r.totals.subtopics);
 assert.equal(r.totals.authors,4*r.totals.subtopics);
});
test('E01: admite questão real adicional sem mudar o contrato autoral',()=>{
 const d=base(),before=auditData(d);d.questions.push(fixture());const after=auditData(d);
 assert.deepEqual(after.errors,[]);assert.equal(after.totals.real,before.totals.real+1);assert.equal(after.totals.authors,before.totals.authors);assert.equal(after.rows[0].exercise,before.rows[0].exercise);
});
test('E01: rejeita órfãos, ID duplicado, gabarito inválido, comentário incoerente, ausência de aula e diagnóstico',()=>{
 for(const [mutate,pattern] of [
  [d=>d.questions.push(d.questions[0]),/ID duplicado/],
  [d=>d.questions[0].subtopicId='CONST-99-001',/inexistente ou incompatível/],
  [d=>d.questions[0].answer=99,/gabarito fora/],
  [d=>d.questions[0].optionComments.reverse(),/marcação dos comentários/],
  [d=>delete d.lessons['CONST-01-001'],/aula ausente/],
  [d=>d.diagnostics['CONST-01'].pop(),/exige um diagnóstico/],
  [d=>d.questions[0].options=['CERTO',' certo '],/alternativas duplicadas/],
  [d=>d.questions[0].area='POR',/área estrangeira/],
  [d=>d.catalog[0].prerequisites=['CONST-02'],/Ciclo de pré-requisitos/],
  [d=>d.questions[0].tipo='DESCONHECIDO',/origem autoral inválida/]
 ]){const d=base();mutate(d);assert.match(auditData(d).errors.join('\n'),pattern);}
});
test('E01: contexto compartilhado válido, ausência e imagem inválida não passam silenciosamente',()=>{
 const d=base(),q=fixture();q.textoBaseId='TXT-TESTE-CONST';q.imagens=[{src:'assets/questoes-reais/fixture.png',alt:'Descrição',obrigatoria:true}];d.questions.push(q);
 d.texts={...structuredClone(TEXTOS_BASE),'TXT-TESTE-CONST':{id:'TXT-TESTE-CONST',blocos:[{tipo:'paragrafo',texto:'Teste sintético'}]}};
 d.assetExists=()=>true;assert.deepEqual(auditData(d).errors,[]);
 d.assetExists=()=>false;assert.match(auditData(d).errors.join('\n'),/imagem local ausente/);
 delete d.texts[q.textoBaseId];assert.match(auditData(d).errors.join('\n'),/texto-base inexistente/);
 q.imagens[0].src='../fixture.png';assert.match(auditData(d).errors.join('\n'),/caminho de imagem inválido/);
});
test('E01: grafo ativo a partir do HTML, recursos locais e sintaxe JS',()=>{
 const html=readFileSync(resolve(root,'index.html'),'utf8'),seen=new Set(),queue=[];
 const local=p=>!(/^(?:[a-z]+:|\/\/|#)/i.test(p));
 const check=p=>{const f=resolve(root,p);assert.ok(existsSync(f)&&statSync(f).isFile(),p);return f;};
 for(const [,p] of html.matchAll(/<(?:script|link|img)\b[^>]*?\b(?:src|href)=["']([^"']+)["']/gi))if(local(p)){const f=check(p);if(p.endsWith('.js'))queue.push(f);}
 assert.ok(queue.length>=2);
 while(queue.length){
  const f=queue.pop();if(seen.has(f))continue;seen.add(f);
  const p=relative(root,f);assert.ok(!p.startsWith('..'),p);check(p);
  assert.doesNotMatch(p,/portugues\/|^content\/|questions-f\d/);
  const s=readFileSync(f,'utf8');
  for(const [,dep] of s.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"]([.][^'"]+)['"]/g))queue.push(resolve(dirname(f),dep));
  execFileSync(process.execPath,['--check',f],{stdio:'pipe'});
 }
 for(const m of MODULES)for(const suffix of ['diagnostics','lessons','questions'])assert.ok(seen.has(resolve(root,'js/data/constitucional/'+m.id.toLowerCase()+'-'+suffix+'.js')));
});
