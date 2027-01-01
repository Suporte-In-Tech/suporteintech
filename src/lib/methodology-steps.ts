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
      "Levantamento real da operação, mapeamento de gargalos e definição de escopo por escrito antes de abrir o editor ou provisionar um servidor.",
    order: 1,
  },
  {
    id: "etapa-02",
    year: "02",
    month: "Arquitetura & Interface",
    content:
      "Desenho da infraestrutura em nuvem, modelagem de banco e APIs, fluxo de agentes e protótipo de telas diretas para quem vai usar no dia a dia.",
    order: 2,
  },
  {
    id: "etapa-03",
    year: "03",
    month: "Cloud & Engenharia de Software",
    content:
      "Provisionamento versionado com infraestrutura como código (IaC) e CI/CD, somado ao desenvolvimento de sites, portais, sistemas internos e APIs.",
    order: 3,
  },
  {
    id: "etapa-04",
    year: "04",
    month: "MCPs & Automações com IA",
    content:
      "Criação de servidores Model Context Protocol (MCP) e rotinas que conectam LLMs a WhatsApp, CRM, ERP, bancos e sistemas internos com permissão controlada.",
    order: 4,
  },
  {
    id: "etapa-05",
    year: "05",
    month: "Homologação, Segurança & QA",
    content:
      "Testes automatizados, simulação de carga, sandboxing, revisão de permissões, checagem de fallback determinístico e adequação à LGPD.",
    order: 5,
  },
  {
    id: "etapa-06",
    year: "06",
    month: "Virada sem Parada",
    content:
      "Publicação em janela planejada, deploy automatizado e plano de retorno pronto — colocando tudo no ar sem derrubar a operação.",
    order: 6,
  },
  {
    id: "etapa-07",
    year: "07",
    month: "Monitoramento & Sustentação",
    content:
      "Alertas em tempo real, acompanhamento de logs e custos em nuvem (FinOps) e evolução contínua com responsabilidade técnica definida.",
    order: 7,
  },
];
