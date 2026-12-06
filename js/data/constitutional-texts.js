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
  },
  "TXT-REAL-TCE-RN-2009-59-60": {
    "id": "TXT-REAL-TCE-RN-2009-59-60",
    "titulo": "Comando comum — itens 59 e 60",
    "fonte": "CESPE/UnB — TCE-RN — Assessor Técnico Jurídico (2009), caderno de prova: https://arquivos.qconcursos.com/prova/arquivo_prova/970/cespe-2009-tce-rn-assessor-tecnico-juridico-prova.pdf",
    "blocos": [
      {
        "tipo": "paragrafo",
        "texto": "Com base nas disposições da Constituição do Estado do Rio Grande do Norte, julgue os seguintes itens, acerca dos municípios."
      }
    ]
  }
});
export const getTextoBase = id => TEXTOS_BASE[id] || null;
