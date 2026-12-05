/** DIR-CONSTITUCIONAL — Fase D06: somente módulos publicados. */
import { CONST_01_DIAGNOSTICS } from './constitucional/const-01-diagnostics.js';
import { CONST_02_DIAGNOSTICS } from './constitucional/const-02-diagnostics.js';
import { CONST_03_DIAGNOSTICS } from './constitucional/const-03-diagnostics.js';
import { CONST_04_DIAGNOSTICS } from './constitucional/const-04-diagnostics.js';
import { CONST_05_DIAGNOSTICS } from './constitucional/const-05-diagnostics.js';
import { CONST_06_DIAGNOSTICS } from './constitucional/const-06-diagnostics.js';
import { CONST_07_DIAGNOSTICS } from './constitucional/const-07-diagnostics.js';
import { CONST_08_DIAGNOSTICS } from './constitucional/const-08-diagnostics.js';
import { CONST_09_DIAGNOSTICS } from './constitucional/const-09-diagnostics.js';
import { CONST_10_DIAGNOSTICS } from './constitucional/const-10-diagnostics.js';
import { CONST_11_DIAGNOSTICS } from './constitucional/const-11-diagnostics.js';
import { CONST_12_DIAGNOSTICS } from './constitucional/const-12-diagnostics.js';
import { CONST_13_DIAGNOSTICS } from './constitucional/const-13-diagnostics.js';
import { CONST_14_DIAGNOSTICS } from './constitucional/const-14-diagnostics.js';
import { CONST_15_DIAGNOSTICS } from './constitucional/const-15-diagnostics.js';
import { CONST_16_DIAGNOSTICS } from './constitucional/const-16-diagnostics.js';
import { CONST_17_DIAGNOSTICS } from './constitucional/const-17-diagnostics.js';
import { CONST_18_DIAGNOSTICS } from './constitucional/const-18-diagnostics.js';
import { CONST_19_DIAGNOSTICS } from './constitucional/const-19-diagnostics.js';
import { CONST_20_DIAGNOSTICS } from './constitucional/const-20-diagnostics.js';
import { CONST_21_DIAGNOSTICS } from './constitucional/const-21-diagnostics.js';
import { CONST_22_DIAGNOSTICS } from './constitucional/const-22-diagnostics.js';
import { CONST_23_DIAGNOSTICS } from './constitucional/const-23-diagnostics.js';
export const DIAGNOSTICS = Object.freeze({...CONST_01_DIAGNOSTICS, ...CONST_02_DIAGNOSTICS, ...CONST_03_DIAGNOSTICS, ...CONST_04_DIAGNOSTICS, ...CONST_05_DIAGNOSTICS, ...CONST_06_DIAGNOSTICS, ...CONST_07_DIAGNOSTICS, ...CONST_08_DIAGNOSTICS, ...CONST_09_DIAGNOSTICS, ...CONST_10_DIAGNOSTICS, ...CONST_11_DIAGNOSTICS, ...CONST_12_DIAGNOSTICS, ...CONST_13_DIAGNOSTICS, ...CONST_14_DIAGNOSTICS, ...CONST_15_DIAGNOSTICS, ...CONST_16_DIAGNOSTICS, ...CONST_17_DIAGNOSTICS, ...CONST_18_DIAGNOSTICS, ...CONST_19_DIAGNOSTICS, ...CONST_20_DIAGNOSTICS, ...CONST_21_DIAGNOSTICS, ...CONST_22_DIAGNOSTICS, ...CONST_23_DIAGNOSTICS});
export function getDiagnosticCards(module) {
  const entries = DIAGNOSTICS[module?.id];
  if (!entries || entries.length !== module.subtopics.length) return null;
  const byId = new Map(entries.map(item=>[item.subtopicId,item]));
  if(byId.size !== module.subtopics.length || !module.subtopics.every(t=>byId.has(t.id)))return null;
  return module.subtopics.map(t=>({id:`${t.id}-DIAG`,subtopicId:t.id,subtopicTitle:t.title,question:byId.get(t.id).front,answer:byId.get(t.id).back}));
}
