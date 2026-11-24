// Gestión de persistencia local segura para "Mi Plan" y "Mi Progreso" de la app Crecer

const STORAGE_KEY = 'crecer_plan_habits';
const LOGS_STORAGE_KEY = 'crecer_practice_logs';
const LEARN_PROGRESS_KEY = 'crecer_learn_progress';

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

export const savePlanHabit = (habit) => {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getSavedPlanHabits();
    const alreadyExists = existing.some(h => h.id === habit.id || h.habitKey === habit.habitKey);
    
    let updated;
    if (alreadyExists) {
      updated = existing.map(h => (h.id === habit.id || h.habitKey === habit.habitKey) 
        ? { ...h, ...habit, updatedAt: new Date().toISOString() } 
        : h
      );
    } else {
      updated = [
        ...existing,
        {
          ...habit,
          addedAt: new Date().toISOString(),
          status: habit.status || 'Pendiente',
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

export const isHabitInPlan = (habitKey) => {
  const habits = getSavedPlanHabits();
  return habits.some(h => h.habitKey === habitKey || h.id === habitKey);
};

// --- Registro de Prácticas Realizadas (Logs) ---

export const getPracticeLogs = () => {
  return safeGetItem(LOGS_STORAGE_KEY, []);
};

export const savePracticeLog = (logEntry) => {
  if (typeof window === 'undefined') return [];
  try {
    const existing = getPracticeLogs();
    const newEntry = {
      id: 'log_' + Date.now(),
      createdAt: new Date().toISOString(),
      ...logEntry
    };
    const updated = [newEntry, ...existing];
    safeSetItem(LOGS_STORAGE_KEY, updated);

    // Si la práctica fue realizada, actualizar el estado en Mi Plan
    if (logEntry.pudoJugar === 'si') {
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
    }

    return updated;
  } catch (error) {
    console.error('Error al guardar registro de práctica:', error);
    return getPracticeLogs();
  }
};

// Matriz clínica de evaluación para Conecta y juega
export const evaluateConectaPractice = (answers) => {
  const { pudoJugar, dejoElegir, acompanoSinDirigir, participacion, dificultad } = answers;

  if (pudoJugar === 'hoy_no' || pudoJugar === 'no') {
    return {
      type: 'hoy_no',
      title: 'Hoy no pudiste realizar la actividad',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      bien: 'Reconociste que hoy no fue el momento oportuno.',
      recomendacion: 'Busca un espacio de 2 minutos donde puedas estar sin prisa.',
      reto: 'Reprogramar la práctica para cuando te sea más cómodo.',
      status: 'Reprogramada'
    };
  }

  // 1. Dejó elegir al niño y pudo acompañarlo sin dirigirlo. No reporta dificultades.
  if ((dejoElegir === 'si') && (acompanoSinDirigir === 'si') && (dificultad === 'nada' || dificultad === 'ninguna')) {
    return {
      type: 'perfect',
      bien: 'Dejaste que tu hijo eligiera cómo jugar y acompañaste su iniciativa.',
      recomendacion: 'Continúa observando, comentando, imitando y respondiendo a sus iniciativas cuando surjan oportunidades.',
      reto: 'Comparte otro momento de juego y practica estas formas de acompañarlo.',
      status: 'Realizada'
    };
  }

  // 2. Dejó elegir al niño, pero le costó no darle instrucciones.
  if (dejoElegir === 'si' && (acompanoSinDirigir === 'costo' || dificultad === 'no_instrucciones')) {
    return {
      type: 'costo_no_dirigir',
      bien: 'Permitiste que tu hijo eligiera cómo jugar.',
      recomendacion: 'Cuando quieras decirle qué hacer, observa unos segundos y comenta lo que está haciendo.',
      reto: 'Practica acompañarlo sin darle instrucciones durante dos minutos.',
      status: 'Realizada'
    };
  }

  // 3. Le costó dejar que el niño eligiera cómo jugar.
  if (dejoElegir === 'costo') {
    return {
      type: 'costo_dejar_elegir',
      bien: 'Encontraste un momento para compartir con tu hijo.',
      recomendacion: 'La próxima vez, deja que él escoja un juego seguro y espera a ver cómo decide empezar.',
      reto: 'Practica seguir su iniciativa sin proponerle qué hacer.',
      status: 'Realizada'
    };
  }

  // 4. Pudo acompañar el juego, pero le costó mantener la atención.
  if (dificultad === 'mantener_atencion') {
    return {
      type: 'costo_atencion',
      bien: 'Compartiste un momento de juego con tu hijo.',
      recomendacion: 'Busca un momento con pocas interrupciones y deja el celular a un lado.',
      reto: 'Intenta dedicar dos minutos de atención al juego.',
      status: 'Realizada'
    };
  }

  // 5. Le costó seguir la iniciativa del niño.
  if (dificultad === 'seguir_iniciativa') {
    return {
      type: 'costo_iniciativa',
      bien: 'Dedicaste un momento a jugar con tu hijo.',
      recomendacion: 'Antes de proponer una nueva actividad, observa qué quiere hacer y acompaña su idea.',
      reto: 'Deja que tu hijo decida cómo continúa el juego.',
      status: 'Realizada'
    };
  }

  // 6. Reportó dificultades tanto para dejar elegir como para no dirigir.
  if (dejoElegir !== 'si' && acompanoSinDirigir !== 'si') {
    return {
      type: 'dificultad_ambas',
      bien: 'Encontraste un momento para jugar con tu hijo.',
      recomendacion: 'Empieza por dejar que él elija el juego. Observa lo que hace antes de participar.',
      reto: 'Practica durante dos minutos siguiendo sus ideas.',
      status: 'Realizada'
    };
  }

  // Por defecto (completó con éxito con ligeros matices)
  return {
    type: 'general_positivo',
    bien: 'Dejaste que tu hijo llevara la iniciativa y dedicaste tiempo exclusivo a jugar.',
    recomendacion: 'Comenta lo que hace en lugar de hacer preguntas o darle órdenes.',
    reto: 'Practica dos minutos comentando lo que ves mientras él juega.',
    status: 'Realizada'
  };
};

// Matriz operativa de evaluación para Habilidad 2 · Elogia (7 escenarios según documento maestro)
export const evaluateElogiaPractice = (answers) => {
  const { pudoPracticar, actividad = 'jugar', p2a = 'si', p2b = 'si', oportunidadElogio = 'elogio', comoElogio = [], dificultad = 'nada' } = answers;

  // 1. Escenario 7: Respondió «Hoy no» a la primera pregunta
  if (pudoPracticar === 'hoy_no' || pudoPracticar === 'no') {
    return {
      type: 'hoy_no',
      title: 'Hoy no pudiste realizar tu práctica',
      message: 'Hoy no pudiste realizar tu práctica. Puedes elegir otro momento para intentarlo.',
      bien: 'Reconociste con honestidad que hoy no fue el momento oportuno.',
      recomendacion: 'Reprogramar práctica.',
      reto: 'Elige un momento oportuno para realizar tu práctica.',
      status: 'Reprogramada'
    };
  }

  // 2. Escenario 6C: No se presentó la oportunidad
  if (oportunidadElogio === 'no_oportunidad') {
    return {
      type: '6c_sin_oportunidad',
      bien: 'Realizaste la actividad.',
      recomendacion: 'En otra ocasión, observa si aparece una conducta positiva o un pequeño avance que puedas reconocer.',
      reto: 'Vuelve a intentarlo en una oportunidad natural.',
      status: 'Realizada'
    };
  }

  // 3. Escenario 6B: Oportunidad no aprovechada
  if (oportunidadElogio === 'no_elogio') {
    return {
      type: '6b_no_elogio',
      bien: 'Identificaste una oportunidad.',
      recomendacion: 'La próxima vez, intenta aprovechar ese momento para decirle claramente qué hizo bien.',
      reto: 'Observa una conducta pequeña y elógiala cuando ocurra.',
      status: 'Realizada'
    };
  }

  // 4. Escenario 2: Falta especificidad
  if (dificultad === 'especificidad') {
    return {
      type: '2_falta_especificidad',
      bien: 'Encontraste una oportunidad para reconocer algo positivo de tu hijo.',
      recomendacion: 'En lugar de decir solamente «¡Muy bien!», nombra lo que hizo: «Guardaste el carro en la caja».',
      reto: 'Cuando vuelva a hacerlo, dile exactamente qué conducta quieres reconocer.',
      status: 'Realizada'
    };
  }

  // 5. Escenario 3: Elogio tardío
  if (dificultad === 'inmediatez') {
    return {
      type: '3_elogio_tardio',
      bien: 'Identificaste una conducta positiva que querías reconocer.',
      recomendacion: 'Procura elogiar justo después de que ocurra, mientras la conducta todavía está clara.',
      reto: 'Observa una acción sencilla y elógiala en el momento.',
      status: 'Realizada'
    };
  }

  // 6. Escenario 4: Expresión positiva
  if (dificultad === 'entusiasmo') {
    return {
      type: '4_expresion_positiva',
      bien: 'Utilizaste palabras para reconocer una conducta de tu hijo.',
      recomendacion: 'Acompaña el elogio con voz cálida y una sonrisa o un gesto que le agrade.',
      reto: 'Practica reconocer una conducta con palabras claras y una expresión positiva natural.',
      status: 'Realizada'
    };
  }

  // 7. Escenario 6A: Reforzar procedimiento / repetición
  if (dificultad === 'oportunidades') {
    return {
      type: '6a_reforzar_procedimiento',
      bien: 'Estás aprendiendo a reconocer conductas positivas.',
      recomendacion: 'En tu próxima práctica, concéntrate primero en nombrar una conducta concreta y elogiarla enseguida.',
      reto: 'Busca una oportunidad sencilla para repetir el procedimiento.',
      status: 'Realizada'
    };
  }

  // Reto acumulativo según actividad si costó habilidad anterior
  const previousRetoByActivity = {
    jugar: 'Deja que tu hijo elija cómo jugar y acompáñalo sin dirigir. Cuando aparezca una conducta positiva, elógiala.',
    recoger: 'Dale oportunidad de guardar un juguete por sí mismo y reconoce inmediatamente su esfuerzo.',
    vestirse: 'Espera mientras intenta ponerse una prenda y elogia un pequeño avance.',
    dibujar: 'Deja que dibuje a su manera. Si aparece una conducta que quieras fortalecer, reconócela sin interrumpir su actividad.'
  };

  const hasPreviousDifficulty = (p2a === 'costo' || p2b === 'costo' || dificultad === 'habilidad_anterior');

  // 8 y 9. Escenario 1: Aplicación adecuada reportada
  const comoArr = Array.isArray(comoElogio) ? comoElogio : [comoElogio];
  const tieneEspecifico = comoArr.includes('especifico');
  const tieneInmediato = comoArr.includes('inmediato');
  const tieneAfecto = comoArr.includes('tono_calido') || comoArr.includes('sonrisa_gesto');

  if ((dificultad === 'nada' || dificultad === 'habilidad_anterior') && tieneEspecifico && tieneInmediato && tieneAfecto) {
    return {
      type: '1_aplicacion_adecuada',
      bien: 'Reconociste una conducta concreta de tu hijo y la elogiaste en el momento.',
      recomendacion: 'Continúa utilizando palabras claras y una expresión positiva para reconocer sus avances.',
      reto: hasPreviousDifficulty ? (previousRetoByActivity[actividad] || 'Vuelve a elogiar esa conducta cuando aparezca otra oportunidad.') : 'Vuelve a elogiar esa conducta cuando aparezca otra oportunidad.',
      status: 'Realizada'
    };
  }

  // 10. Consejo básico (Escenario 6A)
  return {
    type: '6a_consejo_basico',
    bien: 'Estás aprendiendo a reconocer conductas positivas.',
    recomendacion: 'En tu próxima práctica, concéntrate primero en nombrar una conducta concreta y elogiarla enseguida.',
    reto: hasPreviousDifficulty ? (previousRetoByActivity[actividad] || 'Busca una oportunidad sencilla para repetir el procedimiento.') : 'Busca una oportunidad sencilla para repetir el procedimiento.',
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
      type: '7_hoy_no',
      scenarioId: 7,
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

// Matriz clínica de evaluación para Habilidad Motiva (7 escenarios clínicos según documento maestro)
export const evaluateMotivaPractice = (answers) => {
  const pudo = answers.pudoPracticar || answers.pudoProponerPaso || answers.pudoJugar || answers.p1_pudo;

  // Prioridad 1: P1 = Hoy no -> Escenario 7
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      type: 'hoy_no',
      scenarioId: 7,
      scenario_id: 7,
      title: 'Hoy no',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      bien: '',
      recomendacion: '',
      reto: '',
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

  // Dificultades:
  // D1 · Dificultad elegir paso: P2 in ['a_veces', 'me_costo'] OR P5 === 'elegir_paso'
  const d1 = p2 === 'a_veces' || p2 === 'me_costo' || p5 === 'elegir_paso';
  // D2 · Dificultad reconocer avances: (P3 in ['a_veces', 'me_costo'] && P3 !== 'no_hubo_avance') OR P5 === 'reconocer_avance'
  const d2 = p3 === 'a_veces' || p3 === 'me_costo' || p5 === 'reconocer_avance';
  // D3 · Dificultad ofrecer ayuda: P5 === 'dar_ayuda'
  const d3 = p5 === 'dar_ayuda';
  // D4 · Dificultad no exigir demasiado: P5 === 'no_exigir'
  const d4 = p5 === 'no_exigir';

  const diffCount = (d1 ? 1 : 0) + (d2 ? 1 : 0) + (d3 ? 1 : 0) + (d4 ? 1 : 0);

  let scenarioId = 1;
  let baseBien = '';
  let recomendacion = '';
  let reto = '';

  // Selección por prioridad absoluta
  if (diffCount >= 2) {
    // Prioridad 2: Dos o más dificultades diferentes -> Escenario 6
    scenarioId = 6;
    baseBien = 'Identificaste qué aspectos necesitas mejorar para acompañar el aprendizaje de tu hijo.';
    recomendacion = 'Elige una tarea sencilla, muéstrale cómo empezar y reconoce enseguida el pequeño paso que consiga.';
    reto = 'Durante dos minutos, ayúdalo a practicar un solo paso y reconoce lo que logre.';
  } else if (d1) {
    // Prioridad 3: D1 = true -> Escenario 2
    scenarioId = 2;
    baseBien = 'Buscaste una oportunidad para enseñarle una conducta.';
    recomendacion = 'Divide la actividad en acciones más pequeñas y elige una que tu hijo ya pueda intentar.';
    reto = 'Practica durante dos minutos un solo paso sencillo.';
  } else if (d2) {
    // Prioridad 4: D2 = true -> Escenario 3
    scenarioId = 3;
    baseBien = 'Le ofreciste una tarea que podía empezar a realizar.';
    recomendacion = 'Cuando logre el paso, describe enseguida lo que consiguió.';
    reto = 'Reconoce un pequeño logro sin esperar que termine toda la tarea.';
  } else if (d3) {
    // Prioridad 5: D3 = true -> Escenario 4
    scenarioId = 4;
    baseBien = 'Estuviste disponible para acompañar su aprendizaje.';
    recomendacion = 'Muestra el primer movimiento y deja que tu hijo intente la parte que puede hacer.';
    reto = 'Ayúdalo a iniciar y espera unos segundos para que participe.';
  } else if (d4) {
    // Prioridad 6: D4 = true -> Escenario 5
    scenarioId = 5;
    baseBien = 'Identificaste una situación para practicar una habilidad.';
    recomendacion = 'Reduce la cantidad o dificultad de la tarea hasta que pueda lograr un primer paso.';
    reto = 'Enséñale un paso sencillo sin pedir toda la actividad.';
  } else {
    // Prioridad 7: Ninguno anterior -> Escenario 1 (o 1A si P3 === 'no_hubo_avance')
    scenarioId = 1;
    if (p3 === 'no_hubo_avance') {
      baseBien = 'Elegiste un paso para practicar con tu hijo y le ofreciste una oportunidad para intentarlo.';
      recomendacion = 'Si todavía no consigue el paso, hazlo más sencillo o ajusta la ayuda. Reconoce sus avances cuando ocurran.';
      reto = 'Vuelve a practicar un paso sencillo, ayudándolo a comenzar si lo necesita.';
    } else {
      baseBien = 'Comenzaste con un paso que tu hijo podía realizar y reconociste su avance.';
      recomendacion = 'Sigue practicando ese paso y aumenta la dificultad solo cuando le resulte más fácil.';
      reto = 'En otra ocasión, invítalo a intentar un pequeño paso más.';
    }
  }

  // Complemento P4: solo para escenarios 1–6
  // Orden fijo:
  // 1. preparar_necesario -> 'preparaste lo necesario antes de comenzar'
  // 2. instruccion_clara -> 'diste una instrucción clara y concreta'
  // 3. mostre_ayude -> 'le mostraste cómo hacerlo o lo ayudaste a comenzar'
  // 4. oportunidad_intentar -> 'le diste la oportunidad de intentarlo'
  // 5. reconoci_avances -> 'reconociste los avances que consiguió'
  // 6. segui_iniciativa -> 'seguiste su iniciativa durante el juego'
  const actionClauses = [];
  if (p4.includes('preparar_necesario')) actionClauses.push('preparaste lo necesario antes de comenzar');
  if (p4.includes('instruccion_clara')) actionClauses.push('diste una instrucción clara y concreta');
  if (p4.includes('mostre_ayude')) actionClauses.push('le mostraste cómo hacerlo o lo ayudaste a comenzar');
  if (p4.includes('oportunidad_intentar')) actionClauses.push('le diste la oportunidad de intentarlo');
  if (p4.includes('reconoci_avances') && p3 !== 'no_hubo_avance') actionClauses.push('reconociste los avances que consiguió');
  if (p4.includes('segui_iniciativa')) actionClauses.push('seguiste su iniciativa durante el juego');

  let complementoP4 = '';
  if (actionClauses.length >= 4) {
    complementoP4 = ' También pusiste en práctica varias de las estrategias que has aprendido.';
  } else if (actionClauses.length === 1) {
    complementoP4 = ` También ${actionClauses[0]}.`;
  } else if (actionClauses.length === 2) {
    complementoP4 = ` También ${actionClauses[0]} y ${actionClauses[1]}.`;
  } else if (actionClauses.length === 3) {
    complementoP4 = ` También ${actionClauses[0]}, ${actionClauses[1]} y ${actionClauses[2]}.`;
  }

  const bienFinal = `${baseBien}${complementoP4}`;

  return {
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
      type: 'hoy_no',
      escenario: 7,
      id_fb: 'H5_FB_07',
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

  let bienFinal = baseBien;
  const countP4 = selectedClauses.length;

  if (countP4 === 1) {
    bienFinal = `${baseBien} ${selectedClauses[0]}`;
  } else if (countP4 >= 2 && countP4 <= 3) {
    bienFinal = `${baseBien} ${selectedClauses.join(' ')}`;
  } else if (countP4 >= 4) {
    bienFinal = `${baseBien} También utilizaste varias herramientas que has aprendido en CRECER.`;
  }

  return {
    type,
    escenario,
    id_fb,
    bien: bienFinal,
    recomendacion: baseRecomendacion,
    reto: baseReto,
    status: 'Realizada'
  };
};

export const evaluatePractiquenJuntosPractice = (answers) => {
  const pudo = answers.p1_pudo || answers.pudoPracticar || answers.pudoJugar;
  const p2 = answers.p2_mostro_como || answers.mostroComo;
  const p3 = answers.p3_dio_tiempo || answers.dioTiempoIntentar;
  const p4 = Array.isArray(answers.p4_acciones) 
    ? answers.p4_acciones 
    : (Array.isArray(answers.accionesPractiquenJuntos) ? answers.accionesPractiquenJuntos : []);
  const p5 = answers.p5_dificultad || answers.dificultadPractiquenJuntos || answers.dificultad;

  // Prioridad 1: P1 = Hoy no -> Escenario 7
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      type: 'hoy_no',
      escenario: 7,
      title: 'Hoy no fue posible realizar la práctica',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      bien: '',
      recomendacion: '',
      reto: '',
      status: 'Reprogramada'
    };
  }

  // Definición exacta de dificultades según sección 13 y 17.2:
  // MOSTRAR = P2 in ['a_veces', 'me_costo'] OR P5 === 'mostrar_como'
  // INTENTAR = P3 in ['a_veces', 'me_costo'] OR P5 === 'dejar_intentar'
  // AJUSTAR = P5 === 'ajustar_ayuda'
  // RETIRAR = P5 === 'reducir_ayuda'
  // P2 'no_necesito_demostracion' es neutral, no cuenta como dificultad.
  // Un mismo mecanismo reportado en dos preguntas cuenta una sola vez.
  const diffMostrar = (p2 === 'a_veces' || p2 === 'me_costo') || p5 === 'mostrar_como';
  const diffIntentar = (p3 === 'a_veces' || p3 === 'me_costo') || p5 === 'dejar_intentar';
  const diffAjustar = p5 === 'ajustar_ayuda';
  const diffRetirar = p5 === 'reducir_ayuda';

  const diffCount = (diffMostrar ? 1 : 0) + (diffIntentar ? 1 : 0) + (diffAjustar ? 1 : 0) + (diffRetirar ? 1 : 0);

  let type = '';
  let escenario = 1;
  let baseBien = '';
  let baseRecomendacion = '';
  let baseReto = '';

  // Prioridad 2: Dos o más dificultades distintas -> Escenario 6
  if (diffCount >= 2) {
    type = 'varias_dificultades';
    escenario = 6;
    baseBien = 'Reconociste aspectos que puedes ajustar para acompañar mejor la práctica.';
    baseRecomendacion = 'Elige una acción sencilla, muestra un movimiento solo si hace falta y deja que tu hijo intente con la ayuda necesaria.';
    baseReto = 'Durante dos minutos, deja que intente una acción y ayúdalo solo en lo que necesite.';
  }
  // Prioridad 3: MOSTRAR activo -> Escenario 2
  else if (diffMostrar) {
    type = 'dificultad_mostrar';
    escenario = 2;
    baseBien = 'Buscaste una oportunidad para acompañar el aprendizaje de tu hijo.';
    baseRecomendacion = 'Si no sabe cómo empezar, muéstrale un movimiento breve y luego dale el turno para intentarlo.';
    baseReto = 'En la próxima práctica, demuestra solo el primer movimiento y permite que tu hijo lo pruebe.';
  }
  // Prioridad 4: INTENTAR activo -> Escenario 3
  else if (diffIntentar) {
    type = 'dificultad_intentar';
    escenario = 3;
    baseBien = 'Estuviste presente para acompañar a tu hijo.';
    baseRecomendacion = 'Después de una instrucción o demostración, espera y permite que haga su propio intento antes de intervenir.';
    baseReto = 'En la próxima oportunidad, espera unos segundos antes de ayudar.';
  }
  // Prioridad 5: AJUSTAR activo -> Escenario 4
  else if (diffAjustar) {
    type = 'dificultad_ajustar';
    escenario = 4;
    baseBien = 'Identificaste una actividad en la que tu hijo podía participar.';
    baseRecomendacion = 'Observa qué parte puede hacer y ayúdalo solo en el movimiento que todavía le cuesta.';
    baseReto = 'Ayúdalo en una sola parte y deja que complete por sí mismo lo demás.';
  }
  // Prioridad 6: RETIRAR activo -> Escenario 5
  else if (diffRetirar) {
    type = 'dificultad_retirar';
    escenario = 5;
    baseBien = 'Ofreciste acompañamiento durante la práctica.';
    baseRecomendacion = 'Cuando pueda repetir un movimiento con facilidad, prueba retirar una pista o reducir un apoyo; si vuelve a necesitarlo, ofrécelo.';
    baseReto = 'En la próxima práctica, reduce una sola ayuda que parezca innecesaria.';
  }
  // Prioridad 7: Ninguno activo -> Escenario 1
  else {
    type = 'sin_dificultades';
    escenario = 1;
    baseBien = 'Le diste a tu hijo oportunidad de practicar y lo acompañaste respetando su participación.';
    baseRecomendacion = 'Sigue observando qué puede intentar por sí mismo y ayúdalo solo cuando lo necesite.';
    baseReto = 'En otra oportunidad, espera un poco antes de ofrecer una ayuda que ya no necesite.';
  }

  // Complemento P4 (Sección 17.4):
  // Cero marcas: no agregar complemento
  // 1-3 marcas: orden canónico de cláusulas literales
  // 4-8 marcas: frase general «También pusiste en práctica varias de las estrategias que has aprendido.»
  const actionClauses = {
    preparar_necesario: 'preparaste lo necesario',
    instruccion_clara: 'diste una instrucción clara',
    mostre_como: 'mostraste cómo hacerlo',
    tiempo_intentar: 'le diste tiempo para intentar',
    ajuste_ayuda: 'ajustaste tu ayuda',
    reduje_ayuda: 'redujiste una ayuda cuando pudo avanzar',
    reconoci_esfuerzo: 'reconociste su esfuerzo o avance',
    segui_iniciativa: 'seguiste su iniciativa durante el juego'
  };

  const canonicalOrder = [
    'preparar_necesario',
    'instruccion_clara',
    'mostre_como',
    'tiempo_intentar',
    'ajuste_ayuda',
    'reduje_ayuda',
    'reconoci_esfuerzo',
    'segui_iniciativa'
  ];

  const selectedActions = canonicalOrder.filter(key => {
    if (key === 'mostre_como' && p2 === 'no_necesito_demostracion') return false;
    return p4.includes(key);
  });

  let enrichment = '';
  if (selectedActions.length === 1) {
    enrichment = ` También ${actionClauses[selectedActions[0]]}.`;
  } else if (selectedActions.length === 2) {
    enrichment = ` También ${actionClauses[selectedActions[0]]} y ${actionClauses[selectedActions[1]]}.`;
  } else if (selectedActions.length === 3) {
    enrichment = ` También ${actionClauses[selectedActions[0]]}, ${actionClauses[selectedActions[1]]} y ${actionClauses[selectedActions[2]]}.`;
  } else if (selectedActions.length >= 4) {
    enrichment = ' También pusiste en práctica varias de las estrategias que has aprendido.';
  }

  const finalBien = baseBien + enrichment;

  return {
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
      type: 'hoy_no',
      scenarioId: 7,
      scenario_id: 7,
      title: 'Hoy no',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.',
      bien: '',
      recomendacion: '',
      reto: '',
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

  let complementoP4 = '';
  if (actionClauses.length >= 4) {
    complementoP4 = ' También pusiste en práctica varias de las estrategias que has aprendido.';
  } else if (actionClauses.length === 1) {
    complementoP4 = ` También ${actionClauses[0]}.`;
  } else if (actionClauses.length === 2) {
    complementoP4 = ` También ${actionClauses[0]} y ${actionClauses[1]}.`;
  } else if (actionClauses.length === 3) {
    complementoP4 = ` También ${actionClauses[0]}, ${actionClauses[1]} y ${actionClauses[2]}.`;
  }

  const bienFinal = `${baseBien}${complementoP4}`;

  return {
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


export const evaluatePonLimitesPractice = (answers) => {
  const pudo = answers.p1_pudo || answers.pudoPracticar || answers.pudoJugar;
  const p2 = answers.p2_limite_claro || answers.limiteClaro;
  const p3 = answers.p3_mantuvo_sin_ceder || answers.mantuvoSinCeder;
  const p4 = Array.isArray(answers.p4_acciones) 
    ? answers.p4_acciones 
    : (Array.isArray(answers.accionesPonLimites) ? answers.accionesPonLimites : []);
  const p5 = answers.p5_dificultad || answers.dificultad;

  // Prioridad 1: P1 = «Hoy no» -> Escenario 7
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      type: 'hoy_no',
      escenario: 7,
      title: 'Hoy no fue posible realizar la práctica',
      message: 'Reconociste que hoy no pudiste realizar la práctica prevista.',
      bien: 'Reconociste que hoy no pudiste realizar la práctica prevista.',
      recomendacion: 'Puedes reprogramar sin penalización. No necesitas provocar un conflicto para practicar límites: espera una situación cotidiana apropiada.',
      reto: 'Elige otra oportunidad y prepara una frase corta sobre qué conducta esperas y qué alternativa puedes ofrecer.',
      status: 'Reprogramada'
    };
  }

  // Grupos independientes (Sección 13):
  // CALMA: P5 = «Mantener mi calma»
  // CLARIDAD: P2 = «A veces» o «Me costó», O P5 = «Expresar un límite claro»
  // SOSTENER: P3 = «A veces» o «Me costó», O P5 = «Sostenerlo ante la protesta» (P3 «No hubo protesta» es neutral)
  // SEGURIDAD_ALTERNATIVA: P5 = «Detener una conducta insegura y enseñar una alternativa»
  const diffCalma = p5 === 'calma' || p5 === 'mantener_calma';
  const diffClaridad = (p2 === 'a_veces' || p2 === 'me_costo') || (p5 === 'claridad' || p5 === 'expresar_limite');
  const diffSostener = (p3 === 'a_veces' || p3 === 'me_costo') || (p5 === 'sostener' || p5 === 'sostener_protesta');
  const diffSeguridad = p5 === 'seguridad_alternativa' || p5 === 'detener_insegura';

  const diffCount = (diffCalma ? 1 : 0) + (diffClaridad ? 1 : 0) + (diffSostener ? 1 : 0) + (diffSeguridad ? 1 : 0);

  let type = '';
  let escenario = 1;
  let baseBien = '';
  let baseRecomendacion = '';
  let baseReto = '';

  // Prioridad 2: Dos o más grupos activos -> Escenario 6
  if (diffCount >= 2) {
    type = 'varias_dificultades';
    escenario = 6;
    baseBien = 'Intentaste establecer límites en una situación que exigía varias acciones a la vez.';
    baseRecomendacion = 'No necesitas hacerlo todo de inmediato. Prioriza seguridad, después usa una regla clara y una alternativa sencilla. Solicita apoyo si necesitas recuperar la calma.';
    baseReto = 'En tu próxima práctica, elige un solo límite y concéntrate en decirlo con claridad y sostenerlo con respeto.';
  }
  // Prioridad 3: CALMA activo -> Escenario 2
  else if (diffCalma) {
    type = 'mantener_calma';
    escenario = 2;
    baseBien = 'Intentaste establecer un límite y reconocer lo que ocurría, aunque mantener tu calma fue difícil.';
    baseRecomendacion = 'Antes de responder, reduce tu tono y usa una frase corta. No necesitas discutir ni lograr que deje de llorar para sostener la regla.';
    baseReto = 'En la próxima oportunidad, practica una frase de límite con voz tranquila antes de añadir más explicaciones.';
  }
  // Prioridad 4: CLARIDAD activo -> Escenario 3
  else if (diffClaridad) {
    type = 'limite_concreto';
    escenario = 3;
    baseBien = 'Identificaste que era necesario orientar la conducta de tu hijo.';
    baseRecomendacion = 'Sustituye expresiones vagas como «pórtate bien» por una acción observable: «Los carros van al suelo; no se lanzan».';
    baseReto = 'En otra oportunidad, comunica un solo límite claro y añade qué puede hacer en su lugar.';
  }
  // Prioridad 5: SOSTENER activo -> Escenario 4
  else if (diffSostener) {
    type = 'sostener_protesta';
    escenario = 4;
    baseBien = 'Buscaste responder a una situación que exigía sostener un acuerdo.';
    baseRecomendacion = 'Cuando el límite es apropiado, no lo cambies solo para detener la protesta. Puedes reconocer su enojo y cumplir lo anunciado con calma.';
    baseReto = 'En el siguiente cambio de actividad, mantén una regla breve y ofrécele una elección que no cambie el límite.';
  }
  // Prioridad 6: SEGURIDAD_ALTERNATIVA activo -> Escenario 5
  else if (diffSeguridad) {
    type = 'seguridad_alternativa';
    escenario = 5;
    baseBien = 'Intentaste intervenir ante una conducta difícil y cuidar la situación.';
    baseRecomendacion = 'Si algo puede lastimar, detén primero la conducta u objeto inseguro. Cuando tu hijo pueda escuchar, enséñale una manera breve de pedir ayuda, esperar o expresar su enojo.';
    baseReto = 'Ante una situación segura para practicar, modela una alternativa simple y reconoce el primer intento.';
  }
  // Prioridad 7: Sin grupos activos -> Escenario 1
  else {
    type = 'sin_dificultades';
    escenario = 1;
    baseBien = 'Comunicando el límite con claridad, buscaste mantener una regla apropiada y respetuosa.';
    baseRecomendacion = 'Continúa observando qué necesita tu hijo: a veces bastará una instrucción breve, y otras veces necesitará acompañamiento o ayuda.';
    baseReto = 'En otra oportunidad, reconoce de inmediato un intento concreto de respetar el límite.';
  }

  // Complemento P4 (Sección 14):
  const p4ClauseMap = {
    A: 'Seguiste su iniciativa durante un momento de juego',
    segui_iniciativa: 'Seguiste su iniciativa durante un momento de juego',
    B: 'Reconociste un intento adecuado con un elogio específico',
    reconoci_intento: 'Reconociste un intento adecuado con un elogio específico',
    C: 'Diste una instrucción clara y concreta',
    instruccion_clara: 'Diste una instrucción clara y concreta',
    D: 'Preparaste el ambiente o anticipaste lo que iba a ocurrir',
    prepare_ambiente: 'Preparaste el ambiente o anticipaste lo que iba a ocurrir',
    E: 'Propusiste un paso alcanzable',
    propuse_paso: 'Propusiste un paso alcanzable',
    F: 'Mostraste cómo hacerlo o ajustaste tu ayuda',
    mostre_ayude: 'Mostraste cómo hacerlo o ajustaste tu ayuda',
    G: 'Reconociste y acompañaste su emoción',
    reconoci_emocion: 'Reconociste y acompañaste su emoción',
    H: 'Comunicaste y mantuviste un límite claro',
    comunique_limite: 'Comunicaste y mantuviste un límite claro',
    I: 'Detuviste una conducta insegura y enseñaste una alternativa',
    detuve_insegura: 'Detuviste una conducta insegura y enseñaste una alternativa'
  };

  const canonicalP4Order = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  const aliasesMap = {
    segui_iniciativa: 'A',
    reconoci_intento: 'B',
    instruccion_clara: 'C',
    prepare_ambiente: 'D',
    propuse_paso: 'E',
    mostre_ayude: 'F',
    reconoci_emocion: 'G',
    comunique_limite: 'H',
    detuve_insegura: 'I'
  };

  const markedCodes = canonicalP4Order.filter(code => {
    return p4.includes(code) || Object.entries(aliasesMap).some(([alias, c]) => c === code && p4.includes(alias));
  });

  let enrichment = '';
  if (markedCodes.length === 1) {
    enrichment = ` ${p4ClauseMap[markedCodes[0]]}.`;
  } else if (markedCodes.length === 2 || markedCodes.length === 3) {
    const joinedClauses = markedCodes.map(code => p4ClauseMap[code]).join('; ');
    enrichment = ` También pusiste en práctica otras estrategias: ${joinedClauses}.`;
  } else if (markedCodes.length >= 4) {
    enrichment = ' También pusiste en práctica varias de las estrategias que has aprendido.';
  }

  const finalBien = baseBien + enrichment;

  return {
    type,
    escenario,
    bien: finalBien,
    recomendacion: baseRecomendacion,
    reto: baseReto,
    status: 'Realizada'
  };
};

export const evaluateEnsenaQueHacerPractice = (answers) => {
  const pudo = answers.pudoPracticar || answers.pudoJugar;
  const sustituyoNo = answers.sustituyoNo || 'si';
  const nombroCuerpo = answers.nombroCuerpo || 'si';
  const canalSeguro = answers.canalSeguro || 'si';
  const elogioCambio = answers.elogioCambio || 'si';
  const dificultad = answers.dificultad || 'ninguna';

  // Escenario 1: Respondió «Hoy no» a la primera pregunta
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      type: 'hoy_no',
      title: 'Hoy no fue el momento de la práctica',
      message: 'Hoy no pudiste realizar la actividad. Puedes intentarlo en cualquier momento del día.',
      bien: 'Reconociste que hoy no tuviste la oportunidad de cambiar una orden por una acción positiva.',
      recomendacion: 'Esta habilidad no requiere tiempo extra; solo cambiar la frase en el momento en que ibas a decir "¡No!".',
      reto: 'Elige una sola orden negativa típica (como "no corras") y cámbiala por "camina despacio".',
      status: 'Reprogramada'
    };
  }

  // Detectar dificultades reportadas
  const diffBombardeo = sustituyoNo === 'solo_prohibi' || dificultad === 'bombardeo_no';
  const diffDiscursos = nombroCuerpo === 'orden_abstracta' || dificultad === 'discursos_largos';
  const diffCanal = canalSeguro === 'sin_alternativa' || dificultad === 'prohibir_sin_canal';
  const diffAsumir = dificultad === 'asumir_sabe';

  const diffCount = (diffBombardeo ? 1 : 0) + (diffDiscursos ? 1 : 0) + (diffCanal ? 1 : 0) + (diffAsumir ? 1 : 0);

  // Escenario 2: Múltiples dificultades
  if (diffCount > 1) {
    return {
      type: 'varias_dificultades',
      bien: 'Tomaste consciencia de cuántas veces al día usamos el "No" en automático.',
      recomendacion: 'Empieza por una sola acción del cuerpo: cada vez que quieras decir "no toques", di "las manos en los bolsillos".',
      reto: 'Practica una sola frase positiva de acción en la tarde de hoy.',
      status: 'Realizada'
    };
  }

  // Escenario 3: Le costó dejar de usar el "No" en automático
  if (diffBombardeo) {
    return {
      type: 'costo_bombardeo',
      bien: 'Notaste la inercia de usar órdenes prohibitivas en momentos de prisa.',
      recomendacion: 'El cerebro infantil procesa con lentitud las negaciones. En vez de decir lo que debe frenar, di directamente la acción que esperas ver.',
      reto: 'Reemplaza "¡No grites!" por "Háblame en un susurro como si fuera un secreto".',
      status: 'Realizada'
    };
  }

  // Escenario 4: Usó discursos abstractos (ej. "pórtate bien")
  if (diffDiscursos) {
    return {
      type: 'costo_discursos',
      bien: 'Tuviste la intención de corregir y guiar a tu hijo.',
      recomendacion: 'Frases como "sé educado" o "compórtate" no le dan instrucciones claras a sus músculos. Nombra las manos, los pies o el volumen de la voz.',
      reto: 'Usa una indicación motriz exacta: “Pies que caminan despacio” o “Manos que tocan con suavidad”.',
      status: 'Realizada'
    };
  }

  // Escenario 5: Prohibió sin ofrecer canal seguro
  if (diffCanal) {
    return {
      type: 'costo_canal',
      bien: 'Detuviste a tiempo una conducta desordenada o peligrosa.',
      recomendacion: 'La energía del niño necesita salir. Si no permites que lance bloques, dale una pelota blanda para encestar en un canasto.',
      reto: 'Ofrece una salida física segura: “Aquí no se salta, pero en este cojín del suelo sí”.',
      status: 'Realizada'
    };
  }

  // Escenario 6: Asumió que el niño ya sabía qué hacer
  if (diffAsumir) {
    return {
      type: 'costo_asumir',
      bien: 'Esperabas que tu hijo pudiera autorregularse por sí mismo.',
      recomendacion: 'A los 3 a 6 años, los niños no siempre deducen la alternativa correcta cuando se les dice que paren. Modela y muestra la acción exacta.',
      reto: 'Muestra tú con tu propio cuerpo cómo caminar despacio o hablar en voz baja.',
      status: 'Realizada'
    };
  }

  // Escenario 7: Práctica excelente
  return {
    type: 'perfect',
    bien: 'Transformaste la orden negativa en una acción motora positiva y concreta.',
    recomendacion: 'Tu hijo colaborará con mucha más rapidez cuando sus oídos escuchen el movimiento exacto que debe realizar.',
    reto: 'Enseña hoy otra conducta alternativa en un momento de juego o salida a la calle.',
    status: 'Realizada'
  };
};

export const evaluateSeConstantePractice = (answers) => {
  const pudo = answers.pudoPracticar || answers.pudoJugar;
  const mismoMensaje = answers.mismoMensaje || 'si';
  const anticipoCansancio = answers.anticipoCansancio || 'si';
  const afectoFirmeza = answers.afectoFirmeza || 'si';
  const dificultad = answers.dificultad || 'ninguna';

  // Escenario 1: Respondió «Hoy no» a la primera pregunta
  if (pudo === 'hoy_no' || pudo === 'no') {
    return {
      type: 'hoy_no',
      title: 'Hoy no fue necesario sostener una regla clave',
      message: 'Hoy no pudiste realizar la actividad. No hace falta crear situaciones forzadas.',
      bien: 'Reconociste que el día fluyó sin contratiempos en las rutinas.',
      recomendacion: 'La constancia se construye en las rutinas de siempre: dormir, ordenar, comida y pantallas.',
      reto: 'Elige una sola regla de oro para sostenerla idéntica hoy y mañana.',
      status: 'Reprogramada'
    };
  }

  // Detectar dificultades reportadas
  const diffHumor = dificultad === 'reglas_humor';
  const diffCeder = anticipoCansancio === 'cedi_cansancio' || dificultad === 'ceder_agotamiento' || mismoMensaje === 'cambie_opinion';
  const diffAmenazas = dificultad === 'amenazas_sin_cumplir';
  const diffCulpa = dificultad === 'culpa_regla';

  const diffCount = (diffHumor ? 1 : 0) + (diffCeder ? 1 : 0) + (diffAmenazas ? 1 : 0) + (diffCulpa ? 1 : 0);

  // Escenario 2: Múltiples dificultades
  if (diffCount > 1) {
    return {
      type: 'varias_dificultades',
      bien: 'Identificaste los momentos en que la fatiga o el cambio de humor debilitan la constancia.',
      recomendacion: 'Es mejor tener 2 reglas que se cumplen el 100% de las veces que 10 reglas que se rompen con frecuencia.',
      reto: 'Reduce tus reglas a una sola no negociable hoy y manténla con firmeza y calma.',
      status: 'Realizada'
    };
  }

  // Escenario 3: Reglas dependientes del humor o nivel de cansancio del adulto
  if (diffHumor) {
    return {
      type: 'costo_humor',
      bien: 'Notaste cómo influye tu nivel de paciencia en las normas familiares.',
      recomendacion: 'Para un niño, que una regla cambie según el humor del adulto genera confusión e inseguridad. La regla debe ser predecible siempre.',
      reto: 'Mantén la misma respuesta acordada sin importar si estás relajado o con prisa.',
      status: 'Realizada'
    };
  }

  // Escenario 4: Ceder por agotamiento ante la insistencia
  if (diffCeder) {
    return {
      type: 'costo_ceder',
      bien: 'Reconociste que el cansancio al final del día pone a prueba la paciencia.',
      recomendacion: 'Si un "No" se convierte en "Sí" después de 5 minutos de quejas, el niño aprende a quejarse 6 minutos la próxima vez. Respira y mantén la calma.',
      reto: 'Anticipa tu cansancio nocturno y sostén la regla acordada sin vacilar.',
      status: 'Realizada'
    };
  }

  // Escenario 5: Amenazas sin cumplir o consecuencias vacías
  if (diffAmenazas) {
    return {
      type: 'costo_amenazas',
      bien: 'Observaste la tentación de advertir consecuencias sin llevarlas a cabo.',
      recomendacion: 'Cumplir lo que dices con serenidad genera confianza y seguridad en tu hijo. Di solo lo que estés dispuesto a sostener con amor.',
      reto: 'Promete o advierte únicamente lo que cumplirás hoy con total certeza.',
      status: 'Realizada'
    };
  }

  // Escenario 6: Culpa por mantener la regla firme
  if (diffCulpa) {
    return {
      type: 'costo_culpa',
      bien: 'Tu preocupación refleja tu gran amor y sensibilidad hacia tu hijo.',
      recomendacion: 'La constancia no es rigidez ni frialdad: es la baranda protectora que le da seguridad a tu hijo para crecer sin ansiedad.',
      reto: 'Acompaña la firmeza de tu regla con un abrazo cálido y palabras de cariño.',
      status: 'Realizada'
    };
  }

  // Escenario 7: Práctica excelente
  return {
    type: 'perfect',
    bien: 'Mantuviste el mismo mensaje con firmeza serena y afecto, sin ceder ante la fatiga.',
    recomendacion: 'La predictibilidad es el regalo más grande para el desarrollo emocional de tu hijo. Tu coherencia le da paz.',
    reto: 'Celebra con un abrazo el logro de mantener la rutina de hoy con constancia.',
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

export const recordLearningStep = (skillId, stepKey, result) => {
  if (typeof window === 'undefined') return;
  try {
    const current = getLearningProgress();
    const skillData = current[skillId] || { steps: {}, completed: false };
    skillData.steps[stepKey] = {
      result, // 'identificado' | 'revisado' | 'practicando'
      timestamp: new Date().toISOString()
    };
    current[skillId] = skillData;
    safeSetItem(LEARN_PROGRESS_KEY, current);
  } catch (error) {
    console.error('Error al registrar aprendizaje:', error);
  }
};
