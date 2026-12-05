/** Auditoria somente leitura dos dados publicados; aceita crescimento do banco real. */
import { MODULES, ALL_PLANNED_MODULES, validateCatalog } from '../js/data/modules.js';
import { LESSONS } from '../js/data/lessons.js';
import { DIAGNOSTICS } from '../js/data/diagnostics.js';
import { QUESTIONS } from '../js/data/questions.js';
import { TEXTOS_BASE } from '../js/data/constitutional-texts.js';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
export const isReal=q=>q?.tipo==='REAL'||q?.origem==='REAL';
export const authorQuestions=qs=>qs.filter(q=>!isReal(q));
const filled=v=>typeof v==='string'&&v.trim().length>0;
const norm=v=>String(v??'').normalize('NFKC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim();
const types=new Set(['ce','classica','vf','vfseq','afirmacoes','combinacao','associacao','lacunas','exceto']);
const mediaPath=/^assets\/questoes-reais\/[a-z0-9\/_-]+\.(png|jpe?g|webp|gif)$/i;
const blocks=new Set(['titulo','subtitulo','paragrafo','citacao','nota','tabela','imagem']);
const count=(items,key)=>Object.fromEntries([...new Set(items.map(key))].sort().map(k=>[k,items.filter(i=>key(i)===k).length]));
export function auditData({catalog=ALL_PLANNED_MODULES,modules=MODULES,lessons=LESSONS,diagnostics=DIAGNOSTICS,questions=QUESTIONS,texts=TEXTOS_BASE,assetExists=p=>{const f=resolve(root,p);return existsSync(f)&&statSync(f).isFile()}}={}){
 const errors=validateCatalog(catalog), warnings=[];
 const err=(id,message)=>errors.push(id+': '+message);
 const warn=(id,message)=>warnings.push({id,message});
 const active=new Map(modules.map(m=>[m.id,m]));
 const topics=new Map(modules.flatMap(m=>m.subtopics.map(t=>[t.id,{...t,moduleId:m.id}])));
 const keys=new Set(), stems=new Map(), examples=new Map(), usedTexts=new Set();
 const checkFields=(o,fields,id)=>{for(const f of fields)if(!filled(o?.[f]))err(id,'campo vazio '+f)};
 const checkMedia=(item,id)=>{
   if(!item||!filled(item.src)||!mediaPath.test(item.src)||item.src.includes('..')){err(id,'caminho de imagem inválido');return;}
   if(!assetExists(item.src))err(id,'imagem local ausente '+item.src);
   if(!filled(item.alt))warn(id,'imagem sem descrição alternativa');
 };
 for(const [id,t] of Object.entries(texts)){
   if(!t||typeof t!=='object'){err(id,'texto-base inválido');continue;}
   if(t.id!=null&&t.id!==id)err(id,'identificador de texto-base divergente');
   if(!Array.isArray(t.blocos)||!t.blocos.length){err(id,'texto-base sem blocos');continue;}
   for(const b of t.blocos){
     if(!blocks.has(b?.tipo)){err(id,'tipo de bloco inválido');continue;}
     if(b.tipo==='imagem')checkMedia(b,id);
     else if(b.tipo==='tabela'){if(!Array.isArray(b.linhas)||!b.linhas.length||b.linhas.some(r=>!Array.isArray(r)||!r.length))err(id,'tabela sem linhas válidas');}
     else if(!filled(b.texto)&&!(Array.isArray(b.segmentos)&&b.segmentos.length&&b.segmentos.every(s=>filled(s?.texto))))err(id,'bloco textual vazio');
   }
 }
 for(const [id,l] of Object.entries(lessons)){
   if(!topics.has(id)||l?.id!==id)err(id,'aula órfã ou ID divergente');
   checkFields(l,['objective','concept','explanation','example','examTip','summary','reviewQuestion','reviewAnswer'],id);
 }
 for(const [id,ds] of Object.entries(diagnostics)){
   if(!active.has(id)||!Array.isArray(ds)){err(id,'diagnóstico órfão ou inválido');continue;}
   const seen=new Set();
   for(const d of ds){
     if(topics.get(d?.subtopicId)?.moduleId!==id||seen.has(d?.subtopicId))err(id,'diagnóstico duplicado ou fora do módulo: '+d?.subtopicId);
     seen.add(d?.subtopicId);checkFields(d,['front','back'],d?.subtopicId);
   }
 }
 for(const q of questions){
   const id=q?.id||'(sem ID)',topic=topics.get(q?.subtopicId),real=isReal(q);
   if(!q||typeof q!=='object'){err(id,'questão inválida');continue;}
   if(keys.has(id))err(id,'ID duplicado');keys.add(id);
   if(!active.has(q.moduleId)||topic?.moduleId!==q.moduleId)err(id,'módulo/subtópico inexistente ou incompatível');
   if(!(real?/^Q-REAL-CONST-\d{2}-[A-Z0-9-]+$/:/^Q-CONST-\d{2}-\d{3}-\d{2}$/).test(id)||!id.startsWith((real?'Q-REAL-':'Q-')+q.moduleId+'-'))err(id,'ID incompatível com identidade/origem');
   if(q.area!=null&&q.area!=='CONST')err(id,'área estrangeira');
   if(!types.has(q.type)||!['facil','media','dificil'].includes(q.difficulty))err(id,'formato/dificuldade inválido');
   checkFields(q,['stem','explanation'],id);
   if(real){if(q.tipo!=='REAL'&&q.origem!=='REAL')err(id,'origem real ausente');}
   else{
     if(q.tipo!=='AUTORAL'||q.origem!=='AUTORAL_INEDITA')err(id,'origem autoral inválida');
     if(q.topic!==topic?.title||!id.startsWith('Q-'+q.subtopicId+'-'))err(id,'título/ID do subtópico divergente');
     checkFields(q,['concept','trap','examTip','newExample','challenge','legalBasis'],id);
     const ex=norm(q.newExample);if(examples.has(ex))warn(id,'exemplo repetido: '+examples.get(ex));else examples.set(ex,id);
   }
   if(!Array.isArray(q.options)||q.options.length<2||!q.options.every(filled)){err(id,'alternativas inválidas');continue;}
   if(new Set(q.options.map(norm)).size!==q.options.length)err(id,'alternativas duplicadas após normalização');
   if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)err(id,'gabarito fora das alternativas');
   if(q.type==='ce'&&(q.options.length!==2||q.options.map(norm).join('|')!=='certo|errado'))err(id,'ordem C/E inválida');
   if(!real&&q.type!=='ce'&&q.options.length!==4)err(id,'autoral sem quatro alternativas');
   if(!real||q.optionComments!=null){
     if(!Array.isArray(q.optionComments)||q.optionComments.length!==q.options.length||!q.optionComments.every(filled))err(id,'comentários incompatíveis');
     else if(!real&&(q.optionComments.filter(c=>c.startsWith('Correta: ')).length!==1||!q.optionComments[q.answer]?.startsWith('Correta: ')||q.optionComments.some((c,i)=>i!==q.answer&&!c.startsWith('Incorreta: '))))err(id,'marcação dos comentários diverge do gabarito');
   }
   const stem=norm(q.stem);if(stems.has(stem))warn(id,'enunciado repetido: '+stems.get(stem));else stems.set(stem,id);
   if(q.materialPendente===true)err(id,'material pendente no banco publicado');
   if(q.textoBaseId){usedTexts.add(q.textoBaseId);if(!Object.hasOwn(texts,q.textoBaseId))err(id,'texto-base inexistente '+q.textoBaseId);}
   if(q.textoBaseId&&q.textoBase)warn(id,'texto-base duplicado por ID e inline');
   const media=Array.isArray(q.imagens)?q.imagens:q.imagemQuestao?[{src:q.imagemQuestao,alt:q.imagemAlt}]:[];
   if(q.imagemObrigatoria&&!media.length)err(id,'imagem obrigatória ausente');
   for(const item of media)checkMedia(item,id);
 }
 for(const id of Object.keys(texts))if(!usedTexts.has(id))warn(id,'texto-base sem questão vinculada');
 const rows=[];
 for(const m of modules){
   const qs=questions.filter(q=>q?.moduleId===m.id),authors=authorQuestions(qs);
   for(const t of m.subtopics){
     if(!Object.hasOwn(lessons,t.id))err(t.id,'aula ausente');
     if((Array.isArray(diagnostics[m.id])?diagnostics[m.id]:[]).filter(d=>d.subtopicId===t.id).length!==1)err(t.id,'exige um diagnóstico');
     const a=authors.filter(q=>q.subtopicId===t.id);
     if(a.length!==4||a.filter(q=>q.difficulty==='media').length!==2||a.filter(q=>q.difficulty==='dificil').length!==2||a.filter(q=>q.type==='ce'&&q.difficulty==='media').length!==1||a.filter(q=>q.type==='ce').length!==1)err(t.id,'contrato Opção A não atendido');
   }
   if(authors.filter(q=>q.difficulty==='dificil').length<6||qs.length<20)err(m.id,'quantidade insuficiente para exercício ou simulado');
   rows.push({id:m.id,title:m.title,priority:m.priority,conditional:m.conditional,subtopics:m.subtopics.length,lessons:m.subtopics.filter(t=>Object.hasOwn(lessons,t.id)).length,diagnostics:(Array.isArray(diagnostics[m.id])?diagnostics[m.id]:[]).length,authors:authors.length,real:qs.filter(isReal).length,total:qs.length,medium:authors.filter(q=>q.difficulty==='media').length,hard:authors.filter(q=>q.difficulty==='dificil').length,exercise:authors.filter(q=>q.difficulty==='media').length+6,simulado:20,formats:count(authors,q=>q.type)});
 }
 const authors=authorQuestions(questions),nonCE=authors.filter(q=>q.type!=='ce');
 return {errors,warnings,rows,totals:{modules:modules.length,subtopics:topics.size,lessons:Object.keys(lessons).length,diagnostics:Object.values(diagnostics).reduce((n,d)=>n+(Array.isArray(d)?d.length:0),0),questions:questions.length,authors:authors.length,real:questions.filter(isReal).length,formats:count(authors,q=>q.type),difficulty:count(authors,q=>q.difficulty),answersCE:count(authors.filter(q=>q.type==='ce'),q=>q.answer),answersOther:count(nonCE,q=>q.answer),texts:Object.keys(texts).length}};
}

/** Exercita filtro de origem sem assumir que o banco de questões reais está vazio. */
export function verifyRealBankScope(assert,state,questions,startBankSession){
 state=structuredClone(state); // sessão real independente, não altera a trilha autoral em teste.
 const expected=questions.filter(isReal).map(q=>q.id).sort();
 assert.equal(startBankSession(state),expected.length>0);
 if(expected.length)assert.deepEqual([...state.progress.questionBank.session.ids].sort(),expected);
}
