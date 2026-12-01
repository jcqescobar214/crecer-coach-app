import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  LineChart, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Lightbulb, 
  Target, 
  Clock, 
  Calendar, 
  Sun, 
  Moon, 
  Plus, 
  Sparkles,
  ArrowRight,
  Award,
  X
} from 'lucide-react';
import {
  getPracticeLogs,
  getLearningProgress,
  getCompletedSkills,
  getGraduationStatus,
  markGraduationShown
} from '../data/planStorage';
import { learnSkills } from '../data/learnBank';

export default function ProgressScreen({ initialSkillId = null, onClearInitialSkill, onSelectSkillToLearn, onRegisterPractice }) {
  const [selectedSkillDetail, setSelectedSkillDetail] = useState(initialSkillId); // null | skillId
  const [detailTab, setDetailTab] = useState('progreso'); // 'progreso' | 'practicas'
  const [logs, setLogs] = useState([]);
  const [learnProgress, setLearnProgress] = useState({});
  const [completedSkills, setCompletedSkills] = useState({});
  const [graduationStatus, setGraduationStatus] = useState({ eligible: false, shown: false, completedCount: 0, totalCount: 10 });
  const [showGraduationModal, setShowGraduationModal] = useState(false);

  useEffect(() => {
    setLogs(getPracticeLogs());
    setLearnProgress(getLearningProgress());
    setCompletedSkills(getCompletedSkills());
    const grad = getGraduationStatus();
    setGraduationStatus(grad);
    if (grad.eligible && !grad.shown) {
      setShowGraduationModal(true);
      markGraduationShown();
      setGraduationStatus(getGraduationStatus());
    }
  }, [selectedSkillDetail, initialSkillId]);

  useEffect(() => {
    if (initialSkillId) {
      setSelectedSkillDetail(initialSkillId);
      setDetailTab('progreso');
    }
  }, [initialSkillId]);

  const activeSkillId = selectedSkillDetail || 'conecta';
  const currentSkill = learnSkills.find(s => s.id === activeSkillId) || learnSkills[0];

  const activeLogs = logs.filter(l => l.skillId === activeSkillId || (!l.skillId && activeSkillId === 'conecta' && l.skillTitle !== 'Habla claro'));
  const activeCompletedLogs = activeLogs.filter(l => l.status === 'Realizada');
  const activeCompletedCount = activeCompletedLogs.length;

  const totalCompletedPractices = logs.filter(l => l.status === 'Realizada').length;
  const exploredSkillsCount = learnSkills.filter(skill => {
    const stepsCount = Object.keys(learnProgress[skill.id]?.steps || {}).length;
    const hasPractice = Boolean(completedSkills[skill.id]?.completed) || logs.some(l => l.skillId === skill.id);
    return stepsCount > 0 || hasPractice;
  }).length;

  // Evolution message calculation for Conecta y juega (Habilidad 1 · especificación definitiva)
  const getConectaInsights = () => {
    // 1. Lo que has aprendido: diferenciar "Identificaste" (Elige / Practica) de "Revisaste" (tarjetas vistas)
    const conectaProg = learnProgress['conecta'] || {};
    const attempts = conectaProg.quizAttempts || {};
    const steps = conectaProg.steps || {};
    const identifiedKeys = Object.keys(attempts).filter(k => attempts[k]?.completed);
    const firstTryCount = identifiedKeys.filter(k => attempts[k]?.firstChoiceCorrect).length;
    const reviewedCards = Boolean(steps.puedes_decir_hacer || steps.evita_conductas);

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedKeys.length > 0) {
      const retryNote = firstTryCount < identifiedKeys.length
        ? ' (algunas respuestas las ajustaste tras reintentar)'
        : '';
      aprendido = `Identificaste en ${identifiedKeys.length} ${identifiedKeys.length === 1 ? 'ejercicio' : 'ejercicios'} cómo acompañar y describir el juego sin dirigirlo${retryNote}.`;
      if (reviewedCards) {
        aprendido += ' También revisaste las tarjetas de apoyo y las conductas a evitar.';
      }
    } else if (reviewedCards || Object.keys(steps).length > 0) {
      aprendido = 'Revisaste las orientaciones para observar, comentar y acompañar el juego sin dirigir.';
    }

    // 2. Cómo lo estás aplicando: usar únicamente P2 (dejoElegir) y P3 (acompanoSinDirigir) de prácticas realizadas
    let aplicando = 'Todavía no has registrado una práctica. Cuando realices tu misión, podrás ver aquí cómo la aplicaste.';
    if (activeCompletedCount > 0) {
      const latest = activeCompletedLogs[0]?.answers || {};
      const p2Text = latest.dejoElegir === 'si'
        ? 'reportaste que dejaste que tu hijo eligiera cómo jugar'
        : latest.dejoElegir === 'a_veces'
        ? 'reportaste que a veces dejaste que tu hijo eligiera cómo jugar'
        : 'reportaste que te costó dejar que tu hijo eligiera cómo jugar';
      const p3Text = latest.acompanoSinDirigir === 'si'
        ? 'reportaste que pudiste acompañarlo sin dirigirlo'
        : latest.acompanoSinDirigir === 'a_veces'
        ? 'reportaste que a veces pudiste acompañarlo sin dirigirlo'
        : 'reportaste que te costó acompañarlo sin dirigirlo';

      if (activeCompletedCount === 1) {
        aplicando = `En tu práctica registrada: ${p2Text}, y ${p3Text}.`;
      } else {
        aplicando = `En tu práctica más reciente (de ${activeCompletedCount} realizadas): ${p2Text}, y ${p3Text}.`;
      }
    }

    // 3. Tu siguiente paso: mostrar exclusivamente el último "Próximo reto" de la matriz E1–E7
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando completes y registres tu práctica en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  
  // Evolution message calculation for Elogia (Habilidad 2 · especificación definitiva)
  const getElogiaInsights = () => {
    // 1. Lo que has aprendido: diferenciar "Identificaste" (Elige / Practica) de "Revisaste" y pendiente
    const elogiaProg = learnProgress['elogia'] || {};
    const attempts = elogiaProg.quizAttempts || {};
    const steps = elogiaProg.steps || {};
    const identifiedKeys = Object.keys(attempts).filter(k => attempts[k]?.completed);
    const firstTryCount = identifiedKeys.filter(k => attempts[k]?.firstChoiceCorrect).length;
    const reviewedCards = Boolean(steps.puedes_decir_hacer || steps.evita_conductas);

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedKeys.length > 0) {
      const retryNote = firstTryCount < identifiedKeys.length
        ? ' (algunas respuestas las ajustaste tras reintentar)'
        : '';
      aprendido = `Identificaste en ${identifiedKeys.length} ${identifiedKeys.length === 1 ? 'ejercicio' : 'ejercicios'} cómo elogiar conductas concretas de forma clara e inmediata${retryNote}.`;
      if (reviewedCards) {
        aprendido += ' También revisaste las tarjetas de apoyo y qué evitar al elogiar.';
      }
    } else if (reviewedCards || Object.keys(steps).length > 0) {
      aprendido = 'Revisaste las orientaciones para observar y reconocer conductas positivas.';
    }

    // 2. Cómo lo estás aplicando: ELOGIA (P3/P4/P5) y habilidades anteriores (P2A/P2B) por separado
    let aplicando = 'Aún no has registrado prácticas.';
    if (activeCompletedCount > 0) {
      const latest = activeCompletedLogs[0]?.answers || {};
      const actLabels = {
        jugar: 'Jugar juntos',
        recoger: 'Recoger juguetes',
        vestirse: 'Vestirse',
        dibujar: 'Dibujar'
      };
      const actName = actLabels[latest.actividad] || 'la actividad elegida';

      let elogioPart = '';
      if (latest.oportunidadElogio === 'elogio') {
        const compLabels = {
          especifico: 'nombraste la conducta',
          inmediato: 'elogiaste enseguida',
          tono_calido: 'usaste voz cálida o entusiasta',
          sonrisa_gesto: 'sonreíste o hiciste un gesto positivo',
          acercarse: 'te acercaste para elogiar'
        };
        const comps = (Array.isArray(latest.comoElogio) ? latest.comoElogio : [])
          .map(id => compLabels[id])
          .filter(Boolean);
        elogioPart = comps.length > 0
          ? `En Elogia (${actName}): reportaste que elogiaste a tu hijo (${comps.join(', ')}).`
          : `En Elogia (${actName}): reportaste que elogiaste una conducta positiva.`;
      } else if (latest.oportunidadElogio === 'no_elogio') {
        elogioPart = `En Elogia (${actName}): reportaste que hubo oportunidad pero no alcanzaste a elogiar.`;
      } else {
        elogioPart = `En Elogia (${actName}): reportaste que no se presentó la oportunidad de elogiar.`;
      }

      const p2Label = (v) => v === 'si' ? 'Sí' : v === 'a_veces' ? 'A veces' : v === 'costo' ? 'Me costó' : 'Sin dato';
      const anteriorPart = (latest.p2a || latest.p2b)
        ? `En principios anteriores (Conecta y juega): principio A = ${p2Label(latest.p2a)}; principio B = ${p2Label(latest.p2b)}.`
        : '';

      const prefix = activeCompletedCount === 1
        ? 'En tu práctica registrada: '
        : `En tu práctica más reciente (de ${activeCompletedCount} realizadas): `;
      aplicando = [prefix + elogioPart, anteriorPart].filter(Boolean).join('\n');
    }

    // 3. Tu siguiente paso: recuperar último reto mostrado en "Mi recomendación"
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando completes y registres tu práctica en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Habla claro (Habilidad 3 · especificación definitiva)
  const getHablaClaroInsights = () => {
    // 1. Lo que has aprendido: diferenciar "Identificaste" (Elige / Practica) de "Revisaste"
    const hablaProg = learnProgress['habla_claro'] || {};
    const attempts = hablaProg.quizAttempts || {};
    const steps = hablaProg.steps || {};
    const identifiedKeys = Object.keys(attempts).filter(k => attempts[k]?.completed);
    const firstTryCount = identifiedKeys.filter(k => attempts[k]?.firstChoiceCorrect).length;
    const reviewedCards = Boolean(steps.puedes_decir_hacer || steps.evita_conductas);

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedKeys.length > 0) {
      const retryNote = firstTryCount < identifiedKeys.length
        ? ' (algunas respuestas las ajustaste tras reintentar)'
        : '';
      aprendido = `Identificaste en ${identifiedKeys.length} ${identifiedKeys.length === 1 ? 'ejercicio' : 'ejercicios'} cómo acercarte, hablar con calma y pedir una sola acción concreta${retryNote}.`;
      if (reviewedCards) {
        aprendido += ' También revisaste las tarjetas de apoyo y qué evitar al dar instrucciones.';
      }
    } else if (reviewedCards || Object.keys(steps).length > 0) {
      aprendido = 'Revisaste los principios para dar una sola instrucción clara y esperar antes de repetir.';
    }

    // 2. Cómo lo estás aplicando: solo datos reales de prácticas realizadas
    let aplicando = 'Aún no has registrado prácticas.';
    if (activeCompletedCount > 0) {
      const latest = activeCompletedLogs[0]?.answers || {};
      const items = [];

      const p2 = latest.p2_acercate_calma || latest.seAcerco;
      if (p2 === 'si') items.push('te acercaste con un tono tranquilo');
      else if (p2 === 'a_veces') items.push('a veces te acercaste y utilizaste un tono tranquilo');
      else if (p2 === 'me_costo' || p2 === 'costo') items.push('reportaste que te costó acercarte y usar un tono tranquilo');

      const p3 = latest.p3_una_accion || latest.unaSolaCosa;
      if (p3 === 'si') items.push('pediste una sola acción concreta y comprensible');
      else if (p3 === 'a_veces') items.push('a veces pediste una sola acción concreta');
      else if (p3 === 'me_costo' || p3 === 'costo') items.push('reportaste que te costó pedir una sola acción concreta');

      const p4 = Array.isArray(latest.p4_despues) ? latest.p4_despues : [];
      if (p4.includes('espere_respuesta')) items.push('esperaste su respuesta');
      if (p4.includes('mostre_como')) items.push('le mostraste cómo hacerlo');
      if (p4.includes('reconoci_cuando')) items.push('reconociste cuando lo hizo (Elogia)');
      if (p4.includes('repeti_inmediatamente')) items.push('repetiste inmediatamente');
      if (p4.includes('no_realizo_accion')) items.push('reportaste que tu hijo no realizó la acción');

      const details = items.length > 0 ? items.join(', ') : 'registraste tu práctica cotidiana';
      aplicando = activeCompletedCount === 1
        ? `En tu práctica registrada: ${details}.`
        : `En tu práctica más reciente (de ${activeCompletedCount} realizadas): ${details}.`;
    }

    // 3. Tu siguiente paso: exclusivamente el último reto guardado
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando completes y registres tu práctica en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Anticípate (según especificación 4. Anticípate.docx)
  const getAnticipateInsights = () => {
    // 1. Lo que has aprendido
    const antProg = learnProgress['anticipate'] || {};
    // 1. Lo que has aprendido (solo si consultó pantallas educativas o identificó ejercicios)
    const attempts = antProg.quizAttempts || {};
    const steps = antProg.steps || {};
    const identifiedKeys = Object.keys(attempts).filter(k => attempts[k]?.completed);
    const viewedPuedes = Boolean(steps.puedes_decir_hacer);

    let aprendido = 'Pendiente de explorar.';
    if (identifiedKeys.length > 0 && viewedPuedes) {
      aprendido = `Identificaste respuestas en ${identifiedKeys.length} ${identifiedKeys.length === 1 ? 'ejercicio' : 'ejercicios'} y revisaste las estrategias: Prepara, Avisa, Ofrece opciones y Facilita.`;
    } else if (viewedPuedes) {
      aprendido = 'Revisaste las estrategias educativas: Prepara, Avisa, Ofrece opciones y Facilita.';
    } else if (identifiedKeys.length > 0) {
      aprendido = `Identificaste respuestas adecuadas en ${identifiedKeys.length} ${identifiedKeys.length === 1 ? 'ejercicio' : 'ejercicios'} sobre transiciones cotidianas.`;
    } else if (Object.keys(steps).length > 0) {
      aprendido = 'Iniciaste la exploración de esta habilidad.';
    }

    // 2. Cómo lo estás aplicando: solo hechos autoinformados en prácticas REALIZADAS
    let aplicando = 'Aún no has registrado prácticas.';
    if (activeCompletedCount > 0) {
      const latest = activeCompletedLogs[0]?.answers || {};
      const items = [];
      const p2Label = (v) => v === 'si' ? 'Sí' : v === 'a_veces' ? 'A veces' : v === 'me_costo' ? 'Me costó' : null;

      if (p2Label(latest.p2_preparaste)) {
        items.push(`Preparación de la situación: ${p2Label(latest.p2_preparaste)}`);
      }
      if (p2Label(latest.p3_avisaste)) {
        items.push(`Aviso anticipado: ${p2Label(latest.p3_avisaste)}`);
      }

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        const p4TextMap = {
          segui_iniciativa: 'Seguí su iniciativa durante el juego',
          instruccion_clara: 'Di una instrucción clara',
          reconoci_participacion: 'Reconocí su participación',
          ofreci_opciones: 'Ofrecí dos opciones',
          ayude_comenzar: 'Ayudé a comenzar'
        };
        const p4Items = p4.map(k => p4TextMap[k]).filter(Boolean);
        if (p4Items.length > 0) {
          items.push(`Acciones reportadas: ${p4Items.join(', ')}`);
        }
      } else {
        items.push('No registraste acciones adicionales en esta práctica');
      }

      const p5Map = {
        preparar_ambiente: 'Preparar el ambiente',
        avisar_con_tiempo: 'Avisar con tiempo',
        ofrecer_opciones: 'Ofrecer opciones',
        ayudar_a_comenzar: 'Ayudar a comenzar',
        nada: 'Nada en particular'
      };
      if (p5Map[latest.p5_dificultad]) {
        items.push(`Dificultad reportada: ${p5Map[latest.p5_dificultad]}`);
      }

      const details = items.join('. ');
      aplicando = activeCompletedCount === 1
        ? `Autorreporte de tu práctica: ${details}.`
        : `Autorreporte más reciente (de ${activeCompletedCount} prácticas realizadas): ${details}.`;
    }

    // 3. Tu siguiente paso: exclusivamente el último reto guardado
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando completes y registres tu práctica en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Motiva (según especificación 5. Motiva.docx)
  const getMotivaInsights = () => {
    // 1. Lo que has aprendido
    const motProg = learnProgress['motiva'] || {};
    const attempts = motProg.quizAttempts || {};
    const steps = motProg.steps || {};
    const identifiedCount = Object.keys(attempts).filter(k => attempts[k]?.completed).length;
    const stepsCompleted = Object.keys(steps).length;

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedCount > 0) {
      aprendido = `Completaste ${identifiedCount} ${identifiedCount === 1 ? 'ejercicio' : 'ejercicios'} sobre cómo elegir un paso alcanzable, acompañar con ayuda ajustada y reconocer avances observados.`;
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste las orientaciones para proponer pasos pequeños y ajustar el reto según la respuesta de tu hijo.';
    }

    // 2. Cómo lo estás aplicando (solo respuestas reales P2/P3/P4/P5 de prácticas realizadas)
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latestLog = activeCompletedLogs[0];
      const latest = latestLog?.answers || {};

      let items = [];
      if (latest.p2_paso_posible === 'si') {
        items.push('comenzaste con un paso que tu hijo podía lograr');
      } else if (latest.p2_paso_posible === 'a_veces') {
        items.push('a veces elegiste un paso que tu hijo podía lograr');
      } else if (latest.p2_paso_posible === 'me_costo') {
        items.push('reportaste dificultad para elegir un primer paso alcanzable');
      }

      if (latest.p3_reconocio_avances === 'si') {
        items.push('reconociste sus avances cuando ocurrieron');
      } else if (latest.p3_reconocio_avances === 'a_veces') {
        items.push('reconociste algunos avances, aunque no siempre');
      } else if (latest.p3_reconocio_avances === 'no_hubo_avance') {
        items.push('indicaste que no hubo un avance que reconocer');
      } else if (latest.p3_reconocio_avances === 'me_costo') {
        items.push('reportaste dificultad para reconocer los avances');
      }

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        const p4TextMap = {
          preparar_necesario: 'preparaste lo necesario antes de comenzar',
          instruccion_clara: 'diste una instrucción clara y concreta',
          mostre_primer_paso: 'mostraste cómo realizar el primer paso',
          ofreci_ayuda: 'ofreciste ayuda para comenzar',
          mostre_ayude: 'mostraste cómo hacerlo o ayudaste a comenzar',
          oportunidad_intentar: 'le diste oportunidad de intentar el paso',
          reconoci_avances: 'reconociste los avances que consiguió',
          segui_iniciativa: 'seguiste su iniciativa durante el juego'
        };
        const p4Items = p4.map(k => p4TextMap[k]).filter(Boolean);
        if (p4Items.length > 0) {
          items.push(`acciones reportadas: ${p4Items.join(', ')}`);
        }
      }

      if (latest.p5_dificultad === 'elegir_paso') {
        items.push('dificultad principal: elegir un paso posible');
      } else if (latest.p5_dificultad === 'dar_ayuda') {
        items.push('dificultad principal: dar la ayuda necesaria');
      } else if (latest.p5_dificultad === 'reconocer_avance') {
        items.push('dificultad principal: reconocer el avance');
      } else if (latest.p5_dificultad === 'no_exigir') {
        items.push('dificultad principal: no exigir demasiado');
      } else if (latest.p5_dificultad === 'nada') {
        items.push('dificultad principal: nada en particular');
      }

      const details = items.length > 0 ? items.join('; ') : 'registraste una práctica de Motiva';

      if (activeCompletedCount === 1) {
        aplicando = `En tu práctica registrada: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso (último reto guardado del escenario)
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando realices tu misión pendiente en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Practiquemos juntos (Habilidad 7 · especificación definitiva)
  const getPractiquenJuntosInsights = () => {
    const pjProg = learnProgress['practiquen_juntos'] || {};
    const attempts = pjProg.quizAttempts || {};
    const steps = pjProg.steps || {};
    const identifiedCount = Object.keys(attempts).filter(k => attempts[k]?.completed).length;
    const stepsCompleted = Object.keys(steps).length;

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedCount > 0) {
      aprendido = `Completaste ${identifiedCount} ${identifiedCount === 1 ? 'ejercicio' : 'ejercicios'} sobre cómo observar antes de intervenir, dar tiempo para intentar, ajustar la ayuda y retirarla poco a poco.`;
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste las orientaciones para acompañar la práctica y ajustar el apoyo según lo que tu hijo necesite.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latestLog = activeCompletedLogs[0];
      const latest = latestLog?.answers || {};

      let items = [];
      const p2Val = latest.p2_ajusto_ayuda || latest.ajustoAyuda;
      if (p2Val === 'si') {
        items.push('ajustaste la ayuda a lo que tu hijo necesitaba');
      } else if (p2Val === 'a_veces') {
        items.push('a veces lograste ajustar la ayuda a lo necesario');
      } else if (p2Val === 'me_costo') {
        items.push('reportaste dificultad para ajustar la ayuda');
      } else if (p2Val === 'no_necesito_ayuda') {
        items.push('en esa oportunidad tu hijo no necesitó ayuda');
      }

      if (latest.p3_dio_tiempo === 'si') {
        items.push('le diste tiempo y oportunidad de intentar la acción');
      } else if (latest.p3_dio_tiempo === 'a_veces') {
        items.push('a veces le diste tiempo antes de intervenir');
      } else if (latest.p3_dio_tiempo === 'me_costo') {
        items.push('reportaste dificultad para dar tiempo antes de intervenir');
      }

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        const p4TextMap = {
          preparar_necesario: 'preparaste lo necesario',
          instruccion_clara: 'diste una instrucción clara',
          mostre_como: 'mostraste cómo hacerlo',
          tiempo_intentar: 'le diste tiempo para intentar',
          ajuste_ayuda: 'ajustaste la ayuda',
          reduje_ayuda: 'redujiste una ayuda cuando pudo avanzar',
          reconoci_esfuerzo: 'reconociste su esfuerzo o avance',
          segui_iniciativa: 'seguiste su iniciativa durante el juego',
          elegi_paso: 'elegiste un paso que podía intentar'
        };
        const p4Items = p4.map(k => p4TextMap[k]).filter(Boolean);
        if (p4Items.length > 0) {
          items.push(`acciones reportadas: ${p4Items.join(', ')}`);
        }
      }

      if (latest.p5_dificultad === 'mostrar_como') {
        items.push('dificultad principal: mostrarle cómo cuando lo necesitaba');
      } else if (latest.p5_dificultad === 'dejar_intentar') {
        items.push('dificultad principal: dejar que lo intentara');
      } else if (latest.p5_dificultad === 'ajustar_ayuda') {
        items.push('dificultad principal: ajustar la ayuda');
      } else if (latest.p5_dificultad === 'reducir_ayuda') {
        items.push('dificultad principal: reducir la ayuda poco a poco');
      } else if (latest.p5_dificultad === 'nada') {
        items.push('dificultad principal: nada en particular');
      }

      const details = items.length > 0 ? items.join('; ') : 'registraste una práctica de Practiquemos juntos';

      if (activeCompletedCount === 1) {
        aplicando = `En tu práctica registrada: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando realices tu misión pendiente en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Pon límites (Habilidad 9 · especificación definitiva)
  const getPonLimitesInsights = () => {
    const plProg = learnProgress['pon_limites'] || {};
    const attempts = plProg.quizAttempts || {};
    const steps = plProg.steps || {};
    const identifiedCount = Object.keys(attempts).filter(k => attempts[k]?.completed).length;
    const stepsCompleted = Object.keys(steps).length;

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedCount > 0) {
      aprendido = `Completaste ${identifiedCount} ${identifiedCount === 1 ? 'ejercicio' : 'ejercicios'} sobre cómo expresar límites claros, sostener reglas apropiadas, proteger frente a riesgos, enseñar alternativas y reconocer aproximaciones.`;
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste los contenidos educativos sobre expresar límites claros, sostener reglas apropiadas y proteger frente a riesgos.';
    }

    // 2. Cómo lo estás aplicando (Sec. 16 literal)
    let aplicando = 'Todavía no has registrado una práctica. Cuando realices tu misión, podrás ver aquí las estrategias que utilizaste.';
    if (activeCompletedCount > 0) {
      const latestLog = activeCompletedLogs[0];
      const latest = latestLog?.answers || {};

      const parts = [];
      if (latest.p2_limite_claro === 'si') parts.push('expresaste el límite de forma clara y concreta');
      else if (latest.p2_limite_claro === 'a_veces') parts.push('a veces expresaste el límite de forma clara');
      else if (latest.p2_limite_claro === 'me_costo') parts.push('reportaste dificultad para decir el límite de forma clara');

      if (latest.p3_mantuvo_sin_ceder === 'si') parts.push('mantuviste el límite sin ceder ante la protesta');
      else if (latest.p3_mantuvo_sin_ceder === 'no_hubo_protesta') parts.push('en esta oportunidad no hubo protesta');
      else if (latest.p3_mantuvo_sin_ceder === 'a_veces') parts.push('a veces mantuviste el límite ante la protesta');
      else if (latest.p3_mantuvo_sin_ceder === 'me_costo') parts.push('reportaste dificultad para sostener el límite ante la protesta');

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        parts.push(`estrategias marcadas: ${p4.length}`);
      }

      const p5Map = {
        calma: 'mantener mi calma',
        claridad: 'expresar un límite claro',
        sostener: 'sostenerlo ante la protesta',
        seguridad_alternativa: 'detener una conducta insegura y enseñar una alternativa',
        nada: 'nada en particular'
      };
      if (p5Map[latest.p5_dificultad]) {
        parts.push(`dificultad principal: ${p5Map[latest.p5_dificultad]}`);
      }

      const details = parts.join('; ');
      aplicando = activeCompletedCount === 1
        ? `En tu práctica registrada: ${details}.`
        : `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
    }

    // 3. Tu siguiente paso (Sec. 16 literal)
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Elige una oportunidad cotidiana para practicar un límite claro y respetuoso.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Da ejemplo (Habilidad 5 · especificación definitiva)
  const getDaEjemploInsights = () => {
    // 1. Lo que has aprendido
    const deProg = learnProgress['da_ejemplo'] || {};
    const attempts = deProg.quizAttempts || {};
    const steps = deProg.steps || {};
    const identifiedKeys = Object.keys(attempts).filter(k => attempts[k]?.completed);
    const reviewedCards = Boolean(steps.puedes_decir_hacer || steps.evita_conductas);

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedKeys.length > 0) {
      aprendido = `Identificaste en ${identifiedKeys.length} ${identifiedKeys.length === 1 ? 'ejercicio' : 'ejercicios'} cómo mostrar una acción sencilla, invitar a intentar y reconocer el esfuerzo.`;
      if (reviewedCards) {
        aprendido += ' También revisaste las tarjetas de apoyo y qué evitar al dar ejemplo.';
      }
    } else if (reviewedCards || Object.keys(steps).length > 0) {
      aprendido = 'Revisaste las orientaciones para mostrar un paso visible en lugar de repetir órdenes.';
    }

    // 2. Cómo lo estás aplicando: solo datos reales + herramientas P4 declaradas
    let aplicando = 'Todavía no has registrado una práctica. Cuando realices tu misión, podrás ver aquí las herramientas que utilizaste.';
    if (activeCompletedCount > 0) {
      const latestLog = activeCompletedLogs[0];
      const latest = latestLog?.answers || {};
      const dateStr = latestLog?.createdAt
        ? new Date(latestLog.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
        : '';

      const p2Map = { si: 'Sí', a_veces: 'A veces', me_costo: 'Me costó' };
      const p3Map = {
        si: 'Sí',
        a_veces: 'A veces',
        me_costo: 'Me costó',
        no_hubo_oportunidad: 'No hubo una oportunidad adecuada'
      };
      const toolMap = {
        A: 'Seguí su iniciativa durante una interacción o juego',
        B: 'Reconocí con un elogio específico',
        C: 'Di una instrucción breve y concreta',
        D: 'Preparé el ambiente o anticipé lo que iba a pasar',
        E: 'Mostré cómo realizar una acción sencilla'
      };

      const parts = [];
      if (p2Map[latest.p2_paso_concreto]) parts.push(`Paso concreto visible: ${p2Map[latest.p2_paso_concreto]}`);
      if (p3Map[latest.p3_oportunidad_intentar]) parts.push(`Oportunidad para intentar: ${p3Map[latest.p3_oportunidad_intentar]}`);

      const tools = (Array.isArray(latest.p4_herramientas) ? latest.p4_herramientas : [])
        .map(code => toolMap[code])
        .filter(Boolean);
      if (tools.length > 0) {
        parts.push(`Herramientas declaradas: ${tools.join('; ')}`);
      }

      const prefix = dateStr
        ? `Práctica realizada (${dateStr}${activeCompletedCount > 1 ? ` · ${activeCompletedCount} en total` : ''}): `
        : 'En tu práctica registrada: ';
      aplicando = prefix + (parts.length > 0 ? parts.join('. ') + '.' : 'práctica registrada.');
    }

    // 3. Tu siguiente paso
    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando completes y registres tu práctica en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Enseña qué hacer (Habilidad 8 · especificación definitiva)
  const getEnsenaQueHacerInsights = () => {
    const eqProg = learnProgress['ensena_que_hacer'] || {};
    const attempts = eqProg.quizAttempts || {};
    const steps = eqProg.steps || {};
    const identifiedCount = Object.keys(attempts).filter(k => attempts[k]?.completed).length;
    const stepsCompleted = Object.keys(steps).length;

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedCount > 0) {
      aprendido = `Completaste ${identifiedCount} ${identifiedCount === 1 ? 'ejercicio' : 'ejercicios'} sobre cómo elegir y enseñar una conducta alternativa positiva, dar oportunidades de práctica y responder a los intentos.`;
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste las orientaciones para enseñar qué puede hacer tu hijo en lugar de una conducta problemática.';
    }

    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latestLog = activeCompletedLogs[0];
      const latest = latestLog?.answers || {};

      let items = [];
      const p2Val = latest.p2_eligio_alternativa || latest.eligioAlternativa;
      if (p2Val === 'si') items.push('elegiste una conducta adecuada para enseñarle');
      else if (p2Val === 'a_veces') items.push('a veces pudiste elegir una conducta alternativa adecuada');
      else if (p2Val === 'me_costo') items.push('reportaste dificultad para elegir una alternativa');
      else if (p2Val === 'ya_tenia_alternativa') items.push('volviste a enseñar una alternativa previamente elegida');

      const p3Val = latest.p3_oportunidad_practica || latest.oportunidadAlternativa;
      if (p3Val === 'si') items.push('le diste oportunidad de intentar la alternativa');
      else if (p3Val === 'a_veces') items.push('a veces le diste oportunidad de practicarla');
      else if (p3Val === 'me_costo') items.push('reportaste dificultad para dar oportunidad de ensayo');

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        items.push(`acciones declaradas en la práctica: ${p4.length}`);
      }

      const p5Map = {
        elegir_alternativa: 'elegir una alternativa',
        dar_oportunidad: 'darle oportunidad de practicarla',
        ensenar_como: 'enseñarle cómo hacerlo',
        reconocer_responder: 'reconocer o responder a su utilización',
        nada: 'nada en particular'
      };
      if (p5Map[latest.p5_dificultad]) {
        items.push(`dificultad principal: ${p5Map[latest.p5_dificultad]}`);
      }

      const details = items.length > 0 ? items.join('; ') : 'registraste una práctica de Enseña qué hacer';
      aplicando = activeCompletedCount === 1
        ? `En tu práctica registrada: ${details}.`
        : `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
    }

    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando realices tu misión pendiente en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Sé constante (Habilidad 10 · especificación definitiva)
  const getSeConstanteInsights = () => {
    const scProg = learnProgress['se_constante'] || {};
    const attempts = scProg.quizAttempts || {};
    const steps = scProg.steps || {};
    const identifiedCount = Object.keys(attempts).filter(k => attempts[k]?.completed).length;
    const stepsCompleted = Object.keys(steps).length;

    let aprendido = 'Todavía no has explorado las actividades de esta habilidad.';
    if (identifiedCount > 0) {
      aprendido = `Completaste ${identifiedCount} ${identifiedCount === 1 ? 'ejercicio' : 'ejercicios'} sobre cómo seleccionar, combinar, mantener y adaptar las estrategias de CRECER en situaciones cotidianas.`;
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste las orientaciones para mantener y adaptar las herramientas aprendidas en la vida cotidiana.';
    }

    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latestLog = activeCompletedLogs[0];
      const latest = latestLog?.answers || {};

      let items = [];
      const p2Val = latest.p2_eligio_estrategias || latest.eligioEstrategias;
      if (p2Val === 'si') items.push('elegiste las estrategias que necesitabas');
      else if (p2Val === 'a_veces') items.push('a veces elegiste las estrategias adecuadas');
      else if (p2Val === 'me_costo') items.push('reportaste dificultad para elegir qué estrategias usar');

      const p3Val = latest.p3_mantuvo_ajusto || latest.mantuvoAjusto;
      if (p3Val === 'si') items.push('mantuviste o ajustaste las estrategias según la situación');
      else if (p3Val === 'a_veces') items.push('a veces pudiste mantener o ajustar las estrategias');
      else if (p3Val === 'me_costo') items.push('reportaste dificultad para mantener o ajustar las estrategias');
      else if (p3Val === 'no_necesario_ajustes') items.push('en esa oportunidad no fue necesario hacer ajustes');

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        items.push(`estrategias declaradas: ${p4.length}`);
      }

      const p5Map = {
        elegir_estrategias: 'elegir qué estrategias utilizar',
        mantener_ajustar: 'mantenerlas o ajustarlas según la situación',
        retomar_dificultad: 'retomarlas después de una dificultad',
        otro_contexto: 'utilizarlas en otro momento o contexto',
        nada: 'nada en particular'
      };
      if (p5Map[latest.p5_dificultad]) {
        items.push(`dificultad principal: ${p5Map[latest.p5_dificultad]}`);
      }

      const details = items.length > 0 ? items.join('; ') : 'registraste una práctica de Sé constante';
      aplicando = activeCompletedCount === 1
        ? `En tu práctica registrada: ${details}.`
        : `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
    }

    const latestReto = activeCompletedLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Cuando realices tu última misión en Mi plan, verás aquí tu próximo reto.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Generic evolution message calculation for other skills
  const getGenericInsights = () => {
    if (activeCompletedCount === 0) {
      return {
        logrando: `Has comenzado a explorar la habilidad ${currentSkill.title}.`,
        fortaleciendo: `${currentSkill.subtitle}.`,
        siguientePaso: `Activa tu misión de hoy en Mi plan para ponerla en práctica en tu próxima rutina.`
      };
    }

    const latest = activeLogs[0]?.answers || {};
    return {
      logrando: `Has registrado ${activeCompletedCount} práctica(s) activa(s) con foco en ${currentSkill.title.toLowerCase()}.`,
      fortaleciendo: `Estás consolidando una respuesta predecible y conectada con tu hijo.`,
      siguientePaso: activeLogs[0]?.evaluation?.reto || `Continúa aplicando ${currentSkill.tagline.toLowerCase()}`
    };
  };

  const insights = activeSkillId === 'conecta' 
    ? getConectaInsights() 
    : activeSkillId === 'elogia'
    ? getElogiaInsights()
    : activeSkillId === 'habla_claro' 
    ? getHablaClaroInsights() 
    : activeSkillId === 'anticipate'
    ? getAnticipateInsights()
    : activeSkillId === 'motiva'
    ? getMotivaInsights()
    : activeSkillId === 'practiquen_juntos'
    ? getPractiquenJuntosInsights()
    : activeSkillId === 'pon_limites'
    ? getPonLimitesInsights()
    : activeSkillId === 'da_ejemplo'
    ? getDaEjemploInsights()
    : activeSkillId === 'ensena_que_hacer'
    ? getEnsenaQueHacerInsights()
    : activeSkillId === 'se_constante'
    ? getSeConstanteInsights()
    : getGenericInsights();

  // Modal de graduación (Sec. 14 y 14.1 · textos literales exactos, sin certificado clínico ni puntaje)
  const graduationModalNode = showGraduationModal ? (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-[#B2EBF2] shadow-xl space-y-4 relative">
        <button
          type="button"
          onClick={() => setShowGraduationModal(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center text-center space-y-2 pt-1">
          <div className="w-14 h-14 rounded-2xl bg-[#EBF7F5] border border-[#B2EBF2] flex items-center justify-center text-[#00A896]">
            <Award className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black text-[#0F2942] tracking-tight">
            ¡Felicitaciones!
          </h2>
          <p className="text-sm font-extrabold text-[#00A896]">
            Completaste tu recorrido en CRECER
          </p>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed text-center">
          <p>
            A lo largo de estas diez habilidades aprendiste herramientas para conectar con tu hijo, reconocer sus avances, enseñarle nuevas conductas y establecer límites con respeto.
          </p>
          <p>
            Ahora tienes estrategias que puedes utilizar, combinar y adaptar a las situaciones de cada día.
          </p>
          <p>
            Habrá momentos fáciles y otros difíciles. Lo importante es seguir practicando, reconocer tus avances y retomar lo aprendido cuando lo necesites.
          </p>
        </div>

        <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3 text-center">
          <p className="text-sm font-black text-[#0F2942]">
            ¡CRECER continúa contigo!
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowGraduationModal(false)}
          className="w-full bg-[#00A896] hover:bg-[#009282] text-white font-extrabold text-sm py-3.5 px-6 rounded-full shadow-sm transition-all cursor-pointer"
        >
          Continuar en Mi progreso
        </button>
      </div>
    </div>
  ) : null;

  // VISTA 2: DETALLE DE HABILIDAD SELECCIONADA
  if (selectedSkillDetail) {
    const isHablaClaro = activeSkillId === 'habla_claro';
    const isConecta = activeSkillId === 'conecta';
    const isElogia = activeSkillId === 'elogia';
    const isAnticipate = activeSkillId === 'anticipate';
    const isMotiva = activeSkillId === 'motiva';
    const isPractiquenJuntos = activeSkillId === 'practiquen_juntos';
    const isPonLimites = activeSkillId === 'pon_limites';
    const isDaEjemplo = activeSkillId === 'da_ejemplo';

    return (
      <div className="flex flex-col bg-slate-50 w-full relative pb-24 animate-fadeIn">
        {graduationModalNode}
        {/* Header con botón atrás */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <button 
            onClick={() => {
              setSelectedSkillDetail(null);
              onClearInitialSkill?.();
            }}
            className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer"
            aria-label="Volver a lista"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>
          <div className="flex flex-col items-center">
            <span className="text-base font-black tracking-wider text-[#0F2942]">
              Crecer
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {currentSkill.badge || `Habilidad ${currentSkill.number} de 10`}
            </span>
          </div>
          <div className="w-10 h-10 flex items-center justify-center text-xl">
            <img src="/conecta/sprout_logo.png" alt="Sprout" className="w-7 h-7 object-contain" />
          </div>
        </header>

        <div className="p-4 flex flex-col gap-4 max-w-md mx-auto w-full">
          {/* Banner de Cabecera de la Habilidad */}
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-amber-50/50 flex-shrink-0 border border-slate-100 flex items-center justify-center text-3xl">
              <img 
                src={`/${currentSkill.id}/illustration_intro.png`} 
                alt={currentSkill.title} 
                className="w-full h-full object-cover" 
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div className="flex flex-col flex-1">
              <h1 className="text-lg font-black text-[#0F2942] tracking-tight">
                {currentSkill.title}
              </h1>
              <p className="text-xs font-semibold text-amber-700">
                {currentSkill.subtitle}
              </p>
            </div>
          </div>

          {/* Selector de Pestañas: Mi progreso | Mis prácticas */}
          <div className="flex gap-2 p-1 bg-slate-200/60 rounded-2xl">
            <button
              onClick={() => setDetailTab('progreso')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                detailTab === 'progreso'
                  ? 'bg-white text-slate-800 shadow-xs'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Mi progreso
            </button>
            <button
              onClick={() => setDetailTab('practicas')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                detailTab === 'practicas'
                  ? 'bg-white text-slate-800 shadow-xs'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Mis prácticas ({activeLogs.length})
            </button>
          </div>

          {/* PESTAÑA: MI PROGRESO */}
          {detailTab === 'progreso' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              {/* Tarjetas Resumen */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-emerald-600 mb-1">
                    <BookOpen className="w-5 h-5" />
                    <span className="text-[11px] font-bold text-slate-700">Lo que has aprendido</span>
                  </div>
                  <span className="text-2xl font-black text-[#0F2942]">
                    {Object.keys(learnProgress[activeSkillId]?.steps || {}).length}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">pasos completados</span>
                </div>

                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-indigo-600 mb-1">
                    <LineChart className="w-5 h-5" />
                    <span className="text-[11px] font-bold text-slate-700">Prácticas realizadas</span>
                  </div>
                  <span className="text-2xl font-black text-[#0F2942]">
                    {activeCompletedCount}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">sesiones registradas</span>
                </div>
              </div>

              {/* Tu evolución en esta habilidad */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-[#0F2942]">
                    Tu evolución en esta habilidad
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-100 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-emerald-900 uppercase">
                        Lo que has aprendido
                      </span>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed whitespace-pre-line">{insights.logrando}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-blue-900 uppercase">
                        Cómo lo estás aplicando
                      </span>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed whitespace-pre-line">{insights.fortaleciendo}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-amber-50/70 rounded-2xl border border-amber-100 flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-amber-900 uppercase">
                        Tu siguiente paso
                      </span>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">{insights.siguientePaso}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Botón de acción */}
              <button
                onClick={() => onSelectSkillToLearn(currentSkill)}
                className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Explorar recorrido interactivo</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </div>
          )}

          {/* PESTAÑA: MIS PRÁCTICAS */}
          {detailTab === 'practicas' && (
            <div className="flex flex-col gap-3 animate-fadeIn">
              {activeLogs.length === 0 ? (
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-2">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F2942]">Aún no hay prácticas registradas</h3>
                  <p className="text-xs text-slate-500 font-medium mt-1 mb-4">
                    Cuando apliques esta habilidad en casa, registra tus reflexiones aquí.
                  </p>
                  <button
                    onClick={() => onRegisterPractice?.(activeSkillId)}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm py-3 px-4 rounded-full"
                  >
                    Registrar práctica
                  </button>
                </div>
              ) : (
                activeLogs.map((log) => (
                  <div 
                    key={log.id}
                    className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-[#0F2942]">
                        {log.habitTitle || currentSkill.title}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        log.status === 'Realizada' 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {log.status || 'Realizada'}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{log.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Sun className="w-3.5 h-3.5 text-amber-600" />
                        <span>{log.timeOfDay}</span>
                      </div>
                    </div>

                    {log.evaluation && (
                      <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 flex flex-col gap-1 text-xs">
                        <span className="font-extrabold text-emerald-800">Lo que hiciste bien:</span>
                        <p className="text-slate-700 font-medium">{log.evaluation.bien}</p>
                      </div>
                    )}
                  </div>
                ))
              )}

              {activeLogs.length > 0 && (
                <button
                  onClick={() => onRegisterPractice?.(activeSkillId)}
                  className="w-full bg-white hover:bg-slate-50 border-2 border-amber-500 text-amber-700 font-bold text-sm py-3 px-4 rounded-full flex items-center justify-center gap-2 mt-2"
                >
                  <Plus className="w-4 h-4" strokeWidth={3} />
                  <span>Registrar nueva práctica</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // VISTA 1: MI PROGRESO (VISTA GENERAL CON LAS 10 HABILIDADES)
  return (
    <div className="flex flex-col bg-slate-50 w-full relative pb-24 animate-fadeIn">
      {graduationModalNode}
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-base font-black tracking-wider text-[#0F2942] uppercase">
            CRECER
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            Mi progreso
          </span>
        </div>

        <div className="w-8 h-8 flex items-center justify-center">
          <img src="/conecta/sprout_logo.png" alt="Sprout" className="w-7 h-7 object-contain" />
        </div>
      </header>

      <div className="p-4 flex flex-col gap-4 max-w-md mx-auto w-full">
        {/* Título Principal */}
        <div>
          <h1 className="text-2xl font-black text-[#0F2942] tracking-tight">
            Mi progreso
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
            Descubre lo que has aprendido y cómo lo estás poniendo en práctica.
          </p>
        </div>

        {/* Tarjeta de cierre del recorrido (solo si H1–H10 están completadas con práctica real) */}
        {graduationStatus.eligible && (
          <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-4 shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-white border border-[#B2EBF2] flex items-center justify-center text-[#00A896] shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-black text-[#0F2942]">
                  ¡Felicitaciones!
                </span>
                <span className="text-[11px] font-semibold text-slate-600">
                  Completaste tu recorrido en CRECER
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowGraduationModal(true)}
              className="px-3.5 py-2 rounded-full bg-[#00A896] hover:bg-[#009282] text-white text-xs font-extrabold shrink-0 cursor-pointer"
            >
              Ver mensaje
            </button>
          </div>
        )}

        {/* Resumen General 2 Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-1">
            <div className="flex items-center gap-2 text-emerald-600 mb-1">
              <BookOpen className="w-5 h-5" />
              <span className="text-[11px] font-bold text-slate-700">Estoy aprendiendo</span>
            </div>
            <span className="text-2xl font-black text-[#0F2942]">{exploredSkillsCount} de 10</span>
            <span className="text-[11px] text-slate-500 font-medium">habilidades exploradas</span>
          </div>

          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-1">
            <div className="flex items-center gap-2 text-indigo-600 mb-1">
              <LineChart className="w-5 h-5" />
              <span className="text-[11px] font-bold text-slate-700">Estoy practicando</span>
            </div>
            <span className="text-2xl font-black text-[#0F2942]">
              {totalCompletedPractices}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">prácticas realizadas</span>
          </div>
        </div>

        {/* Sección: Mis Habilidades (Las 10 habilidades completas) */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#0F2942]">
              Mis habilidades
            </h2>
            <span className="text-xs font-bold text-slate-400">10 habilidades clave</span>
          </div>

          {learnSkills.map((skill) => {
            const skillStepsCount = Object.keys(learnProgress[skill.id]?.steps || {}).length;
            const skillRealizedCount = logs.filter(l => l.skillId === skill.id && l.status === 'Realizada').length;
            const isCompleted = Boolean(completedSkills[skill.id]?.completed) || skillRealizedCount > 0;
            const filledBars = isCompleted ? 5 : Math.min(4, Math.ceil((skillStepsCount / 5) * 4));
            const isSkillUnified = true;

            return (
              <button
                key={skill.id}
                onClick={() => setSelectedSkillDetail(skill.id)}
                className={`bg-white rounded-3xl p-4 border shadow-xs flex items-center justify-between text-left group transition-all cursor-pointer ${
                  isSkillUnified
                    ? 'border-teal-200 hover:border-[#00A896]'
                    : 'border-slate-100 hover:border-amber-300'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className={`w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-100 flex items-center justify-center text-2xl relative ${
                    isSkillUnified ? 'bg-[#E0F7F6]' : 'bg-amber-50'
                  }`}>
                    <img 
                      src={`/${skill.id}/illustration_intro.png`} 
                      alt={skill.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />

                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-800 text-white text-[9px] font-black flex items-center justify-center">
                      {skill.number}
                    </span>
                  </div>

                  <div className="flex flex-col min-w-0 flex-1">
                    <h3 className="text-sm font-black text-[#0F2942] group-hover:text-amber-700 transition-colors truncate">
                      {skill.title}
                    </h3>
                    <span className="text-xs text-slate-500 font-medium truncate">
                      {skill.subtitle}
                    </span>

                    {/* Segmentos de progreso basados en datos reales */}
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((seg) => (
                        <div
                          key={seg}
                          className={`h-2 w-5 rounded-full ${
                            seg <= filledBars ? 'bg-[#00A896]' : 'bg-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-amber-600 flex-shrink-0 transition-colors ml-2" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
