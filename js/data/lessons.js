/** DIR-CONSTITUCIONAL — Fase D04: somente módulos publicados. */
import { CONST_01_LESSONS } from './constitucional/const-01-lessons.js';
import { CONST_02_LESSONS } from './constitucional/const-02-lessons.js';
import { CONST_03_LESSONS } from './constitucional/const-03-lessons.js';
import { CONST_04_LESSONS } from './constitucional/const-04-lessons.js';
import { CONST_05_LESSONS } from './constitucional/const-05-lessons.js';
import { CONST_06_LESSONS } from './constitucional/const-06-lessons.js';
import { CONST_07_LESSONS } from './constitucional/const-07-lessons.js';
import { CONST_08_LESSONS } from './constitucional/const-08-lessons.js';
import { CONST_09_LESSONS } from './constitucional/const-09-lessons.js';
import { CONST_10_LESSONS } from './constitucional/const-10-lessons.js';
import { CONST_11_LESSONS } from './constitucional/const-11-lessons.js';
import { CONST_12_LESSONS } from './constitucional/const-12-lessons.js';
import { CONST_13_LESSONS } from './constitucional/const-13-lessons.js';
import { CONST_14_LESSONS } from './constitucional/const-14-lessons.js';
import { CONST_15_LESSONS } from './constitucional/const-15-lessons.js';
import { CONST_16_LESSONS } from './constitucional/const-16-lessons.js';
export const LESSONS = Object.freeze({...CONST_01_LESSONS, ...CONST_02_LESSONS, ...CONST_03_LESSONS, ...CONST_04_LESSONS, ...CONST_05_LESSONS, ...CONST_06_LESSONS, ...CONST_07_LESSONS, ...CONST_08_LESSONS, ...CONST_09_LESSONS, ...CONST_10_LESSONS, ...CONST_11_LESSONS, ...CONST_12_LESSONS, ...CONST_13_LESSONS, ...CONST_14_LESSONS, ...CONST_15_LESSONS, ...CONST_16_LESSONS});
export const getLesson = id => LESSONS[id] || null;
