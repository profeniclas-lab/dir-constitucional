/** DIR-CONSTITUCIONAL: inspeção somente leitura. Não interpreta texto livre como ID. */
import { APP_ID, CONTENT_AREA } from '../config/identity.js';
const object = value => value !== null && typeof value === 'object';
const MAX_NODES = 500000, MAX_DEPTH = 64, MAX_ISSUES = 12;
const MODULE = /^CONST-\d{2,}$/;
const TOPIC = /^CONST-\d{2,}-\d{3,}(?:-DIAG)?$/;
const QUESTION = /^Q-(?:REAL-)?CONST-\d{2,}-[A-Z0-9-]+$/;
const ID_FIELDS = /(?:^id$|^ids$|^qid$|^key$|^module$|^scope$|Id$|Ids$)/i;
const ID_ARRAYS = /(?:^ids$|Ids$|^questions$|^reviewQueue$)/i;
const ID_MAPS = new Set(['modules','diagnostics','exercises','lessons','flashcards','questionHistory','reviewSchedule','reviewAttempts']);
const sentinel = value => value == null || value==='' || ['todos','todas','sem-modulo','sem-subtopico'].includes(value);
const badIdentifier = value => typeof value === 'string' && value.trim().split(/[:|/]/).some(part => {
  if (/^(?:pt-estudo|info-estudo|adm-estudo|dir-adm|mat-raclog-estudo)$/i.test(part)) return true;
  if (/^Q-/i.test(part)) return !QUESTION.test(part);
  if (/^CONST-/i.test(part)) return !MODULE.test(part)&&!TOPIC.test(part);
  if (/^(?:SIM)-\d+$/.test(part)) return false;
  return /^[A-Z][A-Z0-9]*-\d+/i.test(part);
});
const matchesField = (key, value) => {
  if (sentinel(value)) return true;
  if (typeof value !== 'string') return false;
  if (/^(?:selected)?moduleId$/i.test(key) || key==='module') return MODULE.test(value);
  if (/^(?:selected)?subtopicId$/i.test(key)) return TOPIC.test(value);
  if (/^(?:questionId|qid)$/i.test(key)) return QUESTION.test(value);
  if (key==='area') return value===CONTENT_AREA || (value.startsWith('modulo:') && MODULE.test(value.slice(7)));
  if (key==='scope') return value===CONTENT_AREA || value==='todas' || (value.startsWith('modulo:') && MODULE.test(value.slice(7)));
  return !badIdentifier(value);
};
const pathPart = key => /^[a-z_$][\w$]*$/i.test(key) ? '.'+key : '['+JSON.stringify(key.slice(0,70))+']';

export function inspectProgressIdentity(state) {
  const issues=[], push=path=>{if(issues.length<MAX_ISSUES)issues.push(path.slice(0,220));};
  if(state?.appId!==APP_ID)push('state.appId');
  const stack=[];
  for(const part of ['progress','navigation','preferences','metadata'])if(object(state?.[part]))stack.push({value:state[part],path:'state.'+part,depth:0,part,idArray:false});
  const visited=new WeakSet();
  let inspected=0,truncated=false;
  while(stack.length&&issues.length<MAX_ISSUES){
    const node=stack.pop(), value=node.value;
    if(++inspected>MAX_NODES||node.depth>MAX_DEPTH){truncated=true;break;}
    if(!object(value)){
      if(node.idArray&&(![MODULE,TOPIC,QUESTION].some(re=>typeof value==='string'&&re.test(value))&&!sentinel(value)))push(node.path);
      continue;
    }
    if(visited.has(value))continue;
    visited.add(value);
    if(Array.isArray(value)){
      for(let index=value.length-1;index>=0;index--)stack.push({value:value[index],path:node.path+'['+index+']',depth:node.depth+1,part:String(index),idArray:node.idArray});
      continue;
    }
    for(const [key,child] of Object.entries(value)){
      if(++inspected>MAX_NODES){truncated=true;break;}
      const path=node.path+pathPart(key);
      if(['__proto__','constructor','prototype'].includes(key))push(path);
      if(badIdentifier(key))push(path);
      // Only the root progress maps have mandatory ID-shaped keys.
      if(node.depth===1&&node.path==='state.progress.'+node.part&&ID_MAPS.has(node.part)){
        const valid=['modules','diagnostics','exercises'].includes(node.part)?MODULE:
          ['lessons','flashcards'].includes(node.part)?TOPIC:QUESTION;
        if(!valid.test(key))push(path);
      }
      if(key==='appId'&&child!==APP_ID)push(path);
      if((ID_FIELDS.test(key)||key==='area')&&!object(child)&&!matchesField(key,child))push(path);
      if(/^(?:selected)?(?:moduleId|subtopicId)$|^(?:questionId|qid|area|appId)$/i.test(key)&&object(child))push(path);
      if(node.idArray&&badIdentifier(child))push(path);
      if(object(child))stack.push({value:child,path,depth:node.depth+1,part:key,idArray:Array.isArray(child)&&ID_ARRAYS.test(key)});
    }
    if(truncated)break;
  }
  if(truncated)push('state.progress: limite de verificação atingido');
  return {ok:issues.length===0&&!truncated,issues,inspected,truncated};
}
