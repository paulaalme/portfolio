Projeto 01
Discovery Operacional — Sistema de Gestão de Stencils
Mapeando um processo industrial para orientar o desenvolvimento de um produto digital
Contexto do Projeto
Resumo

O projeto teve como objetivo compreender o funcionamento do processo de lavagem de stencils utilizado na produção SMT para servir de base ao desenvolvimento de um novo sistema de gestão de ativos.

Até então, o processo era sustentado por diferentes sistemas legados, registros distribuídos e conhecimento operacional dos próprios colaboradores, dificultando a consolidação das informações e a evolução do produto.

Antes de iniciar qualquer desenvolvimento de interface, foi realizado um Discovery em campo para compreender como o processo realmente acontecia, identificar oportunidades de melhoria e traduzir esse conhecimento em requisitos de produto.

Duração

3 semanas

Time
2 UX/UI Designers
1 Product Owner
Meu papel

UX Designer / Product Designer

Responsável por:

conduzir o mapeamento do fluxo AS-IS;
acompanhar o processo operacional em campo;
documentar o processo existente;
estruturar os fluxos encontrados;
identificar oportunidades de melhoria;
consolidar descobertas do Discovery;
apresentar propostas de solução para stakeholders.
Stakeholders
Operadores do setor de lavagem SMT
Coordenador de Engenharia SMT
Product Owner
Gestor do projeto
Problema

O setor de lavagem possuía um processo consolidado operacionalmente, porém pouco documentado.

Grande parte das regras de negócio existia apenas no conhecimento dos operadores e do coordenador da área.

Além disso, o fluxo utilizava múltiplos sistemas legados, dificultando:

rastreabilidade dos ativos;
consulta ao histórico;
análise de dados;
acompanhamento operacional;
evolução do produto.

A equipe precisava compreender profundamente esse processo antes de iniciar o desenvolvimento do novo sistema.

Objetivos

O Discovery teve como objetivo:

compreender o fluxo operacional completo;
identificar todos os atores envolvidos;
mapear regras de negócio existentes;
entender como os sistemas legados eram utilizados;
identificar gargalos e oportunidades;
documentar o estado atual (AS-IS);
gerar insumos para definição dos requisitos do produto;
reduzir riscos antes do desenvolvimento.
Jornada do Projeto
1. Contexto e Kickoff

O projeto iniciou com reuniões entre Produto, Design e stakeholders para definição do escopo inicial.

Nesse momento foram definidos:

objetivo do Discovery;
áreas participantes;
processo a ser observado;
responsáveis pelas validações.
2. Shadowing e Observação em Campo

Grande parte do Discovery ocorreu diretamente no ambiente fabril.

Durante esse período foi realizado acompanhamento da rotina dos operadores enquanto executavam o processo completo de lavagem.

As observações envolveram:

recebimento dos stencils;
utilização durante a produção;
retirada da linha;
lavagem;
registros realizados;
armazenamento;
consulta às informações;
utilização dos sistemas existentes.

Essa etapa permitiu compreender não apenas o fluxo formal, mas também adaptações operacionais realizadas no dia a dia.

3. Entrevistas

Ao longo das observações foram realizadas conversas com diferentes participantes do processo.

Stakeholders entrevistados:

operadores responsáveis pela lavagem;
coordenador de engenharia SMT;
Product Owner.

Os principais objetivos das entrevistas foram compreender:

regras de negócio;
dificuldades da operação;
exceções existentes;
necessidades de consulta;
expectativas para o novo sistema.
4. Mapeamento do Fluxo AS-IS

Após as observações foi iniciado o mapeamento completo do processo atual.

Foram documentados:

fluxo operacional;
sequência das atividades;
sistemas utilizados;
pontos de decisão;
regras de negócio;
informações registradas em cada etapa;
responsabilidades de cada participante.

O resultado foi um fluxo AS-IS utilizado posteriormente como referência para evolução do produto.

5. Documentação

Todas as descobertas foram organizadas em documentação estruturada contendo:

descrição do processo;
fluxos;
regras de negócio;
nomenclaturas;
integrações;
entidades envolvidas;
oportunidades identificadas.

Essa documentação passou a servir como base para Produto, Desenvolvimento e Design.

6. Síntese das Descobertas

Após consolidar todas as informações foi realizada a etapa de síntese.

Os principais padrões observados foram agrupados para identificar:

problemas recorrentes;
necessidades dos usuários;
oportunidades de melhoria;
riscos operacionais;
dependências dos sistemas legados.

Também foram levantadas hipóteses de solução que seriam posteriormente refinadas durante as sprints do projeto.

7. Definição dos Requisitos

As descobertas do Discovery serviram como base para construção das primeiras histórias de usuário.

Os requisitos priorizados estavam relacionados principalmente a:

centralização das informações;
rastreabilidade dos ativos;
histórico de lavagens;
dashboards operacionais;
registro estruturado das lavagens;
exportação de informações;
autonomia em relação aos sistemas legados.
Desenvolvimento
Observação em Campo

O Discovery foi conduzido diretamente no ambiente de produção.

Ao acompanhar a rotina dos operadores foi possível compreender diferenças entre o processo documentado e o processo realmente executado.

Essa observação permitiu identificar diversas regras de negócio que não estavam registradas formalmente.

Fluxos AS-IS

Como principal entrega do Discovery foi produzido o fluxo operacional do processo existente.

Esse fluxo documentava:

utilização do stencil na produção;
retirada da linha;
envio para lavagem;
registro das informações;
armazenamento;
reutilização;
descarte.

Também foram mapeadas todas as interações entre operadores, sistemas e ativos.

Principais Dores Identificadas

Durante o Discovery foram identificados diversos problemas.

Fragmentação das informações

Os dados estavam distribuídos entre diferentes sistemas legados, dificultando consultas e análises.

Baixa rastreabilidade

Não existia uma visão consolidada do histórico completo dos stencils.

Dependência de exportações

Algumas análises exigiam exportação para arquivos CSV e posterior tratamento em ferramentas externas, como Power BI.

Conhecimento descentralizado

Grande parte das regras de negócio estava concentrada na experiência dos operadores e não em documentação formal.

Navegação entre múltiplos sistemas

Para obter informações completas era necessário consultar diferentes sistemas.

Dificuldade para identificar anomalias

Ocorrências como lavagens múltiplas e lavagens fora do horário esperado não eram facilmente visualizadas.

Principais Insights

Ao longo do Discovery surgiram diversos aprendizados que direcionaram o desenvolvimento do produto.

Centralização dos dados

Unificar informações em um único sistema reduziria o tempo necessário para consulta e análise operacional.

Visualização em tempo real

Indicadores visuais poderiam substituir parte das análises realizadas manualmente em planilhas e ferramentas externas.

Histórico estruturado

Registrar todas as lavagens de forma organizada permitiria acompanhar o comportamento dos ativos ao longo do tempo.

Rastreabilidade

A consolidação do histórico facilitaria futuras análises relacionadas ao desgaste dos stencils e ao planejamento de substituições.

Redução da dependência dos sistemas legados

O novo sistema poderia tornar-se a principal base de dados para o processo.

Oportunidades Identificadas

A partir do Discovery foram identificadas oportunidades que posteriormente deram origem às funcionalidades do produto.

Entre elas:

dashboard consolidado;
histórico completo de lavagens;
consulta detalhada dos ativos;
exportação de relatórios;
gráficos para identificação de anomalias;
gestão de cadastro de stencils;
gestão de modelos de placa;
rastreabilidade dos ativos;
preparação para cálculo de vida útil.
Impacto Gerado

O projeto não chegou a ser implementado integralmente, pois foi interrompido antes da conclusão da iniciativa.

Por esse motivo, não foi possível mensurar indicadores quantitativos de impacto, como redução de tempo, aumento de produtividade ou diminuição de erros operacionais.

Ainda assim, o Discovery gerou entregas estratégicas que permaneceram como legado para futuras iniciativas do produto, incluindo a consolidação do conhecimento operacional, a documentação das regras de negócio e a definição dos requisitos que orientariam o desenvolvimento do sistema.

Aprendizados

Este projeto representou minha primeira experiência conduzindo um Discovery em ambiente industrial.

Durante o processo, aprofundei conhecimentos em pesquisa contextual, observação em campo e documentação de processos complexos.

Também desenvolvi habilidades relacionadas à tradução de informações operacionais em requisitos de produto, aproximando o trabalho de UX das necessidades do negócio e da engenharia.

Outro aprendizado importante foi compreender que, em ambientes industriais, grande parte das regras de negócio não está documentada formalmente, sendo necessário validar continuamente as informações com diferentes stakeholders para construir uma visão confiável do processo.

Principais Entregas
Planejamento e condução do Discovery operacional.
Shadowing e observação em ambiente fabril.
Entrevistas com operadores, coordenador e Product Owner.
Mapeamento do fluxo AS-IS.
Levantamento das regras de negócio.
Identificação de dores e oportunidades.
Documentação do processo operacional.
Consolidação das descobertas do Discovery.
Estruturação dos requisitos que serviram de base para as sprints seguintes do produto.