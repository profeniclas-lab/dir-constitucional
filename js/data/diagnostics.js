/** DIR-CONSTITUCIONAL — Fase D01: somente módulos publicados. */
import { CONST_01_DIAGNOSTICS } from './constitucional/const-01-diagnostics.js';
import { CONST_02_DIAGNOSTICS } from './constitucional/const-02-diagnostics.js';
import { CONST_03_DIAGNOSTICS } from './constitucional/const-03-diagnostics.js';
import { CONST_04_DIAGNOSTICS } from './constitucional/const-04-diagnostics.js';
export const DIAGNOSTICS = Object.freeze({...CONST_01_DIAGNOSTICS, ...CONST_02_DIAGNOSTICS, ...CONST_03_DIAGNOSTICS, ...CONST_04_DIAGNOSTICS});
export function getDiagnosticCards(module) {
  const entries = DIAGNOSTICS[module?.id];
  if (!entries || entries.length !== module.subtopics.length) return null;
  const byId = new Map(entries.map(item=>[item.subtopicId,item]));
  if(byId.size !== module.subtopics.length || !module.subtopics.every(t=>byId.has(t.id)))return null;
  return module.subtopics.map(t=>({id:`${t.id}-DIAG`,subtopicId:t.id,subtopicTitle:t.title,question:byId.get(t.id).front,answer:byId.get(t.id).back}));
}
