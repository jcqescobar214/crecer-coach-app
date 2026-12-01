import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ArrowRight, 
  Check, 
  Clock, 
  Sun, 
  CheckCircle2, 
  Lightbulb, 
  Flag, 
  RotateCcw,
  Sparkles,
  Eye,
  MessageCircle,
  Copy,
  Users,
  Ban,
  Hourglass,
  Calendar,
  AlertCircle,
  Heart,
  Repeat
} from 'lucide-react';
import { savePracticeLog, evaluatePractice, getSavedPlanHabits, savePlanHabit } from '../data/planStorage';
import { getSkillById } from '../data/learnBank';

export default function RegisterPracticeScreen({
  onBack,
  onComplete,
  onGoToPlan,
  onGoToProgress,
  onReviewSkill,
  skillId = 'conecta'
}) {
  const currentSkill = getSkillById(skillId);
  const isElogia = skillId === 'elogia';
  const isHablaClaro = skillId === 'habla_claro';
  const isConecta = skillId === 'conecta';
  const isMotiva = skillId === 'motiva';
  const isDaEjemplo = skillId === 'da_ejemplo';
  const isPractiquenJuntos = skillId === 'practiquen_juntos';
  const isAnticipate = skillId === 'anticipate';
  const isPonLimites = skillId === 'pon_limites';
  const isEnsenaQueHacer = skillId === 'ensena_que_hacer';
  const isSeConstante = skillId === 'se_constante';

  // Practice info from saved plan
  const savedHabits = getSavedPlanHabits();
  const currentHabit = savedHabits.find(h => h.skillId === skillId) || {
    title: currentSkill?.pruebaloHoy?.title || (isElogia ? 'Reconoce lo que hace bien' : isSeConstante ? 'Mi crianza, cada día' : isEnsenaQueHacer ? 'Enséñale otra forma' : isPonLimites ? 'Un límite claro y respetuoso' : isAnticipate ? 'Avisar antes del cambio' : isPractiquenJuntos ? 'Intentémoslo juntos' : isDaEjemplo ? 'Tu misión: muestra cómo se hace' : isHablaClaro ? 'Da una sola indicación' : isMotiva ? 'Un pequeño paso, integrando lo aprendido.' : '5 minutos juntos'),
    duration: (isElogia || isMotiva || isDaEjemplo || isPractiquenJuntos || isAnticipate || isPonLimites || isEnsenaQueHacer || isSeConstante) ? '2 minutos' : '5 minutos',
    timeOfDay: 'Tarde',
    description: currentSkill?.pruebaloHoy?.description || (isElogia ? 'Elige una actividad con tu hijo. Observa una conducta positiva y elógiala enseguida.' : isSeConstante
      ? 'Elige una situación cotidiana con tu hijo. Observa qué necesita y utiliza las estrategias que puedan ayudarte. Puedes combinar varias, ajustar tu respuesta y reconocer sus intentos.'
      : isEnsenaQueHacer
      ? 'Piensa en una situación en la que a tu hijo le cuesta actuar de manera adecuada. Elige qué podría hacer en su lugar y enséñaselo en un momento tranquilo. Muéstrale cómo hacerlo si lo necesita, dale oportunidad de practicar y reconoce sus intentos.'
      : isPonLimites
      ? 'Elige una situación cotidiana en la que sea necesario establecer o mantener un límite. Acércate, explica con pocas palabras qué no se permite y qué puede hacer tu hijo en su lugar. Acompaña su emoción, ofrece ayuda si la necesita y reconoce un intento de responder adecuadamente. Retoma las habilidades anteriores solo cuando correspondan.'
      : isAnticipate
      ? 'Elige una situación cotidiana en la que tu hijo deba pasar de una actividad a otra. Prepara los materiales y elimina distracciones. Acércate con amabilidad, dile qué va a pasar y facilita el inicio de la nueva actividad.'
      : isPractiquenJuntos
      ? 'Elige una acción sencilla que tu hijo esté aprendiendo. Prepara lo necesario, acércate y dale una instrucción clara y concreta. Muéstrale cómo empezar solo si lo necesita; déjalo intentar, ayúdalo en lo necesario y reconoce su esfuerzo o sus avances. Cuando pueda, prueba a darle un poco menos de ayuda.'
      : isDaEjemplo
      ? 'Elige una situación cotidiana en la que quieras enseñar una conducta a tu hijo. Muéstrale un paso sencillo, invítalo a intentarlo y reconoce lo que haga. Puedes aprovechar lo que ya aprendiste: conectar y jugar, elogiar, hablar claro y anticipar. No tienes que usar todas las habilidades; aplica las que resulten útiles en ese momento.'
      : isHablaClaro 
      ? 'Acércate a su altura, habla con calma y pide una sola acción concreta y comprensible. Espera su respuesta antes de repetir.'
      : isMotiva
      ? 'Elige algo que tu hijo esté aprendiendo. Prepara lo necesario, acércate y dale una instrucción clara y concreta, pidiéndole una sola acción que pueda realizar. Ayúdalo si lo necesita y reconoce de inmediato su avance.'
      : 'Deja que tu hijo elija un juego seguro. Acompáñalo sin dirigir.')
  };

  // Form states - General & Conecta
  const [pudoJugar, setPudoJugar] = useState(null); // null | 'si' | 'hoy_no'
  const [dejoElegir, setDejoElegir] = useState(null); // null | 'si' | 'a_veces' | 'costo'
  const [acompanoSinDirigir, setAcompanoSinDirigir] = useState(null); // null | 'si' | 'a_veces' | 'costo'
  const [participacion, setParticipacion] = useState([]); // opcional 0..4: ['observe', 'comente', 'imite', 'comparti']
  const [dificultad, setDificultad] = useState(null); // null | 'no_instrucciones' | 'mantener_atencion' | 'seguir_iniciativa' | 'nada'
  const [formError, setFormError] = useState('');
  const [showReschedulePicker, setShowReschedulePicker] = useState(false);
  const [newRescheduleMoment, setNewRescheduleMoment] = useState('tarde');

  const toggleParticipacion = (id) => {
    setParticipacion(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      if (arr.includes(id)) {
        return arr.filter(item => item !== id);
      }
      return [...arr, id];
    });
  };

  const handleConfirmReschedule = () => {
    savePlanHabit({
      ...currentHabit,
      skillId,
      skillTitle: currentSkill?.title || currentHabit.skillTitle,
      timeOfDay: newRescheduleMoment === 'manana' ? 'Mañana' 
               : newRescheduleMoment === 'tarde' ? 'Tarde' 
               : newRescheduleMoment === 'noche' ? 'Noche' 
               : 'Elegir después',
      status: 'Pendiente'
    });
    (onGoToPlan || onComplete)?.();
  };

  // Form states - Elogia (sin preselección obligatoria)
  const elogiaActivityKey = currentHabit.activityKey || 'jugar';
  const [p2aElogia, setP2aElogia] = useState(null); // null | 'si' | 'a_veces' | 'costo'
  const [p2bElogia, setP2bElogia] = useState(null); // null | 'si' | 'a_veces' | 'costo'
  const [oportunidadElogio, setOportunidadElogio] = useState(null); // null | 'elogio' | 'no_elogio' | 'no_oportunidad'
  const [comoElogio, setComoElogio] = useState([]); // opcional 0..5 sin marcas automáticas
  const [dificultadElogia, setDificultadElogia] = useState(null); // null | 'nada' | 'especificidad' | 'inmediatez' | 'entusiasmo' | 'oportunidades' | 'habilidad_anterior'

  const toggleComoElogio = (id) => {
    setComoElogio(prev => {
      const arr = Array.isArray(prev) ? prev : [prev];
      if (arr.includes(id)) {
        return arr.filter(item => item !== id);
      } else {
        return [...arr, id];
      }
    });
  };

  // Form states - Habla Claro (sin preselección obligatoria)
  const [seAcerco, setSeAcerco] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [unaSolaCosa, setUnaSolaCosa] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [accionesHablaClaro, setAccionesHablaClaro] = useState([]); // opcional 0..5 sin marcas automáticas
  const [dificultadHabla, setDificultadHabla] = useState(null); // null | 'acercarme' | 'hablar_con_calma' | 'dar_instruccion_concreta' | 'esperar_respuesta' | 'nada'

  const toggleAccionHablaClaro = (id) => {
    setAccionesHablaClaro(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      if (arr.includes(id)) {
        return arr.filter(item => item !== id);
      } else {
        return [...arr, id];
      }
    });
  };

  // Form states - Motiva (sin preselección obligatoria)
  const [comenzoPasoPosible, setComenzoPasoPosible] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [reconocioAvances, setReconocioAvances] = useState(null); // null | 'si' | 'a_veces' | 'me_costo' | 'no_hubo_avance'
  const [accionesMotiva, setAccionesMotiva] = useState([]); // opcional 0..7: ['preparar_necesario', 'instruccion_clara', 'mostre_primer_paso', 'ofreci_ayuda', 'oportunidad_intentar', 'reconoci_avances', 'segui_iniciativa']
  const [dificultadMotiva, setDificultadMotiva] = useState(null); // null | 'elegir_paso' | 'dar_ayuda' | 'reconocer_avance' | 'no_exigir' | 'nada'
  const [motivaInconsistencyError, setMotivaInconsistencyError] = useState('');

  const toggleAccionMotiva = (id) => {
    setAccionesMotiva(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      if (arr.includes(id)) {
        return arr.filter(item => item !== id);
      } else {
        return [...arr, id];
      }
    });
  };

  // Form states - Da Ejemplo (sin preselección obligatoria)
  const [pasoConcreto, setPasoConcreto] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [oportunidadIntentar, setOportunidadIntentar] = useState(null); // null | 'si' | 'a_veces' | 'me_costo' | 'no_hubo_oportunidad'
  const [herramientasDaEjemplo, setHerramientasDaEjemplo] = useState([]); // opcional 0-5 codes: 'A', 'B', 'C', 'D', 'E'
  const [dificultadDaEjemplo, setDificultadDaEjemplo] = useState(null); // null | 'mostrar_solo_un_paso' | 'darle_tiempo_intentar' | 'reconocer_su_intento' | 'adaptar_el_ejemplo' | 'nada'

  const toggleHerramientaDaEjemplo = (code) => {
    setHerramientasDaEjemplo(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      if (arr.includes(code)) {
        return arr.filter(item => item !== code);
      } else {
        return [...arr, code];
      }
    });
  };

  // Form states - Practiquemos juntos (sin preselección obligatoria)
  const [ajustoAyuda, setAjustoAyuda] = useState(null); // null | 'si' | 'a_veces' | 'me_costo' | 'no_necesito_ayuda'
  const [dioTiempoIntentar, setDioTiempoIntentar] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [accionesPractiquenJuntos, setAccionesPractiquenJuntos] = useState([]); // opcional 0..9
  const [dificultadPractiquenJuntos, setDificultadPractiquenJuntos] = useState(null); // null | 'mostrar_como' | 'dejar_intentar' | 'ajustar_ayuda' | 'reducir_ayuda' | 'nada'
  const [practiquenJuntosInconsistencyError, setPractiquenJuntosInconsistencyError] = useState('');

  const toggleAccionPractiquenJuntos = (id) => {
    setAccionesPractiquenJuntos(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      if (arr.includes(id)) {
        return arr.filter(item => item !== id);
      } else {
        return [...arr, id];
      }
    });
  };

  // Form states - Anticípate (sin preselección obligatoria)
  const [preparasteSituacion, setPreparasteSituacion] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [avisasteQuePasaria, setAvisasteQuePasaria] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [accionesAnticipate, setAccionesAnticipate] = useState([]); // opcional 0..5
  const [dificultadAnticipate, setDificultadAnticipate] = useState(null); // null | 'nada' | 'preparar_ambiente' | 'avisar_con_tiempo' | 'ofrecer_opciones' | 'ayudar_a_comenzar'

  const toggleAccionAnticipate = (id) => {
    setAccionesAnticipate(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      if (arr.includes(id)) {
        return arr.filter(item => item !== id);
      } else {
        return [...arr, id];
      }
    });
  };

  // Form states - Pon Límites (Habilidad 9 · sin preselección obligatoria)
  const [limiteClaro, setLimiteClaro] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [mantuvoSinCeder, setMantuvoSinCeder] = useState(null); // null | 'si' | 'a_veces' | 'me_costo' | 'no_hubo_protesta'
  const [accionesPonLimites, setAccionesPonLimites] = useState([]); // opcional 0-9 codes: 'A'..'I'
  const [dificultadPonLimites, setDificultadPonLimites] = useState(null); // null | 'calma' | 'claridad' | 'sostener' | 'seguridad_alternativa' | 'nada'
  const [ponLimitesInconsistencyError, setPonLimitesInconsistencyError] = useState('');

  const toggleAccionPonLimites = (code) => {
    setAccionesPonLimites(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      if (arr.includes(code)) {
        return arr.filter(item => item !== code);
      } else {
        return [...arr, code];
      }
    });
  };

  // Form states - Enseña qué hacer (Habilidad 8 · especificación definitiva, sin preselección obligatoria)
  const [eligioAlternativa, setEligioAlternativa] = useState(null); // null | 'si' | 'a_veces' | 'me_costo' | 'ya_tenia_alternativa'
  const [oportunidadAlternativa, setOportunidadAlternativa] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [accionesEnsenaQueHacer, setAccionesEnsenaQueHacer] = useState([]); // opcional 0..9: A1..A9
  const [dificultadEnsenaQueHacer, setDificultadEnsenaQueHacer] = useState(null); // null | 'elegir_alternativa' | 'dar_oportunidad' | 'ensenar_como' | 'reconocer_responder' | 'nada'

  const toggleAccionEnsenaQueHacer = (code) => {
    setAccionesEnsenaQueHacer(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      return arr.includes(code) ? arr.filter(i => i !== code) : [...arr, code];
    });
  };

  // Form states - Sé constante (Habilidad 10 · especificación definitiva, sin preselección obligatoria)
  const [eligioEstrategias, setEligioEstrategias] = useState(null); // null | 'si' | 'a_veces' | 'me_costo'
  const [mantuvoAjusto, setMantuvoAjusto] = useState(null); // null | 'si' | 'a_veces' | 'me_costo' | 'no_necesario_ajustes'
  const [accionesSeConstante, setAccionesSeConstante] = useState([]); // opcional 0..10: 'A'..'J'
  const [dificultadSeConstante, setDificultadSeConstante] = useState(null); // null | 'elegir_estrategias' | 'mantener_ajustar' | 'retomar_dificultad' | 'otro_contexto' | 'nada'

  const toggleAccionSeConstante = (code) => {
    setAccionesSeConstante(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      return arr.includes(code) ? arr.filter(i => i !== code) : [...arr, code];
    });
  };

  // Result state
  const [evaluationResult, setEvaluationResult] = useState(null);

  const handleSubmit = () => {
    if (!pudoJugar) {
      setFormError('Por favor selecciona una respuesta en la pregunta 1 antes de guardar.');
      return;
    }

    if (isMotiva && pudoJugar === 'si') {
      if (!comenzoPasoPosible || !reconocioAvances || !dificultadMotiva) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
      if (reconocioAvances === 'no_hubo_avance' && accionesMotiva.includes('reconoci_avances')) {
        setMotivaInconsistencyError('Has indicado que «No hubo un avance que reconocer» en la pregunta 3, por lo que no es compatible marcar «Reconocí los avances que consiguió» en la pregunta 4. Por favor revisa estas respuestas antes de guardar.');
        return;
      }
      if (reconocioAvances === 'no_hubo_avance' && dificultadMotiva === 'reconocer_avance') {
        setMotivaInconsistencyError('Has indicado que «No hubo un avance que reconocer» en la pregunta 3 y a la vez que lo más difícil fue «Reconocer el avance» en la pregunta 5. Por favor revisa la pregunta 5 antes de guardar.');
        return;
      }
    }
    setMotivaInconsistencyError('');

    if (isConecta && pudoJugar === 'si') {
      if (!dejoElegir || !acompanoSinDirigir || !dificultad) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
    }

    if (isElogia && pudoJugar === 'si') {
      if (!p2aElogia || !p2bElogia || !oportunidadElogio || !dificultadElogia) {
        setFormError('Por favor completa las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
    }

    if (isHablaClaro && pudoJugar === 'si') {
      if (!seAcerco || !unaSolaCosa || !dificultadHabla) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
      if (accionesHablaClaro.includes('reconoci_cuando') && accionesHablaClaro.includes('no_realizo_accion')) {
        setFormError('Seleccionaste al mismo tiempo «Reconocí cuando lo hizo» y «Mi hijo no realizó la acción» en la pregunta 4. Por favor revisa tu selección antes de guardar.');
        return;
      }
    }

    if (isAnticipate && pudoJugar === 'si') {
      if (!preparasteSituacion || !avisasteQuePasaria || !dificultadAnticipate) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
    }

    if (isDaEjemplo && pudoJugar === 'si') {
      if (!pasoConcreto || !oportunidadIntentar || !dificultadDaEjemplo) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
    }

    if (isPractiquenJuntos && pudoJugar === 'si') {
      if (!ajustoAyuda || !dioTiempoIntentar || !dificultadPractiquenJuntos) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
      if (ajustoAyuda === 'no_necesito_ayuda' && accionesPractiquenJuntos.includes('ajuste_ayuda')) {
        setPractiquenJuntosInconsistencyError('En la pregunta 2 indicaste «No necesitó ayuda» y en la pregunta 4 marcaste «Ajusté la ayuda a lo que necesitaba». Por favor revisa las preguntas 2 y 4 antes de guardar.');
        return;
      }
      if (ajustoAyuda === 'no_necesito_ayuda' && accionesPractiquenJuntos.includes('reduje_ayuda')) {
        setPractiquenJuntosInconsistencyError('En la pregunta 2 indicaste «No necesitó ayuda» y en la pregunta 4 marcaste «Reduje una ayuda cuando pudo avanzar». Por favor revisa las preguntas 2 y 4 antes de guardar.');
        return;
      }
      if (ajustoAyuda === 'no_necesito_ayuda' && dificultadPractiquenJuntos === 'ajustar_ayuda') {
        setPractiquenJuntosInconsistencyError('En la pregunta 2 indicaste «No necesitó ayuda» y en la pregunta 5 elegiste «Ajustar la ayuda». Por favor revisa las preguntas 2 y 5 antes de guardar.');
        return;
      }
      if (ajustoAyuda === 'no_necesito_ayuda' && dificultadPractiquenJuntos === 'reducir_ayuda') {
        setPractiquenJuntosInconsistencyError('En la pregunta 2 indicaste «No necesitó ayuda» y en la pregunta 5 elegiste «Reducir la ayuda poco a poco». Por favor revisa las preguntas 2 y 5 antes de guardar.');
        return;
      }
    }
    setPractiquenJuntosInconsistencyError('');

    if (isPonLimites && pudoJugar === 'si') {
      if (!limiteClaro || !mantuvoSinCeder || !dificultadPonLimites) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
      if (mantuvoSinCeder === 'no_hubo_protesta' && dificultadPonLimites === 'sostener') {
        setPonLimitesInconsistencyError('En la pregunta 3 indicaste «No hubo protesta» y en la pregunta 5 seleccionaste «Sostenerlo ante la protesta». Por favor revisa ambas respuestas antes de guardar.');
        return;
      }
    }
    setPonLimitesInconsistencyError('');

    if (isEnsenaQueHacer && pudoJugar === 'si') {
      if (!eligioAlternativa || !oportunidadAlternativa || !dificultadEnsenaQueHacer) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
    }

    if (isSeConstante && pudoJugar === 'si') {
      if (!eligioEstrategias || !mantuvoAjusto || !dificultadSeConstante) {
        setFormError('Por favor responde las preguntas 2, 3 y 5 antes de guardar tu práctica.');
        return;
      }
    }

    const answers = isElogia ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      actividad: elogiaActivityKey,
      p2a: p2aElogia,
      p2b: p2bElogia,
      oportunidadElogio,
      comoElogio: oportunidadElogio === 'elogio' && Array.isArray(comoElogio) ? comoElogio : [],
      dificultad: dificultadElogia
    } : isHablaClaro ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_acercate_calma: seAcerco,
      seAcerco,
      p3_una_accion: unaSolaCosa,
      unaSolaCosa,
      p4_despues: accionesHablaClaro,
      p5_dificultad: dificultadHabla,
      dificultad: dificultadHabla
    } : isMotiva ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      pudoProponerPaso: pudoJugar,
      p2_paso_posible: comenzoPasoPosible,
      comenzoPasoPosible,
      p3_reconocio_avances: reconocioAvances,
      reconocioAvances,
      p4_acciones: accionesMotiva,
      p5_dificultad: dificultadMotiva,
      dificultad: dificultadMotiva
    } : isDaEjemplo ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_paso_concreto: pasoConcreto,
      pasoConcreto,
      p3_oportunidad_intentar: oportunidadIntentar,
      oportunidadIntentar,
      p4_herramientas: herramientasDaEjemplo,
      herramientasDaEjemplo,
      p5_dificultad: dificultadDaEjemplo,
      dificultad: dificultadDaEjemplo
    } : isPractiquenJuntos ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_ajusto_ayuda: ajustoAyuda,
      ajustoAyuda,
      p3_dio_tiempo: dioTiempoIntentar,
      dioTiempoIntentar,
      p4_acciones: accionesPractiquenJuntos,
      accionesPractiquenJuntos,
      p5_dificultad: dificultadPractiquenJuntos,
      dificultadPractiquenJuntos,
      dificultad: dificultadPractiquenJuntos
    } : isAnticipate ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_preparaste: preparasteSituacion,
      preparasteSituacion,
      p3_avisaste: avisasteQuePasaria,
      avisasteQuePasaria,
      p4_acciones: accionesAnticipate,
      p5_dificultad: dificultadAnticipate,
      dificultad: dificultadAnticipate
    } : isPonLimites ? {
      p1_pudo: pudoJugar,
      p2_limite_claro: limiteClaro,
      p3_mantuvo_sin_ceder: mantuvoSinCeder,
      p4_acciones: accionesPonLimites,
      p5_dificultad: dificultadPonLimites,
      limiteClaro,
      mantuvoSinCeder,
      dificultad: dificultadPonLimites
    } : isEnsenaQueHacer ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_eligio_alternativa: eligioAlternativa,
      eligioAlternativa,
      p3_oportunidad_practica: oportunidadAlternativa,
      oportunidadAlternativa,
      p4_acciones: accionesEnsenaQueHacer,
      accionesEnsenaQueHacer,
      p5_dificultad: dificultadEnsenaQueHacer,
      dificultadEnsenaQueHacer,
      dificultad: dificultadEnsenaQueHacer
    } : isSeConstante ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_eligio_estrategias: eligioEstrategias,
      eligioEstrategias,
      p3_mantuvo_ajusto: mantuvoAjusto,
      mantuvoAjusto,
      p4_acciones: accionesSeConstante,
      accionesSeConstante,
      p5_dificultad: dificultadSeConstante,
      dificultadSeConstante,
      dificultad: dificultadSeConstante
    } : {
      pudoJugar,
      dejoElegir,
      acompanoSinDirigir,
      participacion: Array.isArray(participacion) ? participacion : [],
      dificultad
    };

    const result = evaluatePractice(skillId, answers);
    
    // Save to logs
    savePracticeLog({
      skillId,
      skillTitle: currentSkill?.title || 'Conecta y juega',
      habitTitle: currentHabit.title,
      duration: currentHabit.duration || '5 minutos',
      timeOfDay: currentHabit.timeOfDay || 'Tarde',
      pudoJugar,
      answers,
      evaluation: result,
      status: result.status
    });

    setFormError('');
    setEvaluationResult(result);
  };

  // If evaluation result is ready, show Screen 13 (Feedback)
  if (evaluationResult) {
    const isHoyNoResult = evaluationResult.type === 'hoy_no' || evaluationResult.status === 'Reprogramada' || evaluationResult.status === 'No realizada';
    const showThreeCards = !isHoyNoResult || Boolean(evaluationResult.useThreeCardsOnE7);

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto w-full relative pb-10 animate-fadeIn">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer"
            aria-label="Volver"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>
          <div className="flex flex-col items-center">
            <span className="text-base font-black tracking-wider text-[#0F2942] uppercase">
              CRECER
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {`${currentSkill?.badge || 'Habilidad 1 de 10'} · ${currentSkill?.title || 'Conecta y juega'}`}
            </span>
          </div>
          <div className="w-10 h-10 flex items-center justify-center">
            <img src="/conecta/sprout_logo.png" alt="Crecer" className="w-7 h-7 object-contain" />
          </div>
        </header>

        <div className="p-4 flex flex-col gap-4">
          {/* Encabezado neutro / contextual */}
          <div className="bg-gradient-to-b from-[#E8F8F7] to-white rounded-3xl p-4 border border-[#C8EEEC] flex items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-white border border-[#C8EEEC] p-2 flex items-center justify-center flex-shrink-0">
              <img
                src="/conecta/sprout_logo.png"
                alt="Crecer"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black text-[#0F2942] tracking-tight">
                {evaluationResult.headerTitle || (isHoyNoResult ? 'Puedes intentarlo en otro momento' : 'Retroalimentación de tu práctica')}
              </span>
              <p className="text-xs font-medium text-slate-600 mt-0.5 leading-snug">
                {currentSkill?.title || 'Conecta y juega'} · {currentHabit.title}
              </p>
            </div>
          </div>

          {!showThreeCards ? (
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col gap-3">
              <p className="text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-line">
                {evaluationResult.message || 'Hoy no pudiste realizar la actividad. Puedes intentarlo en otro momento.'}
              </p>
            </div>
          ) : (
            <>
              {/* Tarjeta 1: Lo que hiciste bien */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-full bg-[#E0F7F6] text-[#00A896] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="text-sm font-black text-[#0F2942] tracking-tight mb-1">
                    Lo que hiciste bien
                  </h3>
                  <div className="max-h-48 overflow-y-auto pr-1">
                    <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-line">
                      {evaluationResult.bien}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tarjeta 2: Tu recomendación */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Lightbulb className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="text-sm font-black text-[#0F2942] tracking-tight mb-1">
                    Tu recomendación
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-line">
                    {evaluationResult.recomendacion}
                  </p>
                </div>
              </div>

              {/* Tarjeta 3: Tu próximo reto */}
              <div className="bg-amber-50/60 rounded-3xl p-4 border border-amber-200/70 shadow-xs flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Flag className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="text-sm font-black text-[#0F2942] tracking-tight mb-1">
                    Tu próximo reto
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-line">
                    {evaluationResult.reto}
                  </p>
                </div>
              </div>

              {/* Bloque opcional: Ayuda correctiva por dificultad reiterada (H2 Elogia) */}
              {evaluationResult.correctiveHelp && (
                <div className="bg-indigo-50/70 rounded-3xl p-4 border border-indigo-200/80 shadow-xs flex flex-col gap-2">
                  <h3 className="text-sm font-black text-[#0F2942] tracking-tight">
                    {evaluationResult.correctiveHelp.title || 'Un consejo para tu próxima práctica'}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                    {evaluationResult.correctiveHelp.text}
                  </p>
                  {onReviewSkill && (
                    <button
                      onClick={() => onReviewSkill(evaluationResult.correctiveHelp.reviewSkillId || skillId, evaluationResult.correctiveHelp.reviewStep ?? 3)}
                      className="self-start text-xs font-extrabold text-[#00A896] hover:underline cursor-pointer mt-1"
                    >
                      {evaluationResult.correctiveHelp.ctaLabel || 'Repasa cómo hacerlo'}
                    </button>
                  )}
                </div>
              )}
            </>
          )}

          {/* Botones de acción */}
          <div className="flex flex-col gap-2.5 mt-2">
            {isHoyNoResult ? (
              <>
                {!showReschedulePicker ? (
                  <>
                    <button
                      onClick={() => setShowReschedulePicker(true)}
                      className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-5 h-5" strokeWidth={2.5} />
                      <span>Reprogramar práctica</span>
                    </button>
                    <button
                      onClick={() => (onGoToPlan || onComplete)?.()}
                      className="w-full text-slate-600 hover:text-slate-900 font-bold text-sm py-3 text-center transition-colors cursor-pointer"
                    >
                      Volver a Mi plan
                    </button>
                  </>
                ) : (
                  <div className="bg-white rounded-3xl p-4 border border-slate-200 flex flex-col gap-3 animate-fadeIn">
                    <span className="text-xs font-extrabold text-[#0F2942]">
                      Elige el nuevo momento para practicar:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'manana', label: 'Mañana' },
                        { id: 'tarde', label: 'Tarde' },
                        { id: 'noche', label: 'Noche' },
                        { id: 'despues', label: 'Elegir después' }
                      ].map(m => (
                        <button
                          key={m.id}
                          onClick={() => setNewRescheduleMoment(m.id)}
                          className={`py-2.5 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                            newRescheduleMoment === m.id
                              ? 'bg-[#EBF7F5] border-[#00A896] text-[#00A896]'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleConfirmReschedule}
                        className="flex-1 bg-[#00A896] hover:bg-[#009282] text-white font-extrabold text-xs py-3 rounded-full transition-all cursor-pointer"
                      >
                        Guardar en Mi plan
                      </button>
                      <button
                        onClick={() => setShowReschedulePicker(false)}
                        className="px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-full cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <button
                  onClick={() => (onGoToProgress || onComplete)?.(skillId)}
                  className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </button>
                <button
                  onClick={() => (onGoToPlan || onBack)?.()}
                  className="w-full text-slate-600 hover:text-slate-900 font-bold text-sm py-3 text-center transition-colors cursor-pointer"
                >
                  Volver a Mi plan
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Questionnaire form (Screen 12)
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto w-full relative pb-12 animate-fadeIn">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#E0F7F6] text-[#00A896] hover:bg-[#cbf1ef] flex items-center justify-center transition-all cursor-pointer"
          aria-label="Volver"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-base font-black tracking-wider text-[#0F2942] uppercase">
            CRECER
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            Mi plan
          </span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center">
          <img src="/conecta/sprout_logo.png" alt="Sprout" className="w-7 h-7 object-contain" />
        </div>
      </header>

      <div className="p-4 flex flex-col gap-4">
        {/* Título de la pantalla */}
        <div>
          <h1 className="text-2xl font-black text-[#0F2942] tracking-tight">
            Registrar mi práctica
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
            Cuéntanos cómo te fue. Esto nos ayudará a darte recomendaciones para la próxima vez.
          </p>
        </div>

        {/* Tarjeta resumen de la práctica activa */}
        <div className="bg-[#FFFBEB] rounded-3xl p-4 border border-amber-200/70 shadow-xs flex flex-col gap-2.5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white border border-amber-200 p-2 flex items-center justify-center flex-shrink-0">
              <img 
                src={currentHabit.icon || (isElogia ? "/elogia/tab_juguetes.png" : isSeConstante ? "/se_constante/tab_dormir.png" : isEnsenaQueHacer ? "/ensena_que_hacer/tab_correr.png" : isPonLimites ? "/pon_limites/tab_dulce.png" : isAnticipate ? "/anticipate/tab_juguetes.png" : isPractiquenJuntos ? "/practiquen_juntos/tab_lonchera.png" : isDaEjemplo ? "/da_ejemplo/tab_prisa.png" : isHablaClaro ? "/habla_claro/card_una_a_la_vez.png" : isMotiva ? "/motiva/tab_vestirse.png" : "/conecta/icon_blocks.png")} 
                alt="Icono" 
                className="w-full h-full object-contain" 
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-extrabold uppercase text-amber-700">
                {currentSkill?.title || 'Conecta y juega'}
              </span>
              <h2 className="text-base font-black text-[#0F2942]">
                {currentHabit.title}
              </h2>
              <p className="text-xs text-slate-600 line-clamp-1">
                {currentHabit.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-amber-200/50 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span className="font-semibold text-slate-700">Duración: {currentHabit.duration || '5 minutos'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Sun className="w-3.5 h-3.5 text-amber-600" />
              <span className="font-semibold text-slate-700">Momento: {currentHabit.timeOfDay || 'Elegir después'}</span>
            </div>
          </div>
        </div>

        {/* Pregunta 1 */}
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#008980] text-white text-xs font-black flex items-center justify-center">
              1
            </span>
            <h3 className="text-sm font-extrabold text-[#0F2942]">
              {isElogia ? '¿Pudiste realizar la actividad que elegiste?' : isSeConstante ? '¿Pudiste realizar tu última práctica de CRECER?' : isEnsenaQueHacer ? '¿Pudiste realizar la práctica?' : isPonLimites ? '¿Pudiste practicar un límite claro con tu hijo?' : isAnticipate ? '¿Pudiste realizar la práctica?' : isPractiquenJuntos ? '¿Pudiste realizar la práctica?' : isDaEjemplo ? '¿Pudiste practicar cómo mostrarle una conducta a tu hijo?' : isMotiva ? '¿Pudiste realizar la práctica?' : isHablaClaro ? '¿Pudiste practicar una instrucción clara con tu hijo?' : '¿Pudiste compartir un momento de juego?'}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-1">
            <button
              onClick={() => setPudoJugar('si')}
              className={`p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                pudoJugar === 'si'
                  ? 'bg-[#EBF7F5] border-[#008980] shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-[#0F2942]">Sí</span>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  pudoJugar === 'si' ? 'bg-[#008980] text-white' : 'border border-slate-300'
                }`}>
                  {pudoJugar === 'si' && <Check className="w-3 h-3" strokeWidth={3} />}
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-600">
                {isElogia ? 'Realicé la actividad con mi hijo.' : isSeConstante ? 'Sostuve la misma respuesta con firmeza serena y cariño.' : isEnsenaQueHacer ? 'Le dije la acción positiva que esperaba ver.' : isPonLimites ? 'Comuniqué el límite y lo mantuve con respeto.' : isAnticipate ? 'Sí, preparé el cambio y avisé con tiempo.' : isPractiquenJuntos ? 'Acompañé la práctica y le di oportunidad de intentar.' : isDaEjemplo ? 'Mostré un paso y le di la oportunidad de probarlo.' : isMotiva ? 'Comencé con un paso posible y reconocí su avance.' : isHablaClaro ? 'Sí, busqué una oportunidad para dar una instrucción.' : 'Compartí un momento de juego con mi hijo.'}
              </span>
            </button>

            <button
              onClick={() => {
                setPudoJugar('hoy_no');
                setDejoElegir(null);
                setAcompanoSinDirigir(null);
                setParticipacion([]);
                setDificultad(null);
                setP2aElogia(null);
                setP2bElogia(null);
                setOportunidadElogio(null);
                setComoElogio([]);
                setDificultadElogia(null);
                setSeAcerco(null);
                setUnaSolaCosa(null);
                setAccionesHablaClaro([]);
                setDificultadHabla(null);
                setPreparasteSituacion(null);
                setAvisasteQuePasaria(null);
                setAccionesAnticipate([]);
                setDificultadAnticipate(null);
                setPasoConcreto(null);
                setOportunidadIntentar(null);
                setHerramientasDaEjemplo([]);
                setDificultadDaEjemplo(null);
                setComenzoPasoPosible(null);
                setReconocioAvances(null);
                setAccionesMotiva([]);
                setDificultadMotiva(null);
                setMotivaInconsistencyError('');
                setAjustoAyuda(null);
                setDioTiempoIntentar(null);
                setAccionesPractiquenJuntos([]);
                setDificultadPractiquenJuntos(null);
                setPractiquenJuntosInconsistencyError('');
                setEligioAlternativa(null);
                setOportunidadAlternativa(null);
                setAccionesEnsenaQueHacer([]);
                setDificultadEnsenaQueHacer(null);
                setLimiteClaro(null);
                setMantuvoSinCeder(null);
                setAccionesPonLimites([]);
                setDificultadPonLimites(null);
                setPonLimitesInconsistencyError('');
                setEligioEstrategias(null);
                setMantuvoAjusto(null);
                setAccionesSeConstante([]);
                setDificultadSeConstante(null);
                setFormError('');
              }}
              className={`p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                pudoJugar === 'hoy_no'
                  ? 'bg-rose-50 border-rose-400 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-[#0F2942]">Hoy no</span>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  pudoJugar === 'hoy_no' ? 'bg-rose-500 text-white' : 'border border-slate-300'
                }`}>
                  {pudoJugar === 'hoy_no' && <Check className="w-3 h-3" strokeWidth={3} />}
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-600">
                No pude hacerlo en esta ocasión.
              </span>
            </button>
          </div>
        </div>

        {/* Si respondió 'hoy_no': registrar no realización y pasar a Escenario 7 */}
        {pudoJugar === 'hoy_no' && (
          <div className="bg-slate-100/80 rounded-3xl p-5 border border-slate-200 flex flex-col gap-3.5 animate-fadeIn">
            <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
              No pasa nada si hoy no fue posible realizar la práctica. Al guardar, quedará registrada como no realizada y podrás reprogramarla cuando te resulte más cómodo.
            </p>
            <button
              onClick={handleSubmit}
              className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-sm py-3.5 px-5 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Guardar práctica</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* Preguntas 2 a 5 si respondió 'si' */}
        {pudoJugar === 'si' && (
          <>
            {isElogia ? (
              <>
                {/* Pregunta 2 (Elogia): ¿Cómo aplicaste lo que ya aprendiste? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-3 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Cómo aplicaste lo que ya aprendiste?
                    </h3>
                  </div>

                  {/* Subpregunta A */}
                  <div className="flex flex-col gap-1.5 pt-1">
                    <span className="text-xs font-bold text-slate-700">
                      {elogiaActivityKey === 'recoger'
                        ? '¿Le prestaste atención mientras participaba?'
                        : elogiaActivityKey === 'vestirse'
                        ? '¿Le prestaste atención mientras lo intentaba?'
                        : elogiaActivityKey === 'dibujar'
                        ? '¿Dejaste que eligiera qué dibujar?'
                        : '¿Dejaste que tu hijo eligiera cómo jugar?'}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'si', title: 'Sí' },
                        { id: 'a_veces', title: 'A veces' },
                        { id: 'costo', title: 'Me costó' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setP2aElogia(item.id)}
                          className={`py-2.5 px-2 rounded-2xl border text-center transition-all cursor-pointer ${
                            p2aElogia === item.id
                              ? 'bg-[#EBF7F5] border-[#00A896] text-[#00A896] font-extrabold shadow-xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 font-bold'
                          }`}
                        >
                          <span className="text-xs">{item.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subpregunta B */}
                  <div className="flex flex-col gap-1.5 pt-1 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-700">
                      {elogiaActivityKey === 'recoger'
                        ? '¿Le permitiste intentar hacerlo sin intervenir constantemente?'
                        : elogiaActivityKey === 'vestirse'
                        ? '¿Le diste tiempo para hacerlo antes de intervenir?'
                        : elogiaActivityKey === 'dibujar'
                        ? '¿Lo acompañaste sin corregir ni dirigir su dibujo?'
                        : '¿Lo acompañaste sin dirigir el juego?'}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'si', title: 'Sí' },
                        { id: 'a_veces', title: 'A veces' },
                        { id: 'costo', title: 'Me costó' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setP2bElogia(item.id)}
                          className={`py-2.5 px-2 rounded-2xl border text-center transition-all cursor-pointer ${
                            p2bElogia === item.id
                              ? 'bg-[#EBF7F5] border-[#00A896] text-[#00A896] font-extrabold shadow-xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 font-bold'
                          }`}
                        >
                          <span className="text-xs">{item.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pregunta 3 (Elogia): ¿Tuviste oportunidad de elogiar una conducta positiva? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Tuviste oportunidad de elogiar una conducta positiva?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'elogio', title: 'Sí, lo elogié' },
                      { id: 'no_elogio', title: 'Sí, pero no lo elogié' },
                      { id: 'no_oportunidad', title: 'No se presentó la oportunidad' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setOportunidadElogio(item.id);
                          if (item.id !== 'elogio') setComoElogio([]);
                          setDificultadElogia(null);
                          setFormError('');
                        }}
                        className={`p-2.5 rounded-2xl border text-center flex items-center justify-center transition-all cursor-pointer ${
                          oportunidadElogio === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942] leading-tight">{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Solo si elogió): ¿Cómo elogiaste a tu hijo? */}
                {oportunidadElogio === 'elogio' && (
                  <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Cómo elogiaste a tu hijo? <span className="text-[11px] font-normal text-slate-500">(Selección múltiple)</span>
                      </h3>
                    </div>

                    <div className="flex flex-col gap-2 mt-1">
                      {[
                        { id: 'especifico', label: 'Le dije exactamente qué hizo bien.' },
                        { id: 'inmediato', label: 'Lo elogié justo después.' },
                        { id: 'tono_calido', label: 'Utilicé voz cálida o entusiasta.' },
                        { id: 'sonrisa_gesto', label: 'Sonreí o hice un gesto positivo.' },
                        { id: 'acercarse', label: 'Me acerqué para que percibiera el elogio.' }
                      ].map((item) => {
                        const isSelected = comoElogio.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            onClick={() => toggleComoElogio(item.id)}
                            className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                                : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                            }`}>
                              {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                            </div>
                            <span className="text-xs font-bold text-slate-800 leading-snug">
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Pregunta 5 (Elogia): ¿Qué fue lo más difícil? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {(oportunidadElogio === 'elogio' ? [
                      { id: 'habilidad_anterior', label: 'Aplicar lo aprendido anteriormente.' },
                      { id: 'especificidad', label: 'Decir exactamente qué hizo bien.' },
                      { id: 'inmediatez', label: 'Elogiar enseguida.' },
                      { id: 'entusiasmo', label: 'Mostrar entusiasmo o aprobación.' },
                      { id: 'oportunidades', label: 'Encontrar oportunidades para elogiar.' },
                      { id: 'nada', label: 'Nada en particular.' }
                    ] : [
                      { id: 'habilidad_anterior', label: 'Aplicar lo aprendido anteriormente.' },
                      { id: 'especificidad', label: 'Identificar una conducta positiva.' },
                      { id: 'oportunidades', label: 'Aprovechar la oportunidad para elogiar.' },
                      { id: 'nada', label: 'Nada en particular.' }
                    ]).map((item) => {
                      const isSelected = dificultadElogia === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setDificultadElogia(item.id)}
                          className={`p-3 rounded-2xl border text-left flex items-start gap-2 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full mt-0.5 shrink-0 border ${
                            isSelected ? 'bg-[#00A896] border-[#00A896]' : 'border-slate-300'
                          }`} />
                          <span className="text-xs font-bold text-slate-800 leading-snug">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : isHablaClaro ? (
              <>
                {/* Pregunta 2 (Habla claro): ¿Te acercaste y utilizaste un tono tranquilo? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Te acercaste y utilizaste un tono tranquilo?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Me acerqué a su altura y hablé con calma.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Hablé desde lejos o con algo de prisa.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Di la instrucción con volumen alto o impaciencia.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSeAcerco(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          seAcerco === item.id
                            ? 'bg-[#EBF8F7] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Habla claro): ¿Le pediste una sola acción concreta y comprensible? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Le pediste una sola acción concreta y comprensible?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Dije una acción observable que podía hacer ya.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Di varias instrucciones juntas o una indicación vaga.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Fue un discurso largo o una queja.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setUnaSolaCosa(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          unaSolaCosa === item.id
                            ? 'bg-[#EBF8F7] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Habla claro): ¿Qué hiciste después de dar la instrucción? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué hiciste después de dar la instrucción?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Selecciona las que correspondan
                    </span>
                  </div>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'espere_respuesta', label: 'Esperé su respuesta' },
                      { id: 'mostre_como', label: 'Le mostré cómo hacerlo' },
                      { id: 'reconoci_cuando', label: 'Reconocí cuando lo hizo' },
                      { id: 'repeti_inmediatamente', label: 'Repetí inmediatamente' },
                      { id: 'no_realizo_accion', label: 'Mi hijo no realizó la acción' }
                    ].map((item) => {
                      const isChecked = accionesHablaClaro.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAccionHablaClaro(item.id)}
                          className={`w-full p-2.5 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                            isChecked ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-extrabold text-[#0F2942]">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Habla claro): ¿Qué fue lo más difícil? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'acercarme', title: 'Acercarme', desc: 'Ponerme a su nivel físico.' },
                      { id: 'hablar_con_calma', title: 'Hablar con calma', desc: 'No subir el volumen.' },
                      { id: 'dar_instruccion_concreta', title: 'Dar una instrucción concreta', desc: 'Pedir una acción observable.' },
                      { id: 'esperar_respuesta', title: 'Esperar su respuesta', desc: 'Pausar sin repetir de inmediato.' },
                      { id: 'nada', title: 'Nada en particular', desc: 'Todo fluyó bien.' }
                    ].map((item) => {
                      const isSelected = dificultadHabla === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setDificultadHabla(item.id)}
                          className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                          <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : isMotiva ? (
              <>
                {/* Pregunta 2 (Motiva): ¿Comenzaste con un paso que tu hijo pudiera lograr? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Comenzaste con un paso que tu hijo pudiera lograr?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Elegí una acción sencilla que ya podía intentar.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Por momentos le pedí más de lo que podía hacer.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Fue difícil encontrar un primer paso alcanzable.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setComenzoPasoPosible(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          comenzoPasoPosible === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Motiva): ¿Reconociste los pequeños avances de tu hijo cuando ocurrieron? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Reconociste los pequeños avances de tu hijo cuando ocurrieron?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Valoré y describí el avance en el momento.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Lo reconocí después o me costó notar el momento.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Esperé a que terminara toda la tarea.' },
                      { id: 'no_hubo_avance', title: 'No hubo un avance que reconocer', desc: 'Todavía no consiguió realizar el paso propuesto.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setReconocioAvances(item.id);
                          setMotivaInconsistencyError('');
                        }}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          reconocioAvances === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Motiva): ¿Qué hiciste durante esta misma situación? (multiselección 0-7) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué hiciste durante esta misma situación?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Opcional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">
                    Marca solo lo que realmente hiciste; puedes no marcar ninguna.
                  </p>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'preparar_necesario', label: 'Preparé lo necesario antes de comenzar' },
                      { id: 'instruccion_clara', label: 'Di una instrucción clara y concreta' },
                      { id: 'mostre_primer_paso', label: 'Mostré cómo realizar el primer paso' },
                      { id: 'ofreci_ayuda', label: 'Ofrecí ayuda para comenzar' },
                      { id: 'oportunidad_intentar', label: 'Le di oportunidad de intentar el paso' },
                      { id: 'reconoci_avances', label: 'Reconocí los avances que consiguió' },
                      { id: 'segui_iniciativa', label: 'Seguí su iniciativa durante el juego, cuando fue pertinente' }
                    ].map((item) => {
                      const isChecked = accionesMotiva.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            toggleAccionMotiva(item.id);
                            setMotivaInconsistencyError('');
                          }}
                          className={`w-full p-2.5 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                            isChecked ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-extrabold text-[#0F2942]">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Motiva): ¿Qué fue lo más difícil? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'elegir_paso', title: 'Elegir un paso posible', desc: 'Dividir la actividad en un paso alcanzable.' },
                      { id: 'dar_ayuda', title: 'Dar la ayuda necesaria', desc: 'Ayudar sin resolverlo todo por él.' },
                      { id: 'reconocer_avance', title: 'Reconocer el avance', desc: 'Notar y describir el pequeño avance.' },
                      { id: 'no_exigir', title: 'No exigir demasiado', desc: 'Evitar pedir toda la tarea de una vez.' },
                      { id: 'nada', title: 'Nada en particular', desc: 'No identifiqué una dificultad principal.' }
                    ].map((item) => {
                      const isSelected = dificultadMotiva === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setDificultadMotiva(item.id);
                            setMotivaInconsistencyError('');
                          }}
                          className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                          <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Alerta de inconsistencia clínica de Motiva si corresponde */}
                {motivaInconsistencyError && (
                  <div className="bg-amber-50 rounded-2xl p-3 border border-amber-300 text-amber-900 text-xs font-medium animate-fadeIn">
                    {motivaInconsistencyError}
                  </div>
                )}
              </>
            ) : isDaEjemplo ? (
              <>
                {/* Pregunta 2 (Da Ejemplo): ¿Pudiste mostrarle un paso concreto y fácil de observar? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Pudiste mostrarle un paso concreto y fácil de observar?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Hice una sola acción visible y clara.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Mostré varios pasos o me extendí explicando.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Repetí la orden sin mostrar la acción.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPasoConcreto(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          pasoConcreto === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Da Ejemplo): ¿Pudiste darle una oportunidad para intentar lo que mostraste? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Pudiste darle una oportunidad para intentar lo que mostraste?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Esperé y le di espacio para participar.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Terminé haciendo casi todo por él.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Hice toda la tarea para terminar rápido.' },
                      { id: 'no_hubo_oportunidad', title: 'No hubo una oportunidad adecuada', desc: 'No se dieron las condiciones para probar.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setOportunidadIntentar(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          oportunidadIntentar === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Da Ejemplo): ¿Qué herramientas de CRECER utilizaste? (multiselección 0-5) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué herramientas de CRECER utilizaste durante esta situación?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Opcional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">
                    Selección múltiple opcional (0 a 5 opciones):
                  </p>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'A', title: 'Seguí su iniciativa durante un momento de interacción o juego.' },
                      { id: 'B', title: 'Reconocí con un elogio específico una conducta o un intento adecuado.' },
                      { id: 'C', title: 'Di una instrucción breve y concreta.' },
                      { id: 'D', title: 'Preparé el ambiente o anticipé lo que iba a pasar.' },
                      { id: 'E', title: 'Mostré cómo realizar una acción sencilla.' }
                    ].map((item) => {
                      const isSelected = herramientasDaEjemplo.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleHerramientaDaEjemplo(item.id)}
                          className={`w-full p-2.5 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-[#0F2942] leading-snug">{item.title}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Da Ejemplo): ¿Qué fue lo más difícil? (única) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'mostrar_solo_un_paso', title: 'Mostrar solo un paso' },
                      { id: 'darle_tiempo_intentar', title: 'Darle tiempo para intentar' },
                      { id: 'reconocer_su_intento', title: 'Reconocer su intento' },
                      { id: 'adaptar_el_ejemplo', title: 'Adaptar el ejemplo cuando fue necesario' },
                      { id: 'nada', title: 'Nada en particular' }
                    ].map((item) => {
                      const isSelected = dificultadDaEjemplo === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setDificultadDaEjemplo(item.id)}
                          className={`p-2.5 rounded-2xl border text-left flex flex-col justify-center transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-black text-[#0F2942] leading-snug">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : isPractiquenJuntos ? (
              <>
                {/* Banner de error de coherencia clínica */}
                {practiquenJuntosInconsistencyError && (
                  <div className="bg-rose-50 border border-rose-300 rounded-2xl p-3.5 text-xs text-rose-900 font-medium leading-relaxed animate-fadeIn flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p>{practiquenJuntosInconsistencyError}</p>
                    </div>
                    <button 
                      onClick={() => setPractiquenJuntosInconsistencyError('')}
                      className="text-rose-500 hover:text-rose-700 text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* Pregunta 2 (Practiquemos juntos): ¿Pudiste ajustar la ayuda a lo que tu hijo necesitaba? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Pudiste ajustar la ayuda a lo que tu hijo necesitaba?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Ofrecí solo la ayuda necesaria.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Por momentos ayudé de más o de menos.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Fue difícil graduar cuánto apoyo dar.' },
                      { id: 'no_necesito_ayuda', title: 'No necesitó ayuda', desc: 'En esta ocasión no fue necesario dar ni retirar apoyo.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setAjustoAyuda(item.id);
                          setPractiquenJuntosInconsistencyError('');
                        }}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          ajustoAyuda === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Practiquemos juntos): ¿Le diste tiempo y oportunidad de intentar la acción? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Le diste tiempo y oportunidad de intentar la acción?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Esperé antes de intervenir.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Intervine antes de tiempo.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Hice la tarea por él.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setDioTiempoIntentar(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          dioTiempoIntentar === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Practiquemos juntos): ¿Qué hiciste durante la práctica? (multiselección 0-9) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué hiciste durante la práctica?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Opcional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">
                    Puedes marcar varias (0 a 9 opciones):
                  </p>

                  <div className="grid grid-cols-1 gap-1.5 mt-1">
                    {[
                      { id: 'preparar_necesario', title: 'Preparé lo necesario' },
                      { id: 'instruccion_clara', title: 'Di una instrucción clara' },
                      { id: 'mostre_como', title: 'Mostré cómo hacerlo' },
                      { id: 'tiempo_intentar', title: 'Le di tiempo para intentar' },
                      { id: 'ajuste_ayuda', title: 'Ajusté la ayuda a lo que necesitaba' },
                      { id: 'reduje_ayuda', title: 'Reduje una ayuda cuando pudo avanzar' },
                      { id: 'reconoci_esfuerzo', title: 'Reconocí su esfuerzo o avance' },
                      { id: 'segui_iniciativa', title: 'Seguí su iniciativa durante el juego' },
                      { id: 'elegi_paso', title: 'Elegí un paso que podía intentar' }
                    ].map((item) => {
                      const isSelected = accionesPractiquenJuntos.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            toggleAccionPractiquenJuntos(item.id);
                            setPractiquenJuntosInconsistencyError('');
                          }}
                          className={`p-2.5 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                          </div>
                          <span className="text-xs font-extrabold text-[#0F2942] leading-snug">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Practiquemos juntos): ¿Qué fue lo más difícil? (única) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'mostrar_como', title: 'Mostrarle cómo cuando lo necesitaba' },
                      { id: 'dejar_intentar', title: 'Dejar que lo intentara' },
                      { id: 'ajustar_ayuda', title: 'Ajustar la ayuda' },
                      { id: 'reducir_ayuda', title: 'Reducir la ayuda poco a poco' },
                      { id: 'nada', title: 'Nada en particular' }
                    ].map((item) => {
                      const isSelected = dificultadPractiquenJuntos === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setDificultadPractiquenJuntos(item.id);
                            setPractiquenJuntosInconsistencyError('');
                          }}
                          className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                          <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : isAnticipate ? (
              <>
                {/* Pregunta 2 (Anticípate): ¿Preparaste la situación? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Preparaste la situación?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Organizó lo necesario antes de avisar.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Preparé solo algunas cosas.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'No alcancé a preparar el cambio.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPreparasteSituacion(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          preparasteSituacion === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Anticípate): ¿Avisaste qué iba a pasar? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Avisaste qué iba a pasar?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Avisó con anticipación antes del cambio.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Avisé muy cerca del momento.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Pedí el cambio de repente.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setAvisasteQuePasaria(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          avisasteQuePasaria === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Anticípate): ¿Qué hiciste durante el cambio? (multiselección) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué hiciste durante el cambio?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Opcional
                    </span>
                  </div>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'ofreci_opciones', label: 'Ofrecí dos opciones' },
                      { id: 'ayude_comenzar', label: 'Ayudé a comenzar' },
                      { id: 'instruccion_clara', label: 'Di una instrucción clara' },
                      { id: 'reconoci_participacion', label: 'Reconocí su participación' },
                      { id: 'segui_iniciativa', label: 'Seguí su iniciativa durante el juego' }
                    ].map((item) => {
                      const isChecked = accionesAnticipate.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAccionAnticipate(item.id)}
                          className={`w-full p-2.5 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                            isChecked ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-extrabold text-[#0F2942]">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Anticípate): ¿Qué fue lo más difícil? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'nada', title: 'Nada en particular', desc: 'Todo fluyó adecuadamente.' },
                      { id: 'preparar_ambiente', title: 'Preparar el ambiente', desc: 'Quitar distractores o materiales.' },
                      { id: 'avisar_con_tiempo', title: 'Avisar con tiempo', desc: 'Anticipar con suficiente antelación.' },
                      { id: 'ofrecer_opciones', title: 'Ofrecer opciones', desc: 'Plantear dos alternativas válidas.' },
                      { id: 'ayudar_a_comenzar', title: 'Ayudar a comenzar', desc: 'Acompañar el primer paso.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setDificultadAnticipate(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          dificultadAnticipate === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : isPonLimites ? (
              <>
                {/* Pregunta 2 (Pon Límites): ¿Pudiste decir el límite de forma clara y concreta? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Pudiste decir el límite de forma clara y concreta?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Usé pocas palabras y una acción específica.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Di explicaciones largas o me costó concretar.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Usé frases generales como «pórtate bien».' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLimiteClaro(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          limiteClaro === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Pon Límites): ¿Pudiste mantener el límite sin ceder solo para terminar la protesta? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Pudiste mantener el límite sin ceder solo para terminar la protesta?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Mantuve lo acordado con calma y respeto.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Dudé o cambié la regla ante la insistencia.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'Cedí solo para detener el llanto o queja.' },
                      { id: 'no_hubo_protesta', title: 'No hubo protesta', desc: 'No hubo queja ni insistencia en esta ocasión.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setMantuvoSinCeder(item.id);
                          setPonLimitesInconsistencyError('');
                        }}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          mantuvoSinCeder === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Pon Límites): ¿Qué hiciste durante la práctica? (A–I exactas 1:1 H1–H9) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué hiciste durante la práctica?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Opcional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">
                    Marca las acciones que aplicaste (0 a 9 opciones):
                  </p>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'A', title: 'Seguí su iniciativa durante un momento de juego.' },
                      { id: 'B', title: 'Reconocí una conducta adecuada con un elogio específico.' },
                      { id: 'C', title: 'Di una instrucción clara y concreta.' },
                      { id: 'D', title: 'Preparé el ambiente o anticipé lo que iba a pasar.' },
                      { id: 'E', title: 'Mostré cómo realizar la conducta.' },
                      { id: 'F', title: 'Propuse un paso alcanzable.' },
                      { id: 'G', title: 'Ajusté o reduje la ayuda mientras practicaba.' },
                      { id: 'H', title: 'Enseñé una alternativa a la conducta problemática.' },
                      { id: 'I', title: 'Comuniqué y mantuve un límite claro.' }
                    ].map((item) => {
                      const isSelected = accionesPonLimites.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAccionPonLimites(item.id)}
                          className={`w-full p-2.5 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                          </div>
                          <span className="text-xs font-bold text-[#0F2942] leading-snug">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Pon Límites): ¿Qué fue lo más difícil? (única) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'calma', title: 'Mantener mi calma' },
                      { id: 'claridad', title: 'Expresar un límite claro' },
                      { id: 'sostener', title: 'Sostenerlo ante la protesta' },
                      { id: 'seguridad_alternativa', title: 'Detener una conducta insegura y enseñar una alternativa' },
                      { id: 'nada', title: 'Nada en particular' }
                    ].map((item) => {
                      const isSelected = dificultadPonLimites === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setDificultadPonLimites(item.id);
                            setPonLimitesInconsistencyError('');
                          }}
                          className={`p-2.5 rounded-2xl border text-left flex flex-col justify-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-black text-[#0F2942] leading-snug">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Alerta de coherencia P3–P5 Pon límites */}
                {ponLimitesInconsistencyError && (
                  <div className="bg-amber-50 rounded-2xl p-3 border border-amber-300 text-amber-900 text-xs font-medium animate-fadeIn">
                    {ponLimitesInconsistencyError}
                  </div>
                )}
              </>
            ) : isEnsenaQueHacer ? (
              <>
                {/* Pregunta 2 (Enseña qué hacer): ¿Pudiste elegir una conducta adecuada para enseñarle en lugar de la problemática? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Pudiste elegir una conducta adecuada para enseñarle en lugar de la problemática?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí' },
                      { id: 'a_veces', title: 'A veces' },
                      { id: 'me_costo', title: 'Me costó' },
                      { id: 'ya_tenia_alternativa', title: 'Ya tenía una alternativa elegida y volví a enseñársela' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setEligioAlternativa(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col justify-center transition-all cursor-pointer ${
                          eligioAlternativa === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942] leading-snug">{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Enseña qué hacer): ¿Le diste oportunidad de intentar la conducta alternativa? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Le diste oportunidad de intentar la conducta alternativa?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí' },
                      { id: 'a_veces', title: 'A veces' },
                      { id: 'me_costo', title: 'Me costó' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setOportunidadAlternativa(item.id)}
                        className={`p-2.5 rounded-2xl border text-center flex flex-col justify-center transition-all cursor-pointer ${
                          oportunidadAlternativa === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Enseña qué hacer): ¿Qué hiciste durante la práctica? (A1-A9 opcional) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué hiciste durante la práctica?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Opcional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">
                    Puedes marcar varias (0 a 9 opciones):
                  </p>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'A1', label: 'Compartí un momento de juego siguiendo su iniciativa.' },
                      { id: 'A2', label: 'Elogié una conducta adecuada o un intento observable.' },
                      { id: 'A3', label: 'Utilicé una instrucción clara y concreta.' },
                      { id: 'A4', label: 'Preparé el ambiente o los materiales.' },
                      { id: 'A5', label: 'Le mostré cómo realizar la conducta.' },
                      { id: 'A6', label: 'Elegí un primer paso alcanzable.' },
                      { id: 'A7', label: 'Ajusté o reduje la ayuda según lo que necesitaba.' },
                      { id: 'A8', label: 'Le enseñé qué podía hacer en lugar de la conducta problemática.' },
                      { id: 'A9', label: 'Respondí de manera apropiada cuando intentó utilizar la alternativa.' }
                    ].map((item) => {
                      const isSelected = accionesEnsenaQueHacer.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAccionEnsenaQueHacer(item.id)}
                          className={`w-full p-2.5 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                          </div>
                          <span className="text-xs font-bold text-[#0F2942] leading-snug">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Enseña qué hacer): ¿Qué fue lo más difícil? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'elegir_alternativa', title: 'Elegir una alternativa' },
                      { id: 'dar_oportunidad', title: 'Darle oportunidad de practicarla' },
                      { id: 'ensenar_como', title: 'Enseñarle cómo hacerlo' },
                      { id: 'reconocer_responder', title: 'Reconocer o responder a su utilización' },
                      { id: 'nada', title: 'Nada en particular' }
                    ].map((item) => {
                      const isSelected = dificultadEnsenaQueHacer === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setDificultadEnsenaQueHacer(item.id)}
                          className={`p-2.5 rounded-2xl border text-left flex flex-col justify-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-black text-[#0F2942] leading-snug">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : isSeConstante ? (
              <>
                {/* Pregunta 2 (Sé constante): Durante esta práctica, ¿pudiste elegir las estrategias que necesitabas? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      Durante esta práctica, ¿pudiste elegir las estrategias que necesitabas?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí' },
                      { id: 'a_veces', title: 'A veces' },
                      { id: 'me_costo', title: 'Me costó' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setEligioEstrategias(item.id)}
                        className={`p-2.5 rounded-2xl border text-center flex flex-col justify-center transition-all cursor-pointer ${
                          eligioEstrategias === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Sé constante): Durante esta práctica, ¿pudiste mantener o ajustar las estrategias según la situación? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      Durante esta práctica, ¿pudiste mantener o ajustar las estrategias según la situación?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí' },
                      { id: 'a_veces', title: 'A veces' },
                      { id: 'me_costo', title: 'Me costó' },
                      { id: 'no_necesario_ajustes', title: 'No fue necesario hacer ajustes' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMantuvoAjusto(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col justify-center transition-all cursor-pointer ${
                          mantuvoAjusto === item.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942] leading-snug">{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Sé constante): ¿Qué estrategias utilizaste durante la práctica? (A–J opcional) */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                        4
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0F2942]">
                        ¿Qué estrategias utilizaste durante la práctica?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Opcional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">
                    Selección múltiple opcional (0 a 10 opciones):
                  </p>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'A', label: 'Seguí su iniciativa durante un momento de juego.' },
                      { id: 'B', label: 'Reconocí una conducta adecuada con un elogio específico.' },
                      { id: 'C', label: 'Di una instrucción clara y concreta.' },
                      { id: 'D', label: 'Preparé el ambiente o anticipé lo que iba a pasar.' },
                      { id: 'E', label: 'Mostré cómo realizar una conducta.' },
                      { id: 'F', label: 'Propuse un paso alcanzable.' },
                      { id: 'G', label: 'Ajusté o reduje una ayuda durante la práctica.' },
                      { id: 'H', label: 'Enseñé una alternativa a la conducta problemática.' },
                      { id: 'I', label: 'Comuniqué y mantuve un límite claro.' },
                      { id: 'J', label: 'Utilicé una estrategia aprendida y la adapté o retomé según lo que necesitaba la situación.' }
                    ].map((item) => {
                      const isSelected = accionesSeConstante.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAccionSeConstante(item.id)}
                          className={`w-full p-2.5 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-[#00A896] border-[#00A896] text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                          </div>
                          <span className="text-xs font-bold text-[#0F2942] leading-snug">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Sé constante): ¿Qué fue lo más difícil durante esta práctica? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil durante esta práctica?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'elegir_estrategias', title: 'Elegir qué estrategias utilizar' },
                      { id: 'mantener_ajustar', title: 'Mantenerlas o ajustarlas según la situación' },
                      { id: 'retomar_dificultad', title: 'Retomarlas después de una dificultad' },
                      { id: 'otro_contexto', title: 'Utilizarlas en otro momento o contexto' },
                      { id: 'nada', title: 'Nada en particular' }
                    ].map((item) => {
                      const isSelected = dificultadSeConstante === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setDificultadSeConstante(item.id)}
                          className={`p-2.5 rounded-2xl border text-left flex flex-col justify-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-black text-[#0F2942] leading-snug">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Pregunta 2: ¿Dejaste que tu hijo eligiera cómo jugar? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Dejaste que tu hijo eligiera cómo jugar?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Él o ella eligió la actividad.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Le di algunas opciones.' },
                      { id: 'costo', title: 'Me costó', desc: 'Tuve dificultad para no dirigir.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setDejoElegir(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          dejoElegir === item.id
                            ? 'bg-[#EBF8F7] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3: ¿Pudiste acompañarlo sin dirigirlo? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Pudiste acompañarlo sin dirigirlo?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Lo acompañé sin dar instrucciones.' },
                      { id: 'a_veces', title: 'A veces', desc: 'En algunos momentos di indicaciones.' },
                      { id: 'costo', title: 'Me costó', desc: 'Me resultó difícil no dirigir el juego.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setAcompanoSinDirigir(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          acompanoSinDirigir === item.id
                            ? 'bg-[#EBF8F7] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4: ¿Cómo participaste? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      4
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Cómo participaste? <span className="text-[11px] font-normal text-slate-500">(Selección múltiple)</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mt-1">
                    {[
                      { id: 'observe', icon: Eye, title: 'Observé', desc: 'Lo miré mientras jugaba.' },
                      { id: 'comente', icon: MessageCircle, title: 'Comenté lo que hacía', desc: 'Hice comentarios sobre lo que hacía.' },
                      { id: 'imite', icon: Copy, title: 'Lo imité', desc: 'Imité sus acciones o ideas.' },
                      { id: 'comparti', icon: Users, title: 'Compartí su actividad', desc: 'Me uní siguiendo su iniciativa.' }
                    ].map((item) => {
                      const Icon = item.icon;
                      const isSelected = Array.isArray(participacion) ? participacion.includes(item.id) : participacion === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => toggleParticipacion(item.id)}
                          className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#EBF8F7] border-[#00A896] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-[#00A896]' : 'text-slate-400'}`} />
                          <span className="text-[10px] font-black text-[#0F2942] leading-tight">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5: ¿Qué fue lo más difícil? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más difícil?
                    </h3>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mt-1">
                    {[
                      { id: 'no_instrucciones', icon: Ban, title: 'No darle instrucciones', desc: 'Me costó no dirigir.' },
                      { id: 'mantener_atencion', icon: Hourglass, title: 'Mantener mi atención', desc: 'Me distraje con otras cosas.' },
                      { id: 'seguir_iniciativa', icon: ArrowRight, title: 'Seguir su iniciativa', desc: 'Me costó seguir sus ideas.' },
                      { id: 'nada', icon: Sparkles, title: 'Nada en particular', desc: 'No fue difícil.' }
                    ].map((item) => {
                      const Icon = item.icon;
                      const isSelected = dificultad === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setDificultad(item.id)}
                          className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#EBF8F7] border-[#00A896] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-[#00A896]' : 'text-slate-400'}`} />
                          <span className="text-[10px] font-black text-[#0F2942] leading-tight">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {formError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl p-3 text-xs font-bold">
                {formError}
              </div>
            )}

            {/* Botón Guardar práctica */}
            <button
              onClick={handleSubmit}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Guardar práctica</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
