/** DIR-CONSTITUCIONAL — Fase D03: somente módulos publicados. */
import { CONST_01_QUESTIONS } from './constitucional/const-01-questions.js';
import { CONST_02_QUESTIONS } from './constitucional/const-02-questions.js';
import { CONST_03_QUESTIONS } from './constitucional/const-03-questions.js';
import { CONST_04_QUESTIONS } from './constitucional/const-04-questions.js';
import { CONST_05_QUESTIONS } from './constitucional/const-05-questions.js';
import { CONST_06_QUESTIONS } from './constitucional/const-06-questions.js';
import { CONST_07_QUESTIONS } from './constitucional/const-07-questions.js';
import { CONST_08_QUESTIONS } from './constitucional/const-08-questions.js';
import { CONST_09_QUESTIONS } from './constitucional/const-09-questions.js';
import { CONST_10_QUESTIONS } from './constitucional/const-10-questions.js';
import { CONST_11_QUESTIONS } from './constitucional/const-11-questions.js';
import { CONST_12_QUESTIONS } from './constitucional/const-12-questions.js';
export const QUESTIONS = [...CONST_01_QUESTIONS, ...CONST_02_QUESTIONS, ...CONST_03_QUESTIONS, ...CONST_04_QUESTIONS, ...CONST_05_QUESTIONS, ...CONST_06_QUESTIONS, ...CONST_07_QUESTIONS, ...CONST_08_QUESTIONS, ...CONST_09_QUESTIONS, ...CONST_10_QUESTIONS, ...CONST_11_QUESTIONS, ...CONST_12_QUESTIONS];
export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);
