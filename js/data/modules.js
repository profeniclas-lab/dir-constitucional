/** DIR-CONSTITUCIONAL — Fase C: matriz curricular; publicação depende de módulos completos. */
import { CONTENT_AREA, APP_SUBTITLE } from '../config/identity.js';
export const AREAS = Object.freeze({ [CONTENT_AREA]: APP_SUBTITLE });
const catalog = [
  {
    "id": "CONST-01",
    "area": "CONST",
    "title": "Teoria da Constituição e classificações",
    "priority": "alta",
    "objective": "Distinguir conceitos, classificações e efeitos das normas constitucionais.",
    "prerequisites": [],
    "status": "disponivel",
    "legalBasis": "CF/1988 (estrutura e disposições gerais)",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-01-001",
        "title": "Conceito, objeto e sentidos da Constituição",
        "priority": "alta"
      },
      {
        "id": "CONST-01-002",
        "title": "Classificações das constituições",
        "priority": "alta"
      },
      {
        "id": "CONST-01-003",
        "title": "Supremacia e rigidez constitucional",
        "priority": "alta"
      },
      {
        "id": "CONST-01-004",
        "title": "Estrutura da CF/1988 e ADCT",
        "priority": "alta"
      },
      {
        "id": "CONST-01-005",
        "title": "Aplicabilidade e eficácia das normas constitucionais",
        "priority": "alta"
      },
      {
        "id": "CONST-01-006",
        "title": "Interpretação constitucional e princípios interpretativos",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-02",
    "area": "CONST",
    "title": "Poder constituinte e emendas constitucionais",
    "priority": "alta",
    "objective": "Diferenciar poderes constituintes e identificar limites à reforma constitucional.",
    "prerequisites": [
      "CONST-01"
    ],
    "status": "disponivel",
    "legalBasis": "CF, art. 60 e ADCT",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-02-001",
        "title": "Poder constituinte originário",
        "priority": "alta"
      },
      {
        "id": "CONST-02-002",
        "title": "Poder constituinte derivado reformador",
        "priority": "alta"
      },
      {
        "id": "CONST-02-003",
        "title": "Poder constituinte decorrente",
        "priority": "alta"
      },
      {
        "id": "CONST-02-004",
        "title": "Procedimento de emenda constitucional",
        "priority": "alta"
      },
      {
        "id": "CONST-02-005",
        "title": "Limites formais, circunstanciais e materiais",
        "priority": "alta"
      },
      {
        "id": "CONST-02-006",
        "title": "Cláusulas pétreas e mutação constitucional",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-03",
    "area": "CONST",
    "title": "Princípios fundamentais",
    "priority": "alta",
    "objective": "Reconhecer os fundamentos e objetivos da República e seus princípios internacionais.",
    "prerequisites": [
      "CONST-01"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 1º–4º",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-03-001",
        "title": "Fundamentos da República",
        "priority": "alta"
      },
      {
        "id": "CONST-03-002",
        "title": "Soberania popular e democracia",
        "priority": "alta"
      },
      {
        "id": "CONST-03-003",
        "title": "Separação e harmonia dos Poderes",
        "priority": "alta"
      },
      {
        "id": "CONST-03-004",
        "title": "Objetivos fundamentais",
        "priority": "alta"
      },
      {
        "id": "CONST-03-005",
        "title": "Princípios das relações internacionais",
        "priority": "alta"
      },
      {
        "id": "CONST-03-006",
        "title": "Forma de Estado, forma e sistema de governo",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-04",
    "area": "CONST",
    "title": "Direitos e deveres individuais e coletivos",
    "priority": "alta",
    "objective": "Aplicar direitos e garantias fundamentais a situações típicas de prova.",
    "prerequisites": [
      "CONST-03"
    ],
    "status": "disponivel",
    "legalBasis": "CF, art. 5º",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-04-001",
        "title": "Direitos à vida, igualdade e liberdade",
        "priority": "alta"
      },
      {
        "id": "CONST-04-002",
        "title": "Liberdade de expressão, crença e consciência",
        "priority": "alta"
      },
      {
        "id": "CONST-04-003",
        "title": "Privacidade, domicílio e sigilo",
        "priority": "alta"
      },
      {
        "id": "CONST-04-004",
        "title": "Associação e reunião",
        "priority": "alta"
      },
      {
        "id": "CONST-04-005",
        "title": "Propriedade e função social",
        "priority": "alta"
      },
      {
        "id": "CONST-04-006",
        "title": "Legalidade, segurança jurídica e acesso à Justiça",
        "priority": "alta"
      },
      {
        "id": "CONST-04-007",
        "title": "Garantias penais e processuais",
        "priority": "alta"
      },
      {
        "id": "CONST-04-008",
        "title": "Direito à informação, petição e certidões",
        "priority": "alta"
      },
      {
        "id": "CONST-04-009",
        "title": "Aplicação e limites dos direitos fundamentais",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-05",
    "area": "CONST",
    "title": "Remédios constitucionais",
    "priority": "alta",
    "objective": "Distinguir instrumentos constitucionais de tutela de direitos.",
    "prerequisites": [
      "CONST-04"
    ],
    "status": "disponivel",
    "legalBasis": "CF, art. 5º, LXVIII–LXXIII",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-05-001",
        "title": "Habeas corpus",
        "priority": "alta"
      },
      {
        "id": "CONST-05-002",
        "title": "Mandado de segurança individual",
        "priority": "alta"
      },
      {
        "id": "CONST-05-003",
        "title": "Mandado de segurança coletivo",
        "priority": "alta"
      },
      {
        "id": "CONST-05-004",
        "title": "Mandado de injunção",
        "priority": "alta"
      },
      {
        "id": "CONST-05-005",
        "title": "Habeas data",
        "priority": "alta"
      },
      {
        "id": "CONST-05-006",
        "title": "Ação popular",
        "priority": "alta"
      },
      {
        "id": "CONST-05-007",
        "title": "Cabimento comparado dos remédios constitucionais",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-06",
    "area": "CONST",
    "title": "Direitos sociais",
    "priority": "alta",
    "objective": "Identificar direitos sociais e trabalhistas previstos na Constituição.",
    "prerequisites": [
      "CONST-04"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 6º–11",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-06-001",
        "title": "Catálogo de direitos sociais",
        "priority": "alta"
      },
      {
        "id": "CONST-06-002",
        "title": "Direitos dos trabalhadores urbanos e rurais",
        "priority": "alta"
      },
      {
        "id": "CONST-06-003",
        "title": "Direitos de trabalhadores domésticos",
        "priority": "alta"
      },
      {
        "id": "CONST-06-004",
        "title": "Liberdade sindical",
        "priority": "alta"
      },
      {
        "id": "CONST-06-005",
        "title": "Direito de greve",
        "priority": "alta"
      },
      {
        "id": "CONST-06-006",
        "title": "Representação dos trabalhadores",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-07",
    "area": "CONST",
    "title": "Nacionalidade",
    "priority": "media",
    "objective": "Diferenciar brasileiros natos e naturalizados e as hipóteses constitucionais relativas à nacionalidade.",
    "prerequisites": [
      "CONST-04"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 12–13",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-07-001",
        "title": "Nacionalidade originária",
        "priority": "media"
      },
      {
        "id": "CONST-07-002",
        "title": "Nacionalidade derivada",
        "priority": "media"
      },
      {
        "id": "CONST-07-003",
        "title": "Distinções entre natos e naturalizados",
        "priority": "media"
      },
      {
        "id": "CONST-07-004",
        "title": "Cargos privativos de brasileiros natos",
        "priority": "media"
      },
      {
        "id": "CONST-07-005",
        "title": "Perda e reaquisição da nacionalidade",
        "priority": "media"
      },
      {
        "id": "CONST-07-006",
        "title": "Idioma e símbolos nacionais",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-08",
    "area": "CONST",
    "title": "Direitos políticos",
    "priority": "media",
    "objective": "Identificar mecanismos de participação política e condições constitucionais de elegibilidade.",
    "prerequisites": [
      "CONST-03",
      "CONST-07"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 14–16",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-08-001",
        "title": "Sufrágio, voto e alistamento",
        "priority": "media"
      },
      {
        "id": "CONST-08-002",
        "title": "Plebiscito, referendo e iniciativa popular",
        "priority": "media"
      },
      {
        "id": "CONST-08-003",
        "title": "Condições de elegibilidade",
        "priority": "media"
      },
      {
        "id": "CONST-08-004",
        "title": "Inelegibilidades constitucionais",
        "priority": "media"
      },
      {
        "id": "CONST-08-005",
        "title": "Perda e suspensão dos direitos políticos",
        "priority": "media"
      },
      {
        "id": "CONST-08-006",
        "title": "Anterioridade eleitoral",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-09",
    "area": "CONST",
    "title": "Partidos políticos",
    "priority": "baixa",
    "objective": "Compreender garantias, limites e organização constitucional dos partidos.",
    "prerequisites": [
      "CONST-08"
    ],
    "status": "disponivel",
    "legalBasis": "CF, art. 17",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-09-001",
        "title": "Criação e extinção de partidos",
        "priority": "baixa"
      },
      {
        "id": "CONST-09-002",
        "title": "Caráter nacional e autonomia partidária",
        "priority": "baixa"
      },
      {
        "id": "CONST-09-003",
        "title": "Vedações constitucionais",
        "priority": "baixa"
      },
      {
        "id": "CONST-09-004",
        "title": "Prestação de contas e recursos partidários",
        "priority": "baixa"
      },
      {
        "id": "CONST-09-005",
        "title": "Acesso a recursos e propaganda nas condições constitucionais",
        "priority": "baixa"
      }
    ]
  },
  {
    "id": "CONST-10",
    "area": "CONST",
    "title": "Organização federativa e competências",
    "priority": "alta",
    "objective": "Distinguir autonomia federativa e espécies de competências.",
    "prerequisites": [
      "CONST-03"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 18–24 e 25, § 1º, e 30",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-10-001",
        "title": "Federação e autonomia dos entes",
        "priority": "alta"
      },
      {
        "id": "CONST-10-002",
        "title": "Competências materiais da União",
        "priority": "alta"
      },
      {
        "id": "CONST-10-003",
        "title": "Competência legislativa privativa da União",
        "priority": "alta"
      },
      {
        "id": "CONST-10-004",
        "title": "Competências materiais comuns",
        "priority": "alta"
      },
      {
        "id": "CONST-10-005",
        "title": "Competência legislativa concorrente",
        "priority": "alta"
      },
      {
        "id": "CONST-10-006",
        "title": "Competências residuais e suplementares",
        "priority": "alta"
      },
      {
        "id": "CONST-10-007",
        "title": "Vedações constitucionais aos entes",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-11",
    "area": "CONST",
    "title": "União, Estados, DF e Municípios",
    "priority": "media",
    "objective": "Reconhecer organização, bens, autonomia e hipóteses de intervenção.",
    "prerequisites": [
      "CONST-10"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 18–20 e 25–36",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-11-001",
        "title": "União e seus bens",
        "priority": "media"
      },
      {
        "id": "CONST-11-002",
        "title": "Estados e constituições estaduais",
        "priority": "media"
      },
      {
        "id": "CONST-11-003",
        "title": "Municípios e leis orgânicas",
        "priority": "media"
      },
      {
        "id": "CONST-11-004",
        "title": "Distrito Federal e Territórios",
        "priority": "media"
      },
      {
        "id": "CONST-11-005",
        "title": "Criação e reorganização de entes",
        "priority": "media"
      },
      {
        "id": "CONST-11-006",
        "title": "Intervenção federal",
        "priority": "media"
      },
      {
        "id": "CONST-11-007",
        "title": "Intervenção estadual nos Municípios",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-12",
    "area": "CONST",
    "title": "Administração pública na Constituição",
    "priority": "alta",
    "objective": "Aplicar regras e princípios constitucionais da administração pública.",
    "prerequisites": [
      "CONST-03",
      "CONST-10"
    ],
    "status": "disponivel",
    "legalBasis": "CF, art. 37 e art. 38",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-12-001",
        "title": "Princípios expressos: legalidade, impessoalidade, moralidade, publicidade e eficiência",
        "priority": "alta"
      },
      {
        "id": "CONST-12-002",
        "title": "Abrangência da administração direta e indireta",
        "priority": "alta"
      },
      {
        "id": "CONST-12-003",
        "title": "Acesso a cargos e empregos e concurso público",
        "priority": "alta"
      },
      {
        "id": "CONST-12-004",
        "title": "Cargos em comissão e funções de confiança",
        "priority": "alta"
      },
      {
        "id": "CONST-12-005",
        "title": "Contratação temporária e reserva de vagas",
        "priority": "alta"
      },
      {
        "id": "CONST-12-006",
        "title": "Remuneração, teto e acumulação de cargos",
        "priority": "alta"
      },
      {
        "id": "CONST-12-007",
        "title": "Licitação e publicidade institucional",
        "priority": "alta"
      },
      {
        "id": "CONST-12-008",
        "title": "Responsabilidade civil do Estado e improbidade na CF",
        "priority": "alta"
      },
      {
        "id": "CONST-12-009",
        "title": "Participação do usuário, transparência e controles constitucionais",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-13",
    "area": "CONST",
    "title": "Servidores públicos",
    "priority": "alta",
    "objective": "Identificar garantias, deveres e regras constitucionais aplicáveis aos agentes públicos.",
    "prerequisites": [
      "CONST-12"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 37–41",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-13-001",
        "title": "Regime constitucional dos servidores",
        "priority": "alta"
      },
      {
        "id": "CONST-13-002",
        "title": "Remuneração e direitos sociais aplicáveis",
        "priority": "alta"
      },
      {
        "id": "CONST-13-003",
        "title": "Estabilidade e perda do cargo",
        "priority": "alta"
      },
      {
        "id": "CONST-13-004",
        "title": "Estágio probatório e avaliação especial",
        "priority": "alta"
      },
      {
        "id": "CONST-13-005",
        "title": "Servidor em mandato eletivo",
        "priority": "alta"
      },
      {
        "id": "CONST-13-006",
        "title": "Previdência dos servidores e regras constitucionais",
        "priority": "alta"
      },
      {
        "id": "CONST-13-007",
        "title": "Disponibilidade, reintegração e aproveitamento",
        "priority": "alta"
      }
    ]
  },
  {
    "id": "CONST-14",
    "area": "CONST",
    "title": "Poder Legislativo",
    "priority": "media",
    "objective": "Reconhecer estrutura, competências e garantias do Legislativo.",
    "prerequisites": [
      "CONST-03",
      "CONST-10"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 44–58",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-14-001",
        "title": "Congresso Nacional e bicameralismo",
        "priority": "media"
      },
      {
        "id": "CONST-14-002",
        "title": "Composição da Câmara dos Deputados e do Senado",
        "priority": "media"
      },
      {
        "id": "CONST-14-003",
        "title": "Competências do Congresso",
        "priority": "media"
      },
      {
        "id": "CONST-14-004",
        "title": "Competências privativas de cada Casa",
        "priority": "media"
      },
      {
        "id": "CONST-14-005",
        "title": "Imunidades e incompatibilidades parlamentares",
        "priority": "media"
      },
      {
        "id": "CONST-14-006",
        "title": "Comissões parlamentares e CPIs",
        "priority": "media"
      },
      {
        "id": "CONST-14-007",
        "title": "Sessões, reuniões e deliberações",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-15",
    "area": "CONST",
    "title": "Processo legislativo",
    "priority": "media",
    "objective": "Distinguir espécies normativas e etapas do processo legislativo constitucional.",
    "prerequisites": [
      "CONST-02",
      "CONST-14"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 59–69",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-15-001",
        "title": "Espécies normativas",
        "priority": "media"
      },
      {
        "id": "CONST-15-002",
        "title": "Iniciativa legislativa e iniciativa popular",
        "priority": "media"
      },
      {
        "id": "CONST-15-003",
        "title": "Deliberação, votação e quóruns",
        "priority": "media"
      },
      {
        "id": "CONST-15-004",
        "title": "Sanção, veto, promulgação e publicação",
        "priority": "media"
      },
      {
        "id": "CONST-15-005",
        "title": "Leis ordinárias, complementares e delegadas",
        "priority": "media"
      },
      {
        "id": "CONST-15-006",
        "title": "Medidas provisórias",
        "priority": "media"
      },
      {
        "id": "CONST-15-007",
        "title": "Decretos legislativos e resoluções",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-16",
    "area": "CONST",
    "title": "Fiscalização e Tribunais de Contas",
    "priority": "media",
    "objective": "Distinguir fiscalização financeira, controles constitucionais e noções orçamentárias.",
    "prerequisites": [
      "CONST-12",
      "CONST-14"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 70–75 e 163–169",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-16-001",
        "title": "Fiscalização contábil, financeira, orçamentária, operacional e patrimonial",
        "priority": "media"
      },
      {
        "id": "CONST-16-002",
        "title": "Controle externo e competências do TCU",
        "priority": "media"
      },
      {
        "id": "CONST-16-003",
        "title": "Composição e garantias dos Tribunais de Contas",
        "priority": "media"
      },
      {
        "id": "CONST-16-004",
        "title": "Controle interno",
        "priority": "media"
      },
      {
        "id": "CONST-16-005",
        "title": "Prestação de contas e responsabilidades",
        "priority": "media"
      },
      {
        "id": "CONST-16-006",
        "title": "Plano plurianual, LDO e LOA",
        "priority": "media"
      },
      {
        "id": "CONST-16-007",
        "title": "Vedações orçamentárias e limites constitucionais",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-17",
    "area": "CONST",
    "title": "Poder Executivo",
    "priority": "media",
    "objective": "Identificar a organização e as competências do Executivo.",
    "prerequisites": [
      "CONST-03",
      "CONST-10"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 76–91",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-17-001",
        "title": "Presidente e Vice-Presidente",
        "priority": "media"
      },
      {
        "id": "CONST-17-002",
        "title": "Eleição, mandato, sucessão e substituição",
        "priority": "media"
      },
      {
        "id": "CONST-17-003",
        "title": "Competências presidenciais",
        "priority": "media"
      },
      {
        "id": "CONST-17-004",
        "title": "Responsabilização do Presidente",
        "priority": "media"
      },
      {
        "id": "CONST-17-005",
        "title": "Ministros de Estado",
        "priority": "media"
      },
      {
        "id": "CONST-17-006",
        "title": "Conselhos da República e de Defesa Nacional",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-18",
    "area": "CONST",
    "title": "Poder Judiciário",
    "priority": "media",
    "objective": "Reconhecer órgãos judiciais, competências básicas e garantias institucionais.",
    "prerequisites": [
      "CONST-03",
      "CONST-10"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 92–126",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-18-001",
        "title": "Estrutura do Poder Judiciário",
        "priority": "media"
      },
      {
        "id": "CONST-18-002",
        "title": "Garantias e vedações da magistratura",
        "priority": "media"
      },
      {
        "id": "CONST-18-003",
        "title": "Supremo Tribunal Federal",
        "priority": "media"
      },
      {
        "id": "CONST-18-004",
        "title": "Superior Tribunal de Justiça",
        "priority": "media"
      },
      {
        "id": "CONST-18-005",
        "title": "Justiças Federal, do Trabalho, Eleitoral e Militar",
        "priority": "media"
      },
      {
        "id": "CONST-18-006",
        "title": "Justiça estadual e do DF",
        "priority": "media"
      },
      {
        "id": "CONST-18-007",
        "title": "Conselho Nacional de Justiça",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-19",
    "area": "CONST",
    "title": "Funções essenciais à Justiça",
    "priority": "media",
    "objective": "Diferenciar funções constitucionais das instituições de Justiça.",
    "prerequisites": [
      "CONST-18"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 127–135",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-19-001",
        "title": "Ministério Público: princípios e funções",
        "priority": "media"
      },
      {
        "id": "CONST-19-002",
        "title": "Organização, garantias e vedações do MP",
        "priority": "media"
      },
      {
        "id": "CONST-19-003",
        "title": "Conselho Nacional do Ministério Público",
        "priority": "media"
      },
      {
        "id": "CONST-19-004",
        "title": "Advocacia Pública",
        "priority": "media"
      },
      {
        "id": "CONST-19-005",
        "title": "Advocacia",
        "priority": "media"
      },
      {
        "id": "CONST-19-006",
        "title": "Defensoria Pública",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-20",
    "area": "CONST",
    "title": "Controle de constitucionalidade",
    "priority": "media",
    "objective": "Distinguir mecanismos constitucionais de defesa da supremacia da Constituição.",
    "prerequisites": [
      "CONST-01",
      "CONST-02",
      "CONST-18"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 97, 102, 103 e 125, § 2º",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-20-001",
        "title": "Constitucionalidade e inconstitucionalidade",
        "priority": "media"
      },
      {
        "id": "CONST-20-002",
        "title": "Controle preventivo e repressivo",
        "priority": "media"
      },
      {
        "id": "CONST-20-003",
        "title": "Controle difuso e reserva de plenário",
        "priority": "media"
      },
      {
        "id": "CONST-20-004",
        "title": "Controle concentrado: ADI e ADC",
        "priority": "media"
      },
      {
        "id": "CONST-20-005",
        "title": "ADO e ADPF",
        "priority": "media"
      },
      {
        "id": "CONST-20-006",
        "title": "Legitimidade e efeitos gerais das decisões",
        "priority": "media"
      },
      {
        "id": "CONST-20-007",
        "title": "Controle estadual de constitucionalidade",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-21",
    "area": "CONST",
    "title": "Defesa do Estado e segurança pública",
    "priority": "baixa",
    "objective": "Identificar instrumentos de defesa do Estado e órgãos de segurança pública.",
    "prerequisites": [
      "CONST-03",
      "CONST-10"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 136–144",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-21-001",
        "title": "Estado de defesa",
        "priority": "baixa"
      },
      {
        "id": "CONST-21-002",
        "title": "Estado de sítio",
        "priority": "baixa"
      },
      {
        "id": "CONST-21-003",
        "title": "Controles e limites das medidas excepcionais",
        "priority": "baixa"
      },
      {
        "id": "CONST-21-004",
        "title": "Forças Armadas",
        "priority": "baixa"
      },
      {
        "id": "CONST-21-005",
        "title": "Órgãos de segurança pública e competências",
        "priority": "baixa"
      },
      {
        "id": "CONST-21-006",
        "title": "Guardas municipais e segurança viária",
        "priority": "baixa"
      }
    ]
  },
  {
    "id": "CONST-22",
    "area": "CONST",
    "title": "Ordem social e econômica",
    "priority": "media",
    "objective": "Reconhecer princípios da ordem econômica e direitos e políticas constitucionais da ordem social.",
    "prerequisites": [
      "CONST-06",
      "CONST-16"
    ],
    "status": "disponivel",
    "legalBasis": "CF, arts. 149, 170–232",
    "conditional": false,
    "subtopics": [
      {
        "id": "CONST-22-001",
        "title": "Princípios da ordem econômica",
        "priority": "media"
      },
      {
        "id": "CONST-22-002",
        "title": "Atuação estatal na economia e serviços públicos",
        "priority": "media"
      },
      {
        "id": "CONST-22-003",
        "title": "Seguridade social e contribuições sociais",
        "priority": "media"
      },
      {
        "id": "CONST-22-004",
        "title": "Saúde e SUS",
        "priority": "media"
      },
      {
        "id": "CONST-22-005",
        "title": "Previdência e assistência social",
        "priority": "media"
      },
      {
        "id": "CONST-22-006",
        "title": "Educação, cultura e desporto",
        "priority": "media"
      },
      {
        "id": "CONST-22-007",
        "title": "Meio ambiente",
        "priority": "media"
      },
      {
        "id": "CONST-22-008",
        "title": "Família, infância, juventude, idosos e povos indígenas",
        "priority": "media"
      }
    ]
  },
  {
    "id": "CONST-23",
    "area": "CONST",
    "title": "Constituição do Rio Grande do Norte",
    "priority": "baixa",
    "objective": "Localizar normas estaduais cobradas expressamente no edital, sem presumir aplicação fora do RN.",
    "prerequisites": [
      "CONST-10",
      "CONST-11",
      "CONST-12",
      "CONST-13",
      "CONST-14",
      "CONST-17",
      "CONST-18"
    ],
    "status": "disponivel",
    "legalBasis": "Constituição estadual do RN (texto oficial e emendas)",
    "conditional": true,
    "subtopics": [
      {
        "id": "CONST-23-001",
        "title": "Princípios e organização estadual",
        "priority": "baixa"
      },
      {
        "id": "CONST-23-002",
        "title": "Competências e autonomia do RN",
        "priority": "baixa"
      },
      {
        "id": "CONST-23-003",
        "title": "Administração pública e servidores estaduais",
        "priority": "baixa"
      },
      {
        "id": "CONST-23-004",
        "title": "Assembleia Legislativa",
        "priority": "baixa"
      },
      {
        "id": "CONST-23-005",
        "title": "Governador e Poder Executivo estadual",
        "priority": "baixa"
      },
      {
        "id": "CONST-23-006",
        "title": "Judiciário e funções essenciais à Justiça estaduais",
        "priority": "baixa"
      },
      {
        "id": "CONST-23-007",
        "title": "Fiscalização estadual e Tribunal de Contas",
        "priority": "baixa"
      }
    ]
  }
];
export const ALL_PLANNED_MODULES = Object.freeze(catalog.map(m => Object.freeze({...m, prerequisites:Object.freeze(m.prerequisites), subtopics:Object.freeze(m.subtopics.map(t=>Object.freeze(t)))})));
export const MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status==='disponivel'));
export const PENDING_MODULES = Object.freeze(ALL_PLANNED_MODULES.filter(m=>m.status!=='disponivel'));
export function getModuleById(id) { return MODULES.find(m=>m.id===id)||null; }
export function getSubtopicById(id) {
  for (const module of MODULES) { const subtopic=module.subtopics.find(t=>t.id===id);
    if(subtopic)return {module,subtopic}; }
  return null;
}
const priorities = new Set(['alta','media','baixa']);
export function validateCatalog(items = ALL_PLANNED_MODULES) {
  if (!Array.isArray(items)) return ['Catálogo inválido'];
  const errors=[], ids=new Set(), byId=new Map();
  const filled=v=>typeof v==='string' && v.trim().length>0;
  for(const m of items){
    if(!m || typeof m!=='object'){errors.push('Módulo inválido');continue;}
    if(!/^CONST-\d{2}$/.test(m.id||''))errors.push(`ID de módulo inválido: ${m.id}`);
    if(ids.has(m.id))errors.push(`ID duplicado: ${m.id}`);
    ids.add(m.id);byId.set(m.id,m);
    if(m.area!==CONTENT_AREA)errors.push(`Área inválida: ${m.id}`);
    if(!filled(m.title)||!filled(m.objective)||!filled(m.legalBasis))errors.push(`Metadados incompletos: ${m.id}`);
    if(!priorities.has(m.priority))errors.push(`Prioridade inválida: ${m.id}`);
    if(!['planejado','disponivel'].includes(m.status))errors.push(`Status inválido: ${m.id}`);
    if(typeof m.conditional!=='boolean')errors.push(`Condição inválida: ${m.id}`);
    if(!Array.isArray(m.prerequisites))errors.push(`Pré-requisitos inválidos: ${m.id}`);
    if(!Array.isArray(m.subtopics)||m.subtopics.length<5)errors.push(`Menos de cinco subtópicos: ${m.id}`);
    for(const t of Array.isArray(m.subtopics)?m.subtopics:[]){
      if(!t||typeof t!=='object'){errors.push(`Subtópico inválido: ${m.id}`);continue;}
      if(ids.has(t.id))errors.push(`ID duplicado: ${t.id}`);
      ids.add(t.id);
      if(!/^CONST-\d{2}-\d{3}$/.test(t.id||'')||!t.id.startsWith(m.id+'-'))errors.push(`Vínculo inválido: ${t.id}`);
      if(!filled(t.title)||!priorities.has(t.priority))errors.push(`Subtópico incompleto: ${t.id}`);
    }
  }
  for(const [id,m] of byId){
    const pre=Array.isArray(m.prerequisites)?m.prerequisites:[];
    if(new Set(pre).size!==pre.length)errors.push(`Pré-requisito duplicado: ${id}`);
    for(const p of pre)if(p===id||!byId.has(p))errors.push(`Pré-requisito inválido: ${id} → ${p}`);
  }
  const visiting=new Set(),visited=new Set();
  function visit(id){
    if(visiting.has(id)){errors.push(`Ciclo de pré-requisitos: ${id}`);return;}
    if(visited.has(id)||!byId.has(id))return;
    visiting.add(id);
    const pre=byId.get(id).prerequisites;
    for(const p of Array.isArray(pre)?pre:[])visit(p);
    visiting.delete(id);visited.add(id);
  }
  for(const id of byId.keys())visit(id);
  return errors;
}
