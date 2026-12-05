/** DIR-CONSTITUCIONAL — Fase D01: somente módulos publicados. */
import { CONST_01_LESSONS } from './constitucional/const-01-lessons.js';
import { CONST_02_LESSONS } from './constitucional/const-02-lessons.js';
import { CONST_03_LESSONS } from './constitucional/const-03-lessons.js';
import { CONST_04_LESSONS } from './constitucional/const-04-lessons.js';
export const LESSONS = Object.freeze({...CONST_01_LESSONS, ...CONST_02_LESSONS, ...CONST_03_LESSONS, ...CONST_04_LESSONS});
export const getLesson = id => LESSONS[id] || null;
