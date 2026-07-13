Projeto 02
Sistema de Gestão de Stencils
Projetando um sistema para centralizar a gestão, rastreabilidade e análise operacional de stencils
Contexto do Projeto

Após a conclusão do Discovery operacional, iniciou-se a fase de concepção do produto digital que substituiria gradativamente os sistemas legados utilizados pelo setor de lavagem SMT.

O objetivo era transformar as descobertas obtidas durante o Discovery em uma solução capaz de centralizar informações, apoiar a operação diária e reduzir a dependência de diferentes sistemas para consulta, cadastro e análise dos ativos.

Ao longo de quatro sprints foram projetadas as principais funcionalidades do sistema, incluindo dashboards, histórico de lavagens, consulta detalhada, gestão de ativos, exportação de relatórios e cadastro de stencils e modelos de placa.

Duração

4 sprints de duas semanas (aproximadamente 2 meses)

Time
1 Product Designer (eu)
1 Product Owner
2 Desenvolvedores
Meu papel

UX Designer / Product Designer

Responsável por:

definir a arquitetura da informação;
desenhar os fluxos de navegação;
elaborar wireframes;
projetar todas as interfaces;
definir funcionalidades e comportamentos;
documentar regras de UX;
criar protótipos navegáveis;
apoiar refinamentos junto ao Product Owner;
produzir documentação de handoff para desenvolvimento.
Stakeholders
Operadores do setor de lavagem SMT
Coordenador de Engenharia SMT
Product Owner
Gestor do projeto
Problema

O processo identificado durante o Discovery revelou um ambiente altamente dependente de sistemas legados e registros descentralizados.

As principais dificuldades eram:

necessidade de consultar múltiplos sistemas;
baixa rastreabilidade dos ativos;
dificuldade para visualizar o histórico das lavagens;
dependência de exportações em CSV para análise dos dados;
ausência de uma visão consolidada do processo.

Além disso, novos ativos continuavam sendo cadastrados em sistemas legados, dificultando a autonomia do novo produto.

Objetivos

O projeto tinha como objetivos principais:

centralizar todas as informações relacionadas aos stencils;
substituir gradualmente os sistemas legados;
oferecer uma interface operacional simples e de rápida utilização;
facilitar consultas e rastreamento dos ativos;
permitir análises sem depender de ferramentas externas;
estruturar um processo de cadastro independente;
apoiar futuras funcionalidades relacionadas ao cálculo de vida útil.
Jornada do Projeto
1. Personas e Cenários

Como ponto de partida, foram utilizadas as informações levantadas durante o Discovery para consolidar personas e cenários de uso representativos da operação.

Esses artefatos permitiram compreender:

diferentes necessidades dos usuários;
frequência das tarefas;
objetivos de cada perfil;
contexto de utilização do sistema.

As personas orientaram a priorização das funcionalidades ao longo das sprints.

2. Arquitetura da Informação

A partir das necessidades identificadas foi estruturada a arquitetura da informação do sistema.

As funcionalidades foram organizadas em módulos principais:

Dashboard;
Histórico de Lavagens;
Gestão de Ativos;
Cadastro;
Consulta;
Exportação;
Configurações futuras.

A organização buscou reduzir a profundidade de navegação e manter tarefas frequentes acessíveis em poucos cliques.

3. User Flows

Foram desenhados os principais fluxos do produto, incluindo:

consulta do histórico de lavagens;
visualização detalhada de um stencil;
exportação de relatórios;
cadastro de novos stencils;
cadastro de modelos de placa;
edição de ativos;
atualização de status;
navegação entre dashboards e consultas.

Cada fluxo foi refinado junto ao Product Owner e aos stakeholders antes da construção das interfaces.

4. Wireframes

Os primeiros wireframes foram produzidos para validar:

organização das informações;
sequência das tarefas;
comportamento dos filtros;
hierarquia visual;
distribuição dos componentes.

Diversas alterações ocorreram antes da construção da interface final, principalmente relacionadas à redução de cliques e melhoria da escaneabilidade das telas.

5. Protótipo

Todas as funcionalidades foram consolidadas em um protótipo navegável desenvolvido no Figma.

O protótipo simulava o comportamento completo do sistema, permitindo validar fluxos e apoiar refinamentos com Produto e stakeholders antes da implementação.

6. Testes e Validações

Ao final de cada sprint os protótipos eram apresentados aos stakeholders para validação das funcionalidades.

As validações geraram refinamentos importantes, como:

reorganização dos filtros;
ajustes na hierarquia das informações;
melhoria na leitura dos gráficos;
redesign de ocorrências;
simplificação dos fluxos de navegação;
redução do número de cliques para tarefas frequentes.
Desenvolvimento
Personas e Arquitetura da Informação

As decisões de interface foram fundamentadas nas necessidades observadas durante o Discovery.

A arquitetura priorizou:

rapidez de consulta;
rastreabilidade;
redução da carga cognitiva;
facilidade de treinamento;
padronização das interações.
User Flows Principais

Foram estruturados fluxos específicos para:

Dashboard Operacional
visão consolidada das lavagens;
indicadores gerais;
acesso rápido às consultas.
Histórico de Lavagens
filtros avançados;
pesquisa;
consulta detalhada;
rastreamento completo das ocorrências.
Gestão de Ativos
listagem de stencils;
listagem de modelos de placa;
consulta;
edição;
atualização de status.
Cadastro

Foi projetado um fluxo completo para cadastro independente dos sistemas legados.

Entre as decisões adotadas destacam-se:

geração dinâmica do código do stencil;
campos segmentados em vez de um código único digitado manualmente;
validação inline;
confirmação antes da gravação;
preservação dos dados durante edições;
atualização automática das listas.
Dashboard

O Dashboard foi concebido como a principal porta de entrada do sistema.

Seu objetivo era permitir acompanhamento operacional em tempo real, consolidando informações antes distribuídas em diferentes sistemas.

Entre os indicadores projetados estavam:

total de lavagens;
distribuição entre stencils e placas;
sinalizadores de coleta de dados;
sinalizadores de integração;
acesso rápido ao histórico.
Histórico

O histórico tornou-se o principal ponto de consulta do sistema.

A tela foi evoluindo ao longo das sprints até incorporar:

filtros compatíveis com as colunas exibidas;
busca simplificada;
acesso ao modal detalhado;
identificação visual de ocorrências;
operador responsável pela lavagem;
navegação por seleção da linha inteira.
Gráficos

Foram desenvolvidos dois gráficos principais.

Scatter Plot

Utilizado para identificar:

lavagens planejadas;
lavagens anômalas;
lavagens múltiplas.

Ao longo das validações foram realizados diversos refinamentos relacionados à legenda, acessibilidade, posicionamento e diferenciação visual dos marcadores.

Gráfico de Intervalos

Criado para apresentar visualmente o intervalo entre lavagens sucessivas de um mesmo stencil.

Durante o projeto foram estudadas soluções para ampliar a visualização de períodos de 30 para 60 e 90 dias sem comprometer a legibilidade.

Também foram refinadas as regras de cálculo para representar corretamente lavagens múltiplas ocorridas no mesmo dia.

Exportação de Dados

Foi projetado um fluxo específico para exportação de relatórios individuais.

O relatório reunia:

informações cadastrais;
histórico de lavagens;
gráficos;
indicadores.

Essa funcionalidade eliminaria a necessidade de exportação em CSV para posterior tratamento manual.

Biblioteca de Componentes

Como se tratava de uma proposta de solução em fase de prototipação, não foi desenvolvido um Design System próprio.

As interfaces foram construídas utilizando componentes da biblioteca Obra shadcn/ui Kit – Community Edition, adaptados às necessidades do projeto.

Durante o desenvolvimento foram criadas variações e ajustes específicos para manter consistência entre telas e acelerar a evolução dos protótipos, sem o investimento necessário para estruturar um sistema de design completo.

Impacto Gerado

O projeto foi interrompido antes da implementação completa da solução.

Por esse motivo, não foi possível acompanhar métricas quantitativas de adoção ou eficiência operacional.

Também não foi possível mensurar indicadores como:

redução do tempo de consulta;
diminuição de erros operacionais;
redução de retrabalho;
melhoria na rastreabilidade;
satisfação dos usuários.

Entretanto, as validações realizadas durante as sprints forneceram evidências qualitativas relevantes. Entre elas destacam-se a simplificação dos fluxos, a redução de etapas para tarefas recorrentes, a melhoria da legibilidade das informações e o alinhamento contínuo das interfaces às necessidades dos usuários operacionais.

Aprendizados

Este projeto consolidou minha atuação como Product Designer em um ambiente industrial, permitindo acompanhar todas as etapas do processo de concepção de um produto digital.

Ao longo das sprints aprofundei conhecimentos em arquitetura da informação, definição de fluxos, UX Writing, documentação de Design Specs e construção de protótipos de alta fidelidade voltados para sistemas operacionais.

Também aprendi a trabalhar de forma iterativa com Product Owner, desenvolvedores e stakeholders, refinando funcionalidades a partir de feedbacks contínuos e equilibrando necessidades do negócio, restrições técnicas e experiência do usuário.

Outro aprendizado importante foi compreender que, em sistemas industriais, decisões aparentemente pequenas — como reorganizar filtros, tornar uma linha inteira clicável ou alterar a representação visual de uma ocorrência — podem gerar impactos significativos na velocidade de operação e na redução da carga cognitiva dos usuários.

Principais Entregas
Arquitetura da informação do sistema.
Definição dos principais fluxos de navegação.
Wireframes de baixa, média e alta fidelidade.
Protótipo navegável em Figma.
Dashboard operacional.
Tela de histórico de lavagens.
Modal de consulta detalhada.
Fluxo de exportação de relatórios em PDF.
Gestão de ativos (stencils e modelos de placa).
Fluxo de cadastro e edição de ativos.
Gráficos para análise operacional.
Definição de comportamentos e regras de interação.
Documentação de Design Specs e handoff para desenvolvimento.