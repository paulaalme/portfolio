Projeto 03
Pesquisa para Estimativa de Vida Útil de Stencils
Como transformamos conhecimento operacional em propostas para cálculo de vida útil
Contexto do projeto

Após o desenvolvimento das funcionalidades relacionadas ao processo de lavagem de stencils, surgiu uma nova frente de pesquisa voltada à estimativa de vida útil dos ativos.

O objetivo desta etapa não era desenvolver imediatamente uma nova funcionalidade, mas compreender profundamente quais fatores influenciavam o desgaste dos stencils e estruturar um modelo que pudesse sustentar futuras funcionalidades de previsão de vida útil.

Ao longo do projeto foram consolidadas informações levantadas durante o Discovery inicial, as validações realizadas ao longo das sprints do sistema de gestão e novos estudos conduzidos especificamente para esse tema.

Informações Gerais

Tempo de projeto

6 sprints de 2 semanas (aproximadamente 3 meses)

Time

1 UX/Product Designer (eu)
1 Product Owner

Stakeholders

Operadores do setor SMT
Coordenador de Engenharia SMT
Gestor de Projetos
Product Owner
Meu papel

Como UX Designer / Product Designer fui responsável por:

consolidar o conhecimento adquirido durante o Discovery e o desenvolvimento do sistema;
mapear o ciclo completo de utilização do stencil;
identificar variáveis relacionadas ao desgaste;
documentar regras de negócio;
levantar gaps de informação;
estruturar hipóteses para cálculo de vida útil;
desenvolver duas propostas conceituais para estimativa da vida útil dos stencils.
Problema

Apesar do processo de lavagem já estar documentado, ainda não existia uma forma padronizada de estimar quando um stencil deveria ser substituído.

As informações estavam distribuídas entre operadores, coordenadores e documentos técnicos, sem critérios claros para responder perguntas como:

Quando um stencil está próximo do fim de sua vida útil?
Quais fatores realmente influenciam seu desgaste?
É possível prever a necessidade de substituição utilizando dados operacionais?
Quais informações o sistema precisaria armazenar para suportar essa previsão?

Sem responder essas questões, qualquer funcionalidade de previsão apresentaria alto risco de gerar resultados inconsistentes.

Objetivos

O projeto teve como objetivo:

compreender o ciclo completo de utilização do stencil;
separar os processos de produção e lavagem;
identificar todos os fatores relacionados ao desgaste;
mapear regras de negócio necessárias para futuras implementações;
estruturar modelos conceituais para estimativa da vida útil;
reduzir incertezas antes do desenvolvimento da funcionalidade.
Jornada do Projeto
Consolidação do conhecimento existente

Foram reunidas todas as informações produzidas durante o Discovery e ao longo das sprints do sistema de gestão.

Essa etapa permitiu criar uma única fonte de verdade para a pesquisa.

Mapeamento do ciclo operacional

Foi documentado todo o ciclo de utilização do stencil:

fabricação;
cadastro;
armazenamento;
utilização na produção;
lavagem;
validação;
descarte.
Separação dos processos

Um dos principais resultados da pesquisa foi a separação entre diferentes processos que anteriormente eram tratados como um único fluxo.

Foram documentados separadamente:

fluxo de produção;
fluxo de lavagem;
momentos de utilização do stencil;
momentos de parada;
eventos que geram desgaste.

Essa divisão permitiu compreender onde surgem os dados relevantes para futuras estimativas.

Levantamento das variáveis

Foram identificados todos os fatores potencialmente relacionados ao desgaste do stencil.

Entre eles:

quantidade de utilizações;
quantidade de lavagens;
tempo entre lavagens;
histórico operacional;
ocorrências registradas;
tempo de permanência em produção;
utilização por fase.
Identificação de gaps

Durante o estudo foram registrados diversos pontos ainda não contemplados pelo processo atual.

Entre eles:

ausência de critérios padronizados para determinar desgaste;
informações relevantes não registradas pelos sistemas;
dependência de conhecimento tácito dos operadores;
necessidade de validação técnica para algumas hipóteses.
Construção de propostas para cálculo da vida útil

A etapa final da pesquisa consistiu em transformar todo o conhecimento levantado em modelos conceituais para cálculo da vida útil.

Foram desenvolvidas duas propostas distintas.

Proposta A — Estimativa baseada no histórico operacional

Essa proposta utiliza os dados registrados pelo sistema ao longo do ciclo de vida do stencil para calcular indicadores relacionados ao desgaste.

O modelo considera informações acumuladas durante a operação, permitindo que a estimativa evolua conforme novos registros são realizados.

Seu principal benefício é aproveitar dados já existentes no sistema, reduzindo dependências externas.

Proposta B — Estimativa baseada em regras de negócio e variáveis do processo

A segunda proposta organiza a estimativa a partir das regras operacionais identificadas durante o Discovery.

Nesse modelo, a previsão considera diferentes fatores que influenciam o desgaste ao longo da produção e da lavagem, estruturando uma lógica de cálculo mais aderente ao funcionamento real da operação.

Essa abordagem oferece maior flexibilidade para incorporar novos critérios à medida que o conhecimento sobre o processo evolui.

Desenvolvimento
Mapeamento do ciclo de vida

Foi elaborado um panorama completo da utilização do stencil desde sua fabricação até o descarte.

Estruturação das regras de negócio

Grande parte do trabalho consistiu em transformar conhecimento operacional em documentação técnica.

Foram registradas:

regras de negócio;
exceções;
dependências;
nomenclaturas;
entidades;
critérios operacionais.
Organização dos fluxos

Foi produzida documentação separando claramente:

fluxo produtivo;
fluxo de lavagem;
fluxo de cadastro;
fluxo de consulta;
ciclo operacional completo.
Modelagem das propostas de cálculo

Com base em todas as descobertas foram estruturados dois modelos distintos para estimativa da vida útil, documentando:

premissas;
critérios considerados;
vantagens;
limitações;
cenários de aplicação.
Principais descobertas

Durante a pesquisa foi possível identificar que:

a lavagem representa apenas uma parte do desgaste do stencil;
o processo produtivo exerce influência direta sobre sua vida útil;
diferentes momentos operacionais geram informações distintas;
parte do conhecimento ainda depende da experiência dos operadores;
antes de construir algoritmos de previsão é necessário estruturar melhor a coleta de dados.
Impacto gerado

As propostas desenvolvidas não chegaram a ser implementadas, uma vez que o projeto foi pausado antes da etapa de desenvolvimento.

Por esse motivo não houve mensuração de indicadores quantitativos.

Ainda assim, o projeto produziu um importante ativo de conhecimento para a equipe, consolidando informações técnicas, regras de negócio e modelos conceituais que poderão ser reutilizados quando a funcionalidade de estimativa de vida útil for retomada.

Aprendizados

Este projeto marcou minha primeira experiência estruturando uma pesquisa voltada não para uma interface, mas para um problema sistêmico de produto.

Aprendi a transformar conhecimento operacional em documentação técnica, organizar regras de negócio complexas e construir hipóteses de funcionamento antes mesmo da existência de requisitos de desenvolvimento.

Também aprofundei meu entendimento sobre Product Discovery em ambientes industriais, percebendo que decisões de design muitas vezes dependem mais da compreensão do domínio do problema do que da construção da interface em si.

Principais entregas
Consolidação das descobertas do Discovery e das sprints anteriores.
Mapeamento completo do ciclo de vida do stencil.
Separação entre fluxos de produção, lavagem e utilização.
Documentação de regras de negócio relacionadas ao desgaste.
Levantamento das variáveis necessárias para estimativa de vida útil.
Identificação de gaps de informação.
Organização das nomenclaturas do processo.
Estruturação de duas propostas conceituais para cálculo da vida útil dos stencils.
Documentação estratégica para orientar futuras funcionalidades relacionadas à previsão de desgaste.