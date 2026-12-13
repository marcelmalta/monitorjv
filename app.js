const STORAGE_KEY = 'monitorpro_jv_v2';

const INITIAL_ATHLETES = [
  {
    id: 'ath-1',
    name: 'Gabriel Cavalcanti',
    age: 24,
    gender: 'men',
    photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    modality: 'Futebol',
    modIcon: '⚽',
    goal: 'Retorno explosivo + prevenção LCA',
    hasClassToday: true,
    classTime: '16:00',
    todayWorkout: 'Pliometria + Força Excêntrica',
    pendencies: [
      { id: 'p1', type: 'fisio', label: '🩹 Joelho Dir. (Dor 4/10)' }
    ],
    weeklyFreq: '4/5',
    evolution: '+14% salto vert.',
    painLevel: 4,
    fisioNotes: 'Pós-reabilitação LCA (5º mês). Monitorar valgo dinâmico na aterrissagem.',
    coachFeedback: 'Controlou bem a carga na terça. Reduzir impacto se dor passar de 4.',
    workoutChecklist: [
      { text: 'Liberação miofascial + mobilidade tornozelo (8 min)', done: true },
      { text: 'Agachamento búlgaro isométrico 4x30s', done: false },
      { text: 'Nordic Hamstring 3x8 controlado', done: false },
      { text: 'Mudança de direção em cone (COD 75%)', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#14532d', bg2: '#22c55e', skin: '#d99b72', shirt: '#facc15', hair: '#1c1917' }
  },
  {
    id: 'ath-2',
    name: 'Marina Albuquerque',
    age: 31,
    gender: 'women',
    photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    modality: 'Corrida',
    modIcon: '🏃',
    goal: 'Emagrecimento + 10km Orla Ponta Verde',
    hasClassToday: true,
    classTime: '17:00',
    todayWorkout: 'Intervalado 6x800m (Pace 5:05)',
    pendencies: [
      { id: 'p2', type: 'fisio', label: '🩹 Canelite leve' },
      { id: 'p3', type: 'eval', label: '📏 Reavaliar dobras' }
    ],
    weeklyFreq: '3/4',
    evolution: '-4,2 kg (6 sem)',
    painLevel: 3,
    fisioNotes: 'Sensibilidade tibial anterior direita após asfalto duro. Fortalecer sóleo.',
    coachFeedback: 'Excelente constância na orla! Ajustamos cadência para 172 spm.',
    workoutChecklist: [
      { text: 'Aquecimento educativo de corrida 1,5 km leve', done: false },
      { text: '6x 800m @ 5:05/km (rec 90s trote)', done: false },
      { text: 'Fortalecimento panturrilha + tibial 3x15', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#1e3a8a', bg2: '#38bdf8', skin: '#f1c29b', shirt: '#fb7185', hair: '#451a03' }
  },
  {
    id: 'ath-3',
    name: 'Rafael Tenório',
    age: 22,
    gender: 'men',
    photoUrl: 'https://randomuser.me/api/portraits/men/22.jpg',
    modality: 'Basquete',
    modIcon: '🏀',
    goal: 'Impulsão vertical + estabilidade tornozelo',
    hasClassToday: true,
    classTime: '17:30',
    todayWorkout: 'Potência MMII + Core Rotacional',
    pendencies: [
      { id: 'p4', type: 'fin', label: '💰 Mensalidade vence hoje' }
    ],
    weeklyFreq: '5/5',
    evolution: '+6 cm impulsão',
    painLevel: 1,
    fisioNotes: 'Histórico de entorse grau II tornozelo esq. Propriocepção obrigatória no pré-treino.',
    coachFeedback: '100% presente na semana, pronto para subir carga no Trap Bar.',
    workoutChecklist: [
      { text: 'Propriocepção unipodal + elástico tornozelo', done: true },
      { text: 'Levantamento Terra Trap Bar explosivo 4x5', done: false },
      { text: 'Box Jump 4x4 foco aterrissagem suave', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#7c2d12', bg2: '#f97316', skin: '#8d5524', shirt: '#18181b', hair: '#09090b' }
  },
  {
    id: 'ath-4',
    name: 'Fernanda Lins',
    age: 38,
    gender: 'women',
    photoUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
    modality: 'Emagrecimento',
    modIcon: '🔥',
    goal: 'Redução de gordura (-10kg) + condicionamento',
    hasClassToday: true,
    classTime: '18:00',
    todayWorkout: 'Circuito Metabólico + Força Fullbody',
    pendencies: [
      { id: 'p5', type: 'fisio', label: '⚠️ Dificuldade: faltou 2x' }
    ],
    weeklyFreq: '1/4',
    evolution: '-2,8 kg',
    painLevel: 0,
    fisioNotes: 'Sem restrições articulares ativas. Cuidar postura lombar no stiff.',
    coachFeedback: 'Chamar de perto hoje para retomar ritmo da semana sem desanimar.',
    workoutChecklist: [
      { text: 'Mobilidade quadril e torácica (5 min)', done: false },
      { text: 'Agachamento goblet + Remada TRX 4x12', done: false },
      { text: 'HIIT Bike ergométrica 8x (20s forte / 40s leve)', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#831843', bg2: '#ec4899', skin: '#e0ac69', shirt: '#a855f7', hair: '#27170e' }
  },
  {
    id: 'ath-5',
    name: 'Bruno Wanderley',
    age: 29,
    gender: 'men',
    photoUrl: 'https://randomuser.me/api/portraits/men/46.jpg',
    modality: 'Musculação',
    modIcon: '🏋️',
    goal: 'Hipertrofia + estabilização de ombro',
    hasClassToday: true,
    classTime: '18:30',
    todayWorkout: 'Treino A — Empurrar (Ângulo Seguro)',
    pendencies: [
      { id: 'p6', type: 'fisio', label: '🩹 Ombro Esq. (Manguito)' }
    ],
    weeklyFreq: '4/5',
    evolution: '+8 kg Supino Halter',
    painLevel: 2,
    fisioNotes: 'Tendinopatia supraespinhal controlada. Evitar desenvolvimento atrás da nuca.',
    coachFeedback: 'Manguito fortalecido, dor caiu de 6 para 2 nas últimas 3 semanas.',
    workoutChecklist: [
      { text: 'Rotação externa c/ elástico + YTWL escapular', done: false },
      { text: 'Supino inclinado c/ halteres pegada neutra 4x10', done: false },
      { text: 'Elevação lateral no plano da escápula 4x12', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#1e293b', bg2: '#475569', skin: '#c68642', shirt: '#dc2626', hair: '#18181b' }
  },
  {
    id: 'ath-6',
    name: 'Cláudia Moura',
    age: 54,
    gender: 'women',
    photoUrl: 'https://randomuser.me/api/portraits/women/65.jpg',
    modality: 'Fisioterapia',
    modIcon: '🩹',
    goal: 'Reabilitação lombar (hérnia L4-L5) + autonomia',
    hasClassToday: true,
    classTime: '19:00',
    todayWorkout: 'Estabilização Segmentar + Pilates Solo',
    pendencies: [],
    weeklyFreq: '2/2',
    evolution: 'Dor 8 → 1',
    painLevel: 1,
    fisioNotes: 'Hérnia discal L4-L5 estabilizada. Foco em transverso abdominal e glúteo médio.',
    coachFeedback: 'Já caminha 40 min na praia sem irradiação. Evolução exemplar!',
    workoutChecklist: [
      { text: 'Respiração diafragmática + ativação transverso', done: false },
      { text: 'Ponte glútea isométrica + unilateral 3x12', done: false },
      { text: 'Perdigueiro controlado (Bird-dog) 3x10', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#0f766e', bg2: '#14b8a6', skin: '#f1c29b', shirt: '#0284c7', hair: '#57534e' }
  },
  {
    id: 'ath-7',
    name: 'Igor Sampaio',
    age: 19,
    gender: 'men',
    photoUrl: 'https://randomuser.me/api/portraits/men/15.jpg',
    modality: 'Futebol',
    modIcon: '⚽',
    goal: 'Transição base-profissional (velocidade 30m)',
    hasClassToday: false,
    classTime: 'Amanhã 15h',
    todayWorkout: 'Regenerativo (Jogou 85 min ontem)',
    pendencies: [
      { id: 'p8', type: 'fisio', label: '🩹 Rigidez Adutor (Dor 4)' }
    ],
    weeklyFreq: '5/5',
    evolution: '-0.18s sprint 30m',
    painLevel: 4,
    fisioNotes: 'Mesmo sem aula presencial hoje, sinalizou dificuldade no adutor pós-jogo.',
    coachFeedback: 'Mandar mensagem confirmando protocolo de gelo e liberação.',
    workoutChecklist: [
      { text: 'Check-in de recuperação pós-jogo (sono + dor)', done: false },
      { text: 'Mobilidade leve de quadril em casa 10 min', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#064e3b', bg2: '#10b981', skin: '#8d5524', shirt: '#2563eb', hair: '#09090b' }
  },
  {
    id: 'ath-8',
    name: 'Matheus Vieira',
    age: 26,
    gender: 'men',
    photoUrl: 'https://randomuser.me/api/portraits/men/75.jpg',
    modality: 'Musculação',
    modIcon: '🏋️',
    goal: 'Recomposição corporal + força base',
    hasClassToday: false,
    classTime: 'Amanhã 19h',
    todayWorkout: 'Off planejado • Montar nova ficha',
    pendencies: [
      { id: 'p7', type: 'eval', label: '📋 Ficha vence em 2d' }
    ],
    weeklyFreq: '4/4',
    evolution: '+2,1 kg massa magra',
    painLevel: 0,
    fisioNotes: 'Boa mobilidade de tornozelo e quadril. Sem queixas.',
    coachFeedback: 'Preparar periodização nova (bloco de força pura).',
    workoutChecklist: [
      { text: 'Revisar cargas máximas do ciclo atual', done: false },
      { text: 'Publicar ficha nova no perfil do aluno', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#312e81', bg2: '#6366f1', skin: '#d99b72', shirt: '#eab308', hair: '#1c1917' }
  },
  {
    id: 'ath-9',
    name: 'Juliana Barros',
    age: 34,
    gender: 'women',
    photoUrl: 'https://randomuser.me/api/portraits/women/26.jpg',
    modality: 'Emagrecimento',
    modIcon: '🔥',
    goal: 'Pós-parto + fortalecimento abdominal',
    hasClassToday: false,
    classTime: 'Sex 07:30',
    todayWorkout: 'Caminhada ativa 40 min (Off academia)',
    pendencies: [
      { id: 'p9', type: 'fin', label: '💰 Renovar pacote 12x' }
    ],
    weeklyFreq: '3/3',
    evolution: '-5,6 kg • Diástase OK',
    painLevel: 0,
    fisioNotes: 'Diástase abdominal reduzida de 3,2cm para 1,1cm com LPF + core.',
    coachFeedback: 'Super disciplinada! Enviar link de renovação do trimestre.',
    workoutChecklist: [
      { text: 'Caminhada 40 min ritmo moderado', done: false },
      { text: '5 min vácuo abdominal / ativação core', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#78350f', bg2: '#f59e0b', skin: '#e5b887', shirt: '#e11d48', hair: '#3f2312' }
  },
  {
    id: 'ath-10',
    name: 'Letícia Peixoto',
    age: 27,
    gender: 'women',
    photoUrl: 'https://randomuser.me/api/portraits/women/33.jpg',
    modality: 'Corrida',
    modIcon: '🏃',
    goal: 'Meia Maratona 21km sub-1h55',
    hasClassToday: false,
    classTime: 'Sáb 06:00',
    todayWorkout: 'Descanso regenerativo pré-longão',
    pendencies: [],
    weeklyFreq: '4/4',
    evolution: 'Pace médio 5:18',
    painLevel: 0,
    fisioNotes: 'Preventivo de glúteo médio 2x/sem em dia. Zero dor.',
    coachFeedback: 'Volume semanal de 34km muito bem absorvido.',
    workoutChecklist: [
      { text: 'Hidratação + alongamento leve em casa', done: true }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#701a75', bg2: '#d946ef', skin: '#f3cfb3', shirt: '#10b981', hair: '#78350f' }
  },
  {
    id: 'ath-11',
    name: 'Thiago Mendonça',
    age: 28,
    gender: 'men',
    photoUrl: 'https://randomuser.me/api/portraits/men/52.jpg',
    modality: 'Basquete',
    modIcon: '🏀',
    goal: 'Condicionamento de quadra + prevenção patelar',
    hasClassToday: true,
    classTime: '06:30',
    todayWorkout: 'Força Isométrica Patelar + Upper Body',
    pendencies: [],
    weeklyFreq: '4/4',
    evolution: 'Sem dor patelar',
    painLevel: 0,
    fisioNotes: 'Spanish Squat pré-treino zerou desconforto no tendão patelar.',
    coachFeedback: 'Treino das 06:30 concluído com execução perfeita!',
    workoutChecklist: [
      { text: 'Spanish Squat isométrico 4x45s', done: true },
      { text: 'Supino reto + Barra fixa pronada 4x8', done: true },
      { text: 'Arremesso medicinal ball peito 4x10', done: true }
    ],
    checkedOutToday: true,
    checkedOutAt: '07:25',
    checkedOutOrder: 1,
    avatar: { bg1: '#3f3f46', bg2: '#71717a', skin: '#c68642', shirt: '#f97316', hair: '#18181b' }
  },
  {
    id: 'ath-12',
    name: 'Camila Vasconcelos',
    age: 41,
    gender: 'women',
    photoUrl: 'https://randomuser.me/api/portraits/women/17.jpg',
    modality: 'Musculação',
    modIcon: '🏋️',
    goal: 'Força, longevidade e postura cervical',
    hasClassToday: true,
    classTime: '07:30',
    todayWorkout: 'Treino B — Costas, Glúteo e Escápulas',
    pendencies: [],
    weeklyFreq: '3/3',
    evolution: '+15 kg Elevação Pélvica',
    painLevel: 0,
    fisioNotes: 'Tensão em trapézio superior controlada com fortalecimento de serrátil.',
    coachFeedback: 'Check-out feito às 08:20. Zero dor cervical hoje.',
    workoutChecklist: [
      { text: 'Puxada frente neutra + Facepull 4x12', done: true },
      { text: 'Elevação pélvica barra 4x10', done: true }
    ],
    checkedOutToday: true,
    checkedOutAt: '08:20',
    checkedOutOrder: 2,
    avatar: { bg1: '#1e3a8a', bg2: '#60a5fa', skin: '#f3cfb3', shirt: '#7c3aed', hair: '#451a03' }
  }
];

let state = {
  athletes: loadAthletes(),
  modalityFilter: 'Todos',
  radarFilter: 'all',
  searchQuery: '',
  ultraDense: false,
  mobileSim: false,
  activeModalId: null
};

function loadAthletes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  return JSON.parse(JSON.stringify(INITIAL_ATHLETES));
}

function saveAthletes() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.athletes));
  } catch (_) {}
}

/* ==================== REAL PHOTO + OFFLINE SVG FALLBACK ==================== */
function buildFallbackSVGDataUri(a) {
  const av = a.avatar || { bg1: '#0f172a', bg2: '#0284c7', skin: '#d99b72', shirt: '#38bdf8', hair: '#18181b' };
  const initials = a.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${av.bg1}"/><stop offset="100%" stop-color="${av.bg2}"/></linearGradient></defs><rect width="220" height="160" fill="url(#g)"/><path d="M52 162 C55 116, 165 116, 168 162 Z" fill="${av.shirt}"/><rect x="98" y="94" width="24" height="24" rx="8" fill="${av.skin}"/><ellipse cx="110" cy="70" rx="28" ry="32" fill="${av.skin}"/><path d="M82 66 C82 36, 138 36, 138 66 C134 50, 86 50, 82 66 Z" fill="${av.hair}"/><circle cx="100" cy="70" r="2.3" fill="#1f2937"/><circle cx="120" cy="70" r="2.3" fill="#1f2937"/><path d="M103 83 Q110 88 117 83" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/><text x="14" y="146" fill="rgba(255,255,255,0.4)" font-size="16" font-weight="900" font-family="sans-serif">${initials}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function renderAthletePhoto(a) {
  const fallback = buildFallbackSVGDataUri(a);
  const src = a.photoUrl || fallback;
  return `<img class="card-photo-img" src="${src}" alt="${a.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" />`;
}

/* ==================== DYNAMIC ATTENTION COLOR ENGINE ==================== */
function hasClinicalOrDifficulty(a) {
  return a.painLevel >= 3 || a.pendencies.some(p => p.type === 'fisio');
}

function getAttentionMeta(a) {
  // 1. VERDE: Já treinou hoje -> vai para o fim da fila
  if (a.checkedOutToday) {
    return {
      level: 'green',
      cardClass: 'att-green',
      priorityRank: 1000 + (a.checkedOutOrder || 1),
      stripLeft: '✅ TREINOU HOJE',
      stripRight: a.checkedOutAt || 'OK',
      btnLabel: '↺ Fim da fila (Reabrir)'
    };
  }

  const diff = hasClinicalOrDifficulty(a);
  const hasAdminPend = a.pendencies.length > 0;

  // 2. VERMELHO: Tem aula hoje OU está com alguma dificuldade/dor
  if (a.hasClassToday && diff) {
    return {
      level: 'red',
      cardClass: 'att-red',
      priorityRank: 1,
      stripLeft: '🚨 AULA + DIFICULDADE',
      stripRight: a.classTime,
      btnLabel: '✓ Atender & Fim da fila'
    };
  }
  if (diff) {
    return {
      level: 'red',
      cardClass: 'att-red',
      priorityRank: 2,
      stripLeft: '🩹 COM DIFICULDADE',
      stripRight: `Dor ${a.painLevel}/10`,
      btnLabel: '✓ Resolver / Check-out'
    };
  }
  if (a.hasClassToday) {
    return {
      level: 'red',
      cardClass: 'att-red',
      priorityRank: 3,
      stripLeft: '🔴 AULA HOJE',
      stripRight: a.classTime,
      btnLabel: '✓ Treinou → Fim da fila'
    };
  }

  // 3. LARANJA: Sem aula hoje e sem dor, mas tem aviso de renovação/ficha
  if (hasAdminPend) {
    return {
      level: 'orange',
      cardClass: 'att-orange',
      priorityRank: 4,
      stripLeft: '🟠 PENDÊNCIA / PLANO',
      stripRight: a.classTime,
      btnLabel: '✓ Check-in Rápido'
    };
  }

  // 4. AZUL: Descanso planejado / Tudo em dia
  return {
    level: 'blue',
    cardClass: 'att-blue',
    priorityRank: 5,
    stripLeft: '🔵 EM DIA (OFF HOJE)',
    stripRight: a.classTime,
    btnLabel: '✓ Registrar Treino Extra'
  };
}

function sortQueue(list) {
  return [...list].sort((a, b) => {
    const mA = getAttentionMeta(a);
    const mB = getAttentionMeta(b);
    if (mA.priorityRank !== mB.priorityRank) return mA.priorityRank - mB.priorityRank;
    if (!a.checkedOutToday && a.hasClassToday && b.hasClassToday) {
      return (a.classTime || '').localeCompare(b.classTime || '');
    }
    return a.name.localeCompare(b.name);
  });
}

function getFilteredAthletes() {
  const q = state.searchQuery.trim().toLowerCase();
  return sortQueue(state.athletes).filter(a => {
    const meta = getAttentionMeta(a);
    if (state.modalityFilter !== 'Todos' && a.modality !== state.modalityFilter) {
      return false;
    }
    if (state.radarFilter === 'red' && meta.level !== 'red') return false;
    if (state.radarFilter === 'orange' && meta.level !== 'orange') return false;
    if (state.radarFilter === 'blue' && meta.level !== 'blue') return false;
    if (state.radarFilter === 'green' && meta.level !== 'green') return false;
    if (state.radarFilter === 'fisio' && !hasClinicalOrDifficulty(a)) return false;

    if (q) {
      const hay = [
        a.name,
        a.modality,
        a.todayWorkout,
        a.goal,
        ...a.pendencies.map(p => p.label)
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/* ==================== CARD RENDERER ==================== */
function renderCardHTML(a, queueIndex) {
  const meta = getAttentionMeta(a);
  const pendHTML = a.pendencies.length > 0
    ? a.pendencies.slice(0, 2).map(p => `<span class="pend-chip ${p.type}" title="${p.label}">${p.label}</span>`).join('')
    : (a.painLevel >= 3
        ? `<span class="pend-chip fisio">🩹 Dor relatada (${a.painLevel}/10)</span>`
        : `<span class="pend-chip ok">✨ Sem pendências</span>`);

  return `
    <article class="athlete-card ${meta.cardClass}" data-id="${a.id}">
      <div class="card-top-strip">
        <span>${meta.stripLeft}</span>
        <span class="strip-badge">${meta.stripRight}</span>
      </div>

      <div class="card-photo-wrap" onclick="openDossier('${a.id}')">
        ${renderAthletePhoto(a)}
        <span class="photo-mod-tag">${a.modIcon} ${a.modality}</span>
        <span class="photo-pos-badge" title="Posição na fila">#${queueIndex + 1}</span>
        <span class="photo-details-pill">🔍 Gerir</span>
      </div>

      <div class="card-body">
        <div class="athlete-name" onclick="openDossier('${a.id}')" title="${a.name}">
          ${a.name}
        </div>

        <div class="today-class-box" onclick="openDossier('${a.id}')">
          <span class="today-class-time">
            ${a.checkedOutToday
              ? `Concluído às ${a.checkedOutAt} • Fim da fila`
              : (a.hasClassToday ? `Hoje • ${a.classTime}` : `Próxima • ${a.classTime}`)}
          </span>
          <span class="today-class-title" title="${a.todayWorkout}">${a.todayWorkout}</span>
        </div>

        <div class="pendency-list">
          ${pendHTML}
        </div>

        <div class="metrics-mini">
          <span>Freq: <strong>${a.weeklyFreq}</strong></span>
          <span><strong>${a.evolution}</strong></span>
        </div>

        <button class="btn-checkout" onclick="toggleCheckout('${a.id}', event)">
          ${meta.btnLabel}
        </button>
      </div>
    </article>
  `;
}

/* ==================== ACTIONS: CHECK-OUT & DYNAMIC COLOR TRANSITIONS ==================== */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

window.toggleCheckout = function(id, ev) {
  if (ev) ev.stopPropagation();
  const ath = state.athletes.find(x => x.id === id);
  if (!ath) return;

  if (!ath.checkedOutToday) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const maxOrder = state.athletes.reduce((m, x) => Math.max(m, x.checkedOutOrder || 0), 0);

    ath.checkedOutToday = true;
    ath.checkedOutAt = `${hh}:${mm}`;
    ath.checkedOutOrder = maxOrder + 1;
    ath.workoutChecklist.forEach(item => { item.done = true; });
    saveAthletes();
    renderAll();
    showToast(`🟢 ${ath.name} mudou para VERDE e foi para o final da fila!`);
  } else {
    ath.checkedOutToday = false;
    ath.checkedOutAt = null;
    ath.checkedOutOrder = 0;
    saveAthletes();
    renderAll();
    const newMeta = getAttentionMeta(ath);
    const corNome = newMeta.level === 'red' ? 'VERMELHO (atenção)' : 'frente da fila';
    showToast(`↺ ${ath.name} reaberto — voltou para ${corNome}.`);
  }
};

/* ==================== DOSSIER 360° MODAL (LIVE GESTÃO DE COR E FOTO) ==================== */
window.openDossier = function(id) {
  const a = state.athletes.find(x => x.id === id);
  if (!a) return;
  state.activeModalId = id;
  const meta = getAttentionMeta(a);

  const modal = document.getElementById('dossier-modal');
  const titleEl = document.getElementById('dossier-title');
  const bodyEl = document.getElementById('dossier-body');

  const colorLabels = {
    red: '🔴 VERMELHO — Atenção Imediata',
    orange: '🟠 LARANJA — Pendência / Plano',
    blue: '🔵 AZUL — Em dia / Descanso',
    green: '🟢 VERDE — Concluído hoje'
  };

  titleEl.innerHTML = `${a.modIcon} ${a.name} <span style="font-size:12px;color:#38bdf8;font-weight:700;">• ${a.modality}</span>`;

  const fallback = buildFallbackSVGDataUri(a);
  const photoSrc = a.photoUrl || fallback;

  const pendItems = a.pendencies.length > 0
    ? a.pendencies.map(p => `
        <div style="display:flex;align-items:center;justify-content:space-between;background:#fff1f2;border:1px solid #fda4af;padding:7px 10px;border-radius:8px;font-size:12.5px;font-weight:700;color:#9f1239;">
          <span>${p.label}</span>
          <button onclick="resolvePendency('${a.id}', '${p.id}')" style="background:#16a34a;color:#fff;border:none;border-radius:6px;padding:4px 9px;font-size:11px;font-weight:800;cursor:pointer;">Resolver ✓</button>
        </div>
      `).join('')
    : `<div style="background:#f0fdf4;border:1px solid #86efac;padding:8px 10px;border-radius:8px;font-size:12.5px;color:#166534;font-weight:700;">✨ Nenhuma dificuldade ou pendência aberta.</div>`;

  const checklistHTML = a.workoutChecklist.map((item, idx) => `
    <label class="ex-item" style="cursor:pointer;">
      <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleExercise('${a.id}', ${idx})" />
      <span style="${item.done ? 'text-decoration:line-through;color:#64748b;' : 'font-weight:600;'}">${item.text}</span>
    </label>
  `).join('');

  bodyEl.innerHTML = `
    <div class="dossier-hero">
      <img class="dossier-avatar" src="${photoSrc}" alt="${a.name}" onerror="this.onerror=null;this.src='${fallback}';" />
      <div style="flex:1;">
        <div style="font-size:12px;font-weight:800;color:#0f172a;margin-bottom:4px;">Status atual: ${colorLabels[meta.level]}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <label style="background:#f1f5f9;border:1px solid #cbd5e1;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;">
            📷 Trocar Foto Real
            <input type="file" accept="image/*" style="display:none;" onchange="changeAthletePhoto('${a.id}', this)" />
          </label>
          <button onclick="toggleHasClassToday('${a.id}')" style="background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">
            ${a.hasClassToday ? '📅 Mudar p/ Folga Hoje' : '🔴 Marcar Aula Hoje'}
          </button>
        </div>
      </div>
    </div>

    <div class="dossier-grid">
      <div class="info-tile">
        <label>Objetivo Principal</label>
        <div>${a.goal}</div>
      </div>
      <div class="info-tile">
        <label>Sessão / Horário</label>
        <div>${a.checkedOutToday ? `✅ Concluído às ${a.checkedOutAt}` : `${a.classTime} — ${a.todayWorkout}`}</div>
      </div>
      <div class="info-tile">
        <label>Frequência & Evolução</label>
        <div>${a.weeklyFreq} na semana • <span style="color:#15803d;">${a.evolution}</span></div>
      </div>
      <div class="info-tile">
        <label>Dor / Dificuldade Física (≥3 fica Vermelho)</label>
        <div style="display:flex;align-items:center;gap:8px;">
          <input type="range" min="0" max="10" value="${a.painLevel}" oninput="updatePain('${a.id}', this.value)" style="flex:1;" />
          <span id="pain-val" style="font-weight:900;color:${a.painLevel >= 3 ? '#dc2626' : '#15803d'};">${a.painLevel}/10</span>
        </div>
      </div>
    </div>

    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;gap:6px;flex-wrap:wrap;">
        <label style="font-size:12px;font-weight:800;">⚠️ Dificuldades & Pendências (Altera a cor do card)</label>
        <button onclick="addQuickDifficulty('${a.id}')" style="background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:6px;padding:3px 8px;font-size:11px;font-weight:800;cursor:pointer;">
          + Sinalizar Dificuldade (Fica Vermelho)
        </button>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">${pendItems}</div>
    </div>

    <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:10px;">
      <label style="font-size:11px;font-weight:800;color:#166534;text-transform:uppercase;">🩹 Prontuário Fisioterapia & Educação Física</label>
      <p style="font-size:12.5px;color:#0f172a;margin-top:3px;">${a.fisioNotes}</p>
    </div>

    <div>
      <label style="font-size:12px;font-weight:800;display:block;margin-bottom:6px;">📋 Checklist da Aula (${a.todayWorkout})</label>
      <div class="checklist-workout">${checklistHTML}</div>
    </div>

    <div class="form-group">
      <label>💬 Feedback do João Vitor</label>
      <textarea id="feedback-input" rows="2" class="form-input">${a.coachFeedback}</textarea>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;padding-top:4px;">
      <button onclick="saveFeedback('${a.id}')" style="background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:9px 14px;font-size:12.5px;font-weight:800;cursor:pointer;">
        💾 Salvar Observação
      </button>
      <button onclick="toggleCheckout('${a.id}'); closeDossier();" style="background:${a.checkedOutToday ? '#dcfce7' : '#16a34a'};color:${a.checkedOutToday ? '#166534' : '#fff'};border:none;border-radius:8px;padding:9px 16px;font-size:12.5px;font-weight:800;cursor:pointer;">
        ${a.checkedOutToday ? '↺ Reabrir Atendimento na Fila' : '✓ Concluir Aula (Ficar Verde no Fim da Fila)'}
      </button>
    </div>
  `;

  modal.classList.remove('hidden');
};

window.closeDossier = function() {
  document.getElementById('dossier-modal').classList.add('hidden');
  state.activeModalId = null;
};

window.changeAthletePhoto = function(athId, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const a = state.athletes.find(x => x.id === athId);
    if (!a) return;
    a.photoUrl = ev.target.result;
    saveAthletes();
    renderAll();
    openDossier(athId);
    showToast('📷 Foto real do atleta atualizada!');
  };
  reader.readAsDataURL(file);
};

window.toggleHasClassToday = function(athId) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  a.hasClassToday = !a.hasClassToday;
  if (a.hasClassToday) a.checkedOutToday = false;
  saveAthletes();
  renderAll();
  openDossier(athId);
  showToast(a.hasClassToday ? '🔴 Marcado com aula hoje — Card ficou Vermelho!' : '📅 Marcado sem aula hoje — Cor recalculada!');
};

window.addQuickDifficulty = function(athId) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  const texto = prompt('Qual dificuldade ou alerta físico o João Vitor quer destacar no card?', 'Dificuldade na execução / Dor articular');
  if (!texto) return;
  a.checkedOutToday = false;
  a.pendencies.unshift({
    id: 'p-' + Date.now(),
    type: 'fisio',
    label: `🩹 ${texto.trim()}`
  });
  saveAthletes();
  renderAll();
  openDossier(athId);
  showToast('🔴 Dificuldade registrada — Card ficou Vermelho na frente da fila!');
};

window.resolvePendency = function(athId, pendId) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  a.pendencies = a.pendencies.filter(p => p.id !== pendId);
  if (a.pendencies.length === 0 && a.painLevel >= 3) {
    a.painLevel = 1;
  }
  saveAthletes();
  renderAll();
  openDossier(athId);
  showToast('✨ Dificuldade resolvida — Cor do card atualizada!');
};

window.toggleExercise = function(athId, idx) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a || !a.workoutChecklist[idx]) return;
  a.workoutChecklist[idx].done = !a.workoutChecklist[idx].done;
  saveAthletes();
};

window.updatePain = function(athId, val) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  a.painLevel = Number(val);
  const badge = document.getElementById('pain-val');
  if (badge) {
    badge.textContent = `${a.painLevel}/10`;
    badge.style.color = a.painLevel >= 3 ? '#dc2626' : '#15803d';
  }
  saveAthletes();
  renderAll();
};

window.saveFeedback = function(athId) {
  const a = state.athletes.find(x => x.id === athId);
  const input = document.getElementById('feedback-input');
  if (!a || !input) return;
  a.coachFeedback = input.value.trim();
  saveAthletes();
  showToast('💬 Observação do João Vitor salva!');
};

/* ==================== ADD NEW ATHLETE MODAL ==================== */
window.openNewAthleteModal = function() {
  document.getElementById('new-athlete-modal').classList.remove('hidden');
};

window.closeNewAthleteModal = function() {
  document.getElementById('new-athlete-modal').classList.add('hidden');
};

window.handleCreateAthlete = function(e) {
  e.preventDefault();
  const name = document.getElementById('na-name').value.trim();
  const modality = document.getElementById('na-mod').value;
  const hasToday = document.getElementById('na-today').value === 'yes';
  const classTime = document.getElementById('na-time').value.trim() || '18:30';
  const workout = document.getElementById('na-workout').value.trim() || 'Avaliação Funcional + Treino Base';
  const pendencyText = document.getElementById('na-pend').value.trim();
  const photoInput = document.getElementById('na-photo');

  if (!name) return;

  const icons = {
    'Musculação': '🏋️',
    'Corrida': '🏃',
    'Emagrecimento': '🔥',
    'Futebol': '⚽',
    'Basquete': '🏀',
    'Fisioterapia': '🩹'
  };

  const randomPortraitId = Math.floor(Math.random() * 70) + 10;
  const defaultPhoto = `https://randomuser.me/api/portraits/men/${randomPortraitId}.jpg`;

  const finishCreation = (finalPhotoUrl) => {
    const newAth = {
      id: 'ath-' + Date.now(),
      name,
      age: 25,
      photoUrl: finalPhotoUrl,
      modality,
      modIcon: icons[modality] || '🏋️',
      goal: `Acompanhamento individual (${modality})`,
      hasClassToday: hasToday,
      classTime,
      todayWorkout: workout,
      pendencies: pendencyText
        ? [{ id: 'p-' + Date.now(), type: 'fisio', label: `🩹 ${pendencyText}` }]
        : [],
      weeklyFreq: '1/4',
      evolution: 'Iniciando ciclo',
      painLevel: pendencyText ? 4 : 0,
      fisioNotes: pendencyText || 'Triagem inicial Educação Física + Fisioterapia.',
      coachFeedback: 'Atleta recém-cadastrado na fila de acompanhamento.',
      workoutChecklist: [
        { text: 'Aquecimento articular e ativação específica', done: false },
        { text: workout, done: false }
      ],
      checkedOutToday: false,
      checkedOutAt: null,
      checkedOutOrder: 0,
      avatar: { bg1: '#0f172a', bg2: '#0284c7', skin: '#d99b72', shirt: '#38bdf8', hair: '#1c1917' }
    };

    state.athletes.unshift(newAth);
    saveAthletes();
    closeNewAthleteModal();
    e.target.reset();
    renderAll();
    showToast(`🎯 ${name} adicionado à fila com cor automática de atenção!`);
  };

  if (photoInput.files && photoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = ev => finishCreation(ev.target.result);
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    finishCreation(defaultPhoto);
  }
};

/* ==================== RENDER DASHBOARD ==================== */
function renderAll() {
  const all = state.athletes;
  const redCount = all.filter(a => getAttentionMeta(a).level === 'red').length;
  const orangeCount = all.filter(a => getAttentionMeta(a).level === 'orange').length;
  const blueCount = all.filter(a => getAttentionMeta(a).level === 'blue').length;
  const greenCount = all.filter(a => getAttentionMeta(a).level === 'green').length;
  const totalTodayCount = all.filter(a => a.hasClassToday).length;
  const fisioCount = all.filter(a => !a.checkedOutToday && hasClinicalOrDifficulty(a)).length;

  // Semáforo Radar pills inside top header
  const radarRow = document.getElementById('radar-row');
  const radars = [
    { key: 'all', cls: '', label: `⚡ Todos (${all.length})` },
    { key: 'red', cls: 'dot-red', label: `🔴 Vermelhos: Aula/Dificuldade (${redCount})` },
    { key: 'fisio', cls: 'dot-red', label: `🩹 Com Dor/Fisio (${fisioCount})` },
    { key: 'orange', cls: 'dot-orange', label: `🟠 Laranjas: Pendência (${orangeCount})` },
    { key: 'blue', cls: 'dot-blue', label: `🔵 Azuis: Folga/Em Dia (${blueCount})` },
    { key: 'green', cls: 'dot-green', label: `🟢 Verdes: Fim da Fila (${greenCount})` }
  ];

  radarRow.innerHTML = radars.map(r => `
    <button class="radar-pill ${r.cls} ${state.radarFilter === r.key ? 'active' : ''}" onclick="setRadar('${r.key}')">
      ${r.label}
    </button>
  `).join('') + `
    <span class="radar-summary-pill">
      ✓ Concluídos Hoje: ${greenCount}/${totalTodayCount}
    </span>
  `;

  // Modality bar
  const modalities = [
    { key: 'Todos', icon: '✨' },
    { key: 'Musculação', icon: '🏋️' },
    { key: 'Corrida', icon: '🏃' },
    { key: 'Emagrecimento', icon: '🔥' },
    { key: 'Futebol', icon: '⚽' },
    { key: 'Basquete', icon: '🏀' },
    { key: 'Fisioterapia', icon: '🩹' }
  ];
  document.getElementById('modality-bar').innerHTML = modalities.map(m => `
    <button class="mod-pill ${state.modalityFilter === m.key ? 'active' : ''}" onclick="setModality('${m.key}')">
      ${m.icon} ${m.key}
    </button>
  `).join('');

  // Top Urgent Carousel: RED cards (has class today or difficulty)
  const urgentQueue = sortQueue(all).filter(a => getAttentionMeta(a).level === 'red');
  const carouselEl = document.getElementById('priority-carousel');
  document.getElementById('priority-badge').textContent = `${urgentQueue.length} em vermelho`;

  if (urgentQueue.length === 0) {
    carouselEl.innerHTML = `
      <div style="grid-column:1/-1;color:#6ee7b7;padding:16px;font-weight:700;font-size:13px;">
        🎉 Zero atletas em vermelho! Todas as aulas e dificuldades de hoje já foram atendidas.
      </div>
    `;
  } else {
    carouselEl.innerHTML = urgentQueue.map((a, idx) => renderCardHTML(a, idx)).join('');
  }

  // Full filtered queue grid
  const filtered = getFilteredAthletes();
  document.getElementById('results-count').textContent =
    `${filtered.length} atletas na grade • Vermelho = atenção imediata | Verde = treinou (fim da fila)`;

  const gridEl = document.getElementById('athletes-grid');
  gridEl.classList.toggle('ultra-dense', state.ultraDense);
  gridEl.innerHTML = filtered.map((a, idx) => renderCardHTML(a, idx)).join('');

  const denseBtn = document.getElementById('btn-density');
  denseBtn.classList.toggle('active', state.ultraDense);
  denseBtn.textContent = state.ultraDense ? '📱 Densidade: Máxima (3x Mobile)' : '📱 Densidade: Padrão (2x Mobile)';

  const simBtn = document.getElementById('btn-sim-mobile');
  if (simBtn) {
    simBtn.classList.toggle('active-sim', state.mobileSim);
    simBtn.textContent = state.mobileSim ? '💻 Voltar Tela Cheia' : '📱 Ver Mobile';
  }
}

window.setRadar = function(key) {
  state.radarFilter = key;
  renderAll();
};

window.setModality = function(key) {
  state.modalityFilter = key;
  renderAll();
};

window.toggleDensity = function() {
  state.ultraDense = !state.ultraDense;
  renderAll();
};

window.toggleMobileSim = function(forceVal) {
  state.mobileSim = typeof forceVal === 'boolean' ? forceVal : !state.mobileSim;
  document.body.classList.toggle('simulate-mobile', state.mobileSim);
  renderAll();
};

window.scrollCarousel = function(dir) {
  const track = document.getElementById('priority-carousel');
  track.scrollBy({ left: dir * 320, behavior: 'smooth' });
};

window.resetDemoDay = function() {
  state.athletes = JSON.parse(JSON.stringify(INITIAL_ATHLETES));
  saveAthletes();
  state.modalityFilter = 'Todos';
  state.radarFilter = 'all';
  state.searchQuery = '';
  document.getElementById('search-input').value = '';
  renderAll();
  showToast('🔄 Fila e cores restauradas para o início do dia!');
};

window.toggleWelcomeScreen = function(show) {
  const welcome = document.getElementById('welcome-screen');
  const app = document.getElementById('app-shell');
  if (show) {
    welcome.classList.remove('hidden');
    app.style.display = 'none';
  } else {
    welcome.classList.add('hidden');
    app.style.display = 'block';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderAll();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape') {
      closeDossier();
      closeNewAthleteModal();
    }
  });

  renderAll();
});
