/* Dona Norma — demonstração estática. Todos os dados são fictícios. */
'use strict';
(() => {
  const areas = { compras: 'Compras', qualidade: 'Qualidade', pessoas: 'Gestão de pessoas' };
  const types = { alteracao: 'Alteração normativa', consulta: 'Consulta pública', retificacao: 'Retificação' };
  const events = [
    {
      id: 'DEMO-01', type: 'alteracao', areas: ['compras'],
      title: 'Atualização de requisitos para instrução de contratações',
      summary: 'Um exemplo de mudança que pode repercutir nos documentos de planejamento.',
      context: 'A área de Compras prepara estudos e termos de referência. O perfil institucional relaciona essa atividade a planejamento de contratações e gestão documental.',
      activity: 'Planejar e instruir contratações', recipient: 'Equipe de planejamento de Compras',
      descriptors: ['contratações', 'planejamento', 'termo de referência', 'estudo técnico'],
      excerpt: 'A documentação de planejamento deverá identificar os responsáveis pela validação dos requisitos do objeto.',
      next: 'Comparar o requisito com o procedimento de planejamento e discutir a necessidade de ajustar os modelos utilizados.',
      uncertainty: 'Confirmar esfera, alcance, vigência e regras de transição no ato oficial antes de concluir pela aplicação.',
      source: 'Publicação de demonstração A — fonte fictícia', status: 'Vigência não avaliada'
    },
    {
      id: 'DEMO-02', type: 'consulta', areas: ['qualidade'],
      title: 'Consulta sobre rastreabilidade de registros laboratoriais',
      summary: 'Uma oportunidade de participação técnica antes de uma possível mudança de regra.',
      context: 'A área de Qualidade acompanha registros e rastreabilidade. Esses descritores aproximam a proposta das atividades de controle documental e dos laboratórios da instituição de exemplo.',
      activity: 'Controlar registros e rastreabilidade', recipient: 'Qualidade e coordenação técnica',
      descriptors: ['laboratório', 'rastreabilidade', 'qualidade', 'registros', 'consulta pública'],
      excerpt: 'Submete-se à discussão a proposta de requisitos para identificação e recuperação de registros laboratoriais.',
      next: 'Avaliar interesse em contribuir, reunir as áreas envolvidas e verificar o prazo de participação na fonte oficial.',
      uncertainty: 'Consulta pública não cria, por si só, a obrigação proposta. Não há prazo real cadastrado neste exemplo.',
      source: 'Consulta de demonstração B — fonte fictícia', status: 'Proposta em discussão'
    },
    {
      id: 'DEMO-03', type: 'retificacao', areas: ['pessoas'],
      title: 'Retificação em orientação sobre capacitação de servidores',
      summary: 'A correção de um trecho pede nova leitura do procedimento acompanhado pela equipe.',
      context: 'Gestão de pessoas organiza solicitações de capacitação. O normativo de referência do cenário demonstrativo foi associado a esse processo no cadastro inicial.',
      activity: 'Analisar solicitações de capacitação', recipient: 'Equipe de desenvolvimento de pessoas',
      descriptors: ['capacitação', 'servidores', 'gestão de pessoas', 'desenvolvimento', 'retificação'],
      excerpt: 'Onde se lê “unidade solicitante”, leia-se “unidade responsável pela análise”.',
      next: 'Conferir o trecho corrigido e verificar se há solicitações em andamento que precisem ser reavaliadas.',
      uncertainty: 'O efeito da retificação depende do texto original, do ato retificador e do caso concreto.',
      source: 'Retificação de demonstração C — fonte fictícia', status: 'Efeito da correção a confirmar'
    },
    {
      id: 'DEMO-04', type: 'alteracao', areas: ['qualidade', 'compras'],
      title: 'Novos critérios de documentação de fornecedores',
      summary: 'Um evento compartilhado por Compras e Qualidade pede uma análise coordenada.',
      context: 'Compras seleciona fornecedores; Qualidade acompanha evidências de qualificação. O mesmo evento pode interessar às duas áreas por razões diferentes.',
      activity: 'Qualificar e acompanhar fornecedores', recipient: 'Compras e Qualidade',
      descriptors: ['fornecedores', 'qualificação', 'documentação', 'compras', 'qualidade'],
      excerpt: 'Os critérios de avaliação de fornecedores deverão constar de registro identificável e recuperável.',
      next: 'Revisar em conjunto a lista de documentos utilizada na qualificação e registrar uma decisão compartilhada.',
      uncertainty: 'Ainda seria necessário confirmar se os fornecedores e processos da instituição estão no alcance da regra.',
      source: 'Publicação de demonstração D — fonte fictícia', status: 'Aplicabilidade pendente'
    },
    {
      id: 'DEMO-05', type: 'consulta', areas: ['pessoas', 'qualidade'],
      title: 'Proposta sobre formação e registros de treinamento',
      summary: 'Uma proposta que conecta desenvolvimento de pessoas e evidências de qualificação.',
      context: 'O contexto institucional relaciona formação continuada a registros de competência. Gestão de pessoas e Qualidade participam de etapas complementares desse processo.',
      activity: 'Planejar formação e registrar competências', recipient: 'Gestão de pessoas e Qualidade',
      descriptors: ['formação', 'treinamento', 'competências', 'capacitação', 'registros'],
      excerpt: 'Propõe-se a identificação dos objetivos, participantes e critérios de avaliação das ações formativas.',
      next: 'Discutir a proposta com as equipes e decidir se a instituição deseja apresentar uma contribuição.',
      uncertainty: 'Trata-se de proposta fictícia, sem obrigação vigente ou prazo real de participação.',
      source: 'Consulta de demonstração E — fonte fictícia', status: 'Proposta em discussão'
    }
  ];
  const state = { area: 'todas', selected: events[0].id, reviewed: new Set() };
  const list = document.getElementById('event-list');
  const detail = document.getElementById('event-detail');
  const search = document.getElementById('busca');
  const typeFilter = document.getElementById('tipo');
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  function filtered() {
    const query = normalize(search.value.trim());
    return events.filter(event => {
      const areaMatches = state.area === 'todas' || event.areas.includes(state.area);
      const typeMatches = typeFilter.value === 'todos' || typeFilter.value === event.type;
      const haystack = normalize([event.id, event.title, event.summary, event.context, event.activity, event.recipient, ...event.descriptors, ...event.areas.map(area => areas[area]), types[event.type]].join(' '));
      return areaMatches && typeMatches && (!query || haystack.includes(query));
    });
  }
  function renderDetail(event) {
    if (!event) {
      detail.innerHTML = '<div class="empty-detail"><h3 id="detail-title">Nenhum exemplo nesta seleção.</h3><p>Experimente outra palavra, área ou tipo de evento. Os exemplos disponíveis são apenas demonstrativos.</p></div>';
      return;
    }
    const reviewed = state.reviewed.has(event.id);
    detail.innerHTML = '<div class="detail-kicker"><span class="badge ' + event.type + '">' + types[event.type] + '</span><span>' + event.id + ' · FICTÍCIO</span></div>' +
      '<h3 id="detail-title" tabindex="-1">' + escape(event.title) + '</h3><p class="detail-lead">' + escape(event.summary) + '</p>' +
      '<div class="context-box"><h4>Por que a Dona Norma trouxe este exemplo?</h4><p>' + escape(event.context) + '</p></div>' +
      '<dl class="detail-meta"><div><dt>Atividade relacionada</dt><dd>' + escape(event.activity) + '</dd></div><div><dt>Quem revisaria</dt><dd>' + escape(event.recipient) + '</dd></div><div><dt>Situação</dt><dd>' + escape(event.status) + '</dd></div><div><dt>Descritores</dt><dd>' + escape(event.descriptors.slice(0,3).join(' · ')) + '</dd></div></dl>' +
      '<span class="detail-label">Trecho ilustrativo</span><blockquote class="excerpt">' + escape(event.excerpt) + '</blockquote><p class="evidence-caption">' + escape(event.source) + '. Não corresponde a um ato oficial.</p>' +
      '<span class="detail-label">Próximo passo sugerido no cenário</span><p class="detail-lead">' + escape(event.next) + '</p><p class="detail-warning"><strong>O que falta confirmar:</strong> ' + escape(event.uncertainty) + '</p>' +
      '<div class="detail-actions"><button type="button" class="button ' + (reviewed ? 'secondary' : 'primary') + '" id="review-button" aria-pressed="' + reviewed + '">' + (reviewed ? 'Reabrir revisão de exemplo' : 'Marcar revisão de exemplo') + '</button></div>' +
      '<p class="review-message" role="status">' + (reviewed ? 'Revisão simulada marcada nesta sessão. Nenhum registro institucional foi criado.' : 'Experimente o registro de revisão. A marcação é temporária e não confirma aplicabilidade.') + '</p>';
    document.getElementById('review-button').addEventListener('click', () => {
      if (state.reviewed.has(event.id)) state.reviewed.delete(event.id); else state.reviewed.add(event.id);
      render();
      document.getElementById('review-button').focus({ preventScroll:true });
    });
  }
  function render() {
    const visible = filtered();
    if (!visible.some(event => event.id === state.selected)) state.selected = visible[0]?.id ?? null;
    document.getElementById('result-count').textContent = visible.length + (visible.length === 1 ? ' exemplo encontrado' : ' exemplos encontrados');
    list.innerHTML = visible.length ? visible.map(event => '<button type="button" class="event-card ' + (event.id === state.selected ? 'selected' : '') + '" data-id="' + event.id + '" aria-pressed="' + (event.id === state.selected) + '" aria-controls="event-detail"><span class="event-top"><span class="badge ' + event.type + '">' + types[event.type] + '</span><span class="event-id">' + event.id + '</span></span><span class="event-title">' + escape(event.title) + '</span><span class="event-summary">' + escape(event.summary) + '</span><span class="event-bottom"><span class="event-area">' + event.areas.map(area => areas[area]).join(' · ') + '</span><span class="review-state">' + (state.reviewed.has(event.id) ? 'Revisado na demo' : 'A revisar') + '</span></span></button>').join('') : '<div class="empty-state"><strong>Nenhum resultado.</strong>Tente “registros”, “capacitação” ou limpe os filtros.</div>';
    document.querySelectorAll('.area-tab').forEach(button => { const active = button.dataset.area === state.area; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
    renderDetail(visible.find(event => event.id === state.selected));
  }
  list.addEventListener('click', event => {
    const button = event.target.closest('button[data-id]');
    if (!button) return;
    state.selected = button.dataset.id;
    render();
    if (window.matchMedia('(max-width: 800px)').matches) {
      detail.scrollIntoView({ behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start' });
      document.getElementById('detail-title').focus({ preventScroll:true });
    } else list.querySelector('[data-id="' + state.selected + '"]').focus({ preventScroll:true });
  });
  document.querySelectorAll('.area-tab').forEach(button => button.addEventListener('click', () => { state.area = button.dataset.area; render(); }));
  search.addEventListener('input', render);
  typeFilter.addEventListener('change', render);
  document.getElementById('limpar').addEventListener('click', () => { state.area = 'todas'; search.value = ''; typeFilter.value = 'todos'; render(); });
  render();
})();
