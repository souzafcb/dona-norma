# Dona Norma

**A novidade é oficial. O aviso é pessoal.**

**DONA — Detecção e Organização de Normativos e Alertas.**

Uma aplicação do **Cérebro Cognitivo Institucional**, por **Felipe Brito | Labor.IA**.

[Abrir a demonstração](https://souzafcb.github.io/dona-norma/) · [Comunidade de Administração Pública](https://www.gensparkcommunity.com/Genspark-para-Administracao-Publica) · [Sugerir uma melhoria](https://github.com/souzafcb/dona-norma/issues)

## O problema

Uma publicação pode interessar a várias áreas por motivos diferentes. A Dona Norma foi concebida para relacionar mudanças normativas às atividades de uma instituição e registrar a fonte, a justificativa do encaminhamento e a decisão tomada.

O contexto inicial combina competências, processos, responsáveis, descritores de interesse e uma lista de normativos de referência. Esse contexto deve ser validado e atualizado pelas áreas.

## O que está disponível

Este repositório contém a **página pública e um protótipo interativo estático**:

- Radar com cinco cenários inteiramente fictícios.
- Filtros por área e tipo de evento, combinados com busca textual que aceita termos sem acento.
- Ficha do evento com atividade relacionada, destinatário, descritores, trecho ilustrativo e pontos a confirmar.
- Revisão simulada, reversível e mantida somente na memória da página enquanto ela está aberta.
- Layout responsivo, navegação por teclado e identificação explícita do ambiente de demonstração.
- Links para discussão na comunidade e evolução do projeto no GitHub.

**Ainda não há coleta de fontes, análise por IA, cadastro institucional, autenticação, banco de dados ou envio de alertas.** Os exemplos não representam atos oficiais, obrigações, prazos ou orientações jurídicas. Nenhuma ação na demonstração cria registros institucionais.

## Executar e publicar

Não há dependências, instalação ou etapa de compilação. Abra o arquivo `index.html` em um navegador ou sirva a pasta por um servidor estático de sua preferência.

A publicação usa **GitHub Pages → Deploy from a branch → main → / (root)**. Alterações confirmadas na branch principal acionam a publicação do site. O andamento fica na aba **Actions** e o endereço aparece em **Settings → Pages**.

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Conteúdo, estrutura semântica e navegação |
| `styles.css` | Identidade visual, acessibilidade visual e adaptação às telas |
| `app.js` | Exemplos fictícios, filtros, seleção e revisão simulada |
| `README.md` | Escopo, execução e plano de evolução |

Para integrar uma aplicação completa no futuro, a interface poderá consumir uma API autenticada. O GitHub Pages hospeda a interface estática; coleta, agendamento, banco de dados e chamadas aos modelos precisarão de serviços próprios. Credenciais devem permanecer nesses serviços, fora dos arquivos públicos.

## Estrutura proposta para o agente

Os componentes abaixo são **planejados**, não implementados neste protótipo.

| Camada | Responsabilidade | Evidência que deve preservar |
| --- | --- | --- |
| Contexto institucional | Mapear órgão, áreas, competências, atividades e responsáveis | Fonte do cadastro, versão, data e validação da área |
| Cadastro de fontes | Delimitar diários oficiais, portais e consultas acompanhadas | URL, escopo, periodicidade e última coleta bem-sucedida |
| Coleta e versões | Capturar publicações, deduplicar e detectar mudanças | Documento original, identificador, hash e horário da captura |
| Eventos normativos | Distinguir publicação, alteração, retificação, revogação e consulta | Trecho que fundamenta a classificação e relação com o ato |
| Contextualização | Relacionar o evento às atividades e descritores | Motivo da relevância, contexto utilizado e incertezas |
| Revisão e encaminhamento | Permitir validação e distribuição autorizada | Responsável, decisão, justificativa e histórico de entrega |
| Memória institucional | Recuperar fontes e decisões anteriores | Versões, procedência e limites de acesso |

**Relevância temática, aplicabilidade e prioridade precisam ser avaliadas separadamente.** A presença de uma palavra-chave não demonstra que uma norma se aplica a um órgão. Data de publicação, início de vigência, transição e prazo de consulta também são campos distintos.

A classificação por IA deve produzir saídas estruturadas com citações verificáveis. Regras determinísticas podem validar datas, identificadores e campos obrigatórios. Quando faltar evidência, o sistema deve registrar a pendência, sem completar a informação por suposição.

## Caminho para o primeiro piloto

1. Escolher uma instituição e duas ou três áreas com responsáveis definidos.
2. Cadastrar as atividades e a lista inicial de normativos, validando contexto e descritores.
3. Selecionar poucas fontes oficiais e documentar a cobertura real da coleta.
4. Implementar captura, deduplicação, armazenamento do original e controle de versões.
5. Produzir alertas explicados em uma fila de revisão, inicialmente sem envio automático.
6. Validar a utilidade com as equipes e só então configurar encaminhamentos autorizados.

Indicadores iniciais: alertas relevantes entre os revisados, eventos conhecidos que não foram capturados, tempo até detecção, falhas de coleta, justificativas insuficientes e encaminhamentos corrigidos. Ausência de alertas não comprova ausência de publicações; a saúde de cada fonte deve aparecer separadamente.

O mesmo desenho pode orientar um protótipo em Genspark ou outra plataforma. Agendamento, armazenamento persistente, integrações e permissões precisam ser comprovados no ambiente escolhido antes de se prometer vigilância contínua.

## Verificação manual da interface

- A tela inicial mostra cinco exemplos.
- Compras exibe dois; Qualidade, três; Gestão de pessoas, dois.
- O tipo “Consulta pública” exibe dois exemplos quando todas as áreas estão selecionadas.
- A busca “capacitacao” encontra os exemplos de capacitação e formação sem exigir acento.
- Uma busca sem correspondência mostra o estado vazio e permite limpar filtros.
- Marcar e reabrir revisão altera apenas o exemplo escolhido; recarregar a página apaga essas marcações.
- Em telas estreitas, lista e ficha se organizam verticalmente.

## Contribuir com um caso de uso

Descreva uma atividade, as fontes que sua área consulta e o tipo de mudança que seria útil receber. Use exemplos públicos ou fictícios nas discussões e nas issues. Os casos ajudarão a definir o piloto e o próximo ciclo de implementação.

**Dona Norma — com a fonte na mão e o contexto explicado.**
