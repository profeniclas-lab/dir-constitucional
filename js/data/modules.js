/** DIR-CONSTITUCIONAL — Fase B: catálogo vazio até a aprovação curricular. */
import { CONTENT_AREA, APP_SUBTITLE } from '../config/identity.js';
export const AREAS = Object.freeze({ [CONTENT_AREA]: APP_SUBTITLE });
export const ALL_PLANNED_MODULES = Object.freeze([]);
export const MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status==='disponivel'));
export const PENDING_MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status!=='disponivel'));
export function getModuleById(id) { return MODULES.find(m=>m.id===id)||null; }
export function getSubtopicById(id) {
  for (const module of MODULES) { const subtopic=module.subtopics.find(t=>t.id===id);
    if(subtopic)return {module,subtopic}; }
  return null;
}
export function validateCatalog() {
  const errors=[],ids=new Set();
  for(const m of ALL_PLANNED_MODULES){
    if(ids.has(m.id))errors.push(`ID duplicado: ${m.id}`);
    ids.add(m.id);
    if(!AREAS[m.area])errors.push(`Área inválida: ${m.id}`);
    if(!Array.isArray(m.subtopics)||!m.subtopics.length)errors.push(`Sem subtópicos: ${m.id}`);
    for(const t of m.subtopics||[]) {
      if(ids.has(t.id))errors.push(`ID duplicado: ${t.id}`);
      ids.add(t.id);
      if(!t.id.startsWith(m.id+'-'))errors.push(`Vínculo inválido: ${t.id}`);
    }
  }
  return errors;
}
