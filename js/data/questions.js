/** DIR-CONSTITUCIONAL — Fase D01: somente módulos publicados. */
import { CONST_01_QUESTIONS } from './constitucional/const-01-questions.js';
import { CONST_02_QUESTIONS } from './constitucional/const-02-questions.js';
import { CONST_03_QUESTIONS } from './constitucional/const-03-questions.js';
import { CONST_04_QUESTIONS } from './constitucional/const-04-questions.js';
export const QUESTIONS = [...CONST_01_QUESTIONS, ...CONST_02_QUESTIONS, ...CONST_03_QUESTIONS, ...CONST_04_QUESTIONS];
export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);
