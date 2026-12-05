// Fase B: nenhuma questão herdada é importada.
export const QUESTIONS = [];
export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);
