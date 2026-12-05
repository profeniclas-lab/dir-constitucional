// Registro compartilhado de textos-base de Direito Constitucional.
export const TEXTOS_BASE = Object.freeze({
  "TXT-REAL-CRMV-RN-2026-54-58": {
    "id": "TXT-REAL-CRMV-RN-2026-54-58",
    "titulo": "Situação hipotética — itens 54 a 58",
    "fonte": "Quadrix — CRMV-RN — Agente Administrativo (2026)",
    "blocos": [
      {
        "tipo": "paragrafo",
        "texto": "Um cidadão apresentou um requerimento, perante um órgão municipal, com o objetivo de esclarecer uma situação jurídica referente a um imóvel localizado sob a jurisdição do município. Ocorreu, porém, que o pedido foi liminarmente indeferido, sob o fundamento da ausência de documentos necessários à instrução do processo."
      }
    ]
  }
});
export const getTextoBase = id => TEXTOS_BASE[id] || null;
