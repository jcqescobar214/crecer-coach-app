// Gestión de persistencia local segura para "Mi Plan" y "Mi Progreso" de la app Crecer

const STORAGE_KEY = 'crecer_plan_habits';
const LOGS_STORAGE_KEY = 'crecer_practice_logs';
const LEARN_PROGRESS_KEY = 'crecer_learn_progress';
const COMPLETED_SKILLS_KEY = 'crecer_completed_skills';
const GRADUATION_STATE_KEY = 'crecer_graduation_state';
const SOS_OBSERVATIONS_KEY = 'crecer_sos_abc_observations';

export const CANONICAL_SKILL_IDS = [
  'conecta',
  'elogia',
  'habla_claro',
  'anticipate',
  'da_ejemplo',
  'motiva',
  'practiquen_juntos',
  'ensena_que_hacer',
  'pon_limites',
  'se_constante'
];

// Almacén en memoria RAM para resiliencia en caso de que localStorage esté bloqueado o sin cuota
const memoryStore = new Map();

// Cifrado/ofuscación ligera de datos sensibles familiares (UTF-8 safe + compatibilidad retroactiva)
const encodeStorageData = (obj) => {
  try {
    const json = JSON.stringify(obj);
    return 'crx_' + btoa(unescape(encodeURIComponent(json)));
  } catch (e) {
    return JSON.stringify(obj);
  }
};

const decodeStorageData = (raw) => {
  if (!raw) return null;
  try {
    if (typeof raw === 'string' && raw.startsWith('crx_')) {
      const json = decodeURIComponent(escape(atob(raw.slice(4))));
      return JSON.parse(json);
    }
    return JSON.parse(raw);
  } catch (e) {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
};

const safeGetItem = (key, fallback = null) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) {
      const parsed = decodeStorageData(raw);
      return parsed !== null ? parsed : fallback;
    }
    return memoryStore.get(key) || fallback;
  } catch (error) {
    console.warn(`[Crecer Storage] Error al leer ${key}, usando respaldo en memoria:`, error);
    return memoryStore.get(key) || fallback;
  }
};

const safeSetItem = (key, data) => {
  if (typeof window === 'undefined') return;
  const encoded = encodeStorageData(data);
  try {
    localStorage.setItem(key, encoded);
    memoryStore.set(key, data);
  } catch (error) {
    console.warn(`[Crecer Storage] Cuota excedida o almacenamiento no disponible para ${key}. Guardando en memoria RAM:`, error);
    memoryStore.set(key, data);
  }
};

export const getSavedPlanHabits = () => {
  return safeGetItem(STORAGE_KEY, []);
};

const normalizeHabitStatus = (status) => {
  if (!status || status === 'pending' || status === 'Pendiente') return 'Pendiente';
  if (status === 'completed' || status === 'Realizada') return 'Realizada';
  return status;
};

export const savePlanHabit = (habit) => {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSavedPlanHabits();
    const safeHabitKey = habit.habitKey || habit.id || (habit.skillId ? `mision_${habit.skillId}` : null);
    const safeId = habit.id || safeHabitKey || ('habit_' + Date.now());
    const normalizedHabit = {
      ...habit,
      id: safeId,
      habitKey: safeHabitKey || safeId,
      status: normalizeHabitStatus(habit.status)
    };

    const matchesExisting = (h) => {
      if (normalizedHabit.habitKey && h.habitKey && h.habitKey === normalizedHabit.habitKey) return true;
      if (normalizedHabit.id && h.id && h.id === normalizedHabit.id) return true;
      if (normalizedHabit.skillId && h.skillId && h.skillId === normalizedHabit.skillId && h.status !== 'Realizada') return true;
      return false;
    };

    const alreadyExists = existing.some(matchesExisting);
    
    let updated;
    if (alreadyExists) {
      updated = existing.map(h => matchesExisting(h)
        ? { ...h, ...normalizedHabit, updatedAt: new Date().toISOString() }
        : h
      );
    } else {
      updated = [
        ...existing,
        {
          ...normalizedHabit,
          addedAt: new Date().toISOString(),
          status: normalizedHabit.status || 'Pendiente',
          completedCount: 0,
          isActive: true
        }
      ];
    }
    
    safeSetItem(STORAGE_KEY, updated);
    return updated;
  } catch (error) {
    console.error('Error al guardar hábito en Mi Plan:', error);
    return getSavedPlanHabits();
  }
};

export const cancelPlanHabit = (habitIdOrKey) => {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSavedPlanHabits();
    const updated = existing.filter(
      h => h.id !== habitIdOrKey && h.habitKey !== habitIdOrKey && h.skillId !== habitIdOrKey
    );
    safeSetItem(STORAGE_KEY, updated);
    return updated;
  } catch (error) {
    console.error('Error al cancelar hábito en Mi Plan:', error);
    return getSavedPlanHabits();
  }
};

export const isHabitInPlan = (habitKey) => {
  if (!habitKey) return false;
  const habits = getSavedPlanHabits();
  return habits.some(h => h.habitKey === habitKey || h.id === habitKey);
};

// --- Completitud persistente H1–H10 y Graduación ---

export const getCompletedSkills = () => {
  const stored = safeGetItem(COMPLETED_SKILLS_KEY, {});
  // Reconciliar también desde logs reales ya persistidos (P1 = Sí / Realizada)
  const logs = getPracticeLogs();
  const merged = { ...stored };
  for (const log of logs) {
    if (log.skillId && CANONICAL_SKILL_IDS.includes(log.skillId)) {
      const p1 = log.pudoJugar ?? log.answers?.pudoJugar ?? log.answers?.p1_pudo ?? log.answers?.pudoPracticar ?? log.answers?.p1;
      if (log.status === 'Realizada' || p1 === 'si') {
        if (!merged[log.skillId]) {
          merged[log.skillId] = {
            completed: true,
            firstCompletedAt: log.createdAt || new Date().toISOString(),
            lastCompletedAt: log.createdAt || new Date().toISOString(),
            count: 1
          };
        }
      }
    }
  }
  return merged;
};

export const isSkillCompleted = (skillId) => {
  const map = getCompletedSkills();
  return Boolean(map[skillId]?.completed);
};

export const getGraduationStatus = () => {
  const completedMap = getCompletedSkills();
  const completedIds = CANONICAL_SKILL_IDS.filter(id => Boolean(completedMap[id]?.completed));
  const missingIds = CANONICAL_SKILL_IDS.filter(id => !completedMap[id]?.completed);
  const eligible = missingIds.length === 0;
  const gradState = safeGetItem(GRADUATION_STATE_KEY, { shown: false, graduatedAt: null });
  return {
    eligible,
    completedCount: completedIds.length,
    totalCount: CANONICAL_SKILL_IDS.length,
    completedIds,
    missingIds,
    shown: Boolean(gradState.shown),
    graduatedAt: gradState.graduatedAt || null
  };
};

export const markGraduationShown = () => {
  if (typeof window === 'undefined') return;
  const prev = safeGetItem(GRADUATION_STATE_KEY, {});
  safeSetItem(GRADUATION_STATE_KEY, {
    ...prev,
    shown: true,
    graduatedAt: prev.graduatedAt || new Date().toISOString()
  });
};

// --- Registro de Prácticas Realizadas (Logs) ---

export const getPracticeLogs = () => {
  return safeGetItem(LOGS_STORAGE_KEY, []);
};

export const savePracticeLog = (logEntry) => {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getPracticeLogs();
    const p1Value =
      logEntry.pudoJugar ??
      logEntry.answers?.pudoJugar ??
      logEntry.answers?.p1_pudo ??
      logEntry.answers?.pudoPracticar ??
      logEntry.answers?.p1;

    const isRealized =
      (logEntry.status === 'Realizada' || p1Value === 'si') &&
      p1Value !== 'hoy_no' &&
      p1Value !== 'no' &&
      logEntry.status !== 'Reprogramada' &&
      logEntry.status !== 'No realizada';

    const newEntry = {
      id: 'log_' + Date.now(),
      createdAt: new Date().toISOString(),
      ...logEntry,
      status: isRealized ? 'Realizada' : (logEntry.status || 'Reprogramada')
    };
    const updated = [newEntry, ...existing];
    safeSetItem(LOGS_STORAGE_KEY, updated);

    // Si la práctica fue realizada (P1 = Sí), actualizar el estado en Mi Plan y completitud H1–H10
    if (isRealized) {
      const habits = getSavedPlanHabits();
      const updatedHabits = habits.map(h => {
        if (h.skillId === logEntry.skillId || h.id === logEntry.skillId) {
          return {
            ...h,
            status: 'Realizada',
            completedCount: (h.completedCount || 0) + 1,
            lastCompletedAt: new Date().toISOString()
          };
        }
        return h;
      });
      safeSetItem(STORAGE_KEY, updatedHabits);

      if (logEntry.skillId && CANONICAL_SKILL_IDS.includes(logEntry.skillId)) {
        const completedMap = getCompletedSkills();
        const prev = completedMap[logEntry.skillId];
        completedMap[logEntry.skillId] = {
          completed: true,
          firstCompletedAt: prev?.firstCompletedAt || newEntry.createdAt,
          lastCompletedAt: newEntry.createdAt,
          count: (prev?.count || 0) + 1
        };
        safeSetItem(COMPLETED_SKILLS_KEY, completedMap);
      }
    }

    return updated;
  } catch (error) {
    console.error('Error al guardar registro de práctica:', error);
    return getPracticeLogs();
  }
};

// Matriz clínica definitiva de evaluación para Habilidad 1 · Conecta y juega (Prioridades 1–8, Escenarios E1–E7)
export const evaluateConectaPractice = (answers) => {
  const { pudoJugar, dejoElegir, acompanoSinDirigir, dificultad } = answers || {};

  // Orden 1: P1 = Hoy no → E7
  if (pudoJugar === 'hoy_no' || pudoJugar === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      headerTitle: 'Hoy no pudiste realizar la actividad',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      status: 'Reprogramada'
    };
  }

  const p2HasDiff = dejoElegir === 'a_veces' || dejoElegir === 'costo';
  const p3HasDiff = acompanoSinDirigir === 'a_veces' || acompanoSinDirigir === 'costo';

  // Orden 2: P1=Sí; P2 ∈ {A veces, Me costó} y P3 ∈ {A veces, Me costó} → E6
  if (p2HasDiff && p3HasDiff) {
    return {
      scenario: 'E6',
      type: 'dificultad_ambas',
      bien: 'Encontraste un momento para jugar con tu hijo.',
      recomendacion: 'Empieza por dejar que él elija el juego. Observa lo que hace antes de participar.',
      reto: 'Practica durante dos minutos siguiendo sus ideas.',
      status: 'Realizada'
    };
  }

  // Orden 3: P1=Sí; P2 ∈ {A veces, Me costó} y P3=Sí → E3
  if (p2HasDiff && acompanoSinDirigir === 'si') {
    return {
      scenario: 'E3',
      type: 'costo_dejar_elegir',
      bien: 'Encontraste un momento para compartir con tu hijo.',
      recomendacion: 'La próxima vez, deja que él escoja un juego seguro y espera a ver cómo decide empezar.',
      reto: 'Practica seguir su iniciativa sin proponerle qué hacer.',
      status: 'Realizada'
    };
  }

  // Orden 4: P1=Sí; P2=Sí y P3 ∈ {A veces, Me costó} → E2
  if (dejoElegir === 'si' && p3HasDiff) {
    return {
      scenario: 'E2',
      type: 'costo_no_dirigir',
      bien: 'Permitiste que tu hijo eligiera cómo jugar.',
      recomendacion: 'Cuando quieras decirle qué hacer, observa unos segundos y comenta lo que está haciendo.',
      reto: 'Practica acompañarlo sin darle instrucciones durante dos minutos.',
      status: 'Realizada'
    };
  }

  // Orden 5: P1=Sí; P2=Sí; P3=Sí; P5=No darle instrucciones → E2
  if (dejoElegir === 'si' && acompanoSinDirigir === 'si' && dificultad === 'no_instrucciones') {
    return {
      scenario: 'E2',
      type: 'costo_no_dirigir',
      bien: 'Permitiste que tu hijo eligiera cómo jugar.',
      recomendacion: 'Cuando quieras decirle qué hacer, observa unos segundos y comenta lo que está haciendo.',
      reto: 'Practica acompañarlo sin darle instrucciones durante dos minutos.',
      status: 'Realizada'
    };
  }

  // Orden 6: P1=Sí; P2=Sí; P3=Sí; P5=Mantener mi atención → E4
  if (dejoElegir === 'si' && acompanoSinDirigir === 'si' && dificultad === 'mantener_atencion') {
    return {
      scenario: 'E4',
      type: 'costo_atencion',
      bien: 'Compartiste un momento de juego con tu hijo.',
      recomendacion: 'Busca un momento con pocas interrupciones y deja el celular a un lado.',
      reto: 'Intenta dedicar dos minutos de atención al juego.',
      status: 'Realizada'
    };
  }

  // Orden 7: P1=Sí; P2=Sí; P3=Sí; P5=Seguir su iniciativa → E5
  if (dejoElegir === 'si' && acompanoSinDirigir === 'si' && dificultad === 'seguir_iniciativa') {
    return {
      scenario: 'E5',
      type: 'costo_iniciativa',
      bien: 'Dedicaste un momento a jugar con tu hijo.',
      recomendacion: 'Antes de proponer una nueva actividad, observa qué quiere hacer y acompaña su idea.',
      reto: 'Deja que tu hijo decida cómo continúa el juego.',
      status: 'Realizada'
    };
  }

  // Orden 8: P1=Sí; P2=Sí; P3=Sí; P5=Nada en particular → E1
  return {
    scenario: 'E1',
    type: 'perfect',
    bien: 'Dejaste que tu hijo eligiera cómo jugar y acompañaste su iniciativa.',
    recomendacion: 'Continúa observando, comentando, imitando y respondiendo a sus iniciativas cuando surjan oportunidades.',
    reto: 'Comparte otro momento de juego y practica estas formas de acompañarlo.',
    status: 'Realizada'
  };
};

// Ayuda correctiva por dificultad reiterada en Habilidad 2 · Elogia (2 prácticas comparables consecutivas)
const extractElogiaComparableDifficulty = (answers) => {
  if (!answers) return null;
  const p1 = answers.pudoPracticar ?? answers.pudoJugar ?? answers.p1_pudo;
  if (p1 === 'hoy_no' || p1 === 'no') return { comparable: false, key: null };
  const p3 = answers.oportunidadElogio;
  if (p3 === 'no_oportunidad') return { comparable: false, key: null };

  const dif = answers.dificultad === 'inmediato' ? 'inmediatez' : answers.dificultad;
  if (p3 === 'elogio') {
    if (dif === 'especificidad') return { comparable: true, key: 'especificidad' };
    if (dif === 'inmediatez') return { comparable: true, key: 'inmediatez' };
    if (dif === 'entusiasmo') return { comparable: true, key: 'entusiasmo' };
    if (dif === 'oportunidades') return { comparable: true, key: 'oportunidad_desaprovechada' };
    if (answers.actividad === 'jugar' && (answers.p2a === 'costo' || answers.p2b === 'costo' || dif === 'habilidad_anterior')) {
      return { comparable: true, key: 'juego_iniciativa' };
    }
    return { comparable: true, key: null };
  }
  if (p3 === 'no_elogio') {
    return { comparable: true, key: 'oportunidad_desaprovechada' };
  }
  return { comparable: false, key: null };
};

const ELOGIA_CORRECTIVE_HELP_MAP = {
  especificidad: {
    title: 'Un consejo para tu próxima práctica',
    text: 'Nombra una conducta pequeña cuando ocurra.',
    ctaLabel: 'Repasa cómo hacerlo',
    reviewSkillId: 'elogia',
    reviewStep: 3
  },
  inmediatez: {
    title: 'Un consejo para tu próxima práctica',
    text: 'Observa una acción breve y elógiala enseguida.',
    ctaLabel: 'Repasa cómo hacerlo',
    reviewSkillId: 'elogia',
    reviewStep: 3
  },
  entusiasmo: {
    title: 'Un consejo para tu próxima práctica',
    text: 'Usa voz cálida y un gesto agradable.',
    ctaLabel: 'Repasa cómo hacerlo',
    reviewSkillId: 'elogia',
    reviewStep: 5
  },
  oportunidad_desaprovechada: {
    title: 'Un consejo para tu próxima práctica',
    text: 'Observa una conducta positiva y acércate para reconocerla en ese momento.',
    ctaLabel: 'Repasa cómo hacerlo',
    reviewSkillId: 'elogia',
    reviewStep: 5
  },
  juego_iniciativa: {
    title: 'Un consejo para tu próxima práctica',
    text: 'Deja que tu hijo elija cómo jugar y acompáñalo siguiendo sus ideas antes de elogiar.',
    ctaLabel: 'Repasa cómo hacerlo',
    reviewSkillId: 'conecta',
    reviewStep: 3
  }
};

export const computeElogiaCorrectiveHelp = (currentAnswers, previousLogs = null) => {
  const current = extractElogiaComparableDifficulty(currentAnswers);
  if (!current || !current.comparable || !current.key) return null;

  const logs = Array.isArray(previousLogs) ? previousLogs : getPracticeLogs();
  const prevElogiaLogs = logs.filter(l => l.skillId === 'elogia');
  for (const log of prevElogiaLogs) {
    const prev = extractElogiaComparableDifficulty(log.answers);
    if (prev && prev.comparable) {
      if (prev.key && prev.key === current.key) {
        return ELOGIA_CORRECTIVE_HELP_MAP[current.key] || null;
      }
      // Solo comparar con la oportunidad comparable inmediatamente anterior
      return null;
    }
  }
  return null;
};

// Matriz operativa definitiva de evaluación para Habilidad 2 · Elogia (Prioridades 1–9, E5 INACTIVO)
export const evaluateElogiaPractice = (answers, previousLogs = null) => {
  const {
    pudoPracticar,
    actividad = 'jugar',
    p2a,
    p2b,
    oportunidadElogio,
    comoElogio = [],
    dificultad: rawDificultad
  } = answers || {};

  const dificultad = rawDificultad === 'inmediato' ? 'inmediatez' : rawDificultad;

  // Prioridad 1 · E7: Respondió «Hoy no»
  if (pudoPracticar === 'hoy_no' || pudoPracticar === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      headerTitle: 'Hoy no pudiste realizar tu práctica',
      message: 'Hoy no pudiste realizar tu práctica. Puedes elegir otro momento para intentarlo.',
      status: 'Reprogramada'
    };
  }

  // Prioridad 2 · E6C: No se presentó la oportunidad (NO acreditar elogio, NO adaptar reto H1)
  if (oportunidadElogio === 'no_oportunidad') {
    return {
      scenario: 'E6C',
      type: '6c_sin_oportunidad',
      bien: 'Realizaste la actividad.',
      recomendacion: 'En otra ocasión, observa si aparece una conducta positiva o un pequeño avance que puedas reconocer.',
      reto: 'Vuelve a intentarlo en una oportunidad natural.',
      status: 'Realizada'
    };
  }

  const correctiveHelp = computeElogiaCorrectiveHelp(answers, previousLogs);

  // Prioridad 3 · E6B: Sí, pero no lo elogié (NO acreditar elogio, NO adaptar reto H1)
  if (oportunidadElogio === 'no_elogio') {
    return {
      scenario: 'E6B',
      type: '6b_no_elogio',
      bien: 'Identificaste una oportunidad.',
      recomendacion: 'La próxima vez, intenta aprovechar ese momento para decirle claramente qué hizo bien.',
      reto: 'Observa una conducta pequeña y elógiala cuando ocurra.',
      ...(correctiveHelp ? { correctiveHelp } : {}),
      status: 'Realizada'
    };
  }

  // A partir de aquí: P1 = Sí y P3 = «Sí, lo elogié»
  // Reto integrado de H1 (solo sustituye "Tu próximo reto" cuando P2A/P2B = Me costó o P5 = Aplicar lo aprendido anteriormente)
  const previousRetoByActivity = {
    jugar: 'Deja que tu hijo elija cómo jugar y acompáñalo sin dirigir. Cuando aparezca una conducta positiva, elógiala.',
    recoger: 'Dale oportunidad de guardar un juguete por sí mismo y reconoce inmediatamente su esfuerzo.',
    vestirse: 'Espera mientras intenta ponerse una prenda y elogia un pequeño avance.',
    dibujar: 'Deja que dibuje a su manera. Si aparece una conducta que quieras fortalecer, reconócela sin interrumpir su actividad.'
  };

  const hasPreviousDifficulty =
    p2a === 'costo' || p2b === 'costo' || dificultad === 'habilidad_anterior';

  const resolveReto = (baseReto) =>
    hasPreviousDifficulty ? (previousRetoByActivity[actividad] || baseReto) : baseReto;

  // Prioridad 4 · E2: Falta especificidad (dificultad explícita prevalece sobre P4)
  if (dificultad === 'especificidad') {
    return {
      scenario: 'E2',
      type: '2_falta_especificidad',
      bien: 'Encontraste una oportunidad para reconocer algo positivo de tu hijo.',
      recomendacion: 'En lugar de decir solamente «¡Muy bien!», nombra lo que hizo: «Guardaste el carro en la caja».',
      reto: resolveReto('Cuando vuelva a hacerlo, dile exactamente qué conducta quieres reconocer.'),
      ...(correctiveHelp ? { correctiveHelp } : {}),
      status: 'Realizada'
    };
  }

  // Prioridad 5 · E3: Elogio tardío
  if (dificultad === 'inmediatez') {
    return {
      scenario: 'E3',
      type: '3_elogio_tardio',
      bien: 'Identificaste una conducta positiva que querías reconocer.',
      recomendacion: 'Procura elogiar justo después de que ocurra, mientras la conducta todavía está clara.',
      reto: resolveReto('Observa una acción sencilla y elógiala en el momento.'),
      ...(correctiveHelp ? { correctiveHelp } : {}),
      status: 'Realizada'
    };
  }

  // Prioridad 6 · E4: Expresión positiva
  if (dificultad === 'entusiasmo') {
    return {
      scenario: 'E4',
      type: '4_expresion_positiva',
      bien: 'Utilizaste palabras para reconocer una conducta de tu hijo.',
      recomendacion: 'Acompaña el elogio con voz cálida y una sonrisa o un gesto que le agrade.',
      reto: resolveReto('Practica reconocer una conducta con palabras claras y una expresión positiva natural.'),
      ...(correctiveHelp ? { correctiveHelp } : {}),
      status: 'Realizada'
    };
  }

  // Prioridad 7 · E6A: Encontrar oportunidades para elogiar
  if (dificultad === 'oportunidades') {
    return {
      scenario: 'E6A',
      type: '6a_reforzar_procedimiento',
      bien: 'Estás aprendiendo a reconocer conductas positivas.',
      recomendacion: 'En tu próxima práctica, concéntrate primero en nombrar una conducta concreta y elogiarla enseguida.',
      reto: resolveReto('Busca una oportunidad sencilla para repetir el procedimiento.'),
      ...(correctiveHelp ? { correctiveHelp } : {}),
      status: 'Realizada'
    };
  }

  // Prioridad 8 · E1: Aplicación adecuada reportada (requiere a + b + (c o d); e es opcional y nunca activa E5)
  const comoArr = Array.isArray(comoElogio) ? comoElogio : [];
  const tieneEspecifico = comoArr.includes('especifico');
  const tieneInmediato = comoArr.includes('inmediato');
  const tieneAfecto = comoArr.includes('tono_calido') || comoArr.includes('sonrisa_gesto');

  if ((dificultad === 'nada' || dificultad === 'habilidad_anterior') && tieneEspecifico && tieneInmediato && tieneAfecto) {
    return {
      scenario: 'E1',
      type: '1_aplicacion_adecuada',
      bien: 'Reconociste una conducta concreta de tu hijo y la elogiaste en el momento.',
      recomendacion: 'Continúa utilizando palabras claras y una expresión positiva para reconocer sus avances.',
      reto: resolveReto('Vuelve a elogiar esa conducta cuando aparezca otra oportunidad.'),
      ...(correctiveHelp ? { correctiveHelp } : {}),
      status: 'Realizada'
    };
  }

  // Prioridad 9 · E6A: Orientación general por información insuficiente (sin inferir errores; E5 permanece INACTIVO)
  return {
    scenario: 'E6A',
    type: '6a_consejo_basico',
    bien: 'Estás aprendiendo a reconocer conductas positivas.',
    recomendacion: 'En tu próxima práctica, concéntrate primero en nombrar una conducta concreta y elogiarla enseguida.',
    reto: resolveReto('Busca una oportunidad sencilla para repetir el procedimiento.'),
    ...(correctiveHelp ? { correctiveHelp } : {}),
    status: 'Realizada'
  };
};

// Matriz determinista de 7 escenarios para Habilidad 3 · Habla claro (según documento maestro)
export const evaluateHablaClaroPractice = (answers) => {
  // Soporte de nombres de campos
  const pudo = answers.p1_pudo || answers.pudoPracticar;
  const p2 = answers.p2_acercate_calma || answers.seAcerco;
  const p3 = answers.p3_una_accion || answers.unaSolaCosa;
  const p4 = answers.p4_despues || [];
  const p4Arr = Array.isArray(p4) ? p4 : [p4];
  const p5 = answers.p5_dificultad || answers.dificultad;

  // 1. Escenario 7: P1 = Hoy no
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      scenarioId: 7,
      useThreeCardsOnE7: true,
      headerTitle: 'Hoy no realizaste la práctica',
      title: 'Hoy no',
      bien: 'Hoy no realizaste la práctica.',
      recomendacion: 'No se puede valorar la aplicación sin una oportunidad realizada.',
      reto: 'Reprograma una ocasión breve para intentarlo.',
      status: 'Reprogramada'
    };
  }

  // Cálculo de dificultades distintas D1, D2, D3
  // D1: Dificultad en acercarse o hablar con calma
  const d1 = (p2 === 'a_veces' || p2 === 'me_costo' || p2 === 'costo' || p5 === 'acercarme' || p5 === 'hablar_con_calma');
  // D2: Dificultad en dar una instrucción concreta
  const d2 = (p3 === 'a_veces' || p3 === 'me_costo' || p3 === 'costo' || p3 === 'varias_juntas' || p5 === 'dar_instruccion_concreta' || p5 === 'instruccion_concreta');
  // D3: Dificultad en esperar
  const d3 = (p4Arr.includes('repeti_inmediatamente') || p5 === 'esperar_respuesta' || p5 === 'esperar_pausa');

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0);

  // 2. Escenario 6: Dos o más dificultades diferentes
  if (diffCount >= 2) {
    return {
      scenario: 'E6',
      type: '6_varias_dificultades',
      scenarioId: 6,
      title: 'Varias dificultades',
      bien: 'Identificaste aspectos de tu comunicación que quieres fortalecer.',
      recomendacion: 'Empieza con una situación fácil: acércate, da una sola instrucción en positivo y espera.',
      reto: 'Durante dos minutos, practica solo una instrucción breve.',
      status: 'Realizada'
    };
  }

  // 3. Escenario 3: Dificultad en dar una instrucción concreta
  if (d2) {
    return {
      scenario: 'E3',
      type: '3_instruccion_poco_especifica',
      scenarioId: 3,
      title: 'Instrucción poco específica',
      bien: 'Dedicaste tiempo a comunicarle a tu hijo lo que necesitabas.',
      recomendacion: 'Cambia frases generales por una acción visible y posible: «Pon el carro en la caja».',
      reto: 'Formula una sola petición concreta en la siguiente oportunidad.',
      status: 'Realizada'
    };
  }

  // 4. Escenario 2: Dificultad en acercarse o hablar con calma
  if (d1) {
    return {
      scenario: 'E2',
      type: '2_acercarse_hablar_calma',
      scenarioId: 2,
      title: 'Acercarse o hablar con calma',
      bien: 'Encontraste una oportunidad para pedir algo concreto.',
      recomendacion: 'Antes de hablar, acércate, ubícate a una distancia cómoda y usa una voz serena.',
      reto: 'Practica dos minutos acercándote antes de formular la petición.',
      status: 'Realizada'
    };
  }

  // 5. Escenario 4: Dificultad en esperar
  if (d3) {
    return {
      scenario: 'E4',
      type: '4_no_espero_suficiente',
      scenarioId: 4,
      title: 'Esperar antes de repetir',
      bien: 'Pudiste formular una petición en una situación cotidiana.',
      recomendacion: 'Después de pedir, observa y da tiempo razonable para comprender e iniciar la acción.',
      reto: 'Haz una petición y espera antes de repetirla.',
      status: 'Realizada'
    };
  }

  // 6. Escenario 5: Marcó “Le mostré cómo hacerlo” o “Mi hijo no realizó la acción”
  const mostroComo = p4Arr.includes('mostre_como');
  const noRealizo = p4Arr.includes('no_realizo_accion');
  if (mostroComo || noRealizo) {
    const recomendacion5 = mostroComo
      ? 'Mostraste cómo hacerlo para ayudarle a comprender. En la próxima oportunidad, utiliza una demostración breve y permite que lo intente con el apoyo que necesite.'
      : 'Aunque la instrucción haya sido clara, tu hijo puede necesitar más tiempo o ayuda. Comprueba si comprendió y si la acción está a su alcance antes de repetirla.';

    return {
      scenario: 'E5',
      type: '5_ayuda_o_no_completo',
      scenarioId: 5,
      variante: mostroComo ? '5A' : '5B',
      title: 'Ayuda o no completó la acción',
      bien: 'Buscaste una oportunidad para dar una instrucción a tu hijo.',
      recomendacion: recomendacion5,
      reto: 'Practica una acción sencilla y observa cuánto apoyo necesita.',
      status: 'Realizada'
    };
  }

  // 7. Escenario 1: Si nada anterior aplica (Aplicación adecuada)
  return {
    scenario: 'E1',
    type: '1_aplicacion_adecuada',
    scenarioId: 1,
    title: 'Aplicación adecuada',
    bien: 'Te acercaste y formulaste una instrucción concreta.',
    recomendacion: 'Continúa utilizando un tono tranquilo, espera después de pedir y reconoce las respuestas.',
    reto: 'Practica una petición nueva, una acción a la vez.',
    status: 'Realizada'
  };
};

// Matriz de evaluación para habilidades 3 a 10
export const evaluateGenericPremierPractice = (skillId, answers) => {
  const pudo = answers.pudoPracticar || answers.pudoJugar;
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      type: 'hoy_no',
      title: 'Hoy no pudiste realizar la práctica',
      message: 'No te preocupes. Lo valioso es mantener la intención y elegir un momento oportuno en tu próxima rutina.',
      bien: 'Reconociste con honestidad que hoy no fue el momento propicio.',
      recomendacion: 'Elige un espacio breve de 2 minutos donde puedas estar sin prisa.',
      reto: 'Programar la práctica para cuando tengas un momento de calma.',
      status: 'Reprogramada'
    };
  }

  const skillEvaluations = {
    elogia: {
      perfect: {
        bien: 'Describiste la acción motora exacta con entusiasmo cálido e inmediato.',
        recomendacion: 'Acompaña tu elogio con una sonrisa, contacto visual o un gesto de afecto físico (chocar los cinco o palmada suave).',
        reto: 'Identifica y elogia 3 conductas positivas cotidianas a lo largo del día.'
      },
      improvement: {
        bien: 'Reconociste el buen comportamiento de tu hijo en su rutina.',
        recomendacion: 'Evita los "muy bien" genéricos: nombra siempre el verbo y el objeto con exactitud.',
        reto: 'En tu próximo elogio, di exactamente lo que sus manos o cuerpo hicieron bien.'
      }
    },
    motiva: {
      perfect: {
        bien: 'Utilizaste motivadores sociales y privilegios vinculados al esfuerzo y colaboración de tu hijo.',
        recomendacion: 'Asegúrate de que los incentivos sean pequeños, inmediatos y alcanzables en el mismo día.',
        reto: 'Ofrece un privilegio especial compartido (como leer un cuento extra) tras cumplir una rutina.'
      },
      improvement: {
        bien: 'Buscaste entusiasmar a tu hijo para que participe en las tareas cotidianas.',
        recomendacion: 'Entrega el reconocimiento inmediatamente después del comportamiento adecuado para fijar la conexión.',
        reto: 'Elige una sola rutina pequeña para aplicar el incentivo hoy.'
      }
    },
    da_ejemplo: {
      perfect: {
        bien: 'Elegiste una oportunidad para mostrar cómo se hace con un paso visible y claro.',
        recomendacion: 'Sigue usando demostraciones breves: una acción visible, una invitación y un reconocimiento específico cuando haya intento.',
        reto: 'En otra situación cotidiana, muestra un paso diferente y deja espacio para que tu hijo participe.'
      },
      improvement: {
        bien: 'Te propusiste enseñar con el ejemplo y ofrecer una oportunidad para participar.',
        recomendacion: 'Antes de hablar, elige una acción que pueda verse en pocos segundos. Muéstrala lentamente y nómbrala con pocas palabras.',
        reto: 'La próxima vez, demuestra solo el primer paso de una tarea.'
      }
    },
    practiquen_juntos: {
      perfect: {
        bien: 'Practicaste la conducta en un momento tranquilo a modo de juego y ensayo conductual.',
        recomendacion: 'El ensayo lúdico fuera de crisis fija la respuesta en la memoria procedimental del niño.',
        reto: 'Haz un juego de roles de 2 minutos sobre cómo pedir las cosas amablemente.'
      },
      improvement: {
        bien: 'Buscaste un espacio para enseñar sin reproches ni presiones.',
        recomendacion: 'Mantén el ensayo breve y divertido, como si fuera una obra de teatro.',
        reto: 'Practica una situación cotidiana por turnos simulando ser personajes.'
      }
    },
    anticipate: {
      perfect: {
        bien: 'Avisaste con anticipación el fin de la actividad y acompañaste la transición con suavidad.',
        recomendacion: 'Utiliza apoyos concretos como un temporizador visual o una señal acordada previamente.',
        reto: 'Da un aviso de 5 minutos y otro de 2 minutos antes de cambiar de una actividad placentera a una rutina.'
      },
      improvement: {
        bien: 'Intentaste preparar a tu hijo antes de interrumpir lo que estaba haciendo.',
        recomendacion: 'Asegúrate de que te escuche antes de que empiece a correr el tiempo del aviso.',
        reto: 'Acércate y valida su juego antes de anunciar los minutos restantes.'
      }
    },
    pon_limites: {
      perfect: {
        bien: 'Mantuviste un límite firme y claro sin recurrir a gritos ni amenazas.',
        recomendacion: 'Valida la emoción del niño ("sé que quieres seguir jugando") mientras sostienes el límite ("pero es hora de bañarse").',
        reto: 'Mantén un límite con serenidad y silencio paciente ante la primera protesta.'
      },
      improvement: {
        bien: 'Sostuviste la norma con la intención de cuidar su seguridad y estructura.',
        recomendacion: 'Menos palabras y mayor tranquilidad transmiten más seguridad que largos discursos explicativos.',
        reto: 'Repite la regla una sola vez con calma y acompáñalo físicamente a cumplirla.'
      }
    },
    ensena_que_hacer: {
      perfect: {
        bien: 'Indicaste la conducta alternativa positiva en vez de limitarte a decir lo que no debía hacer.',
        recomendacion: 'El cerebro infantil necesita una acción motora sustituta para dejar la no deseada.',
        reto: 'Cada vez que quieras decir "no corras" o "no toques", reemplázalo por la acción positiva que sí puede hacer.'
      },
      improvement: {
        bien: 'Buscaste corregir la situación en el momento oportuno.',
        recomendacion: 'En lugar de decir lo que debe parar ("no grites"), dile qué hacer con su cuerpo ("usa tu voz suave").',
        reto: 'Convierte una prohibición habitual en una instrucción de conducta positiva.'
      }
    },
    se_constante: {
      perfect: {
        bien: 'Fuiste predecible y consistente con la respuesta acordada.',
        recomendacion: 'La consistencia en el 80% de las ocasiones es suficiente para que la regla se consolide con seguridad.',
        reto: 'Mantén la misma pauta ante la misma conducta durante tres días consecutivos.'
      },
      improvement: {
        bien: 'Notaste la importancia de que las reglas no dependan del cansancio del día.',
        recomendacion: 'Elige una sola batalla a la vez para que te resulte fácil sostenerla sin agotarte.',
        reto: 'Enfócate en ser constante en una sola rutina (como la hora de dormir).'
      }
    }
  };

  const skillEval = skillEvaluations[skillId] || skillEvaluations.elogia;
  const isHighQuality = answers.dificultad === 'nada' || answers.dificultad === 'ninguna' || answers.acompanoSinDirigir === 'si' || answers.seAcerco === 'si' || answers.pudoPracticar === 'si' || answers.pudoJugar === 'si';

  const selectedTemplate = isHighQuality ? skillEval.perfect : skillEval.improvement;

  return {
    type: isHighQuality ? 'perfect' : 'improvement',
    bien: selectedTemplate.bien,
    recomendacion: selectedTemplate.recomendacion,
    reto: selectedTemplate.reto,
    status: 'Realizada'
  };
};

// Matriz clínica de evaluación para Habilidad 6: Motiva (especificación definitiva · 7 escenarios + submatriz E6 de 7 filas)
export const evaluateMotivaPractice = (answers) => {
  const pudo = answers.pudoPracticar || answers.pudoProponerPaso || answers.pudoJugar || answers.p1_pudo;

  // Prioridad 1: P1 = Hoy no -> Escenario 7
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      scenarioId: 7,
      scenario_id: 7,
      headerTitle: 'Hoy no pudiste realizar la actividad',
      title: 'Hoy no',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      action: 'reprogramar',
      status: 'Reprogramada'
    };
  }

  // P1 = Sí: Respuestas P2, P3, P4, P5
  const p2 = answers.p2_paso_posible || answers.comenzoPasoPosible || 'si';
  const p3 = answers.p3_reconocio_avances || answers.reconocioAvances || 'si';
  const p4 = Array.isArray(answers.p4_acciones)
    ? answers.p4_acciones
    : (Array.isArray(answers.p4_cambio) ? answers.p4_cambio : []);
  const p5 = answers.p5_dificultad || answers.dificultad || 'nada';

  // Indicadores de dificultad (D1–D4, cada uno cuenta una sola vez; P3='no_hubo_avance' NUNCA activa D2)
  const d1 = p2 === 'a_veces' || p2 === 'me_costo' || p5 === 'elegir_paso';
  const d2 = (p3 === 'a_veces' || p3 === 'me_costo') || (p5 === 'reconocer_avance' && p3 !== 'no_hubo_avance');
  const d3 = p5 === 'dar_ayuda';
  const d4 = p5 === 'no_exigir';

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0) + (d4 ? 1 : 0);

  let scenario = 'E1';
  let scenarioId = 1;
  let baseBien = '';
  let recomendacion = '';
  let reto = '';
  let e6Pattern = null;

  if (diffCount >= 2) {
    // Prioridad 2: Dos o más dificultades diferentes -> Escenario 6 con submatriz literal de 7 filas
    scenario = 'E6';
    scenarioId = 6;
    baseBien = 'Realizaste una oportunidad de práctica e identificaste más de un aspecto que necesitas ajustar.';

    const submatrix6 = {
      'D1+D2+D3': {
        rec: 'Simplifica el primer paso, ofrece la ayuda necesaria y reconoce de inmediato cualquier aproximación observada.',
        reto: 'En una misma oportunidad, elige un paso posible, ayuda solo lo necesario y observa qué puedes reconocer.'
      },
      'D1+D2+D4': {
        rec: 'Reduce el primer paso y evita aumentar la exigencia antes de que se consiga consistentemente; reconoce las aproximaciones que realmente ocurran.',
        reto: 'En una oportunidad, mantén un paso sencillo y describe el avance cuando ocurra, sin pedir toda la tarea.'
      },
      'D1+D2': {
        rec: 'Primero selecciona un paso más fácil de intentar. Cuando ocurra una aproximación, reconócela inmediatamente, sin esperar a completar la tarea.',
        reto: 'En una sola situación, propone un paso pequeño y prepara una frase concreta para reconocerlo si ocurre.'
      },
      'D1+D3': {
        rec: 'Reduce la dificultad del primer paso y ofrece únicamente la ayuda necesaria para que tu hijo tenga una oportunidad real de intentarlo.',
        reto: 'En una oportunidad cotidiana, elige un paso pequeño y ajusta tu ayuda sin hacer toda la tarea.'
      },
      'D1+D4': {
        rec: 'Elige una aproximación más alcanzable y mantén ese criterio mientras todavía le cueste; no exijas toda la conducta de una vez.',
        reto: 'En la próxima situación, propone un único paso posible y mantenlo hasta observar cómo responde.'
      },
      'D2+D3': {
        rec: 'Ofrece una ayuda proporcionada y, si se observa una aproximación, descríbela y reconócela en ese momento.',
        reto: 'En una sola oportunidad, ayuda solo lo necesario y prepara una frase breve para reconocer el avance que ocurra.'
      },
      'D2+D4': {
        rec: 'Mantén un criterio alcanzable y reconoce cada aproximación que ocurra, sin esperar a que complete toda la tarea.',
        reto: 'En la próxima situación, conserva un paso pequeño y reconoce de inmediato el intento o avance observado.'
      }
    };

    const activeKeys = [];
    if (d1) activeKeys.push('D1');
    if (d2) activeKeys.push('D2');
    if (d3) activeKeys.push('D3');
    if (d4) activeKeys.push('D4');
    e6Pattern = activeKeys.join('+');

    const row = submatrix6[e6Pattern] || submatrix6['D1+D2'];
    recomendacion = row.rec;
    reto = row.reto;
  } else if (d1) {
    // Prioridad 3: solo D1 -> Escenario 2
    scenario = 'E2';
    scenarioId = 2;
    baseBien = 'Realizaste una oportunidad de práctica y pudiste identificar que seleccionar el primer paso fue difícil.';
    recomendacion = 'Elige una conducta observable y reduce su exigencia hasta encontrar una respuesta que tu hijo pueda intentar con la ayuda apropiada.';
    reto = 'En la próxima situación, ofrece una sola aproximación pequeña; observa su respuesta antes de aumentar el reto.';
  } else if (d2) {
    // Prioridad 4: solo D2 -> Escenario 3
    scenario = 'E3';
    scenarioId = 3;
    baseBien = 'Realizaste una oportunidad de práctica e identificaste que reconocer los avances fue difícil.';
    recomendacion = 'Cuando ocurra una aproximación, descríbela inmediatamente y con claridad; no esperes que termine toda la actividad.';
    reto = 'En la próxima oportunidad, observa un avance concreto y nómbralo en cuanto ocurra.';
  } else if (d3) {
    // Prioridad 5: solo D3 -> Escenario 4
    scenario = 'E4';
    scenarioId = 4;
    baseBien = 'Realizaste la práctica e identificaste que ajustar la ayuda fue difícil.';
    recomendacion = 'Ofrece solo el apoyo que necesita para intentar el paso. Si hace falta, muestra la acción y luego dale su turno; evita hacer toda la tarea por él.';
    reto = 'En una misma situación, muestra o apoya el inicio si lo necesita y deja una oportunidad para que intente el paso.';
  } else if (d4) {
    // Prioridad 6: solo D4 -> Escenario 5
    scenario = 'E5';
    scenarioId = 5;
    baseBien = 'Realizaste la práctica y reconociste que regular la exigencia fue difícil.';
    recomendacion = 'Mantén un paso alcanzable. Aumenta el criterio solo después de respuestas consistentes; si aún cuesta, reduce la dificultad.';
    reto = 'Ofrece un paso sencillo y decide mantenerlo o ajustarlo según lo que observes, sin exigir la tarea completa.';
  } else if (p3 === 'no_hubo_avance') {
    // Prioridad 8: Variante 1A sin avance (mismo escenario 1)
    scenario = 'E1A';
    scenarioId = 1;
    baseBien = 'Reportaste que elegiste un paso alcanzable para intentarlo. Que todavía no hubiera un avance no invalida tu práctica.';
    recomendacion = 'Observa qué pudo dificultar el avance y valora si conviene mantener el paso, ofrecer una ayuda ajustada o hacerlo más sencillo. Reconoce una aproximación cuando realmente ocurra.';
    reto = 'En la próxima oportunidad, observa cómo responde tu hijo al paso propuesto y decide si conviene mantenerlo, ofrecer una ayuda ajustada o hacerlo más sencillo.';
  } else {
    // Prioridad 7: Escenario 1 (P2=Sí, P3=Sí, P5=Nada en particular)
    scenario = 'E1';
    scenarioId = 1;
    baseBien = 'Reportaste que elegiste un paso alcanzable y reconociste los avances que ocurrieron.';
    recomendacion = 'Repite el paso en otras oportunidades; si se vuelve consistente, aumenta solo un poco el criterio. Si no, conserva o ajusta la ayuda.';
    reto = 'En la próxima oportunidad, observa si necesita mantener ese paso o intentar uno apenas más difícil.';
  }

  // Reconocimiento acumulativo P4 (Sec. 13): orden fijo, sin resumen genérico
  // Orden: preparación, instrucción, modelo, ayuda, oportunidad, reconocimiento (según P3 y omitido en E1), juego
  const p4Phrases = [];
  if (p4.includes('preparar_necesario')) {
    p4Phrases.push('También preparaste lo necesario antes de comenzar.');
  }
  if (p4.includes('instruccion_clara')) {
    p4Phrases.push('También diste una instrucción clara y concreta.');
  }
  if (p4.includes('mostre_primer_paso')) {
    p4Phrases.push('También mostraste cómo realizar el primer paso.');
  }
  if (p4.includes('ofreci_ayuda')) {
    p4Phrases.push('También ofreciste una ayuda para comenzar.');
  }
  if (p4.includes('oportunidad_intentar')) {
    p4Phrases.push('También le diste la oportunidad de intentarlo.');
  }
  if (p4.includes('reconoci_avances') && p3 !== 'no_hubo_avance' && scenario !== 'E1') {
    if (p3 === 'si') {
      p4Phrases.push('También reconociste un avance cuando ocurrió.');
    } else if (p3 === 'a_veces') {
      p4Phrases.push('También reportaste que reconociste algunos avances, aunque no siempre.');
    } else if (p3 === 'me_costo') {
      p4Phrases.push('También reportaste que intentaste reconocer un avance, aunque te resultó difícil.');
    }
  }
  if (p4.includes('segui_iniciativa')) {
    p4Phrases.push('También seguiste su iniciativa durante el juego.');
  }

  const bienFinal = p4Phrases.length > 0
    ? `${baseBien}\n${p4Phrases.join('\n')}`
    : baseBien;

  return {
    scenario,
    e6Pattern,
    type: `scenario_${scenarioId}`,
    scenarioId,
    scenario_id: scenarioId,
    bien: bienFinal,
    feedback_base: baseBien,
    feedback_integrated: bienFinal,
    recomendacion,
    recommendation_text: recomendacion,
    reto,
    next_challenge_text: reto,
    status: 'Realizada'
  };
};


export const evaluateDaEjemploPractice = (answers) => {
  const pudo = answers.p1_pudo || answers.pudoPracticar || answers.pudoJugar;
  const p2 = answers.p2_paso_concreto || answers.pasoConcreto;
  const p3 = answers.p3_oportunidad_intentar || answers.oportunidadIntentar;
  const p4 = Array.isArray(answers.p4_herramientas) 
    ? answers.p4_herramientas 
    : (Array.isArray(answers.herramientasDaEjemplo) ? answers.herramientasDaEjemplo : []);
  const p5 = answers.p5_dificultad || answers.dificultadDaEjemplo || answers.dificultad;

  // Prioridad 1: P1 = Hoy no -> Escenario 7 (H5_FB_07)
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      escenario: 7,
      id_fb: 'H5_FB_07',
      useThreeCardsOnE7: true,
      headerTitle: 'Hoy no realizaste la práctica',
      title: 'Hoy no fue posible realizar la práctica',
      message: 'Hoy no realizaste la práctica y puedes retomarla en otro momento.',
      bien: 'Hoy no realizaste la práctica y puedes retomarla en otro momento.',
      recomendacion: 'Conserva tu misión pendiente y elige un momento en que puedas mostrar una acción breve sin afán.',
      reto: 'Reprograma esta misma misión cuando tengas una oportunidad adecuada.',
      status: 'Reprogramada'
    };
  }

  // Grupos independientes de dificultad (Sección 13):
  // MODELO: P2 ∈ {A veces, Me costó} O P5 = «Mostrar solo un paso»
  // OPORTUNIDAD: P3 ∈ {A veces, Me costó} O P5 = «Darle tiempo para intentar» (P3 «No hubo una oportunidad adecuada» es neutral)
  // RECONOCIMIENTO: P5 = «Reconocer su intento»
  // ADAPTACIÓN: P5 = «Adaptar el ejemplo cuando fue necesario»
  const diffModelo = (p2 === 'a_veces' || p2 === 'me_costo') || (p5 === 'mostrar_solo_un_paso' || p5 === 'mostrar_un_paso');
  const diffOportunidad = (p3 === 'a_veces' || p3 === 'me_costo') || (p5 === 'darle_tiempo_intentar' || p5 === 'tiempo_intentar');
  const diffReconocimiento = p5 === 'reconocer_su_intento' || p5 === 'reconocer_intento';
  const diffAdaptacion = p5 === 'adaptar_el_ejemplo' || p5 === 'adaptar_ejemplo';

  const diffCount = (diffModelo ? 1 : 0) + (diffOportunidad ? 1 : 0) + (diffReconocimiento ? 1 : 0) + (diffAdaptacion ? 1 : 0);

  let type = '';
  let escenario = 1;
  let id_fb = 'H5_FB_01';
  let baseBien = '';
  let baseRecomendacion = '';
  let baseReto = '';

  // Prioridad 2: Número de grupos distintos ≥ 2 -> Escenario 6 (H5_FB_06)
  if (diffCount >= 2) {
    type = 'varias_dificultades';
    escenario = 6;
    id_fb = 'H5_FB_06';
    baseBien = 'Buscaste una oportunidad para enseñar una conducta con tu ejemplo.';
    baseRecomendacion = 'Cuando aparecen varias dificultades, simplifica: elige una acción visible, muéstrala con calma y ofrece una oportunidad breve antes de añadir más elementos.';
    baseReto = 'En tu próxima práctica, concéntrate en mostrar un solo paso y observar qué ayuda necesita tu hijo.';
  }
  // Prioridad 3: MODELO activo -> Escenario 2 (H5_FB_02)
  else if (diffModelo) {
    type = 'dificultad_modelo';
    escenario = 2;
    id_fb = 'H5_FB_02';
    baseBien = 'Te propusiste enseñar con el ejemplo.';
    baseRecomendacion = 'Antes de hablar, elige una acción que pueda verse en pocos segundos. Muéstrala lentamente y nómbrala con pocas palabras.';
    baseReto = 'La próxima vez, demuestra solo el primer paso de una tarea.';
  }
  // Prioridad 4: OPORTUNIDAD activo -> Escenario 3 (H5_FB_03)
  else if (diffOportunidad) {
    type = 'dificultad_oportunidad';
    escenario = 3;
    id_fb = 'H5_FB_03';
    baseBien = 'Buscaste una forma de enseñarle lo que esperas.';
    baseRecomendacion = 'Después de mostrar, detente un momento y ofrece una acción pequeña para que tu hijo pruebe. Evita terminar toda la tarea por él cuando pueda participar.';
    baseReto = 'Muestra un paso y espera a que intente una parte, sin exigir perfección.';
  }
  // Prioridad 5: RECONOCIMIENTO activo -> Escenario 4 (H5_FB_04)
  else if (diffReconocimiento) {
    type = 'dificultad_reconocimiento';
    escenario = 4;
    id_fb = 'H5_FB_04';
    baseBien = 'Identificaste una conducta que querías enseñar.';
    baseRecomendacion = 'Observa cualquier aproximación adecuada y descríbela con un elogio específico, sin exigir que haga toda la tarea.';
    baseReto = 'Reconoce verbalmente un intento concreto justo cuando ocurra.';
  }
  // Prioridad 6: ADAPTACIÓN activa -> Escenario 5 (H5_FB_05)
  else if (diffAdaptacion) {
    type = 'dificultad_adaptacion';
    escenario = 5;
    id_fb = 'H5_FB_05';
    baseBien = 'Te diste la oportunidad de enseñar mostrando.';
    baseRecomendacion = 'Si el modelo fue demasiado difícil, reduce el paso, cambia los materiales o retómalo en un momento más favorable; adaptar no es abandonar.';
    baseReto = 'Prueba una versión más sencilla de la misma acción.';
  }
  // Prioridad 7: Ningún grupo activo -> Escenario 1 (H5_FB_01)
  else {
    type = 'sin_dificultades';
    escenario = 1;
    id_fb = 'H5_FB_01';
    baseBien = 'Elegiste una oportunidad para mostrar cómo se hace.';
    baseRecomendacion = 'Sigue usando demostraciones breves: una acción visible, una invitación y un reconocimiento específico cuando haya intento.';
    baseReto = 'En otra situación cotidiana, muestra un paso diferente y deja espacio para que tu hijo participe.';
  }

  // Complemento acumulativo P4 (Sección 14):
  const p4ClauseMap = {
    A: 'También seguiste la iniciativa de tu hijo durante una interacción o juego.',
    segui_iniciativa: 'También seguiste la iniciativa de tu hijo durante una interacción o juego.',
    B: 'También reconociste con un elogio específico una conducta o un intento adecuado.',
    reconoci_intento: 'También reconociste con un elogio específico una conducta o un intento adecuado.',
    C: 'También utilizaste una instrucción breve y concreta.',
    instruccion_breve: 'También utilizaste una instrucción breve y concreta.',
    D: 'También preparaste el ambiente o anticipaste lo que iba a pasar.',
    prepare_ambiente: 'También preparaste el ambiente o anticipaste lo que iba a pasar.',
    E: 'También mostraste cómo realizar una acción sencilla.',
    mostre_accion: 'También mostraste cómo realizar una acción sencilla.'
  };

  const selectedClauses = [];
  const seenCodes = new Set();
  ['A', 'B', 'C', 'D', 'E'].forEach(code => {
    if (p4.includes(code)) {
      selectedClauses.push(p4ClauseMap[code]);
      seenCodes.add(code);
    }
  });
  // Revisar si vinieron códigos largos
  p4.forEach(item => {
    if (!seenCodes.has(item) && p4ClauseMap[item]) {
      selectedClauses.push(p4ClauseMap[item]);
      seenCodes.add(item);
    }
  });

  // Regla sección 14 (0–5 selecciones): mostrar TODAS las cláusulas seleccionadas en orden A→E, una por línea, sin frase genérica
  let bienFinal = baseBien;
  if (selectedClauses.length > 0) {
    bienFinal = `${baseBien}\n${selectedClauses.join('\n')}`;
  }

  return {
    scenario: `E${escenario}`,
    type,
    escenario,
    id_fb,
    bien: bienFinal,
    recomendacion: baseRecomendacion,
    reto: baseReto,
    status: 'Realizada'
  };
};

// Matriz clínica de evaluación para Habilidad 7: Practiquemos juntos (especificación definitiva · D1–D4 + 7-row submatrix E6 + 9 cláusulas P4)
export const evaluatePractiquenJuntosPractice = (answers) => {
  const pudo = answers.p1_pudo || answers.pudoPracticar || answers.pudoJugar;
  const p2 = answers.p2_ajusto_ayuda || answers.ajustoAyuda || answers.p2_mostro_como || answers.mostroComo;
  const p3 = answers.p3_dio_tiempo || answers.dioTiempoIntentar;
  const p4 = Array.isArray(answers.p4_acciones)
    ? answers.p4_acciones
    : (Array.isArray(answers.accionesPractiquenJuntos) ? answers.accionesPractiquenJuntos : []);
  const p5 = answers.p5_dificultad || answers.dificultadPractiquenJuntos || answers.dificultad;

  // Prioridad 1: P1 = Hoy no -> Escenario 7
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      escenario: 7,
      headerTitle: 'Hoy no pudiste realizar la actividad',
      title: 'Hoy no',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      bien: '',
      recomendacion: '',
      reto: '',
      status: 'Reprogramada'
    };
  }

  // Definición exacta de dificultades (Sec. 11):
  // D1 Ajustar ayuda: P2=A veces o Me costó; O P5=Ajustar la ayuda (P2='no_necesito_ayuda' es neutral)
  // D2 Dejar intentar: P3=A veces o Me costó; O P5=Dejar que lo intentara
  // D3 Mostrar cómo: P5=Mostrarle cómo cuando lo necesitaba
  // D4 Retirar ayuda: P5=Reducir la ayuda poco a poco
  const d1 = (p2 === 'a_veces' || p2 === 'me_costo') || p5 === 'ajustar_ayuda';
  const d2 = (p3 === 'a_veces' || p3 === 'me_costo') || p5 === 'dejar_intentar';
  const d3 = p5 === 'mostrar_como';
  const d4 = p5 === 'reducir_ayuda';

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0) + (d4 ? 1 : 0);

  let type = '';
  let escenario = 1;
  let baseBien = '';
  let baseRecomendacion = '';
  let baseReto = '';
  let e6Pattern = null;

  if (diffCount >= 2) {
    // Prioridad 2: >=2 dificultades distintas -> Escenario 6 (Submatriz literal de 7 combinaciones)
    type = 'varias_dificultades';
    escenario = 6;
    baseBien = 'Identificaste más de un aspecto que puedes ajustar al acompañar la práctica.';

    const submatrix6 = {
      'D1+D2+D3': {
        rec: 'Demuestra un paso solo si hace falta, ajusta el apoyo a la parte difícil y da tiempo para que tu hijo lo intente.',
        reto: 'En la próxima práctica, muestra un paso, ayuda solo en lo necesario y espera su respuesta.'
      },
      'D1+D2+D4': {
        rec: 'Ofrece una ayuda proporcionada, deja tiempo para el intento y, cuando pueda avanzar, reduce una sola pista sin retirar todo el apoyo.',
        reto: 'En la siguiente oportunidad, espera su intento y ajusta o reduce una única ayuda según lo que observes.'
      },
      'D1+D2': {
        rec: 'Reduce la ayuda a lo necesario y, después de ofrecerla, deja tiempo real para que tu hijo intente la acción.',
        reto: 'En la próxima oportunidad, ayuda solo en una parte y espera antes de intervenir de nuevo.'
      },
      'D1+D3': {
        rec: 'Si hace falta una demostración, muestra un movimiento breve; después observa y ajusta la ayuda solo a lo que le cuesta.',
        reto: 'En la próxima práctica, muestra solo un paso si es necesario y ofrece apoyo únicamente en la parte difícil.'
      },
      'D1+D4': {
        rec: 'Primero ajusta la ayuda a la dificultad actual; cuando observes que puede avanzar con menos apoyo, retira una pista y vuelve a ofrecerla si la necesita.',
        reto: 'En otra oportunidad, prueba una ayuda proporcionada y retira una sola pista cuando pueda intentar sin ella.'
      },
      'D2+D3': {
        rec: 'Si necesita una demostración, muéstrale un paso sencillo y, después, espera para que él lo intente sin completar la tarea por él.',
        reto: 'En la próxima práctica, muestra un movimiento y dale tiempo para realizar su propio intento.'
      },
      'D2+D4': {
        rec: 'Da tiempo para el intento antes de intervenir; si una ayuda ya no parece necesaria, redúcela sin negarla cuando vuelva a necesitarla.',
        reto: 'En otra oportunidad, espera antes de ayudar y prueba retirar una pista que ya no necesite.'
      }
    };

    const activeKeys = [];
    if (d1) activeKeys.push('D1');
    if (d2) activeKeys.push('D2');
    if (d3) activeKeys.push('D3');
    if (d4) activeKeys.push('D4');
    e6Pattern = activeKeys.join('+');

    const row = submatrix6[e6Pattern] || submatrix6['D1+D2'];
    baseRecomendacion = row.rec;
    baseReto = row.reto;
  } else if (d1) {
    // Prioridad 3: solo D1 -> Escenario 4 · Ajustar la ayuda
    type = 'dificultad_ajustar';
    escenario = 4;
    baseBien = 'Reconociste que ajustar la ayuda fue una parte difícil de la práctica.';
    baseRecomendacion = 'Observa qué parte puede hacer sin apoyo y ofrece una pista o ayuda solo en el movimiento que todavía le cuesta. Si no basta, ajusta el apoyo.';
    baseReto = 'En otra oportunidad, deja una parte a cargo de tu hijo y ayúdalo únicamente donde lo necesite.';
  } else if (d2) {
    // Prioridad 4: solo D2 -> Escenario 3 · Dejar intentar
    type = 'dificultad_intentar';
    escenario = 3;
    baseBien = 'Realizaste la práctica y reportaste que dar tiempo para intentar fue difícil en alguna medida.';
    baseRecomendacion = 'Después de una instrucción o demostración, espera y deja que haga su intento antes de intervenir, mientras sea seguro.';
    baseReto = 'En tu próxima oportunidad, espera unos segundos antes de brindar una ayuda.';
  } else if (d3) {
    // Prioridad 5: solo D3 -> Escenario 2 · Mostrar cómo
    type = 'dificultad_mostrar';
    escenario = 2;
    baseBien = 'Realizaste una oportunidad de práctica y reconociste una dificultad que puedes ajustar.';
    baseRecomendacion = 'Si no sabe cómo empezar, muéstrale un movimiento breve y después dale tiempo para intentarlo.';
    baseReto = 'En la próxima práctica, demuestra solo el primer movimiento si lo necesita y permite su turno.';
  } else if (d4) {
    // Prioridad 6: solo D4 -> Escenario 5 · Retirar ayuda
    type = 'dificultad_retirar';
    escenario = 5;
    baseBien = 'Identificaste que disminuir el apoyo durante la práctica te resultó difícil.';
    baseRecomendacion = 'Cuando observes que puede repetir un movimiento con menos apoyo, prueba retirar una sola pista; vuelve a ofrecerla si la necesita.';
    baseReto = 'En la próxima práctica, prueba reducir una ayuda concreta cuando haya señales de que puede intentarlo sin ella.';
  } else {
    // Prioridad 7: ninguna dificultad -> Escenario 1 · Sin dificultades
    type = 'sin_dificultades';
    escenario = 1;
    baseBien = 'Realizaste una oportunidad de práctica y no reportaste dificultades en las preguntas del registro.';
    baseRecomendacion = 'Continúa observando qué puede intentar y ofrece ayuda únicamente cuando sea necesaria.';
    baseReto = 'En otra oportunidad, observa si puedes retirar una pista que ya no necesite.';
  }

  // Reconocimiento acumulativo P4 (Sec. 14): 0–9 marcas en orden exacto, sin resumir ni truncar
  const p4PhrasesMap = [
    { key: 'preparar_necesario', text: 'También preparaste lo necesario antes de comenzar.' },
    { key: 'instruccion_clara', text: 'También diste una instrucción clara.' },
    { key: 'mostre_como', text: 'También informaste que mostraste cómo hacerlo.' },
    { key: 'tiempo_intentar', text: 'También informaste que le diste tiempo para intentar.' },
    { key: 'ajuste_ayuda', text: 'También informaste que ajustaste la ayuda.' },
    { key: 'reduje_ayuda', text: 'También informaste que redujiste una ayuda cuando consideraste que podía avanzar.' },
    { key: 'reconoci_esfuerzo', text: 'También informaste que reconociste su esfuerzo o avance.' },
    { key: 'segui_iniciativa', text: 'También informaste que seguiste su iniciativa durante el juego.' },
    { key: 'elegi_paso', text: 'También informaste que elegiste un paso que tu hijo podía intentar.' }
  ];

  const selectedPhrases = p4PhrasesMap
    .filter(item => p4.includes(item.key))
    .map(item => item.text);

  const finalBien = selectedPhrases.length > 0
    ? `${baseBien}\n${selectedPhrases.join('\n')}`
    : baseBien;

  return {
    scenario: `E${escenario}`,
    e6Pattern,
    type,
    escenario,
    bien: finalBien,
    recomendacion: baseRecomendacion,
    reto: baseReto,
    status: 'Realizada'
  };
};

export const evaluateAnticipatePractice = (answers) => {
  const pudo = answers.pudoPracticar || answers.pudoJugar || answers.p1_pudo;

  // Prioridad 1: P1 = Hoy no -> Escenario 7
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      scenarioId: 7,
      scenario_id: 7,
      headerTitle: 'Hoy no pudiste realizar la actividad',
      title: 'Hoy no',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      action: 'reprogramar',
      status: 'Reprogramada'
    };
  }

  // P1 = Sí: Respuestas P2, P3, P4, P5
  const p2 = answers.p2_preparaste || answers.preparasteSituacion || 'si';
  const p3 = answers.p3_avisaste || answers.avisasteQuePasaria || 'si';
  const p4 = Array.isArray(answers.p4_acciones) 
    ? answers.p4_acciones 
    : (Array.isArray(answers.p4_cambio) ? answers.p4_cambio : []);
  const p5 = answers.p5_dificultad || answers.dificultad || 'nada';

  // Indicadores booleanos
  // D1 · Preparar: P2 ∈ {A veces, Me costó} O P5=Preparar el ambiente
  const d1 = p2 === 'a_veces' || p2 === 'me_costo' || p5 === 'preparar_ambiente';
  // D2 · Avisar: P3 ∈ {A veces, Me costó} O P5=Avisar con tiempo
  const d2 = p3 === 'a_veces' || p3 === 'me_costo' || p5 === 'avisar_con_tiempo';
  // D3 · Opciones: P5=Ofrecer opciones
  const d3 = p5 === 'ofrecer_opciones';
  // D4 · Facilitar: P5=Ayudar a comenzar
  const d4 = p5 === 'ayudar_a_comenzar';

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0) + (d4 ? 1 : 0);

  let scenarioId = 1;
  let baseBien = '';
  let recomendacion = '';
  let reto = '';

  // Selección por prioridad absoluta
  if (diffCount >= 2) {
    // Prioridad 2: D1+D2+D3+D4 >= 2 -> Escenario 6
    scenarioId = 6;
    baseBien = 'Identificaste aspectos que necesitas fortalecer.';
    recomendacion = 'Comienza con una transición sencilla: prepara un objeto, avisa y facilita el primer paso.';
    reto = 'Practica dos minutos con una sola transición.';
  } else if (d1) {
    // Prioridad 3: D1=true -> Escenario 2
    scenarioId = 2;
    baseBien = 'Buscaste una oportunidad para facilitar un cambio cotidiano.';
    recomendacion = 'Antes del aviso, prepara los materiales y quita los obstáculos relevantes.';
    reto = 'Deja listo un elemento necesario antes del próximo cambio.';
  } else if (d2) {
    // Prioridad 4: D2=true -> Escenario 3
    scenarioId = 3;
    baseBien = 'Dedicaste tiempo a practicar cómo facilitar una transición.';
    recomendacion = 'Añade un aviso breve y comprensible antes del cambio.';
    reto = 'Anuncia con calma una transición próxima.';
  } else if (d3) {
    // Prioridad 5: D3=true -> Escenario 4
    scenarioId = 4;
    baseBien = 'Identificaste una oportunidad para mejorar la transición.';
    recomendacion = 'Ofrece dos alternativas reales cuando ambas sean aceptables.';
    reto = 'Practica una elección limitada durante una transición.';
  } else if (d4) {
    // Prioridad 6: D4=true -> Escenario 5
    scenarioId = 5;
    baseBien = 'Buscaste una oportunidad para acompañar el cambio.';
    recomendacion = 'Ofrece una ayuda inicial breve, como señalar o mostrar el primer paso.';
    reto = 'Acompaña el comienzo de una actividad y reduce la ayuda según avance.';
  } else {
    // Prioridad 7: ninguna anterior -> Escenario 1
    scenarioId = 1;
    baseBien = 'Preparaste la situación y avisaste qué iba a pasar.';
    recomendacion = 'Sigue utilizando las estrategias que ayuden a tu hijo según la situación.';
    reto = 'Practica otra transición cotidiana.';
  }

  // Complemento P4: solo para escenarios 1–6
  // Orden fijo de las acciones:
  // Seguí su iniciativa durante el juego -> seguiste la iniciativa de tu hijo durante el juego
  // Di una instrucción clara -> utilizaste una indicación clara
  // Reconocí su participación -> reconociste su participación
  // Ofrecí dos opciones -> ofreciste opciones posibles
  // Ayudé a comenzar -> ayudaste a tu hijo a comenzar
  const actionClauses = [];
  if (p4.includes('segui_iniciativa')) actionClauses.push('seguiste la iniciativa de tu hijo durante el juego');
  if (p4.includes('instruccion_clara')) actionClauses.push('utilizaste una indicación clara');
  if (p4.includes('reconoci_participacion')) actionClauses.push('reconociste su participación');
  if (p4.includes('ofreci_opciones')) actionClauses.push('ofreciste opciones posibles');
  if (p4.includes('ayude_comenzar')) actionClauses.push('ayudaste a tu hijo a comenzar');

  // Regla única vigente P4 (0–5 selecciones): incluir TODAS las cláusulas marcadas en orden canónico, sin resumen genérico
  let complementoP4 = '';
  if (actionClauses.length === 1) {
    complementoP4 = ` También ${actionClauses[0]}.`;
  } else if (actionClauses.length === 2) {
    complementoP4 = ` También ${actionClauses[0]} y ${actionClauses[1]}.`;
  } else if (actionClauses.length >= 3) {
    const allButLast = actionClauses.slice(0, -1).join(', ');
    const last = actionClauses[actionClauses.length - 1];
    complementoP4 = ` También ${allButLast} y ${last}.`;
  }

  const bienFinal = `${baseBien}${complementoP4}`;

  return {
    scenario: `E${scenarioId}`,
    type: `scenario_${scenarioId}`,
    scenarioId,
    scenario_id: scenarioId,
    bien: bienFinal,
    feedback_base: baseBien,
    feedback_integrated: bienFinal,
    recomendacion,
    recommendation_text: recomendacion,
    reto,
    next_challenge_text: reto,
    status: 'Realizada'
  };
};


// Matriz clínica de evaluación para Habilidad 9: Pon límites (especificación definitiva · D1–D4 + 7-row submatrix E6 + A–I)
export const evaluatePonLimitesPractice = (answers) => {
  const pudo = answers.p1_pudo || answers.pudoPracticar || answers.pudoJugar;
  const p2 = answers.p2_limite_claro || answers.limiteClaro;
  const p3 = answers.p3_mantuvo_sin_ceder || answers.mantuvoSinCeder;
  const p4 = Array.isArray(answers.p4_acciones)
    ? answers.p4_acciones
    : (Array.isArray(answers.accionesPonLimites) ? answers.accionesPonLimites : []);
  const p5 = answers.p5_dificultad || answers.dificultad;

  // Prioridad 1: P1 = «Hoy no» -> Escenario 7 (mensaje único + reprogramar / volver a Mi plan)
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      escenario: 7,
      headerTitle: 'Hoy no pudiste realizar la práctica',
      title: 'Hoy no',
      message: 'Puedes reprogramar sin penalización. No necesitas provocar un conflicto para practicar límites: espera una situación cotidiana apropiada.',
      bien: '',
      recomendacion: '',
      reto: '',
      status: 'Reprogramada'
    };
  }

  // Grupos independientes (Sec. 13):
  // D1 CALMA: P5 = Mantener mi calma
  // D2 CLARIDAD: P2 = A veces o Me costó, O P5 = Expresar un límite claro
  // D3 SOSTENER: P3 = A veces o Me costó, O P5 = Sostenerlo ante la protesta (P3='no_hubo_protesta' es neutral)
  // D4 SEGURIDAD_ALTERNATIVA: P5 = Detener una conducta insegura y enseñar una alternativa
  const d1 = p5 === 'calma' || p5 === 'mantener_calma';
  const d2 = (p2 === 'a_veces' || p2 === 'me_costo') || (p5 === 'claridad' || p5 === 'expresar_limite');
  const d3 = (p3 === 'a_veces' || p3 === 'me_costo') || (p5 === 'sostener' || p5 === 'sostener_protesta');
  const d4 = p5 === 'seguridad_alternativa' || p5 === 'detener_insegura';

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0) + (d4 ? 1 : 0);

  let type = '';
  let escenario = 1;
  let baseBien = '';
  let baseRecomendacion = '';
  let baseReto = '';
  let e6Pattern = null;

  if (diffCount >= 2) {
    // Prioridad 2: >=2 grupos activos -> Escenario 6 + submatriz literal de 7 combinaciones (Sec. 12.1)
    type = 'varias_dificultades';
    escenario = 6;
    baseBien = 'Realizaste una oportunidad de práctica y reconociste varios aspectos que necesitas seguir fortaleciendo.';

    const submatrix6 = {
      'D1+D2+D3': {
        rec: 'Comienza con una regla sencilla, exprésala con calma y mantenla mientras acompañas la emoción de tu hijo.',
        reto: 'Elige un límite cotidiano y concéntrate en decirlo claramente y mantenerlo con respeto.'
      },
      'D2+D3+D4': {
        rec: 'Prioriza la seguridad, comunica una regla clara y mantenla mientras enseñas una alternativa apropiada.',
        reto: 'En una oportunidad segura, practica expresar el límite y ofrecer una conducta alternativa.'
      },
      'D1+D2': {
        rec: 'Antes de intervenir, utiliza una frase breve y concreta que puedas expresar con calma.',
        reto: 'Prepara una frase de límite y utilízala con un tono tranquilo.'
      },
      'D1+D3': {
        rec: 'Mantén una regla razonable sin entrar en discusiones prolongadas. Acompaña la emoción sin cambiar el límite solo para terminar la protesta.',
        reto: 'Practica sostener una regla breve mientras acompañas la molestia de tu hijo.'
      },
      'D2+D3': {
        rec: 'Expresa claramente qué conducta esperas y mantén la regla cuando siga siendo apropiada, aunque exista protesta.',
        reto: 'Comunica una regla concreta y ofrece una elección dentro del límite.'
      },
      'D2+D4': {
        rec: 'Primero protege frente al riesgo. Después comunica un límite claro y enseña una alternativa segura.',
        reto: 'Practica una frase que indique qué no se permite y qué puede hacer en su lugar.'
      },
      'D3+D4': {
        rec: 'Detén la conducta insegura y mantén una regla apropiada. Cuando sea posible, enseña una alternativa sin cambiar el límite por la protesta.',
        reto: 'Practica mantener un límite de seguridad y enseñar una alternativa en un momento tranquilo.'
      }
    };

    const activeKeys = [];
    if (d1) activeKeys.push('D1');
    if (d2) activeKeys.push('D2');
    if (d3) activeKeys.push('D3');
    if (d4) activeKeys.push('D4');
    e6Pattern = activeKeys.join('+');

    const row = submatrix6[e6Pattern] || submatrix6['D1+D2'];
    baseRecomendacion = row.rec;
    baseReto = row.reto;
  } else if (d1) {
    // Prioridad 3: CALMA -> Escenario 2
    type = 'mantener_calma';
    escenario = 2;
    baseBien = 'Identificaste una situación en la que necesitabas establecer un límite y reconociste que te costó mantener la calma.';
    baseRecomendacion = 'Utiliza una frase corta y un tono tranquilo. Evita discutir repetidamente. Puedes acompañar la molestia de tu hijo mientras mantienes una regla apropiada.';
    baseReto = 'En la siguiente oportunidad, expresa el límite con una frase breve y evita añadir explicaciones durante la protesta.';
  } else if (d2) {
    // Prioridad 4: CLARIDAD -> Escenario 3
    type = 'limite_concreto';
    escenario = 3;
    baseBien = 'Realizaste una oportunidad de práctica y reconociste que necesitas mejorar la claridad del límite.';
    baseRecomendacion = 'Comunica una regla específica y comprensible. En lugar de decir «pórtate bien», explica qué conducta esperas o cuál no está permitida.';
    baseReto = 'Practica una frase breve que indique el límite y una alternativa adecuada.';
  } else if (d3) {
    // Prioridad 5: SOSTENER -> Escenario 4
    type = 'sostener_protesta';
    escenario = 4;
    baseBien = 'Realizaste una oportunidad para establecer un límite y reportaste que mantenerlo ante la protesta te resultó difícil.';
    baseRecomendacion = 'Cuando la regla sigue siendo apropiada, evita cambiarla únicamente para terminar la protesta. Reconoce la emoción de tu hijo y mantén lo acordado sin amenazas ni discusiones prolongadas.';
    baseReto = 'En la siguiente transición cotidiana, mantén una regla clara y ofrece una elección que no modifique el límite.';
  } else if (d4) {
    // Prioridad 6: SEGURIDAD_ALTERNATIVA -> Escenario 5
    type = 'seguridad_alternativa';
    escenario = 5;
    baseBien = 'Identificaste una dificultad para intervenir ante una conducta insegura y enseñar una alternativa.';
    baseRecomendacion = 'Si una conducta puede lastimar, protege primero a las personas y detén el riesgo. Cuando tu hijo esté disponible para aprender, enséñale una forma segura de expresar lo que necesita.';
    baseReto = 'En un momento tranquilo, practica con tu hijo una alternativa sencilla que pueda utilizar en lugar de la conducta insegura.';
  } else {
    // Prioridad 7: Sin grupos activos -> Escenario 1
    type = 'sin_dificultades';
    escenario = 1;
    baseBien = 'Reportaste que pudiste expresar un límite claro y no señalaste dificultades para mantenerlo durante esta oportunidad.';
    baseRecomendacion = 'Continúa utilizando límites breves y apropiados. Cuando tu hijo intente respetarlos, reconoce específicamente lo que hizo.';
    baseReto = 'En otra situación cotidiana, comunica una regla clara y reconoce un intento de cumplirla.';
  }

  // Reconocimiento acumulativo P4 (Sec. 14): A–I en orden fijo, TODAS las seleccionadas sin resumen genérico
  const p4ClauseList = [
    { code: 'A', text: 'Seguiste su iniciativa durante un momento de juego.' },
    { code: 'B', text: 'Reconociste una conducta adecuada con un elogio específico.' },
    { code: 'C', text: 'Diste una instrucción clara y concreta.' },
    { code: 'D', text: 'Preparaste el ambiente o anticipaste lo que iba a ocurrir.' },
    { code: 'E', text: 'Mostraste cómo realizar una conducta.' },
    { code: 'F', text: 'Propusiste un paso alcanzable.' },
    { code: 'G', text: 'Ajustaste o redujiste una ayuda durante la práctica.' },
    { code: 'H', text: 'Enseñaste una alternativa a la conducta problemática.' },
    { code: 'I', text: 'Reportaste que comunicaste y mantuviste un límite claro.' }
  ];

  const selectedClauses = p4ClauseList
    .filter(item => p4.includes(item.code))
    .map(item => item.text);

  const finalBien = selectedClauses.length > 0
    ? `${baseBien}\n${selectedClauses.join('\n')}`
    : baseBien;

  return {
    scenario: `E${escenario}`,
    e6Pattern,
    type,
    escenario,
    bien: finalBien,
    recomendacion: baseRecomendacion,
    reto: baseReto,
    status: 'Realizada'
  };
};

// Matriz clínica de evaluación para Habilidad 8: Enseña qué hacer (especificación definitiva · D1–D4 + 7-row submatrix E6 + A1–A9)
export const evaluateEnsenaQueHacerPractice = (answers) => {
  const pudo = answers.p1_pudo || answers.pudoPracticar || answers.pudoJugar;
  const p2 = answers.p2_eligio_alternativa || answers.eligioAlternativa;
  const p3 = answers.p3_oportunidad_practica || answers.oportunidadAlternativa;
  const p4 = Array.isArray(answers.p4_acciones)
    ? answers.p4_acciones
    : (Array.isArray(answers.accionesEnsenaQueHacer) ? answers.accionesEnsenaQueHacer : []);
  const p5 = answers.p5_dificultad || answers.dificultadEnsenaQueHacer || answers.dificultad;

  // Prioridad 1: P1 = Hoy no -> Escenario 7
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      escenario: 7,
      headerTitle: 'Hoy no pudiste realizar la práctica',
      title: 'Hoy no',
      message: 'Hoy no pudiste realizar la práctica. Puedes intentarlo en otro momento.',
      bien: '',
      recomendacion: '',
      reto: '',
      status: 'Reprogramada'
    };
  }

  // Matriz única de dificultades (Sec. 10.3):
  // D1 Elegir una alternativa: P2 = A veces o Me costó; O P5 = Elegir una alternativa ('ya_tenia_alternativa' es neutral!)
  // D2 Dar oportunidad de práctica: P3 = A veces o Me costó; O P5 = Darle oportunidad de practicarla
  // D3 Enseñar cómo utilizarla: P5 = Enseñarle cómo hacerlo
  // D4 Reconocer o responder: P5 = Reconocer o responder a su utilización
  const d1 = (p2 === 'a_veces' || p2 === 'me_costo') || p5 === 'elegir_alternativa';
  const d2 = (p3 === 'a_veces' || p3 === 'me_costo') || p5 === 'dar_oportunidad';
  const d3 = p5 === 'ensenar_como';
  const d4 = p5 === 'reconocer_responder';

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0) + (d4 ? 1 : 0);

  let escenario = 1;
  let type = 'sin_dificultades';
  let baseBien = '';
  let baseRecomendacion = '';
  let baseReto = '';
  let e6Pattern = null;

  if (diffCount >= 2) {
    // Prioridad 2: >=2 dificultades distintas -> Escenario 6 + submatriz literal de 7 combinaciones
    escenario = 6;
    type = 'varias_dificultades';
    baseBien = 'Identificaste más de un aspecto que puedes fortalecer para enseñar una alternativa.';

    const submatrix6 = {
      'D1+D2+D3': {
        rec: 'Selecciona una alternativa sencilla, enséñala claramente y organiza una oportunidad para intentarla.',
        reto: 'Elige una alternativa, muéstrala si hace falta y permite un ensayo breve.'
      },
      'D1+D2+D4': {
        rec: 'Elige una alternativa alcanzable, ofrece una oportunidad para practicarla y responde apropiadamente si tu hijo intenta utilizarla.',
        reto: 'Selecciona una alternativa, facilita su práctica y reconoce el intento cuando aparezca.'
      },
      'D1+D2': {
        rec: 'Elige una alternativa sencilla y prepara una ocasión tranquila para que tu hijo intente utilizarla.',
        reto: 'Define una conducta alternativa y ofrece una oportunidad breve para practicarla.'
      },
      'D1+D3': {
        rec: 'Elige primero una alternativa concreta; después explícale o muéstrale cómo utilizarla.',
        reto: 'Selecciona una alternativa y enséñala con una frase sencilla o un ejemplo breve.'
      },
      'D1+D4': {
        rec: 'Define una alternativa adecuada y prepárate para reconocer o responder cuando tu hijo intente utilizarla.',
        reto: 'Elige una alternativa y observa una oportunidad para responder a su intento.'
      },
      'D2+D3': {
        rec: 'Explica o demuestra una alternativa concreta y ofrece tiempo para ensayarla con la ayuda necesaria.',
        reto: 'Enséñale una alternativa y dale oportunidad de probarla.'
      },
      'D2+D4': {
        rec: 'Ofrece una oportunidad para practicar la alternativa y reconoce o responde cuando aparezca un intento observable.',
        reto: 'En la siguiente ocasión, permite un intento y responde de manera específica.'
      }
    };

    const activeKeys = [];
    if (d1) activeKeys.push('D1');
    if (d2) activeKeys.push('D2');
    if (d3) activeKeys.push('D3');
    if (d4) activeKeys.push('D4');
    e6Pattern = activeKeys.join('+');

    const row = submatrix6[e6Pattern] || submatrix6['D1+D2'];
    baseRecomendacion = row.rec;
    baseReto = row.reto;
  } else if (d1) {
    // Prioridad 3: solo D1 -> Escenario 2
    escenario = 2;
    type = 'elegir_alternativa';
    baseBien = 'Realizaste una oportunidad de práctica e identificaste dificultad para elegir una alternativa.';
    baseRecomendacion = 'Identifica qué necesita expresar o conseguir tu hijo, elige una respuesta concreta que pueda realizar y explícasela brevemente cuando esté dispuesto a aprender.';
    baseReto = 'Elige una situación cotidiana, define una alternativa sencilla y enséñala con una frase breve.';
  } else if (d2) {
    // Prioridad 4: solo D2 -> Escenario 3
    escenario = 3;
    type = 'oportunidad_practica';
    baseBien = 'Realizaste la práctica y reportaste que ofrecer una oportunidad de ensayo te resultó difícil.';
    baseRecomendacion = 'Después de explicar la alternativa, ofrece un momento tranquilo para que tu hijo pueda intentarla, con apoyo si lo necesita.';
    baseReto = 'En la siguiente oportunidad, deja que intente una alternativa antes de intervenir, siempre que sea seguro.';
  } else if (d3) {
    // Prioridad 5: solo D3 -> Escenario 4
    escenario = 4;
    type = 'ensenar_alternativa';
    baseBien = 'Realizaste la práctica y reconociste que enseñar la alternativa te resultó difícil.';
    baseRecomendacion = 'Explica con palabras sencillas qué puede hacer o muéstrale un ejemplo breve. Después, ofrece la oportunidad de intentarlo.';
    baseReto = 'En un momento tranquilo, enseña una sola alternativa mediante una frase o demostración breve.';
  } else if (d4) {
    // Prioridad 6: solo D4 -> Escenario 5
    escenario = 5;
    type = 'reconocer_responder';
    baseBien = 'Realizaste la práctica e identificaste que reconocer o responder a la alternativa fue difícil.';
    baseRecomendacion = 'Cuando aparezca un intento de usar la alternativa, reconoce la acción y responde de modo apropiado a la necesidad que comunica.';
    baseReto = 'En la próxima oportunidad, observa si aparece la alternativa y responde a ese intento de manera específica.';
  } else {
    // Prioridad 7: Ninguna dificultad -> Escenario 1
    escenario = 1;
    type = 'sin_dificultades';
    baseBien = 'Realizaste una oportunidad de práctica y reportaste que trabajaste una conducta alternativa, sin señalar dificultades en las respuestas de este registro.';
    baseRecomendacion = 'Continúa enseñando esa alternativa en momentos tranquilos y reconoce los intentos cuando aparezcan.';
    baseReto = 'En otra oportunidad cotidiana, vuelve a enseñarle o facilitarle el uso de esa alternativa.';
  }

  // Reconocimiento acumulativo P4 (Sec. 10.6): A1–A9 en orden fijo, sin resumen genérico
  const p4ClauseList = [
    { key: 'A1', text: 'También reportaste que compartiste un momento de juego siguiendo su iniciativa.' },
    { key: 'A2', text: 'También reportaste que elogiaste una conducta adecuada o un intento observable.' },
    { key: 'A3', text: 'También reportaste que diste una instrucción clara y concreta.' },
    { key: 'A4', text: 'También reportaste que preparaste el ambiente o los materiales.' },
    { key: 'A5', text: 'También reportaste que mostraste cómo realizar la conducta.' },
    { key: 'A6', text: 'También reportaste que elegiste un primer paso alcanzable.' },
    { key: 'A7', text: 'También reportaste que ajustaste o redujiste la ayuda según lo que necesitaba.' },
    { key: 'A8', text: 'También reportaste que enseñaste qué podía hacer en lugar de la conducta problemática.' },
    { key: 'A9', text: 'También reportaste que respondiste cuando tu hijo intentó utilizar la alternativa. Esto no implica necesariamente que lo elogiaras.' }
  ];

  const selectedPhrases = p4ClauseList
    .filter(item => p4.includes(item.key))
    .map(item => item.text);

  const bienFinal = selectedPhrases.length > 0
    ? `${baseBien}\n${selectedPhrases.join('\n')}`
    : baseBien;

  return {
    scenario: `E${escenario}`,
    e6Pattern,
    type,
    escenario,
    bien: bienFinal,
    recomendacion: baseRecomendacion,
    reto: baseReto,
    status: 'Realizada'
  };
};

// Matriz clínica de evaluación para Habilidad 10: Sé constante (especificación definitiva · D1–D4 + 7-row submatrix E6 + A–J + E7 3 tarjetas)
export const evaluateSeConstantePractice = (answers) => {
  const pudo = answers.p1_pudo || answers.pudoPracticar || answers.pudoJugar;
  const p2 = answers.p2_eligio_estrategias || answers.eligioEstrategias;
  const p3 = answers.p3_mantuvo_ajusto || answers.mantuvoAjusto;
  const p4 = Array.isArray(answers.p4_acciones)
    ? answers.p4_acciones
    : (Array.isArray(answers.accionesSeConstante) ? answers.accionesSeConstante : []);
  const p5 = answers.p5_dificultad || answers.dificultadSeConstante || answers.dificultad;

  // Prioridad máxima: P1 = Hoy no -> Escenario 7 (conserva 3 tarjetas, sin P4, misión pendiente, no gradúa)
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      scenario: 'E7',
      type: 'hoy_no',
      escenario: 7,
      useThreeCardsOnE7: true,
      headerTitle: 'Hoy no realizaste tu práctica',
      title: 'Hoy no',
      message: 'Hoy no realizaste tu práctica. Puedes retomarla en otra oportunidad.',
      bien: 'Hoy no realizaste tu práctica. Puedes retomarla en otra oportunidad.',
      recomendacion: 'Elige un momento cotidiano en el que puedas utilizar alguna de las estrategias aprendidas, sin necesidad de crear una situación especial.',
      reto: 'Reprograma tu última misión y vuelve a intentarlo cuando tengas una oportunidad.',
      status: 'Reprogramada'
    };
  }

  // Grupos de dificultad (Sec. 11):
  // D1 Selección: P2 = A veces o Me costó; O P5 = Elegir qué estrategias utilizar
  // D2 Mantener o ajustar: P3 = A veces o Me costó; O P5 = Mantenerlas o ajustarlas según la situación (P3='no_necesario_ajustes' es neutral)
  // D3 Retomar: P5 = Retomarlas después de una dificultad
  // D4 Generalizar: P5 = Utilizarlas en otro momento o contexto
  const d1 = (p2 === 'a_veces' || p2 === 'me_costo') || p5 === 'elegir_estrategias';
  const d2 = (p3 === 'a_veces' || p3 === 'me_costo') || p5 === 'mantener_ajustar';
  const d3 = p5 === 'retomar_dificultad';
  const d4 = p5 === 'otro_contexto';

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0) + (d4 ? 1 : 0);

  let escenario = 1;
  let type = 'sin_dificultades';
  let baseBien = '';
  let baseRecomendacion = '';
  let baseReto = '';
  let e6Pattern = null;

  if (diffCount >= 2) {
    // Escenario 6 · Múltiples + Submatriz literal 12.1 (7 combinaciones exactas)
    escenario = 6;
    type = 'varias_dificultades';
    baseBien = 'Realizaste tu última práctica de CRECER e identificaste varios aspectos que necesitas seguir fortaleciendo.';

    const submatrix6 = {
      'D1+D2+D3': {
        rec: 'Después de una dificultad, identifica qué quieres enseñar, selecciona una estrategia y ajusta las ayudas para retomar la práctica.',
        reto: 'En una nueva oportunidad, elige una estrategia sencilla y adapta un apoyo si es necesario.'
      },
      'D1+D2+D4': {
        rec: 'Para trasladar lo aprendido a otra situación, identifica la conducta que quieres favorecer, selecciona estrategias pertinentes y adapta su aplicación.',
        reto: 'Utiliza una herramienta conocida en otro momento y ajusta cómo la aplicas.'
      },
      'D1+D2': {
        rec: 'Identifica primero qué quieres enseñar y elige una estrategia adecuada. Después, observa si necesitas mantenerla o ajustar la ayuda.',
        reto: 'En otra oportunidad, selecciona una estrategia y revisa si necesitas adaptar cómo la utilizas.'
      },
      'D1+D3': {
        rec: 'Después de una dificultad, vuelve a observar qué necesita tu hijo y selecciona una herramienta conocida para retomar la práctica.',
        reto: 'Elige una estrategia sencilla y utilízala en una nueva oportunidad.'
      },
      'D1+D4': {
        rec: 'Para utilizar una estrategia en otro contexto, comienza por identificar qué conducta quieres favorecer y qué ayuda puede necesitar tu hijo.',
        reto: 'Selecciona una herramienta conocida y pruébala en otro momento de la rutina.'
      },
      'D2+D3': {
        rec: 'Si una estrategia no funcionó como esperabas, revisa la exigencia, las condiciones y las ayudas antes de retomarla.',
        reto: 'Recupera una rutina conocida y ajusta un apoyo cuando lo necesites.'
      },
      'D2+D4': {
        rec: 'En otros momentos pueden cambiar las condiciones. Mantén el propósito de aprendizaje, pero adapta las instrucciones o las ayudas.',
        reto: 'Aplica una estrategia conocida en otro contexto, ajustándola a la situación.'
      }
    };

    const activeKeys = [];
    if (d1) activeKeys.push('D1');
    if (d2) activeKeys.push('D2');
    if (d3) activeKeys.push('D3');
    if (d4) activeKeys.push('D4');
    e6Pattern = activeKeys.join('+');

    const row = submatrix6[e6Pattern] || submatrix6['D1+D2'];
    baseRecomendacion = row.rec;
    baseReto = row.reto;
  } else if (d1) {
    // E2 · Seleccionar
    escenario = 2;
    type = 'seleccionar';
    baseBien = 'Realizaste tu práctica y reconociste que elegir las estrategias apropiadas todavía te resulta difícil.';
    baseRecomendacion = 'Antes de actuar, identifica qué conducta quieres enseñar o favorecer. Después, selecciona una o dos herramientas que puedan ayudarte.';
    baseReto = 'En otra situación cotidiana, observa qué ocurre y elige una estrategia antes de intervenir.';
  } else if (d2) {
    // E3 · Mantener o ajustar
    escenario = 3;
    type = 'mantener_ajustar';
    baseBien = 'Realizaste tu práctica e identificaste que mantener o ajustar las estrategias fue difícil en esta oportunidad.';
    baseRecomendacion = 'Mantén una expectativa apropiada, pero observa si necesitas cambiar la instrucción, reducir el paso o proporcionar otra ayuda.';
    baseReto = 'Practica una rutina conocida y ajusta un apoyo cuando sea necesario.';
  } else if (d3) {
    // E4 · Retomar
    escenario = 4;
    type = 'retomar';
    baseBien = 'Realizaste tu práctica y reconociste que te cuesta retomar las estrategias después de una dificultad.';
    baseRecomendacion = 'Cuando una oportunidad no salga como esperabas, identifica qué puedes preparar o cambiar antes de volver a intentarlo.';
    baseReto = 'Recupera una estrategia aprendida en una nueva oportunidad, sin intentar compensar todo lo que ocurrió antes.';
  } else if (d4) {
    // E5 · Generalizar
    escenario = 5;
    type = 'generalizar';
    baseBien = 'Realizaste tu práctica e identificaste que utilizar las estrategias en otros momentos o contextos todavía te resulta difícil.';
    baseRecomendacion = 'Comienza por una situación parecida a otra en la que ya hayas practicado. Ofrece las ayudas necesarias y reconoce los intentos de tu hijo.';
    baseReto = 'Elige otro momento de tu rutina y utiliza una herramienta que ya conozcas.';
  } else {
    // E1 · Sin dificultades
    escenario = 1;
    type = 'sin_dificultades';
    baseBien = 'Realizaste tu última práctica de CRECER y no reportaste dificultades para seleccionar, mantener o ajustar las estrategias en esta oportunidad.';
    baseRecomendacion = 'Continúa aprovechando situaciones cotidianas para utilizar lo aprendido. Puedes cambiar las estrategias o las ayudas según lo que tu hijo necesite.';
    baseReto = 'Elige otro momento de tu rutina para practicar las estrategias que resulten útiles.';
  }

  // Reconocimiento acumulativo P4 (Sec. 13): A–J en orden fijo, TODAS las seleccionadas sin resumen genérico
  const p4ClauseList = [
    { code: 'A', text: 'Seguiste su iniciativa durante un momento de juego.' },
    { code: 'B', text: 'Reconociste una conducta adecuada con un elogio específico.' },
    { code: 'C', text: 'Diste una instrucción clara y concreta.' },
    { code: 'D', text: 'Preparaste el ambiente o anticipaste lo que iba a ocurrir.' },
    { code: 'E', text: 'Mostraste cómo realizar una conducta.' },
    { code: 'F', text: 'Propusiste un paso alcanzable.' },
    { code: 'G', text: 'Ajustaste o redujiste una ayuda durante la práctica.' },
    { code: 'H', text: 'Enseñaste una alternativa a la conducta problemática.' },
    { code: 'I', text: 'Reportaste que comunicaste y mantuviste un límite claro.' },
    { code: 'J', text: 'Reportaste que utilizaste una estrategia aprendida y la adaptaste o retomaste según la situación.' }
  ];

  const selectedClauses = p4ClauseList
    .filter(item => p4.includes(item.code))
    .map(item => item.text);

  const finalBien = selectedClauses.length > 0
    ? `${baseBien}\n${selectedClauses.join('\n')}`
    : baseBien;

  return {
    scenario: `E${escenario}`,
    e6Pattern,
    type,
    escenario,
    bien: finalBien,
    recomendacion: baseRecomendacion,
    reto: baseReto,
    status: 'Realizada'
  };
};

// Dispatcher de evaluación por habilidad
export const evaluatePractice = (skillId, answers) => {
  if (skillId === 'elogia') {
    return evaluateElogiaPractice(answers);
  }
  if (skillId === 'habla_claro') {
    return evaluateHablaClaroPractice(answers);
  }
  if (skillId === 'conecta') {
    return evaluateConectaPractice(answers);
  }
  if (skillId === 'motiva') {
    return evaluateMotivaPractice(answers);
  }
  if (skillId === 'da_ejemplo') {
    return evaluateDaEjemploPractice(answers);
  }
  if (skillId === 'practiquen_juntos') {
    return evaluatePractiquenJuntosPractice(answers);
  }
  if (skillId === 'anticipate') {
    return evaluateAnticipatePractice(answers);
  }
  if (skillId === 'pon_limites') {
    return evaluatePonLimitesPractice(answers);
  }
  if (skillId === 'ensena_que_hacer') {
    return evaluateEnsenaQueHacerPractice(answers);
  }
  if (skillId === 'se_constante') {
    return evaluateSeConstantePractice(answers);
  }
  return evaluateGenericPremierPractice(skillId, answers);
};

// --- Progreso de Aprendizaje en "Quiero aprender" ---

export const getLearningProgress = () => {
  return safeGetItem(LEARN_PROGRESS_KEY, {});
};

export const recordLearningStep = (skillId, stepKey, result, meta = null) => {
  if (typeof window === 'undefined') return;
  try {
    const current = getLearningProgress();
    const skillData = current[skillId] || { steps: {}, quizAttempts: {}, completed: false };
    skillData.steps = skillData.steps || {};
    skillData.steps[stepKey] = {
      result, // 'identificado' | 'revisado' | 'practicando'
      ...(meta && typeof meta === 'object' ? meta : {}),
      timestamp: new Date().toISOString()
    };
    current[skillId] = skillData;
    safeSetItem(LEARN_PROGRESS_KEY, current);
  } catch (error) {
    console.error('Error al registrar aprendizaje:', error);
  }
};

export const recordQuizAttempt = (skillId, questionKey, chosenOptionId, isCorrect) => {
  if (typeof window === 'undefined') return;
  try {
    const current = getLearningProgress();
    const skillData = current[skillId] || { steps: {}, quizAttempts: {}, completed: false };
    skillData.quizAttempts = skillData.quizAttempts || {};
    const prev = skillData.quizAttempts[questionKey];
    const attempts = (prev?.attempts || 0) + 1;
    skillData.quizAttempts[questionKey] = {
      firstChoice: prev?.firstChoice ?? chosenOptionId,
      firstChoiceCorrect: prev?.firstChoiceCorrect ?? Boolean(isCorrect),
      attempts,
      retries: Math.max(0, attempts - 1),
      finalChoice: chosenOptionId,
      completed: Boolean(prev?.completed || isCorrect),
      updatedAt: new Date().toISOString()
    };
    // Mantener también reflejo en steps para compatibilidad con resumen de pasos
    skillData.steps = skillData.steps || {};
    skillData.steps[questionKey] = {
      result: isCorrect ? 'identificado' : 'en_practica',
      firstChoice: skillData.quizAttempts[questionKey].firstChoice,
      attempts,
      finalChoice: chosenOptionId,
      timestamp: new Date().toISOString()
    };
    current[skillId] = skillData;
    safeSetItem(LEARN_PROGRESS_KEY, current);
  } catch (error) {
    console.error('Error al registrar intento de práctica:', error);
  }
};

// --- Observaciones ABC opcionales del módulo SOS (estrictamente aisladas de H1–H10) ---
// Regla clínica: SOS nunca modifica Mi Plan, Mi Progreso, prácticas ni la Graduación.

export const getSosObservations = () => {
  return safeGetItem(SOS_OBSERVATIONS_KEY, []);
};

export const saveSosObservation = (observation) => {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSosObservations();
    const newEntry = {
      id: observation?.id || 'sos_obs_' + Date.now(),
      createdAt: observation?.createdAt || new Date().toISOString(),
      sosId: observation?.sosId || null,
      sosTitle: observation?.sosTitle || '',
      before: observation?.before || '',
      during: observation?.during || '',
      duringList: Array.isArray(observation?.duringList) ? observation.duringList : [],
      after: observation?.after || '',
      afterList: Array.isArray(observation?.afterList) ? observation.afterList : [],
      injury: observation?.injury ?? null,
      hasPriorityMedicalWarning: Boolean(observation?.hasPriorityMedicalWarning),
      narrative: observation?.narrative || ''
    };
    const updated = [newEntry, ...existing];
    safeSetItem(SOS_OBSERVATIONS_KEY, updated);
    return updated;
  } catch (error) {
    console.error('Error al guardar observación SOS:', error);
    return getSosObservations();
  }
};

export const deleteSosObservation = (observationId) => {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSosObservations();
    const updated = existing.filter((item) => item.id !== observationId);
    safeSetItem(SOS_OBSERVATIONS_KEY, updated);
    return updated;
  } catch (error) {
    console.error('Error al eliminar observación SOS:', error);
    return getSosObservations();
  }
};
