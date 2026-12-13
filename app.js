const STORAGE_KEY = 'monitorpro_jv_v3';
const THEME_KEY = 'monitorpro_jv_theme';

/* ==================== CLEAN LUCIDE-STYLE VECTOR ICONS ==================== */
const ICONS = {
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  undo: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
  alert: `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  clock: `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  activity: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
  camera: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`
};

/* ==================== INITIAL ATHLETES DATASET ==================== */
const INITIAL_ATHLETES = [
  {
    id: 'ath-1',
    name: 'Gabriel Cavalcanti',
    age: 24,
    photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    modality: 'Futebol',
    goal: 'Retorno explosivo + prevenção LCA',
    hasClassToday: true,
    classTime: '16:00',
    todayWorkout: 'Pliometria + Força Excêntrica',
    jointFocus: 'joelho',
    pendencies: [
      { id: 'p1', type: 'fisio', label: 'Joelho Dir. (Dor 4/10)' }
    ],
    freqDone: 4,
    freqTarget: 5,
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
    avatar: { bg1: '#0f172a', bg2: '#059669' }
  },
  {
    id: 'ath-2',
    name: 'Marina Albuquerque',
    age: 31,
    photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    modality: 'Corrida',
    goal: 'Emagrecimento + 10km Orla Ponta Verde',
    hasClassToday: true,
    classTime: '17:00',
    todayWorkout: 'Intervalado 6x800m (Pace 5:05)',
    jointFocus: 'tornozelo',
    pendencies: [
      { id: 'p2', type: 'fisio', label: 'Canelite tibial leve' },
      { id: 'p3', type: 'eval', label: 'Reavaliar dobras' }
    ],
    freqDone: 3,
    freqTarget: 4,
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
    avatar: { bg1: '#0f172a', bg2: '#0284c7' }
  },
  {
    id: 'ath-3',
    name: 'Rafael Tenório',
    age: 22,
    photoUrl: 'https://randomuser.me/api/portraits/men/22.jpg',
    modality: 'Basquete',
    goal: 'Impulsão vertical + estabilidade tornozelo',
    hasClassToday: true,
    classTime: '17:30',
    todayWorkout: 'Potência MMII + Core Rotacional',
    jointFocus: 'tornozelo',
    pendencies: [
      { id: 'p4', type: 'fin', label: 'Mensalidade vence hoje' }
    ],
    freqDone: 5,
    freqTarget: 5,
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
    avatar: { bg1: '#1e1b4b', bg2: '#f97316' }
  },
  {
    id: 'ath-4',
    name: 'Fernanda Lins',
    age: 38,
    photoUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
    modality: 'Emagrecimento',
    goal: 'Redução de gordura (-10kg) + condicionamento',
    hasClassToday: true,
    classTime: '18:00',
    todayWorkout: 'Circuito Metabólico + Força Fullbody',
    jointFocus: '',
    pendencies: [
      { id: 'p5', type: 'fisio', label: 'Atenção: faltou 2x sem.' }
    ],
    freqDone: 1,
    freqTarget: 4,
    evolution: '-2,8 kg',
    painLevel: 0,
    fisioNotes: 'Sem restrições articulares ativas. Cuidar postura lombar no stiff.',
    coachFeedback: 'Acompanhar de perto hoje para retomar ritmo da semana.',
    workoutChecklist: [
      { text: 'Mobilidade quadril e torácica (5 min)', done: false },
      { text: 'Agachamento goblet + Remada TRX 4x12', done: false },
      { text: 'HIIT Bike ergométrica 8x (20s forte / 40s leve)', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#3b0764', bg2: '#ec4899' }
  },
  {
    id: 'ath-5',
    name: 'Bruno Wanderley',
    age: 29,
    photoUrl: 'https://randomuser.me/api/portraits/men/46.jpg',
    modality: 'Musculação',
    goal: 'Hipertrofia + estabilização de ombro',
    hasClassToday: true,
    classTime: '18:30',
    todayWorkout: 'Treino A — Empurrar (Ângulo Seguro)',
    jointFocus: 'ombro',
    pendencies: [
      { id: 'p6', type: 'fisio', label: 'Ombro Esq. (Manguito)' }
    ],
    freqDone: 4,
    freqTarget: 5,
    evolution: '+8 kg Supino',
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
    avatar: { bg1: '#0f172a', bg2: '#475569' }
  },
  {
    id: 'ath-6',
    name: 'Cláudia Moura',
    age: 54,
    photoUrl: 'https://randomuser.me/api/portraits/women/65.jpg',
    modality: 'Fisioterapia',
    goal: 'Reabilitação lombar (hérnia L4-L5) + autonomia',
    hasClassToday: true,
    classTime: '19:00',
    todayWorkout: 'Estabilização Segmentar + Pilates Solo',
    jointFocus: 'lombar',
    pendencies: [],
    freqDone: 2,
    freqTarget: 2,
    evolution: 'Dor 8 → 1',
    painLevel: 1,
    fisioNotes: 'Hérnia discal L4-L5 estabilizada. Foco em transverso abdominal e glúteo médio.',
    coachFeedback: 'Já caminha 40 min na orla sem irradiação. Evolução exemplar!',
    workoutChecklist: [
      { text: 'Respiração diafragmática + ativação transverso', done: false },
      { text: 'Ponte glútea isométrica + unilateral 3x12', done: false },
      { text: 'Perdigueiro controlado (Bird-dog) 3x10', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#042f2e', bg2: '#14b8a6' }
  },
  {
    id: 'ath-7',
    name: 'Igor Sampaio',
    age: 19,
    photoUrl: 'https://randomuser.me/api/portraits/men/15.jpg',
    modality: 'Futebol',
    goal: 'Transição base-profissional (velocidade 30m)',
    hasClassToday: false,
    classTime: 'Amanhã 15h',
    todayWorkout: 'Regenerativo (Jogou 85 min ontem)',
    jointFocus: 'quadril',
    pendencies: [
      { id: 'p8', type: 'fisio', label: 'Rigidez Adutor (Dor 4)' }
    ],
    freqDone: 5,
    freqTarget: 5,
    evolution: '-0.18s sprint',
    painLevel: 4,
    fisioNotes: 'Mesmo sem aula presencial hoje, sinalizou sobrecarga no adutor pós-jogo.',
    coachFeedback: 'Confirmar protocolo de crioterapia e mobilidade leve.',
    workoutChecklist: [
      { text: 'Check-in de recuperação pós-jogo (sono + dor)', done: false },
      { text: 'Mobilidade leve de quadril em casa 10 min', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#064e3b', bg2: '#10b981' }
  },
  {
    id: 'ath-8',
    name: 'Matheus Vieira',
    age: 26,
    photoUrl: 'https://randomuser.me/api/portraits/men/75.jpg',
    modality: 'Musculação',
    goal: 'Recomposição corporal + força base',
    hasClassToday: false,
    classTime: 'Amanhã 19h',
    todayWorkout: 'Off planejado • Montar nova ficha',
    jointFocus: '',
    pendencies: [
      { id: 'p7', type: 'eval', label: 'Ficha vence em 2 dias' }
    ],
    freqDone: 4,
    freqTarget: 4,
    evolution: '+2,1 kg MM',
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
    avatar: { bg1: '#1e1b4b', bg2: '#6366f1' }
  },
  {
    id: 'ath-9',
    name: 'Juliana Barros',
    age: 34,
    photoUrl: 'https://randomuser.me/api/portraits/women/26.jpg',
    modality: 'Emagrecimento',
    goal: 'Pós-parto + fortalecimento abdominal',
    hasClassToday: false,
    classTime: 'Sex 07:30',
    todayWorkout: 'Caminhada ativa 40 min',
    jointFocus: '',
    pendencies: [
      { id: 'p9', type: 'fin', label: 'Renovar pacote trimestral' }
    ],
    freqDone: 3,
    freqTarget: 3,
    evolution: '-5,6 kg • Core OK',
    painLevel: 0,
    fisioNotes: 'Diástase abdominal reduzida de 3,2cm para 1,1cm com LPF + core.',
    coachFeedback: 'Super disciplinada! Enviar link de renovação do trimestre.',
    workoutChecklist: [
      { text: 'Caminhada 40 min ritmo moderado', done: false },
      { text: '5 min ativação core profundo', done: false }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#451a03', bg2: '#f59e0b' }
  },
  {
    id: 'ath-10',
    name: 'Letícia Peixoto',
    age: 27,
    photoUrl: 'https://randomuser.me/api/portraits/women/33.jpg',
    modality: 'Corrida',
    goal: 'Meia Maratona 21km sub-1h55',
    hasClassToday: false,
    classTime: 'Sáb 06:00',
    todayWorkout: 'Descanso regenerativo pré-longão',
    jointFocus: '',
    pendencies: [],
    freqDone: 4,
    freqTarget: 4,
    evolution: 'Pace 5:18/km',
    painLevel: 0,
    fisioNotes: 'Preventivo de glúteo médio 2x/sem em dia. Zero dor.',
    coachFeedback: 'Volume semanal de 34km muito bem absorvido.',
    workoutChecklist: [
      { text: 'Hidratação + liberação miofascial leve', done: true }
    ],
    checkedOutToday: false,
    checkedOutAt: null,
    checkedOutOrder: 0,
    avatar: { bg1: '#0c4a6e', bg2: '#38bdf8' }
  },
  {
    id: 'ath-11',
    name: 'Thiago Mendonça',
    age: 28,
    photoUrl: 'https://randomuser.me/api/portraits/men/52.jpg',
    modality: 'Basquete',
    goal: 'Condicionamento de quadra + prevenção patelar',
    hasClassToday: true,
    classTime: '06:30',
    todayWorkout: 'Isometria Patelar + Upper Body',
    jointFocus: '',
    pendencies: [],
    freqDone: 4,
    freqTarget: 4,
    evolution: 'Tendão 100%',
    painLevel: 0,
    fisioNotes: 'Spanish Squat pré-treino zerou desconforto no tendão patelar.',
    coachFeedback: 'Treino das 06:30 concluído com execução perfeita!',
    workoutChecklist: [
      { text: 'Spanish Squat isométrico 4x45s', done: true },
      { text: 'Supino reto + Barra fixa pronada 4x8', done: true },
      { text: 'Arremesso medicine ball peito 4x10', done: true }
    ],
    checkedOutToday: true,
    checkedOutAt: '07:25',
    checkedOutOrder: 1,
    avatar: { bg1: '#18181b', bg2: '#52525b' }
  },
  {
    id: 'ath-12',
    name: 'Camila Vasconcelos',
    age: 41,
    photoUrl: 'https://randomuser.me/api/portraits/women/17.jpg',
    modality: 'Musculação',
    goal: 'Força, longevidade e postura cervical',
    hasClassToday: true,
    classTime: '07:30',
    todayWorkout: 'Treino B — Costas, Glúteo e Escápulas',
    jointFocus: '',
    pendencies: [],
    freqDone: 3,
    freqTarget: 3,
    evolution: '+15 kg Elev. Pélvica',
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
    avatar: { bg1: '#1e3a8a', bg2: '#3b82f6' }
  }
];

let state = {
  athletes: loadAthletes(),
  theme: localStorage.getItem(THEME_KEY) || 'dark',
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

/* ==================== SMOOTH VIEW TRANSITION HELPER ==================== */
function runWithTransition(fn) {
  if (document.startViewTransition) {
    document.startViewTransition(() => fn());
  } else {
    fn();
  }
}

/* ==================== PHOTO WITH GRACEFUL OFFLINE FALLBACK ==================== */
function buildFallbackSVG(a) {
  const av = a.avatar || { bg1: '#0f172a', bg2: '#0284c7' };
  const initials = a.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${av.bg1}"/><stop offset="100%" stop-color="${av.bg2}"/></linearGradient></defs><rect width="240" height="200" fill="url(#g)"/><circle cx="120" cy="78" r="34" fill="rgba(255,255,255,0.22)"/><path d="M56 200 C62 138, 178 138, 184 200 Z" fill="rgba(255,255,255,0.18)"/><text x="120" y="90" text-anchor="middle" fill="#fff" font-size="26" font-weight="800" font-family="sans-serif">${initials}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/* ==================== DYNAMIC ATTENTION COLOR ENGINE ==================== */
function hasClinicalAlert(a) {
  return a.painLevel >= 3 || a.pendencies.some(p => p.type === 'fisio') || Boolean(a.jointFocus && a.painLevel >= 2);
}

function getAttentionMeta(a) {
  if (a.checkedOutToday) {
    return {
      level: 'green',
      cardClass: 'att-green',
      rank: 1000 + (a.checkedOutOrder || 1),
      ribbonText: 'Concluído',
      ribbonTime: a.checkedOutAt || 'OK',
      btnHTML: `${ICONS.undo} <span>Fim da fila</span>`
    };
  }

  const clin = hasClinicalAlert(a);
  const admin = a.pendencies.length > 0;

  if (a.hasClassToday && clin) {
    return {
      level: 'red',
      cardClass: 'att-red',
      rank: 1,
      ribbonText: 'Aula + Alerta',
      ribbonTime: a.classTime,
      btnHTML: `${ICONS.check} <span>Check-out</span>`
    };
  }
  if (clin) {
    return {
      level: 'red',
      cardClass: 'att-red',
      rank: 2,
      ribbonText: 'Atenção Fisio',
      ribbonTime: `Dor ${a.painLevel}/10`,
      btnHTML: `${ICONS.check} <span>Resolver</span>`
    };
  }
  if (a.hasClassToday) {
    return {
      level: 'red',
      cardClass: 'att-red',
      rank: 3,
      ribbonText: 'Aula Hoje',
      ribbonTime: a.classTime,
      btnHTML: `${ICONS.check} <span>Check-out</span>`
    };
  }
  if (admin) {
    return {
      level: 'orange',
      cardClass: 'att-orange',
      rank: 4,
      ribbonText: 'Pendência',
      ribbonTime: a.classTime,
      btnHTML: `${ICONS.check} <span>Check-in</span>`
    };
  }
  return {
    level: 'blue',
    cardClass: 'att-blue',
    rank: 5,
    ribbonText: 'Em Dia',
    ribbonTime: a.classTime,
    btnHTML: `${ICONS.check} <span>Treino Extra</span>`
  };
}

function sortQueue(list) {
  return [...list].sort((a, b) => {
    const mA = getAttentionMeta(a);
    const mB = getAttentionMeta(b);
    if (mA.rank !== mB.rank) return mA.rank - mB.rank;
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
    if (state.modalityFilter !== 'Todos' && a.modality !== state.modalityFilter) return false;
    if (state.radarFilter === 'red' && meta.level !== 'red') return false;
    if (state.radarFilter === 'orange' && meta.level !== 'orange') return false;
    if (state.radarFilter === 'blue' && meta.level !== 'blue') return false;
    if (state.radarFilter === 'green' && meta.level !== 'green') return false;
    if (state.radarFilter === 'fisio' && !hasClinicalAlert(a)) return false;

    if (q) {
      const hay = [a.name, a.modality, a.todayWorkout, a.goal, a.jointFocus || '', ...a.pendencies.map(p => p.label)].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/* ==================== RENDER MODERN PLAYER CARD ==================== */
function renderFreqSegments(done = 3, target = 4) {
  const total = Math.max(target, done, 3);
  let html = '';
  for (let i = 0; i < total; i++) {
    html += `<i class="freq-seg ${i < done ? 'on' : ''}"></i>`;
  }
  return `<span class="freq-bars" title="Frequência na semana: ${done}/${target}">${html}</span>`;
}

function renderCardHTML(a, idx, withTransitionName = false) {
  const meta = getAttentionMeta(a);
  const fallback = buildFallbackSVG(a);
  const src = a.photoUrl || fallback;
  const vtStyle = withTransitionName ? `style="view-transition-name: pcard-${a.id};"` : '';

  let alertsHTML = '';
  if (a.pendencies.length > 0) {
    alertsHTML = a.pendencies.slice(0, 1).map(p =>
      `<span class="alert-badge ${p.type}" title="${p.label}">${ICONS.alert} ${p.label}</span>`
    ).join('');
  } else if (a.painLevel >= 3) {
    alertsHTML = `<span class="alert-badge fisio">${ICONS.activity} Dor ${a.painLevel}/10</span>`;
  } else {
    alertsHTML = `<span class="alert-badge clean">Sem pendências</span>`;
  }

  return `
    <article class="player-card ${meta.cardClass}" ${vtStyle} data-id="${a.id}">
      <div class="card-ribbon">
        <span class="ribbon-left">${meta.ribbonText}</span>
        <span class="ribbon-time mono">${meta.ribbonTime}</span>
      </div>

      <div class="portrait-stage" onclick="openDossier('${a.id}')">
        <img class="portrait-img" src="${src}" alt="${a.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" />
        <div class="portrait-vignette"></div>

        <div class="stage-top-badges">
          <span class="modality-glass-tag">${a.modality}</span>
          <span class="queue-rank-pill mono">#${idx + 1}</span>
        </div>

        <div class="stage-bottom-info">
          <h4 class="player-name" title="${a.name}">${a.name}</h4>
        </div>
      </div>

      <div class="player-body">
        <div class="session-pill-box" onclick="openDossier('${a.id}')">
          <span class="session-meta-line mono">
            ${a.checkedOutToday ? `Check-out ${a.checkedOutAt}` : (a.hasClassToday ? `Hoje • ${a.classTime}` : `Próx • ${a.classTime}`)}
          </span>
          <span class="session-workout-line" title="${a.todayWorkout}">${a.todayWorkout}</span>
        </div>

        <div class="alerts-slot">${alertsHTML}</div>

        <div class="adherence-row">
          ${renderFreqSegments(a.freqDone, a.freqTarget)}
          <span class="evo-label">${a.evolution}</span>
        </div>

        <button class="btn-card-action" onclick="toggleCheckout('${a.id}', event)">
          ${meta.btnHTML}
        </button>
      </div>
    </article>
  `;
}

/* ==================== INTERACTIVE ANATOMICAL SVG BODY MAP ==================== */
function renderBodyMapSVG(a) {
  const joints = [
    { id: 'ombro', label: 'Ombro', cx: 33, cy: 42 },
    { id: 'lombar', label: 'Lombar', cx: 50, cy: 76 },
    { id: 'quadril', label: 'Adutor / Quadril', cx: 50, cy: 96 },
    { id: 'joelho', label: 'Joelho', cx: 39, cy: 132 },
    { id: 'tornozelo', label: 'Canela / Tornozelo', cx: 61, cy: 164 }
  ];

  const dots = joints.map(j => {
    const active = a.jointFocus === j.id;
    const fill = active ? '#f43f5e' : 'rgba(56, 189, 248, 0.45)';
    const r = active ? 6.5 : 4.5;
    return `
      <g class="joint-hotspot" onclick="selectJointFocus('${a.id}', '${j.id}')" title="Marcar/desmarcar foco em ${j.label}">
        ${active ? `<circle cx="${j.cx}" cy="${j.cy}" r="11" fill="rgba(244,63,94,0.28)" />` : ''}
        <circle cx="${j.cx}" cy="${j.cy}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1.4" />
      </g>
    `;
  }).join('');

  return `
    <svg width="88" height="172" viewBox="0 0 100 185" xmlns="http://www.w3.org/2000/svg">
      <!-- Clean athletic silhouette -->
      <circle cx="50" cy="18" r="11" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" />
      <path d="M32 38 C38 33, 62 33, 68 38 L74 78 L65 80 L61 52 L60 95 L65 168 L56 168 L51 106 L49 106 L44 168 L35 168 L40 95 L39 52 L35 80 L26 78 Z"
            fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.8" stroke-linejoin="round" />
      ${dots}
    </svg>
  `;
}

/* ==================== TOAST & CHECK-OUT ROTATION ==================== */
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

  runWithTransition(() => {
    if (!ath.checkedOutToday) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const maxOrder = state.athletes.reduce((m, x) => Math.max(m, x.checkedOutOrder || 0), 0);

      ath.checkedOutToday = true;
      ath.checkedOutAt = `${hh}:${mm}`;
      ath.checkedOutOrder = maxOrder + 1;
      ath.freqDone = Math.min((ath.freqTarget || 5), (ath.freqDone || 0) + 1);
      ath.workoutChecklist.forEach(i => { i.done = true; });
      saveAthletes();
      renderAll();
      showToast(`Check-out concluído: ${ath.name} deslizou para o fim da fila.`);
    } else {
      ath.checkedOutToday = false;
      ath.checkedOutAt = null;
      ath.checkedOutOrder = 0;
      saveAthletes();
      renderAll();
      showToast(`${ath.name} retornou para a fila ativa.`);
    }
  });
};

/* ==================== DOSSIER 360° DRAWER / BOTTOM-SHEET ==================== */
window.openDossier = function(id) {
  const a = state.athletes.find(x => x.id === id);
  if (!a) return;
  state.activeModalId = id;
  const meta = getAttentionMeta(a);
  const fallback = buildFallbackSVG(a);
  const photoSrc = a.photoUrl || fallback;

  const statusLabels = {
    red: 'Prioridade Vermelha • Atenção Imediata',
    orange: 'Prioridade Âmbar • Pendência / Plano',
    blue: 'Status Ciano • Descanso / Em Dia',
    green: 'Status Verde • Sessão Concluída Hoje'
  };

  document.getElementById('dossier-title').innerHTML = `
    <div style="font-size:16px;font-weight:800;letter-spacing:-0.3px;">${a.name}</div>
    <div style="font-size:11.5px;color:var(--cyan);font-weight:700;">${a.modality} • ${a.age} anos</div>
  `;

  const pendList = a.pendencies.length > 0
    ? a.pendencies.map(p => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border-radius:10px;background:rgba(244,63,94,0.12);border:1px solid rgba(244,63,94,0.3);font-size:12.5px;font-weight:700;">
          <span>${p.label}</span>
          <button onclick="resolvePendency('${a.id}', '${p.id}')" style="background:var(--emerald);color:#fff;border:none;border-radius:7px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;">Resolver</button>
        </div>
      `).join('')
    : `<div style="padding:9px 11px;border-radius:10px;background:rgba(16,185,129,0.11);border:1px solid rgba(16,185,129,0.28);font-size:12.5px;color:var(--emerald);font-weight:700;">Nenhuma pendência ou alerta aberto.</div>`;

  const stepsHTML = a.workoutChecklist.map((item, idx) => `
    <label class="workout-step">
      <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleExercise('${a.id}', ${idx})" />
      <span style="${item.done ? 'text-decoration:line-through;opacity:0.55;' : 'font-weight:600;'}">${item.text}</span>
    </label>
  `).join('');

  document.getElementById('dossier-body').innerHTML = `
    <div class="dossier-profile-card">
      <img class="dossier-photo" src="${photoSrc}" alt="${a.name}" onerror="this.onerror=null;this.src='${fallback}';" />
      <div style="flex:1;min-width:0;">
        <div style="font-size:11.5px;font-weight:800;color:var(--text-secondary);margin-bottom:6px;">${statusLabels[meta.level]}</div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <label class="chip-toggle" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
            ${ICONS.camera} <span>Trocar Foto</span>
            <input type="file" accept="image/*" style="display:none;" onchange="changeAthletePhoto('${a.id}', this)" />
          </label>
          <button class="chip-toggle" onclick="toggleHasClassToday('${a.id}')">
            ${a.hasClassToday ? 'Mudar p/ Folga Hoje' : 'Marcar Aula Hoje'}
          </button>
        </div>
      </div>
    </div>

    <div class="dossier-kpis">
      <div class="kpi-box">
        <label>Objetivo do Ciclo</label>
        <div>${a.goal}</div>
      </div>
      <div class="kpi-box">
        <label>Sessão & Horário</label>
        <div>${a.checkedOutToday ? `Concluído às ${a.checkedOutAt}` : `${a.classTime} — ${a.todayWorkout}`}</div>
      </div>
      <div class="kpi-box">
        <label>Adesão & Resultado</label>
        <div>${a.freqDone || 3}/${a.freqTarget || 4} sem • <span style="color:var(--emerald);">${a.evolution}</span></div>
      </div>
      <div class="kpi-box">
        <label>Escala Visual de Dor (EVA)</label>
        <div style="display:flex;align-items:center;gap:9px;">
          <input type="range" min="0" max="10" value="${a.painLevel}" oninput="updatePain('${a.id}', this.value)" style="flex:1;" />
          <span id="pain-val" class="mono" style="font-weight:800;color:${a.painLevel >= 3 ? 'var(--red)' : 'var(--emerald)'};">${a.painLevel}/10</span>
        </div>
      </div>
    </div>

    <!-- Mapa Anatômico Interativo de Fisioterapia -->
    <div class="anatomy-panel">
      <div class="body-svg-box">
        ${renderBodyMapSVG(a)}
        <span style="font-size:9.5px;color:var(--text-muted);font-weight:700;margin-top:3px;">Toque na articulação</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;">
        <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--cyan);letter-spacing:0.5px;">
          Mapa Clínico • Fisioterapia ${a.jointFocus ? `(${a.jointFocus.toUpperCase()})` : '(Livre)'}
        </div>
        <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${a.fisioNotes}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:2px;">
          ${['ombro', 'lombar', 'quadril', 'joelho', 'tornozelo'].map(j => `
            <button onclick="selectJointFocus('${a.id}', '${j}')" class="chip-toggle ${a.jointFocus === j ? 'active' : ''}" style="padding:3px 8px;font-size:10.5px;text-transform:capitalize;">
              ${j}
            </button>
          `).join('')}
        </div>
      </div>
    </div>

    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:7px;gap:6px;">
        <label style="font-size:12px;font-weight:800;">Alertas & Dificuldades na Capa</label>
        <button onclick="addQuickDifficulty('${a.id}')" class="chip-toggle" style="color:var(--red);border-color:rgba(244,63,94,0.35);">
          + Sinalizar Alerta
        </button>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">${pendList}</div>
    </div>

    <div>
      <label style="font-size:12px;font-weight:800;display:block;margin-bottom:7px;">Prescrição do Dia (${a.todayWorkout})</label>
      <div class="workout-list">${stepsHTML}</div>
    </div>

    <div class="field-block">
      <label>Observação Direta do João Vitor</label>
      <textarea id="feedback-input" rows="2" class="glass-input">${a.coachFeedback}</textarea>
    </div>

    <div style="display:flex;gap:9px;flex-wrap:wrap;justify-content:space-between;padding-top:4px;">
      <button class="btn-glass-pill" onclick="saveFeedback('${a.id}')">
        Salvar Observação
      </button>
      <button class="btn-primary-glow" style="padding:10px 18px;font-size:12.5px;" onclick="toggleCheckout('${a.id}'); closeDossier();">
        ${a.checkedOutToday ? 'Reabrir na Fila Ativa' : 'Concluir Sessão & Enviar ao Fim da Fila'}
      </button>
    </div>
  `;

  document.getElementById('dossier-modal').classList.remove('hidden');
};

window.closeDossier = function() {
  document.getElementById('dossier-modal').classList.add('hidden');
  state.activeModalId = null;
};

window.selectJointFocus = function(athId, joint) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  a.jointFocus = a.jointFocus === joint ? '' : joint;
  if (a.jointFocus && a.painLevel < 3) a.painLevel = 3;
  saveAthletes();
  renderAll();
  openDossier(athId);
};

window.changeAthletePhoto = function(athId, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const a = state.athletes.find(x => x.id === athId);
    if (!a) return;
    a.photoUrl = ev.target.result;
    saveAthletes();
    renderAll();
    openDossier(athId);
    showToast('Foto do atleta atualizada.');
  };
  reader.readAsDataURL(file);
};

window.toggleHasClassToday = function(athId) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  runWithTransition(() => {
    a.hasClassToday = !a.hasClassToday;
    if (a.hasClassToday) a.checkedOutToday = false;
    saveAthletes();
    renderAll();
    openDossier(athId);
  });
};

window.addQuickDifficulty = function(athId) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  const texto = prompt('Descreva o alerta físico ou dificuldade para estampar no card:', 'Desconforto articular na execução');
  if (!texto) return;
  a.checkedOutToday = false;
  a.pendencies.unshift({ id: 'p-' + Date.now(), type: 'fisio', label: texto.trim() });
  saveAthletes();
  renderAll();
  openDossier(athId);
  showToast('Alerta adicionado — card priorizado em vermelho.');
};

window.resolvePendency = function(athId, pendId) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  a.pendencies = a.pendencies.filter(p => p.id !== pendId);
  if (a.pendencies.length === 0 && a.painLevel >= 3) {
    a.painLevel = 1;
    a.jointFocus = '';
  }
  saveAthletes();
  renderAll();
  openDossier(athId);
  showToast('Pendência resolvida — status recalculado.');
};

window.toggleExercise = function(athId, idx) {
  const a = state.athletes.find(x => x.id === athId);
  if (a && a.workoutChecklist[idx]) {
    a.workoutChecklist[idx].done = !a.workoutChecklist[idx].done;
    saveAthletes();
  }
};

window.updatePain = function(athId, val) {
  const a = state.athletes.find(x => x.id === athId);
  if (!a) return;
  a.painLevel = Number(val);
  const badge = document.getElementById('pain-val');
  if (badge) {
    badge.textContent = `${a.painLevel}/10`;
    badge.style.color = a.painLevel >= 3 ? 'var(--red)' : 'var(--emerald)';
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
  showToast('Observação do João Vitor registrada.');
};

/* ==================== NEW ATHLETE MODAL ==================== */
window.openNewAthleteModal = () => document.getElementById('new-athlete-modal').classList.remove('hidden');
window.closeNewAthleteModal = () => document.getElementById('new-athlete-modal').classList.add('hidden');

window.handleCreateAthlete = function(e) {
  e.preventDefault();
  const name = document.getElementById('na-name').value.trim();
  const modality = document.getElementById('na-mod').value;
  const hasToday = document.getElementById('na-today').value === 'yes';
  const classTime = document.getElementById('na-time').value.trim() || '18:30';
  const workout = document.getElementById('na-workout').value.trim() || 'Avaliação Funcional + Sessão Base';
  const pendText = document.getElementById('na-pend').value.trim();
  const photoInput = document.getElementById('na-photo');
  if (!name) return;

  const portraitNum = Math.floor(Math.random() * 70) + 12;
  const defaultPhoto = `https://randomuser.me/api/portraits/men/${portraitNum}.jpg`;

  const finalize = photoUrl => {
    runWithTransition(() => {
      state.athletes.unshift({
        id: 'ath-' + Date.now(),
        name,
        age: 26,
        photoUrl,
        modality,
        goal: `Performance & Controle (${modality})`,
        hasClassToday: hasToday,
        classTime,
        todayWorkout: workout,
        jointFocus: pendText.toLowerCase().includes('joelho') ? 'joelho' : '',
        pendencies: pendText ? [{ id: 'p-' + Date.now(), type: 'fisio', label: pendText }] : [],
        freqDone: 1,
        freqTarget: 4,
        evolution: 'Ciclo 1',
        painLevel: pendText ? 4 : 0,
        fisioNotes: pendText || 'Triagem integrada Educação Física + Fisioterapia.',
        coachFeedback: 'Atleta inserido na fila dinâmica.',
        workoutChecklist: [
          { text: 'Mobilidade articular preparatória', done: false },
          { text: workout, done: false }
        ],
        checkedOutToday: false,
        checkedOutAt: null,
        checkedOutOrder: 0
      });
      saveAthletes();
      closeNewAthleteModal();
      e.target.reset();
      renderAll();
      showToast(`${name} entrou na fila inteligente.`);
    });
  };

  if (photoInput.files && photoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = ev => finalize(ev.target.result);
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    finalize(defaultPhoto);
  }
};

/* ==================== THEME & RENDER ENGINE ==================== */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('btn-theme');
  if (btn) btn.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
}

window.toggleTheme = function() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, state.theme);
  applyTheme();
};

function renderAll() {
  const all = state.athletes;
  const redCount = all.filter(a => getAttentionMeta(a).level === 'red').length;
  const orangeCount = all.filter(a => getAttentionMeta(a).level === 'orange').length;
  const blueCount = all.filter(a => getAttentionMeta(a).level === 'blue').length;
  const greenCount = all.filter(a => getAttentionMeta(a).level === 'green').length;
  const totalToday = all.filter(a => a.hasClassToday).length;
  const doneToday = all.filter(a => a.checkedOutToday).length;
  const fisioCount = all.filter(a => !a.checkedOutToday && hasClinicalAlert(a)).length;

  // Update Circular SVG Progress Ring
  const circumference = 88;
  const ratio = totalToday > 0 ? Math.min(1, doneToday / totalToday) : 0;
  const ringEl = document.getElementById('ring-fill');
  if (ringEl) ringEl.style.strokeDashoffset = String(circumference - ratio * circumference);
  const progNum = document.getElementById('progress-numbers');
  if (progNum) progNum.textContent = `${doneToday}/${totalToday}`;

  // Radar Filter Pills
  const radars = [
    { key: 'all', cls: '', dot: '', label: `Todos (${all.length})` },
    { key: 'red', cls: 'r-red', dot: '<i class="dot red"></i>', label: `Atenção / Aula (${redCount})` },
    { key: 'fisio', cls: 'r-red', dot: '<i class="dot red"></i>', label: `Alerta Fisio (${fisioCount})` },
    { key: 'orange', cls: 'r-amber', dot: '<i class="dot orange"></i>', label: `Pendências (${orangeCount})` },
    { key: 'blue', cls: '', dot: '<i class="dot blue"></i>', label: `Em Dia (${blueCount})` },
    { key: 'green', cls: 'r-green', dot: '<i class="dot green"></i>', label: `Concluídos (${greenCount})` }
  ];

  document.getElementById('radar-row').innerHTML = radars.map(r => `
    <button class="radar-chip ${r.cls} ${state.radarFilter === r.key ? 'active' : ''}" onclick="setRadar('${r.key}')">
      ${r.dot} <span>${r.label}</span>
    </button>
  `).join('');

  // Modality Pills
  const modalities = ['Todos', 'Musculação', 'Corrida', 'Emagrecimento', 'Futebol', 'Basquete', 'Fisioterapia'];
  document.getElementById('modality-bar').innerHTML = modalities.map(m => `
    <button class="mod-btn ${state.modalityFilter === m ? 'active' : ''}" onclick="setModality('${m}')">${m}</button>
  `).join('');

  // Top Urgent Carousel (Red attention items)
  const urgentQueue = sortQueue(all).filter(a => getAttentionMeta(a).level === 'red');
  document.getElementById('priority-badge').textContent = String(urgentQueue.length);
  const carouselEl = document.getElementById('priority-carousel');
  carouselEl.innerHTML = urgentQueue.length === 0
    ? `<div style="grid-column:1/-1;color:var(--emerald);padding:14px;font-weight:700;font-size:13px;">Todas as sessões e alertas prioritários de hoje foram concluídos!</div>`
    : urgentQueue.map((a, idx) => renderCardHTML(a, idx, false)).join('');

  // Full Queue Grid with View Transition Names
  const filtered = getFilteredAthletes();
  document.getElementById('results-count').textContent = `${filtered.length} exibidos`;

  const gridEl = document.getElementById('athletes-grid');
  gridEl.classList.toggle('ultra-dense', state.ultraDense);
  gridEl.innerHTML = filtered.map((a, idx) => renderCardHTML(a, idx, true)).join('');

  const denseBtn = document.getElementById('btn-density');
  denseBtn.classList.toggle('active', state.ultraDense);
  denseBtn.textContent = state.ultraDense ? 'Grade 3x Mobile' : 'Grade 2x Mobile';

  const simBtn = document.getElementById('btn-sim-mobile');
  if (simBtn) {
    simBtn.classList.toggle('active-sim', state.mobileSim);
    simBtn.textContent = state.mobileSim ? 'Tela Cheia' : 'Mobile';
  }
}

window.setRadar = key => runWithTransition(() => { state.radarFilter = key; renderAll(); });
window.setModality = key => runWithTransition(() => { state.modalityFilter = key; renderAll(); });
window.toggleDensity = () => runWithTransition(() => { state.ultraDense = !state.ultraDense; renderAll(); });
window.toggleMobileSim = forceVal => {
  state.mobileSim = typeof forceVal === 'boolean' ? forceVal : !state.mobileSim;
  document.body.classList.toggle('simulate-mobile', state.mobileSim);
  renderAll();
};
window.scrollCarousel = dir => document.getElementById('priority-carousel').scrollBy({ left: dir * 320, behavior: 'smooth' });
window.resetDemoDay = () => runWithTransition(() => {
  state.athletes = JSON.parse(JSON.stringify(INITIAL_ATHLETES));
  saveAthletes();
  state.modalityFilter = 'Todos';
  state.radarFilter = 'all';
  state.searchQuery = '';
  document.getElementById('search-input').value = '';
  renderAll();
  showToast('Fila restaurada para o início do dia.');
});
window.toggleWelcomeScreen = show => {
  document.getElementById('welcome-screen').classList.toggle('hidden', !show);
  document.getElementById('app-shell').style.display = show ? 'none' : 'block';
};

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('icon-search-slot').innerHTML = ICONS.search;
  applyTheme();

  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', e => {
    state.searchQuery = e.target.value;
    renderAll();
  });

  document.addEventListener('keydown', e => {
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
