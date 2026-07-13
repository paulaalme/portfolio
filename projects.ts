import legacyStencilSystem from "../../imports/image.png";

export const LOREM_SHORT =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum. Praesent commodo cursus magna vel scelerisque nisl consectetur.";

export const LOREM_LONG =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada. Nullam ac erat ante. Aenean lacinia bibendum nulla sed consectetur. Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum. Curabitur blandit tempus porttitor. Vestibulum id ligula porta felis euismod semper.";

export type FlowLink = {
  title: string;
  href: string;
};

export type DevSection = {
  title: string;
  placeholder?: string; // e.g. "Fluxo", "Wireframe", "Dashboard". Omit to hide the image space.
  body: string;
  flows?: FlowLink[]; // e.g. FigJam AS-IS flow sections
};

export type Result = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  index: number;
  category: string;
  title: string;
  shortDescription: string;
  thumbnailQuery: string;
  // Hero meta
  duration: string;
  role: string;
  team: string;
  tools: string[];
  // Sections
  overview: string;
  hideOverviewImage?: boolean;
  problem: string;
  problemImage?: string;
  problemImageCaption?: string;
  objectives: string[];
  process: { phase: string; description: string }[];
  development: DevSection[];
  results: string;
  kpis?: Result[];
  chartTitle?: string;
  chartData?: { name: string; value: number }[];
  deliverables?: string[];
  learnings: string;
};

export const projects: Project[] = [
  {
    id: "discovery-lavagem-stencils",
    index: 1,
    category: "UX Research • Product Discovery",
    title:
      "Como mapeamos o processo de lavagem de stencils para transformar um processo operacional em um produto digital",
    shortDescription:
      "Discovery operacional em ambiente fabril: shadowing, observação em campo e entrevistas para mapear o processo AS-IS de lavagem de stencils na produção SMT e traduzi-lo em requisitos de produto.",
    thumbnailQuery: "factory production line workers research",
    duration: "3 semanas",
    role: "UX Designer / Product Designer",
    team: "2 UX/UI Designers, 1 Product Owner",
    tools: ["FigJam", "Figma", "Miro", "Notion"],
    overview:
      "O projeto teve como objetivo compreender o funcionamento do processo de lavagem de stencils utilizado na produção SMT para servir de base ao desenvolvimento de um novo sistema de gestão de ativos. Até então, o processo era sustentado por diferentes sistemas legados, registros distribuídos e conhecimento operacional dos próprios colaboradores, dificultando a consolidação das informações e a evolução do produto. Antes de iniciar qualquer desenvolvimento de interface, foi realizado um Discovery em campo para compreender como o processo realmente acontecia, identificar oportunidades de melhoria e traduzir esse conhecimento em requisitos de produto.",
    hideOverviewImage: true,
    problem:
      "O setor de lavagem possuía um processo consolidado operacionalmente, porém pouco documentado. Grande parte das regras de negócio existia apenas no conhecimento dos operadores e do coordenador da área. Além disso, o fluxo utilizava múltiplos sistemas legados, dificultando a rastreabilidade dos ativos, a consulta ao histórico, a análise de dados, o acompanhamento operacional e a evolução do produto. A equipe precisava compreender profundamente esse processo antes de iniciar o desenvolvimento do novo sistema.",
    problemImage: legacyStencilSystem,
    problemImageCaption: "Sistema legado de gestão de stencil",
    objectives: [
      "Compreender o fluxo operacional completo e identificar todos os atores envolvidos",
      "Mapear as regras de negócio existentes e como os sistemas legados eram utilizados",
      "Identificar gargalos e oportunidades, documentando o estado atual (AS-IS)",
      "Gerar insumos para a definição dos requisitos do produto e reduzir riscos antes do desenvolvimento",
    ],
    process: [
      {
        phase: "Contexto e Kickoff",
        description:
          "Reuniões entre Produto, Design e stakeholders para definir o objetivo do Discovery, as áreas participantes, o processo a ser observado e os responsáveis pelas validações.",
      },
      {
        phase: "Shadowing e Observação em Campo",
        description:
          "Acompanhamento da rotina dos operadores no ambiente fabril durante todo o processo: recebimento, uso na produção, retirada da linha, lavagem, registros, armazenamento e consulta às informações nos sistemas existentes.",
      },
      {
        phase: "Entrevistas",
        description:
          "Conversas com operadores da lavagem, coordenador de engenharia SMT e Product Owner para compreender regras de negócio, dificuldades, exceções, necessidades de consulta e expectativas para o novo sistema.",
      },
      {
        phase: "Mapeamento do Fluxo AS-IS",
        description:
          "Documentação completa do processo atual: sequência de atividades, sistemas utilizados, pontos de decisão, regras de negócio, informações registradas e responsabilidades de cada participante.",
      },
      {
        phase: "Documentação e Síntese",
        description:
          "Organização das descobertas em documentação estruturada e agrupamento de padrões para identificar problemas recorrentes, necessidades, oportunidades, riscos e dependências dos sistemas legados.",
      },
      {
        phase: "Definição dos Requisitos",
        description:
          "As descobertas serviram de base para as primeiras histórias de usuário, priorizando centralização das informações, rastreabilidade, histórico, dashboards e autonomia frente aos sistemas legados.",
      },
    ],
    development: [
      {
        title: "Observação em Campo",
        body:
          "O Discovery foi conduzido diretamente no ambiente de produção. Ao acompanhar a rotina dos operadores foi possível compreender diferenças entre o processo documentado e o processo realmente executado, identificando diversas regras de negócio que não estavam registradas formalmente.",
      },
      {
        title: "Fluxos AS-IS",
        body:
          "Como principal entrega do Discovery foi produzido o fluxo operacional do processo existente, documentando a utilização do stencil na produção, retirada da linha, envio para lavagem, registro das informações, armazenamento, reutilização e descarte — além de todas as interações entre operadores, sistemas e ativos. Os fluxos foram mapeados no FigJam e organizados nas seções abaixo.",
        flows: [
          {
            title: "Fluxo de utilização de stencil em linha",
            href: "https://www.figma.com/board/pyIdw0ciKdFrDu6HRNGVVp/Fluxos-do-Stencil?node-id=1-766",
          },
          {
            title: "Etapa de recebimento de stencil",
            href: "https://www.figma.com/board/pyIdw0ciKdFrDu6HRNGVVp/Fluxos-do-Stencil?node-id=1-2295",
          },
          {
            title: "Fluxo de validação de stencil",
            href: "https://www.figma.com/board/pyIdw0ciKdFrDu6HRNGVVp/Fluxos-do-Stencil?node-id=1-2296",
          },
          {
            title: "Fluxo de lavagem de stencil",
            href: "https://www.figma.com/board/pyIdw0ciKdFrDu6HRNGVVp/Fluxos-do-Stencil?node-id=1-1268",
          },
        ],
      },
      {
        title: "Principais Dores Identificadas",
        placeholder: "Affinity mapping das dores",
        body:
          "Fragmentação das informações entre sistemas legados; baixa rastreabilidade e ausência de visão consolidada do histórico; dependência de exportações para CSV e tratamento externo (ex.: Power BI); conhecimento descentralizado na experiência dos operadores; navegação entre múltiplos sistemas; e dificuldade para identificar anomalias, como lavagens múltiplas ou fora do horário esperado.",
      },
      {
        title: "Principais Insights",
        placeholder: "Quadro de insights e hipóteses",
        body:
          "Centralizar os dados em um único sistema reduziria o tempo de consulta e análise; indicadores visuais poderiam substituir análises manuais em planilhas; um histórico estruturado permitiria acompanhar o comportamento dos ativos ao longo do tempo; a rastreabilidade facilitaria análises de desgaste e planejamento de substituições; e o novo sistema poderia se tornar a principal base de dados do processo.",
      },
      {
        title: "Oportunidades Identificadas",
        placeholder: "Matriz de oportunidades",
        body:
          "Dashboard consolidado; histórico completo de lavagens; consulta detalhada dos ativos; exportação de relatórios; gráficos para identificação de anomalias; gestão de cadastro de stencils; gestão de modelos de placa; rastreabilidade dos ativos; e preparação para o cálculo de vida útil.",
      },
    ],
    results:
      "O projeto não chegou a ser implementado integralmente, pois foi interrompido antes da conclusão da iniciativa. Por esse motivo, não foi possível mensurar indicadores quantitativos de impacto, como redução de tempo, aumento de produtividade ou diminuição de erros operacionais. Ainda assim, o Discovery gerou entregas estratégicas que permaneceram como legado para futuras iniciativas do produto, incluindo a consolidação do conhecimento operacional, a documentação das regras de negócio e a definição dos requisitos que orientariam o desenvolvimento do sistema.",
    deliverables: [
      "Planejamento e condução do Discovery operacional",
      "Shadowing e observação em ambiente fabril",
      "Entrevistas com operadores, coordenador e Product Owner",
      "Mapeamento do fluxo AS-IS",
      "Levantamento das regras de negócio",
      "Identificação de dores e oportunidades",
      "Documentação do processo operacional",
      "Consolidação das descobertas do Discovery",
      "Estruturação dos requisitos que serviram de base para as sprints seguintes do produto",
    ],
    learnings:
      "Este projeto representou minha primeira experiência conduzindo um Discovery em ambiente industrial. Durante o processo, aprofundei conhecimentos em pesquisa contextual, observação em campo e documentação de processos complexos. Também desenvolvi habilidades relacionadas à tradução de informações operacionais em requisitos de produto, aproximando o trabalho de UX das necessidades do negócio e da engenharia. Outro aprendizado importante foi compreender que, em ambientes industriais, grande parte das regras de negócio não está documentada formalmente, sendo necessário validar continuamente as informações com diferentes stakeholders para construir uma visão confiável do processo.",
  },
  {
    id: "sistema-gestao-rastreabilidade",
    index: 2,
    category: "UX/UI Design",
    title: "Sistema de Gestão para Controle e Rastreabilidade de Lavagens de Stencils",
    shortDescription:
      "Concepção de um sistema para centralizar a gestão, rastreabilidade e análise operacional de stencils — da arquitetura da informação e user flows aos protótipos navegáveis de alta fidelidade em Figma.",
    thumbnailQuery: "dashboard analytics interface dark ui",
    duration: "4 sprints de 2 semanas (~2 meses)",
    role: "UX Designer / Product Designer",
    team: "1 Product Designer, 1 Product Owner, 2 Desenvolvedores",
    tools: ["Figma", "FigJam", "shadcn/ui (Obra Kit)", "Notion"],
    overview:
      "Após a conclusão do Discovery operacional, iniciou-se a fase de concepção do produto digital que substituiria gradativamente os sistemas legados utilizados pelo setor de lavagem SMT. O objetivo era transformar as descobertas do Discovery em uma solução capaz de centralizar informações, apoiar a operação diária e reduzir a dependência de diferentes sistemas para consulta, cadastro e análise dos ativos. Ao longo de quatro sprints foram projetadas as principais funcionalidades do sistema, incluindo dashboards, histórico de lavagens, consulta detalhada, gestão de ativos, exportação de relatórios e cadastro de stencils e modelos de placa.",
    problem:
      "O processo identificado durante o Discovery revelou um ambiente altamente dependente de sistemas legados e registros descentralizados. As principais dificuldades eram a necessidade de consultar múltiplos sistemas, a baixa rastreabilidade dos ativos, a dificuldade para visualizar o histórico das lavagens, a dependência de exportações em CSV para análise e a ausência de uma visão consolidada do processo. Além disso, novos ativos continuavam sendo cadastrados em sistemas legados, dificultando a autonomia do novo produto.",
    objectives: [
      "Centralizar todas as informações relacionadas aos stencils e substituir gradualmente os sistemas legados",
      "Oferecer uma interface operacional simples e de rápida utilização, facilitando consultas e rastreamento",
      "Permitir análises sem depender de ferramentas externas e estruturar um cadastro independente",
      "Apoiar futuras funcionalidades relacionadas ao cálculo de vida útil dos ativos",
    ],
    process: [
      {
        phase: "Personas e Cenários",
        description:
          "Consolidação de personas e cenários de uso a partir do Discovery, compreendendo as diferentes necessidades dos usuários, a frequência das tarefas, os objetivos de cada perfil e o contexto de utilização — orientando a priorização das funcionalidades.",
      },
      {
        phase: "Arquitetura da Informação",
        description:
          "Organização das funcionalidades em módulos (Dashboard, Histórico de Lavagens, Gestão de Ativos, Cadastro, Consulta e Exportação), reduzindo a profundidade de navegação e mantendo tarefas frequentes acessíveis em poucos cliques.",
      },
      {
        phase: "User Flows",
        description:
          "Desenho dos principais fluxos: consulta do histórico, visualização detalhada de um stencil, exportação de relatórios, cadastro de stencils e modelos de placa, edição de ativos e atualização de status — refinados junto ao PO e stakeholders.",
      },
      {
        phase: "Wireframes",
        description:
          "Produção de wireframes para validar a organização das informações, a sequência das tarefas, o comportamento dos filtros e a hierarquia visual, com diversas iterações focadas em reduzir cliques e melhorar a escaneabilidade.",
      },
      {
        phase: "Protótipo",
        description:
          "Consolidação das funcionalidades em um protótipo navegável no Figma que simulava o comportamento completo do sistema, permitindo validar fluxos e apoiar refinamentos antes da implementação.",
      },
      {
        phase: "Testes e Validações",
        description:
          "Apresentação dos protótipos aos stakeholders ao final de cada sprint, gerando refinamentos como reorganização de filtros, ajustes na hierarquia, melhoria na leitura dos gráficos e simplificação dos fluxos.",
      },
    ],
    development: [
      {
        title: "Personas e Arquitetura da Informação",
        placeholder: "Mapa de personas e diagrama de IA",
        body:
          "As decisões de interface foram fundamentadas nas necessidades observadas durante o Discovery. A arquitetura priorizou rapidez de consulta, rastreabilidade, redução da carga cognitiva, facilidade de treinamento e padronização das interações.",
      },
      {
        title: "User Flows Principais",
        placeholder: "Diagrama dos fluxos principais",
        body:
          "Foram estruturados fluxos específicos para o Dashboard Operacional (visão consolidada, indicadores e acesso rápido), o Histórico de Lavagens (filtros avançados, pesquisa, consulta detalhada e rastreamento) e a Gestão de Ativos (listagem de stencils e modelos de placa, consulta, edição e atualização de status).",
      },
      {
        title: "Cadastro",
        placeholder: "Telas do fluxo de cadastro",
        body:
          "Foi projetado um fluxo completo de cadastro independente dos sistemas legados, com geração dinâmica do código do stencil, campos segmentados em vez de um código único digitado manualmente, validação inline, confirmação antes da gravação, preservação dos dados durante edições e atualização automática das listas.",
      },
      {
        title: "Dashboard",
        placeholder: "Tela do Dashboard operacional",
        body:
          "Concebido como a principal porta de entrada do sistema, o Dashboard permitia acompanhamento operacional em tempo real, consolidando informações antes distribuídas em diferentes sistemas: total de lavagens, distribuição entre stencils e placas, sinalizadores de coleta de dados e de integração, e acesso rápido ao histórico.",
      },
      {
        title: "Histórico",
        placeholder: "Tela de Histórico e modal detalhado",
        body:
          "O histórico tornou-se o principal ponto de consulta do sistema, evoluindo ao longo das sprints para incorporar filtros compatíveis com as colunas exibidas, busca simplificada, acesso ao modal detalhado, identificação visual de ocorrências, operador responsável pela lavagem e navegação por seleção da linha inteira.",
      },
      {
        title: "Gráficos",
        placeholder: "Scatter plot e gráfico de intervalos",
        body:
          "Foram desenvolvidos dois gráficos principais. O Scatter Plot ajudava a identificar lavagens planejadas, anômalas e múltiplas, com refinamentos de legenda, acessibilidade e diferenciação visual dos marcadores. O Gráfico de Intervalos apresentava o período entre lavagens sucessivas de um mesmo stencil, com estudos para ampliar a visualização de 30 para 60 e 90 dias sem comprometer a legibilidade.",
      },
      {
        title: "Exportação de Dados",
        placeholder: "Fluxo de exportação de relatório em PDF",
        body:
          "Foi projetado um fluxo específico para exportação de relatórios individuais reunindo informações cadastrais, histórico de lavagens, gráficos e indicadores — eliminando a necessidade de exportação em CSV para posterior tratamento manual.",
      },
      {
        title: "Biblioteca de Componentes",
        placeholder: "Componentes shadcn/ui adaptados",
        body:
          "Por se tratar de uma proposta de solução em fase de prototipação, não foi desenvolvido um Design System próprio. As interfaces foram construídas com componentes da biblioteca Obra shadcn/ui Kit – Community Edition, adaptados ao projeto, com variações e ajustes específicos para manter consistência entre telas e acelerar a evolução dos protótipos.",
      },
    ],
    results:
      "O projeto foi interrompido antes da implementação completa da solução. Por esse motivo, não foi possível acompanhar métricas quantitativas de adoção ou eficiência operacional — como redução do tempo de consulta, diminuição de erros, redução de retrabalho, melhoria na rastreabilidade ou satisfação dos usuários. Entretanto, as validações realizadas durante as sprints forneceram evidências qualitativas relevantes: a simplificação dos fluxos, a redução de etapas para tarefas recorrentes, a melhoria da legibilidade das informações e o alinhamento contínuo das interfaces às necessidades dos usuários operacionais.",
    deliverables: [
      "Arquitetura da informação do sistema",
      "Definição dos principais fluxos de navegação",
      "Wireframes de baixa, média e alta fidelidade",
      "Protótipo navegável em Figma",
      "Dashboard operacional",
      "Tela de histórico de lavagens e modal de consulta detalhada",
      "Fluxo de exportação de relatórios em PDF",
      "Gestão de ativos (stencils e modelos de placa)",
      "Fluxo de cadastro e edição de ativos",
      "Gráficos para análise operacional",
      "Definição de comportamentos e regras de interação",
      "Documentação de Design Specs e handoff para desenvolvimento",
    ],
    learnings:
      "Este projeto consolidou minha atuação como Product Designer em um ambiente industrial, permitindo acompanhar todas as etapas do processo de concepção de um produto digital. Ao longo das sprints aprofundei conhecimentos em arquitetura da informação, definição de fluxos, UX Writing, documentação de Design Specs e construção de protótipos de alta fidelidade voltados para sistemas operacionais. Também aprendi a trabalhar de forma iterativa com Product Owner, desenvolvedores e stakeholders, refinando funcionalidades a partir de feedbacks contínuos e equilibrando necessidades do negócio, restrições técnicas e experiência do usuário. Outro aprendizado importante foi compreender que, em sistemas industriais, decisões aparentemente pequenas — como reorganizar filtros, tornar uma linha inteira clicável ou alterar a representação visual de uma ocorrência — podem gerar impactos significativos na velocidade de operação e na redução da carga cognitiva.",
  },
  {
    id: "vida-util-stencils-smt",
    index: 3,
    category: "Service Design • Pesquisa Estratégica",
    title: "Pesquisa para Determinação da Vida Útil de Stencils em Processos SMT",
    shortDescription:
      "Pesquisa estratégica que transforma conhecimento operacional em modelos conceituais para estimar a vida útil de stencils — mapeando o ciclo de vida, separando processos e estruturando propostas de cálculo.",
    thumbnailQuery: "electronics manufacturing pcb research data",
    duration: "6 sprints de 2 semanas (~3 meses)",
    role: "UX Designer / Product Designer",
    team: "1 UX/Product Designer, 1 Product Owner",
    tools: ["Miro", "FigJam", "Figma", "Notion"],
    overview:
      "Após o desenvolvimento das funcionalidades relacionadas ao processo de lavagem de stencils, surgiu uma nova frente de pesquisa voltada à estimativa de vida útil dos ativos. O objetivo desta etapa não era desenvolver imediatamente uma nova funcionalidade, mas compreender profundamente quais fatores influenciavam o desgaste dos stencils e estruturar um modelo que pudesse sustentar futuras funcionalidades de previsão de vida útil. Ao longo do projeto foram consolidadas informações levantadas durante o Discovery inicial, as validações realizadas ao longo das sprints do sistema de gestão e novos estudos conduzidos especificamente para esse tema.",
    problem:
      "Apesar do processo de lavagem já estar documentado, ainda não existia uma forma padronizada de estimar quando um stencil deveria ser substituído. As informações estavam distribuídas entre operadores, coordenadores e documentos técnicos, sem critérios claros para responder perguntas como: quando um stencil está próximo do fim de sua vida útil? Quais fatores realmente influenciam seu desgaste? É possível prever a necessidade de substituição utilizando dados operacionais? Quais informações o sistema precisaria armazenar para suportar essa previsão? Sem responder essas questões, qualquer funcionalidade de previsão apresentaria alto risco de gerar resultados inconsistentes.",
    objectives: [
      "Compreender o ciclo completo de utilização do stencil e separar os processos de produção e lavagem",
      "Identificar todos os fatores relacionados ao desgaste dos ativos",
      "Mapear as regras de negócio necessárias para futuras implementações",
      "Estruturar modelos conceituais para estimativa da vida útil, reduzindo incertezas antes do desenvolvimento",
    ],
    process: [
      {
        phase: "Consolidação do conhecimento existente",
        description:
          "Reunião de todas as informações produzidas durante o Discovery e ao longo das sprints do sistema de gestão, criando uma única fonte de verdade para a pesquisa.",
      },
      {
        phase: "Mapeamento do ciclo operacional",
        description:
          "Documentação de todo o ciclo de utilização do stencil: fabricação, cadastro, armazenamento, utilização na produção, lavagem, validação e descarte.",
      },
      {
        phase: "Separação dos processos",
        description:
          "Divisão de fluxos antes tratados como um único processo — produção, lavagem, momentos de utilização, momentos de parada e eventos que geram desgaste — permitindo compreender onde surgem os dados relevantes para futuras estimativas.",
      },
      {
        phase: "Levantamento das variáveis",
        description:
          "Identificação dos fatores potencialmente relacionados ao desgaste: quantidade de utilizações, quantidade de lavagens, tempo entre lavagens, histórico operacional, ocorrências registradas, tempo de permanência em produção e utilização por fase.",
      },
      {
        phase: "Identificação de gaps",
        description:
          "Registro de pontos ainda não contemplados: ausência de critérios padronizados de desgaste, informações relevantes não registradas pelos sistemas, dependência de conhecimento tácito e necessidade de validação técnica de hipóteses.",
      },
      {
        phase: "Construção das propostas de cálculo",
        description:
          "Transformação do conhecimento levantado em dois modelos conceituais distintos para o cálculo da vida útil, documentando premissas, critérios, vantagens, limitações e cenários de aplicação.",
      },
    ],
    development: [
      {
        title: "Mapeamento do ciclo de vida",
        placeholder: "Panorama do ciclo de vida do stencil",
        body:
          "Foi elaborado um panorama completo da utilização do stencil desde sua fabricação até o descarte, oferecendo uma visão integrada de todas as etapas em que o ativo é manipulado, utilizado e avaliado.",
      },
      {
        title: "Estruturação das regras de negócio",
        placeholder: "Documentação técnica das regras",
        body:
          "Grande parte do trabalho consistiu em transformar conhecimento operacional em documentação técnica, registrando regras de negócio, exceções, dependências, nomenclaturas, entidades e critérios operacionais.",
      },
      {
        title: "Organização dos fluxos",
        placeholder: "Diagramas dos fluxos separados",
        body:
          "Foi produzida documentação separando claramente o fluxo produtivo, o fluxo de lavagem, o fluxo de cadastro, o fluxo de consulta e o ciclo operacional completo.",
      },
      {
        title: "Proposta A — Estimativa baseada no histórico operacional",
        placeholder: "Modelo conceitual da Proposta A",
        body:
          "Esta proposta utiliza os dados registrados pelo sistema ao longo do ciclo de vida do stencil para calcular indicadores de desgaste. O modelo considera informações acumuladas durante a operação, permitindo que a estimativa evolua conforme novos registros são realizados. Seu principal benefício é aproveitar dados já existentes no sistema, reduzindo dependências externas.",
      },
      {
        title: "Proposta B — Estimativa baseada em regras de negócio e variáveis do processo",
        placeholder: "Modelo conceitual da Proposta B",
        body:
          "A segunda proposta organiza a estimativa a partir das regras operacionais identificadas durante o Discovery. A previsão considera diferentes fatores que influenciam o desgaste ao longo da produção e da lavagem, estruturando uma lógica de cálculo mais aderente ao funcionamento real da operação e oferecendo maior flexibilidade para incorporar novos critérios à medida que o conhecimento evolui.",
      },
      {
        title: "Principais descobertas",
        placeholder: "Síntese das descobertas",
        body:
          "A pesquisa revelou que a lavagem representa apenas uma parte do desgaste do stencil; que o processo produtivo exerce influência direta sobre sua vida útil; que diferentes momentos operacionais geram informações distintas; que parte do conhecimento ainda depende da experiência dos operadores; e que, antes de construir algoritmos de previsão, é necessário estruturar melhor a coleta de dados.",
      },
    ],
    results:
      "As propostas desenvolvidas não chegaram a ser implementadas, uma vez que o projeto foi pausado antes da etapa de desenvolvimento. Por esse motivo não houve mensuração de indicadores quantitativos. Ainda assim, o projeto produziu um importante ativo de conhecimento para a equipe, consolidando informações técnicas, regras de negócio e modelos conceituais que poderão ser reutilizados quando a funcionalidade de estimativa de vida útil for retomada.",
    deliverables: [
      "Consolidação das descobertas do Discovery e das sprints anteriores",
      "Mapeamento completo do ciclo de vida do stencil",
      "Separação entre fluxos de produção, lavagem e utilização",
      "Documentação de regras de negócio relacionadas ao desgaste",
      "Levantamento das variáveis necessárias para estimativa de vida útil",
      "Identificação de gaps de informação",
      "Organização das nomenclaturas do processo",
      "Estruturação de duas propostas conceituais para cálculo da vida útil dos stencils",
      "Documentação estratégica para orientar futuras funcionalidades de previsão de desgaste",
    ],
    learnings:
      "Este projeto marcou minha primeira experiência estruturando uma pesquisa voltada não para uma interface, mas para um problema sistêmico de produto. Aprendi a transformar conhecimento operacional em documentação técnica, organizar regras de negócio complexas e construir hipóteses de funcionamento antes mesmo da existência de requisitos de desenvolvimento. Também aprofundei meu entendimento sobre Product Discovery em ambientes industriais, percebendo que decisões de design muitas vezes dependem mais da compreensão do domínio do problema do que da construção da interface em si.",
  },
];

export const skills = [
  "UX/UI Design",
  "Discovery",
  "User Interviews",
  "User Flows",
  "Wireframing",
  "Interactive Prototyping",
  "Figma",
  "Adobe Creative Suite",
  "Scrum",
  "Double Diamond",
  "Design Thinking",
];

export const experienceItems = [
  "Desenvolvimento da identidade visual de aplicativo educacional",
  "Product Discovery",
  "UX Research",
  "Entrevistas com usuários",
  "Validações",
  "Arquitetura da Informação",
  "Jornadas do usuário",
  "Wireframes",
  "Protótipos",
  "Interfaces High Fidelity",
  "Colaboração multidisciplinar",
];
