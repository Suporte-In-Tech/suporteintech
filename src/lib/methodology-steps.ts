export interface JourneyItem {
  id: string;
  year: string;
  month: string;
  content: string;
  order: number;
}

export const METHODOLOGY_STEPS: JourneyItem[] = [
  {
    id: "etapa-01",
    year: "01",
    month: "Diagnóstico & Auditoria",
    content:
      "Mapeamento da operação, análise de gargalos técnicos e definição clara de escopo para cloud, software, integrações e automações com IA.",
    order: 1,
  },
  {
    id: "etapa-02",
    year: "02",
    month: "Arquitetura & Experiência",
    content:
      "Desenho da arquitetura em nuvem, modelagem de bancos de dados e APIs, fluxos de agentes e prototipagem de interfaces focadas em clareza e conversão.",
    order: 2,
  },
  {
    id: "etapa-03",
    year: "03",
    month: "Cloud & Engenharia de Software",
    content:
      "Provisionamento em nuvem com infraestrutura como código (IaC) e CI/CD, desenvolvimento de sites, portais, sistemas web sob medida e APIs escaláveis.",
    order: 3,
  },
  {
    id: "etapa-04",
    year: "04",
    month: "MCPs & Automações com IA",
    content:
      "Construção de servidores Model Context Protocol (MCP) e orquestração de fluxos inteligentes conectando LLMs a WhatsApp, CRM, ERP, bancos e APIs internas.",
    order: 4,
  },
  {
    id: "etapa-05",
    year: "05",
    month: "Homologação, Segurança & QA",
    content:
      "Bateria de testes automatizados, simulação de carga, sandboxing, controle de permissões, validação de fallback determinístico e conformidade com a LGPD.",
    order: 5,
  },
  {
    id: "etapa-06",
    year: "06",
    month: "Go-Live com Zero Downtime",
    content:
      "Virada planejada e deploy automatizado colocando cloud, sistemas e automações em produção sem interromper um único segundo da operação.",
    order: 6,
  },
  {
    id: "etapa-07",
    year: "07",
    month: "Observabilidade & Sustentação 24/7",
    content:
      "Telemetria em tempo real, monitoramento contínuo de fluxos e logs de IA, otimização de custos FinOps e evolução com SLA corporativo garantido.",
    order: 7,
  },
];
