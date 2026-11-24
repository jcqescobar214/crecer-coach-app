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
  ArrowRight
} from 'lucide-react';
import { getPracticeLogs, getLearningProgress } from '../data/planStorage';
import { learnSkills } from '../data/learnBank';

export default function ProgressScreen({ onSelectSkillToLearn, onRegisterPractice }) {
  const [selectedSkillDetail, setSelectedSkillDetail] = useState(null); // null | skillId
  const [detailTab, setDetailTab] = useState('progreso'); // 'progreso' | 'practicas'
  const [logs, setLogs] = useState([]);
  const [learnProgress, setLearnProgress] = useState({});

  useEffect(() => {
    setLogs(getPracticeLogs());
    setLearnProgress(getLearningProgress());
  }, []);

  const activeSkillId = selectedSkillDetail || 'conecta';
  const currentSkill = learnSkills.find(s => s.id === activeSkillId) || learnSkills[0];

  const activeLogs = logs.filter(l => l.skillId === activeSkillId || (!l.skillId && activeSkillId === 'conecta' && l.skillTitle !== 'Habla claro'));
  const activeCompletedCount = activeLogs.filter(l => l.status === 'Realizada').length;

  const totalCompletedPractices = logs.filter(l => l.status === 'Realizada').length;
  const exploredSkillsCount = Math.max(2, Object.keys(learnProgress).length);

  // Evolution message calculation for Conecta y juega
  const getConectaInsights = () => {
    // 1. Lo que has aprendido
    const conectaProg = learnProgress['conecta'] || {};
    const stepsCompleted = Object.keys(conectaProg.steps || {}).length;
    let aprendido = 'Revisaste las orientaciones para acompañar el juego de tu hijo.';
    if (conectaProg.quizCompleted || stepsCompleted >= 4) {
      aprendido = 'Identificaste cómo comentar y describir el juego sin darle instrucciones ni corregir su iniciativa.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste los principios de observar y acompañar sin dirigir el juego.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      const eligioText = latest.dejoElegir === 'si'
        ? 'permitiste que tu hijo eligiera cómo jugar'
        : latest.dejoElegir === 'a_veces'
        ? 'ofreciste algunas opciones de juego'
        : 'reportaste dificultad para dejar que tu hijo elija';
      const acompanoText = latest.acompanoSinDirigir === 'si'
        ? 'lo acompañaste sin darle instrucciones'
        : latest.acompanoSinDirigir === 'a_veces'
        ? 'en momentos diste algunas indicaciones'
        : 'te resultó difícil no dirigir el juego';

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${eligioText} y ${acompanoText}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${eligioText} y ${acompanoText}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Comparte dos minutos de juego siguiendo sus ideas. Antes de darle una instrucción, observa y comenta lo que está haciendo.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  
  // Evolution message calculation for Elogia
  const getElogiaInsights = () => {
    // 1. Lo que has aprendido
    const elogiaProg = learnProgress['elogia'] || {};
    const stepsCompleted = Object.keys(elogiaProg.steps || {}).length;
    let aprendido = 'Revisaste los principios para reconocer y elogiar conductas específicas de tu hijo.';
    if (elogiaProg.quizCompleted || stepsCompleted >= 5) {
      aprendido = 'Identificaste cómo elogiar de forma específica, inmediata y con entusiasmo cuando tu hijo realiza una conducta esperada.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste cómo observar una conducta positiva y acercarte para reconocerla.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      
      let elogioReport = '';
      if (latest.p3_oportunidad === 'si_elogio') {
        const comps = latest.p4_componentes || [];
        const count = comps.length;
        if (count >= 3) {
          elogioReport = 'elogiaste reconociendo la acción específica y con calidez';
        } else if (count > 0) {
          elogioReport = 'reconociste la conducta en el momento';
        } else {
          elogioReport = 'elogiaste la conducta observada';
        }
      } else if (latest.p3_oportunidad === 'si_no_elogio') {
        elogioReport = 'identificaste una oportunidad pero no alcanzaste a elogiar la conducta';
      } else {
        elogioReport = 'reportaste que no se presentó la oportunidad durante la rutina';
      }

      // Principios anteriores (P2-A y P2-B)
      let anteriorReport = '';
      if (latest.p2_a === 'si' && latest.p2_b === 'si') {
        anteriorReport = 'mantuviste una interacción tranquila y atenta';
      } else if (latest.p2_a === 'si' || latest.p2_b === 'si') {
        anteriorReport = 'acompañaste la rutina con presencia';
      } else if (latest.p2_a || latest.p2_b) {
        anteriorReport = 'reportaste dificultad para conectar antes de la rutina';
      }

      const combinedDetails = anteriorReport ? `${elogioReport} y ${anteriorReport}` : elogioReport;

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${combinedDetails}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${combinedDetails}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Observa a tu hijo durante la rutina de hoy y, en cuanto realice la conducta esperada, elógialo de forma específica e inmediata.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

    // Evolution message calculation for Habla claro (según especificación 3. Habla claro.docx)
  const getHablaClaroInsights = () => {
    // 1. Lo que has aprendido
    const hablaProg = learnProgress['habla_claro'] || {};
    const stepsCompleted = Object.keys(hablaProg.steps || {}).length;
    let aprendido = 'Revisaste los principios para formular peticiones claras y esperar con paciencia la respuesta de tu hijo.';
    if (hablaProg.quizCompleted || stepsCompleted >= 5) {
      aprendido = 'Identificaste cómo acercarte, hablar con calma y pedir una sola acción concreta a la vez.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste cómo dar una sola instrucción y esperar antes de repetir.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      
      let items = [];
      if (latest.p2_acercate_calma === 'si' || latest.seAcerco === 'si') {
        items.push('te acercaste con un tono sereno');
      } else if (latest.p2_acercate_calma === 'me_costo' || latest.seAcerco === 'le_costo') {
        items.push('reportaste que te costó acercarte');
      }

      if (latest.p3_una_accion === 'si' || latest.unaSolaCosa === 'si') {
        items.push('pediste una sola acción concreta');
      } else if (latest.p3_una_accion === 'me_costo' || latest.unaSolaCosa === 'varias_juntas') {
        items.push('reportaste dificultad para pedir una sola cosa');
      }

      const p4 = Array.isArray(latest.p4_despues) ? latest.p4_despues : [];
      if (p4.includes('reconoci_cuando')) {
        items.push('reconociste cuando lo hizo');
      }
      if (p4.includes('mostre_como')) {
        items.push('mostraste cómo hacerlo');
      }

      if (latest.p5_dificultad === 'acercarme') {
        items.push('identificaste como reto acercarte');
      } else if (latest.p5_dificultad === 'hablar_con_calma') {
        items.push('identificaste como reto mantener la calma');
      } else if (latest.p5_dificultad === 'dar_instruccion_concreta') {
        items.push('identificaste como reto la concreción de la orden');
      } else if (latest.p5_dificultad === 'esperar_respuesta') {
        items.push('identificaste como reto esperar antes de repetir');
      }

      const details = items.length > 0 ? items.join(', ') : 'aplicaste la petición en tu rutina diaria';

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Busca un momento cotidiano para acercarte a tu hijo, pedir una sola acción concreta y esperar su respuesta con calma.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Anticípate (según especificación 4. Anticípate.docx)
  const getAnticipateInsights = () => {
    // 1. Lo que has aprendido
    const antProg = learnProgress['anticipate'] || {};
    const stepsCompleted = Object.keys(antProg.steps || {}).length;
    let aprendido = 'Revisaste los principios para preparar el ambiente y avisar con tiempo las transiciones de tu hijo.';
    if (antProg.quizCompleted || stepsCompleted >= 5) {
      aprendido = 'Identificaste cómo preparar el ambiente, avisar con tiempo, ofrecer opciones y facilitar el comienzo de los cambios.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste cómo avisar antes del cambio y acompañar el primer paso.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      
      let items = [];
      if (latest.p2_preparaste === 'si') {
        items.push('preparaste la situación antes de avisar');
      } else if (latest.p2_preparaste === 'me_costo') {
        items.push('reportaste que te costó preparar el cambio');
      }

      if (latest.p3_avisaste === 'si') {
        items.push('avisaste con tiempo qué iba a pasar');
      } else if (latest.p3_avisaste === 'me_costo') {
        items.push('reportaste dificultad para avisar con tiempo');
      }

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        const p4TextMap = {
          ofreci_opciones: 'ofreciste dos opciones',
          ayude_comenzar: 'ayudaste a comenzar',
          instruccion_clara: 'diste una instrucción clara',
          reconoci_participacion: 'reconociste su participación',
          segui_iniciativa: 'seguiste su iniciativa'
        };
        const p4Items = p4.map(k => p4TextMap[k]).filter(Boolean);
        if (p4Items.length > 0) {
          items.push(`acciones aplicadas: ${p4Items.join(', ')}`);
        }
      } else {
        items.push('no registraste acciones adicionales en esta práctica');
      }

      if (latest.p5_dificultad === 'preparar_ambiente') {
        items.push('identificaste como reto preparar el ambiente');
      } else if (latest.p5_dificultad === 'avisar_con_tiempo') {
        items.push('identificaste como reto avisar con tiempo');
      } else if (latest.p5_dificultad === 'ofrecer_opciones') {
        items.push('identificaste como reto ofrecer opciones');
      } else if (latest.p5_dificultad === 'ayudar_a_comenzar') {
        items.push('identificaste como reto ayudar a comenzar');
      }

      const details = items.length > 0 ? items.join('; ') : 'aplicaste la anticipación en tu rutina diaria';

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Busca un momento del día en el que necesites ayudar a tu hijo a pasar de una actividad a otra, prepara lo necesario y avísale con tiempo.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Motiva (según especificación 5. Motiva.docx)
  const getMotivaInsights = () => {
    // 1. Lo que has aprendido
    const motProg = learnProgress['motiva'] || {};
    const stepsCompleted = Object.keys(motProg.steps || {}).length;
    let aprendido = 'Revisaste los principios para motivar a tu hijo con pequeños pasos y reconocer sus avances en el momento.';
    if (motProg.quizCompleted || stepsCompleted >= 5) {
      aprendido = 'Identificaste cómo elegir un primer paso posible, mostrarle cómo hacerlo, ofrecer ayuda necesaria y reconocer de inmediato sus avances.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste cómo comenzar con un paso pequeño que tu hijo pueda lograr y reconocer cada logro.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      
      let items = [];
      if (latest.p2_paso_posible === 'si') {
        items.push('comenzaste con un paso que tu hijo podía lograr');
      } else if (latest.p2_paso_posible === 'me_costo') {
        items.push('reportaste dificultad para elegir un primer paso alcanzable');
      }

      if (latest.p3_reconocio_avances === 'si') {
        items.push('reconociste sus avances en el momento');
      } else if (latest.p3_reconocio_avances === 'no_hubo_avance') {
        items.push('indicaste que todavía no hubo un avance que reconocer');
      } else if (latest.p3_reconocio_avances === 'me_costo') {
        items.push('te costó reconocer el avance en el momento');
      }

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        const p4TextMap = {
          preparar_necesario: 'preparaste lo necesario',
          instruccion_clara: 'diste una instrucción clara',
          mostre_ayude: 'mostraste cómo hacerlo',
          oportunidad_intentar: 'le diste oportunidad de intentar',
          reconoci_avances: 'reconociste los avances',
          segui_iniciativa: 'seguiste su iniciativa'
        };
        const p4Items = p4.map(k => p4TextMap[k]).filter(Boolean);
        if (p4Items.length > 0) {
          items.push(`acciones aplicadas: ${p4Items.join(', ')}`);
        }
      }

      if (latest.p5_dificultad === 'elegir_paso') {
        items.push('identificaste como reto elegir un paso posible');
      } else if (latest.p5_dificultad === 'dar_ayuda') {
        items.push('identificaste como reto dar la ayuda necesaria');
      } else if (latest.p5_dificultad === 'reconocer_avance') {
        items.push('identificaste como reto reconocer el avance');
      } else if (latest.p5_dificultad === 'no_exigir') {
        items.push('identificaste como reto no exigir demasiado');
      }

      const details = items.length > 0 ? items.join('; ') : 'aplicaste la motivación con pasos pequeños en tu rutina diaria';

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Elige una actividad cotidiana sencilla, acompáñalo en un primer paso y reconoce su esfuerzo en el momento.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Practiquen juntos (según especificación 6. Practiquemos juntos.docx)
  const getPractiquenJuntosInsights = () => {
    // 1. Lo que has aprendido
    const pjProg = learnProgress['practiquen_juntos'] || {};
    const stepsCompleted = Object.keys(pjProg.steps || {}).length;
    let aprendido = 'Revisaste los principios para acompañar el aprendizaje de tu hijo, ajustar la ayuda y retirarla poco a poco.';
    if (pjProg.quizCompleted || stepsCompleted >= 5) {
      aprendido = 'Identificaste cómo mostrar cuándo hace falta, darle tiempo para intentar, ajustar la ayuda a lo necesario y retirarla poco a poco.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste cómo dar oportunidad de intentar y acompañar solo en lo necesario.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      
      let items = [];
      if (latest.p2_mostro_como === 'si') {
        items.push('mostraste cómo hacerlo cuando lo necesitó');
      } else if (latest.p2_mostro_como === 'me_costo') {
        items.push('reportaste dificultad para mostrar el paso');
      } else if (latest.p2_mostro_como === 'no_necesito_demostracion') {
        items.push('tu hijo no necesitó demostración');
      }

      if (latest.p3_dio_tiempo === 'si') {
        items.push('le diste tiempo para intentar antes de intervenir');
      } else if (latest.p3_dio_tiempo === 'me_costo') {
        items.push('reportaste dificultad para esperar su intento');
      }

      const p4 = Array.isArray(latest.p4_acciones) ? latest.p4_acciones : [];
      if (p4.length > 0) {
        const p4TextMap = {
          preparar_necesario: 'preparaste lo necesario',
          instruccion_clara: 'diste una instrucción clara',
          mostre_como: 'mostraste cómo hacerlo',
          tiempo_intentar: 'le diste tiempo para intentar',
          ajuste_ayuda: 'ajustaste tu ayuda',
          reduje_ayuda: 'redujiste la ayuda cuando pudo avanzar',
          reconoci_esfuerzo: 'reconociste su esfuerzo o avance',
          segui_iniciativa: 'seguiste su iniciativa'
        };
        const p4Items = p4.map(k => p4TextMap[k]).filter(Boolean);
        if (p4Items.length > 0) {
          items.push(`acciones aplicadas: ${p4Items.join(', ')}`);
        }
      }

      if (latest.p5_dificultad === 'mostrar_como') {
        items.push('identificaste como reto mostrar cuándo hacía falta');
      } else if (latest.p5_dificultad === 'dejar_intentar') {
        items.push('identificaste como reto dejar que intentara');
      } else if (latest.p5_dificultad === 'ajustar_ayuda') {
        items.push('identificaste como reto ajustar la ayuda');
      } else if (latest.p5_dificultad === 'reducir_ayuda') {
        items.push('identificaste como reto reducir la ayuda poco a poco');
      }

      const details = items.length > 0 ? items.join('; ') : 'aplicaste la práctica compartida en tu rutina diaria';

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'Elige una acción sencilla que tu hijo esté aprendiendo, dale tiempo para intentar y acompáñalo solo en lo necesario.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Pon límites (según especificación 8. Pon limites.docx)
  const getPonLimitesInsights = () => {
    // 1. Lo que has aprendido
    const plProg = learnProgress['pon_limites'] || {};
    const stepsCompleted = Object.keys(plProg.steps || {}).length;
    let aprendido = 'Revisaste las orientaciones para establecer y sostener límites claros con respeto.';
    if (plProg.quizCompleted || stepsCompleted >= 5) {
      aprendido = 'Identificaste cómo comunicar una regla con pocas palabras, mantenerla con calma y sin ceder ante la protesta, cuidando la seguridad y enseñando una alternativa.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste los principios para expresar límites claros y sostenerlos con respeto ante la frustración o la queja.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      
      const limiteReport = latest.p2_limite_claro === 'si'
        ? 'comunicaste el límite con pocas palabras'
        : latest.p2_limite_claro === 'a_veces'
        ? 'expresaste el límite aunque con explicaciones adicionales'
        : 'reportaste dificultad para decir el límite de forma concreta';

      const sostenerReport = latest.p3_mantuvo_sin_ceder === 'si'
        ? 'mantuviste lo acordado con calma y respeto'
        : latest.p3_mantuvo_sin_ceder === 'no_hubo_protesta'
        ? 'tu hijo colaboró sin protestar'
        : latest.p3_mantuvo_sin_ceder === 'a_veces'
        ? 'te costó sostener la regla ante la insistencia'
        : 'cediste para terminar la protesta';

      const details = `${limiteReport} y ${sostenerReport}`;

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'En otra oportunidad, elige un solo límite, exprésalo con pocas palabras y mantén la calma mientras acompañas la emoción de tu hijo.';

    return { logrando: aprendido, fortaleciendo: aplicando, siguientePaso };
  };

  // Evolution message calculation for Da ejemplo (según especificación 7. Da ejemplo.docx)
  const getDaEjemploInsights = () => {
    // 1. Lo que has aprendido
    const deProg = learnProgress['da_ejemplo'] || {};
    const stepsCompleted = Object.keys(deProg.steps || {}).length;
    let aprendido = 'Revisaste las orientaciones para mostrar conductas cotidianas a tu hijo.';
    if (deProg.quizCompleted || stepsCompleted >= 5) {
      aprendido = 'Identificaste cómo mostrar un paso visible y concreto, invitar a intentar sin forzar y reconocer el esfuerzo.';
    } else if (stepsCompleted > 0) {
      aprendido = 'Revisaste los principios de modelar una sola acción visible en lugar de repetir una orden.';
    }

    // 2. Cómo lo estás aplicando
    let aplicando = 'Aún no has registrado prácticas de esta habilidad.';
    if (activeCompletedCount > 0) {
      const latest = activeLogs[0]?.answers || {};
      
      const modeloReport = latest.p2_paso_concreto === 'si'
        ? 'mostraste un paso concreto y fácil de observar'
        : latest.p2_paso_concreto === 'a_veces'
        ? 'mostraste el paso aunque diste explicaciones adicionales'
        : 'reportaste dificultad para mostrar una sola acción observable';

      const oportunidadReport = latest.p3_oportunidad_intentar === 'si'
        ? 'le diste la oportunidad de intentar'
        : latest.p3_oportunidad_intentar === 'no_hubo_oportunidad'
        ? 'no se dieron las condiciones para que probara'
        : latest.p3_oportunidad_intentar === 'a_veces'
        ? 'hiciste parte de la tarea por él'
        : 'te costó darle espacio para intentar';

      const details = `${modeloReport} y ${oportunidadReport}`;

      if (activeCompletedCount === 1) {
        aplicando = `En tu registro: ${details}.`;
      } else {
        aplicando = `En tus ${activeCompletedCount} prácticas registradas, en la más reciente: ${details}.`;
      }
    }

    // 3. Tu siguiente paso
    const latestReto = activeLogs[0]?.evaluation?.reto;
    const siguientePaso = latestReto || 'En otra situación cotidiana, muestra un paso diferente y deja espacio para que tu hijo participe.';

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
    : getGenericInsights();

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
        {/* Header con botón atrás */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <button 
            onClick={() => setSelectedSkillDetail(null)}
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
              {currentSkill.badge || `Habilidad ${currentSkill.number} de 9`}
            </span>
          </div>
          <div className="w-10 h-10 flex items-center justify-center text-xl">
            {isConecta || isElogia || isHablaClaro || isAnticipate || isMotiva || isPractiquenJuntos || isPonLimites || isDaEjemplo ? (
              <img src="/conecta/sprout_logo.png" alt="Sprout" className="w-7 h-7 object-contain" />
            ) : (
              <span>{currentSkill.emoji || '⭐'}</span>
            )}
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
                    {Object.keys(learnProgress[activeSkillId]?.steps || {}).length > 0 
                      ? Object.keys(learnProgress[activeSkillId]?.steps || {}).length 
                      : (isConecta || isElogia || isHablaClaro || isAnticipate || isMotiva || isPractiquenJuntos ? 3 : 1)}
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
                        {isConecta || isElogia || isHablaClaro || isAnticipate || isMotiva || isPractiquenJuntos ? 'Lo que has aprendido' : 'Lo que estás logrando'}
                      </span>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">{insights.logrando}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-blue-900 uppercase">
                        {isConecta || isElogia || isHablaClaro || isAnticipate || isMotiva || isPractiquenJuntos ? 'Cómo lo estás aplicando' : 'Lo que estás fortaleciendo'}
                      </span>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">{insights.fortaleciendo}</p>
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
              {totalCompletedPractices > 0 ? totalCompletedPractices : '1'}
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
            const isSkillConecta = skill.id === 'conecta';
            const isSkillElogia = skill.id === 'elogia';
            const isSkillHabla = skill.id === 'habla_claro';
            const isSkillAnticipate = skill.id === 'anticipate';
            const isSkillMotiva = skill.id === 'motiva';
            const isSkillPractiquenJuntos = skill.id === 'practiquen_juntos';
            const isSkillPonLimites = skill.id === 'pon_limites';
            const isSkillDaEjemplo = skill.id === 'da_ejemplo';
            const isSkillUnified = isSkillConecta || isSkillElogia || isSkillHabla || isSkillAnticipate || isSkillMotiva || isSkillPractiquenJuntos || isSkillPonLimites || isSkillDaEjemplo;
            const isSkillActive = isSkillUnified || learnProgress[skill.id];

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

                    {/* Segmentos de progreso */}
                    <div className="flex items-center gap-1 mt-2">
                      <div className={`h-2 w-5 rounded-full ${isSkillActive ? (isSkillConecta || isSkillElogia ? 'bg-[#00A896]' : 'bg-amber-500') : 'bg-slate-200'}`} />
                      <div className={`h-2 w-5 rounded-full ${isSkillActive ? (isSkillConecta ? 'bg-[#00A896]' : 'bg-amber-500') : 'bg-slate-200'}`} />
                      <div className={`h-2 w-5 rounded-full ${isSkillActive ? (isSkillConecta ? 'bg-[#00A896]/60' : 'bg-amber-500/60') : 'bg-slate-200'}`} />
                      <div className="h-2 w-5 rounded-full bg-slate-200" />
                      <div className="h-2 w-5 rounded-full bg-slate-200" />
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
