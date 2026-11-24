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

export default function RegisterPracticeScreen({ onBack, onComplete, skillId = 'conecta' }) {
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
    title: currentSkill?.pruebaloHoy?.title || (isElogia ? 'Reconoce lo que hace bien' : isSeConstante ? 'Mantén tu regla de oro con constancia' : isEnsenaQueHacer ? 'Cambia 1 "NO" por una acción positiva' : isPonLimites ? 'Un límite claro y respetuoso' : isAnticipate ? 'Avisar antes del cambio' : isPractiquenJuntos ? 'Intentémoslo juntos' : isDaEjemplo ? 'Tu misión: muestra cómo se hace' : isHablaClaro ? 'Da una sola indicación' : isMotiva ? 'Un pequeño paso' : '5 minutos juntos'),
    duration: (isElogia || isMotiva || isDaEjemplo || isPractiquenJuntos || isAnticipate || isPonLimites || isEnsenaQueHacer || isSeConstante) ? '2 minutos' : '5 minutos',
    timeOfDay: 'Tarde',
    description: currentSkill?.pruebaloHoy?.description || (isElogia ? 'Elige una actividad con tu hijo. Observa una conducta positiva y elógiala enseguida.' : isSeConstante
      ? 'Elige una regla cotidiana esencial (sueño, orden, comida o pantallas) y mantén la misma respuesta serena sin ceder al cansancio.'
      : isEnsenaQueHacer
      ? 'Cada vez que estés por decir "¡No hagas eso!", transfórmalo en la acción concreta que sí esperas ver en ese momento.'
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
  const [pudoJugar, setPudoJugar] = useState('si'); // 'si' | 'hoy_no'
  const [dejoElegir, setDejoElegir] = useState('si'); // 'si' | 'a_veces' | 'costo'
  const [acompanoSinDirigir, setAcompanoSinDirigir] = useState('si'); // 'si' | 'a_veces' | 'costo'
  const [participacion, setParticipacion] = useState(['comente']); // ['observe', 'comente', 'imite', 'comparti'] (selección múltiple)
  const [dificultad, setDificultad] = useState('no_instrucciones'); // 'no_instrucciones' | 'mantener_atencion' | 'seguir_iniciativa' | 'nada'
  const [comentarios, setComentarios] = useState('');
  const [showReschedulePicker, setShowReschedulePicker] = useState(false);
  const [newRescheduleMoment, setNewRescheduleMoment] = useState('tarde');

  const toggleParticipacion = (id) => {
    setParticipacion(prev => {
      const arr = Array.isArray(prev) ? prev : [prev];
      if (arr.includes(id)) {
        return arr.length > 1 ? arr.filter(item => item !== id) : arr;
      } else {
        return [...arr, id];
      }
    });
  };

  const handleConfirmReschedule = () => {
    savePlanHabit({
      ...currentHabit,
      timeOfDay: newRescheduleMoment === 'manana' ? 'Mañana' 
               : newRescheduleMoment === 'tarde' ? 'Tarde' 
               : newRescheduleMoment === 'noche' ? 'Noche' 
               : 'Elegir después',
      status: 'Pendiente'
    });
    onComplete?.();
  };

  // Form states - Elogia
  const elogiaActivityKey = currentHabit.activityKey || 'jugar';
  const [p2aElogia, setP2aElogia] = useState('si'); // 'si' | 'a_veces' | 'costo'
  const [p2bElogia, setP2bElogia] = useState('si'); // 'si' | 'a_veces' | 'costo'
  const [oportunidadElogio, setOportunidadElogio] = useState('elogio'); // 'elogio' | 'no_elogio' | 'no_oportunidad'
  const [comoElogio, setComoElogio] = useState(['especifico', 'inmediato', 'tono_calido']); // array of ['especifico', 'inmediato', 'tono_calido', 'sonrisa_gesto', 'acercarse']
  const [dificultadElogia, setDificultadElogia] = useState('nada'); // 'nada' | 'especificidad' | 'inmediatez' | 'entusiasmo' | 'oportunidades' | 'habilidad_anterior'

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

  // Form states - Habla Claro
  const [seAcerco, setSeAcerco] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [unaSolaCosa, setUnaSolaCosa] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [accionesHablaClaro, setAccionesHablaClaro] = useState(['espere_respuesta']); // ['espere_respuesta', 'mostre_como', 'reconoci_cuando', 'repeti_inmediatamente', 'no_realizo_accion']
  const [dificultadHabla, setDificultadHabla] = useState('nada'); // 'acercarme' | 'hablar_con_calma' | 'dar_instruccion_concreta' | 'esperar_respuesta' | 'nada'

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

  // Form states - Motiva
  const [comenzoPasoPosible, setComenzoPasoPosible] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [reconocioAvances, setReconocioAvances] = useState('si'); // 'si' | 'a_veces' | 'me_costo' | 'no_hubo_avance'
  const [accionesMotiva, setAccionesMotiva] = useState([]); // ['preparar_necesario', 'instruccion_clara', 'mostre_ayude', 'oportunidad_intentar', 'reconoci_avances', 'segui_iniciativa']
  const [dificultadMotiva, setDificultadMotiva] = useState('nada'); // 'nada' | 'elegir_paso' | 'dar_ayuda' | 'reconocer_avance' | 'no_exigir'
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

  // Form states - Da Ejemplo
  const [pasoConcreto, setPasoConcreto] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [oportunidadIntentar, setOportunidadIntentar] = useState('si'); // 'si' | 'a_veces' | 'me_costo' | 'no_hubo_oportunidad'
  const [herramientasDaEjemplo, setHerramientasDaEjemplo] = useState([]); // 0-5 codes: 'A', 'B', 'C', 'D', 'E'
  const [dificultadDaEjemplo, setDificultadDaEjemplo] = useState('nada'); // 'mostrar_solo_un_paso' | 'darle_tiempo_intentar' | 'reconocer_su_intento' | 'adaptar_el_ejemplo' | 'nada'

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

  // Form states - Practiquen Juntos
  const [mostroComo, setMostroComo] = useState('si'); // 'si' | 'a_veces' | 'me_costo' | 'no_necesito_demostracion'
  const [dioTiempoIntentar, setDioTiempoIntentar] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [accionesPractiquenJuntos, setAccionesPractiquenJuntos] = useState([]); // 0-8 items: 'preparar_necesario', 'instruccion_clara', 'mostre_como', 'tiempo_intentar', 'ajuste_ayuda', 'reduje_ayuda', 'reconoci_esfuerzo', 'segui_iniciativa'
  const [dificultadPractiquenJuntos, setDificultadPractiquenJuntos] = useState('nada'); // 'nada' | 'mostrar_como' | 'dejar_intentar' | 'ajustar_ayuda' | 'reducir_ayuda'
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

  // Form states - Anticípate
  const [preparasteSituacion, setPreparasteSituacion] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [avisasteQuePasaria, setAvisasteQuePasaria] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [accionesAnticipate, setAccionesAnticipate] = useState([]); // ['ofreci_opciones', 'ayude_comenzar', 'instruccion_clara', 'reconoci_participacion', 'segui_iniciativa']
  const [dificultadAnticipate, setDificultadAnticipate] = useState('nada'); // 'nada' | 'preparar_ambiente' | 'avisar_con_tiempo' | 'ofrecer_opciones' | 'ayudar_a_comenzar'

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

  // Form states - Pon Límites
  const [limiteClaro, setLimiteClaro] = useState('si'); // 'si' | 'a_veces' | 'me_costo'
  const [mantuvoSinCeder, setMantuvoSinCeder] = useState('si'); // 'si' | 'a_veces' | 'me_costo' | 'no_hubo_protesta'
  const [accionesPonLimites, setAccionesPonLimites] = useState([]); // 0-9 codes: 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'
  const [dificultadPonLimites, setDificultadPonLimites] = useState('nada'); // 'calma' | 'claridad' | 'sostener' | 'seguridad_alternativa' | 'nada'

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

  // Form states - Enseña qué hacer
  const [sustituyoNo, setSustituyoNo] = useState('si'); // 'si' | 'a_veces' | 'solo_prohibi'
  const [nombroCuerpo, setNombroCuerpo] = useState('si'); // 'si' | 'orden_abstracta'
  const [canalSeguro, setCanalSeguro] = useState('si'); // 'si' | 'sin_alternativa'
  const [elogioCambio, setElogioCambio] = useState('si'); // 'si' | 'olvide_elogiar'
  const [dificultadEnsenaQueHacer, setDificultadEnsenaQueHacer] = useState('ninguna'); // 'ninguna' | 'bombardeo_no' | 'discursos_largos' | 'prohibir_sin_canal' | 'asumir_sabe'

  // Form states - Sé constante
  const [mismoMensaje, setMismoMensaje] = useState('si'); // 'si' | 'a_veces' | 'cambie_opinion'
  const [anticipoCansancio, setAnticipoCansancio] = useState('si'); // 'si' | 'cedi_cansancio' | 'sin_cansancio'
  const [afectoFirmeza, setAfectoFirmeza] = useState('si'); // 'si' | 'con_enojo' | 'distante'
  const [dificultadSeConstante, setDificultadSeConstante] = useState('ninguna'); // 'ninguna' | 'reglas_humor' | 'ceder_agotamiento' | 'amenazas_sin_cumplir' | 'culpa_regla'

  // Result state
  const [evaluationResult, setEvaluationResult] = useState(null);

  const handleSubmit = () => {
    if (isMotiva && pudoJugar === 'si') {
      if (reconocioAvances === 'no_hubo_avance' && accionesMotiva.includes('reconoci_avances')) {
        setMotivaInconsistencyError('Has indicado que "No hubo un avance que reconocer" en la pregunta 3, por lo que no es compatible marcar "Reconocí los avances que consiguió" en la pregunta 4. Por favor revisa estas respuestas antes de guardar.');
        return;
      }
      if (reconocioAvances === 'no_hubo_avance' && dificultadMotiva === 'reconocer_avance') {
        setMotivaInconsistencyError('Has indicado que "No hubo un avance que reconocer" en la pregunta 3 y a la vez que lo más difícil fue "Reconocer el avance" en la pregunta 5. Por favor revisa estas respuestas para que sean coherentes.');
        return;
      }
    }
    setMotivaInconsistencyError('');

    if (isPractiquenJuntos && pudoJugar === 'si') {
      if (mostroComo === 'no_necesito_demostracion' && accionesPractiquenJuntos.includes('mostre_como')) {
        setPractiquenJuntosInconsistencyError('Has indicado que "No necesitó demostración" en la pregunta 2, por lo que no es compatible marcar "Mostré cómo hacerlo" en la pregunta 4. Por favor revisa estas respuestas antes de guardar.');
        return;
      }
      if (mostroComo === 'no_necesito_demostracion' && dificultadPractiquenJuntos === 'mostrar_como') {
        setPractiquenJuntosInconsistencyError('Has indicado que "No necesitó demostración" en la pregunta 2 y a la vez que lo más difícil fue "Mostrarle cómo cuando lo necesitaba" en la pregunta 5. Por favor revisa estas respuestas para que sean coherentes.');
        return;
      }
    }
    setPractiquenJuntosInconsistencyError('');

    const answers = isHablaClaro ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_acercate_calma: seAcerco,
      seAcerco,
      p3_una_accion: unaSolaCosa,
      unaSolaCosa,
      p4_despues: accionesHablaClaro,
      p5_dificultad: dificultadHabla,
      dificultad: dificultadHabla,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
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
      dificultad: dificultadMotiva,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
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
      dificultad: dificultadDaEjemplo,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
    } : isPractiquenJuntos ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_mostro_como: mostroComo,
      mostroComo,
      p3_dio_tiempo: dioTiempoIntentar,
      dioTiempoIntentar,
      p4_acciones: accionesPractiquenJuntos,
      accionesPractiquenJuntos,
      p5_dificultad: dificultadPractiquenJuntos,
      dificultadPractiquenJuntos,
      dificultad: dificultadPractiquenJuntos,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
    } : isAnticipate ? {
      p1_pudo: pudoJugar,
      pudoPracticar: pudoJugar,
      p2_preparaste: preparasteSituacion,
      preparasteSituacion,
      p3_avisaste: avisasteQuePasaria,
      avisasteQuePasaria,
      p4_acciones: accionesAnticipate,
      p5_dificultad: dificultadAnticipate,
      dificultad: dificultadAnticipate,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
    } : isPonLimites ? {
      p1_pudo: pudoJugar,
      p2_limite_claro: limiteClaro,
      p3_mantuvo_sin_ceder: mantuvoSinCeder,
      p4_acciones: accionesPonLimites,
      p5_dificultad: dificultadPonLimites,
      limiteClaro,
      mantuvoSinCeder,
      dificultad: dificultadPonLimites,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
    } : isEnsenaQueHacer ? {
      pudoPracticar: pudoJugar,
      sustituyoNo,
      nombroCuerpo,
      canalSeguro,
      elogioCambio,
      dificultad: dificultadEnsenaQueHacer,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
    } : isSeConstante ? {
      pudoPracticar: pudoJugar,
      mismoMensaje,
      anticipoCansancio,
      afectoFirmeza,
      dificultad: dificultadSeConstante,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
    } : {
      pudoJugar,
      dejoElegir,
      acompanoSinDirigir,
      participacion: Array.isArray(participacion) ? participacion : [participacion],
      dificultad,
      comentarios: typeof comentarios === 'string' ? comentarios.trim().slice(0, 500) : ''
    };

    const result = evaluatePractice(skillId, answers);
    
    // Save to logs
    savePracticeLog({
      skillId,
      skillTitle: currentSkill?.title || (isElogia ? 'Elogia' : isSeConstante ? 'Sé constante' : isEnsenaQueHacer ? 'Enseña qué hacer' : isPonLimites ? 'Pon límites' : isAnticipate ? 'Anticípate' : isPractiquenJuntos ? 'Practiquen juntos' : isDaEjemplo ? 'Da ejemplo' : isHablaClaro ? 'Habla claro' : isMotiva ? 'Motiva' : 'Conecta y juega'),
      habitTitle: currentHabit.title,
      duration: currentHabit.duration || ((isElogia || isMotiva || isDaEjemplo || isPractiquenJuntos || isAnticipate || isPonLimites || isEnsenaQueHacer || isSeConstante) ? '2 minutos' : '5 minutos'),
      timeOfDay: currentHabit.timeOfDay || 'Tarde',
      answers,
      evaluation: result,
      status: result.status
    });

    setEvaluationResult(result);
  };

  // If evaluation result is ready, show Screen 13 (Feedback)
  if (evaluationResult) {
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
            <span className="text-base font-black tracking-wider text-[#0F2942]">
              Crecer
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {currentSkill?.badge || (isElogia ? 'Habilidad 2 de 9 · Elogia' : isSeConstante ? 'Habilidad 9 de 9 · Sé constante' : isEnsenaQueHacer ? 'Habilidad 7 de 9 · Enseña qué hacer' : isPonLimites ? 'Habilidad 8 de 9 · Pon límites' : isAnticipate ? 'Habilidad 4 de 9 · Anticípate' : isPractiquenJuntos ? 'Habilidad 6 de 9 · Practiquemos juntos' : isDaEjemplo ? 'Habilidad 7 de 9 · Da ejemplo' : isMotiva ? 'Habilidad 5 de 9 · Motiva' : isHablaClaro ? 'Habilidad 3 de 9 · Habla claro' : 'Habilidad 1 de 9 · Conecta y juega')}
            </span>
          </div>
          <div className="w-10 h-10" />
        </header>

        <div className="p-4 flex flex-col gap-4">
          {/* Ilustración de Celebración con Padre e Hijo */}
          <div className="bg-gradient-to-b from-[#E8F8F7] to-white rounded-3xl p-4 border border-[#C8EEEC] flex items-center gap-3">
            <div className="w-28 h-28 flex-shrink-0">
              <img 
                src={isElogia ? "/elogia/illustration_intro.png" : isSeConstante ? "/se_constante/illustration_listo.png" : isEnsenaQueHacer ? "/ensena_que_hacer/illustration_listo.png" : isPonLimites ? "/pon_limites/illustration_listo.png" : isAnticipate ? "/anticipate/illustration_listo.png" : isPractiquenJuntos ? "/practiquen_juntos/illustration_listo.png" : isDaEjemplo ? "/da_ejemplo/illustration_listo.png" : isMotiva ? "/motiva/illustration_listo.png" : isHablaClaro ? "/habla_claro/illustration_listo.png" : "/conecta/illustration_buentrabajo.png"} 
                alt="Celebración" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.src = isSeConstante ? '/se_constante/illustration_mision.png' : isEnsenaQueHacer ? '/ensena_que_hacer/illustration_mision.png' : isPonLimites ? '/pon_limites/illustration_mision.png' : isAnticipate ? '/anticipate/illustration_mision.png' : isPractiquenJuntos ? '/practiquen_juntos/illustration_mision.png' : isDaEjemplo ? '/da_ejemplo/illustration_mision.png' : isMotiva ? '/motiva/illustration_mision.png' : isHablaClaro ? '/habla_claro/illustration_mision.png' : '/conecta/illustration_listo.png';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-[#0F2942] tracking-tight">
                ¡Buen trabajo!
              </span>
              <p className="text-xs sm:text-sm font-medium text-slate-700 mt-1 leading-snug">
                {isElogia ? 'Reconociste una conducta concreta de tu hijo con un elogio oportuno.' : isSeConstante ? 'Sostuviste tu regla con firmeza y cariño, construyendo previsibilidad y calma en tu hogar.' : isEnsenaQueHacer ? 'Transformaste prohibiciones en acciones claras y concretas, guiando a tu hijo con éxito.' : isPonLimites ? 'Sostuviste el límite con serenidad, cuidando el vínculo sin entrar en peleas.' : isAnticipate ? 'Avisaste con anticipación y facilitaste una transición predecible.' : isPractiquenJuntos ? 'Ensayaron juntos una respuesta tranquila jugando y practicando en equipo.' : isDaEjemplo ? 'Mostraste cómo se hace un paso sencillo, diste la oportunidad de probarlo y reconociste el intento.' : isMotiva ? 'Propusiste un paso pequeño y acompañaste el avance de tu hijo.' : isHablaClaro ? 'Practicaste dar instrucciones claras y efectivas.' : 'Compartiste un momento de juego con tu hijo.'}
              </p>
            </div>
          </div>

          {/* Tarjeta 1: Lo que hiciste bien */}
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex gap-3.5 items-start">
            <div className="w-10 h-10 rounded-full bg-[#E0F7F6] text-[#00A896] flex items-center justify-center flex-shrink-0 mt-0.5">
              {isSeConstante ? (
                <span className="text-xl">🔁</span>
              ) : isEnsenaQueHacer ? (
                <span className="text-xl">🔄</span>
              ) : isPonLimites ? (
                <span className="text-xl">🛑</span>
              ) : isAnticipate ? (
                <span className="text-xl">🔮</span>
              ) : isPractiquenJuntos ? (
                <span className="text-xl">🎭</span>
              ) : isDaEjemplo ? (
                <span className="text-xl">👀</span>
              ) : isHablaClaro ? (
                <span className="text-xl">🗣️</span>
              ) : isMotiva ? (
                <span className="text-xl">⭐</span>
              ) : (
                <img src="/conecta/sprout_logo.png" alt="Icono" className="w-5 h-5 object-contain" />
              )}
            </div>
            <div className="flex flex-col flex-1">
              <h3 className="text-sm font-black text-[#0F2942] tracking-tight mb-1">
                Lo que hiciste bien
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                {evaluationResult.bien}
              </p>
            </div>
          </div>

          {/* Tarjeta 2: Tu recomendación */}
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex gap-3.5 items-start">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Lightbulb className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col flex-1">
              <h3 className="text-sm font-black text-[#0F2942] tracking-tight mb-1">
                Tu recomendación
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                {evaluationResult.recomendacion}
              </p>
            </div>
          </div>

          {/* Tarjeta 3: Tu próximo reto */}
          <div className="bg-amber-50/60 rounded-3xl p-4 border border-amber-200/70 shadow-xs flex gap-3.5 items-start">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Flag className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col flex-1">
              <h3 className="text-sm font-black text-[#0F2942] tracking-tight mb-1">
                Tu próximo reto
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                {evaluationResult.reto}
              </p>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col gap-2.5 mt-2">
            <button
              onClick={() => {
                if (evaluationResult?.reto) {
                  savePlanHabit({
                    id: 'reto_' + Date.now(),
                    habitKey: 'reto_' + (skillId || 'conecta') + '_' + Date.now(),
                    skillId: skillId || 'conecta',
                    skillTitle: isHablaClaro ? 'Habla claro' : 'Conecta y juega',
                    title: 'Reto: ' + (evaluationResult.reto.length > 40 ? evaluationResult.reto.slice(0, 40) + '...' : evaluationResult.reto),
                    description: evaluationResult.reto,
                    duration: '2 minutos',
                    timeOfDay: currentHabit?.timeOfDay || 'Tarde',
                    status: 'Pendiente',
                    icon: isHablaClaro ? '/habla_claro/card_una_instruccion.png' : '/conecta/icon_blocks.png'
                  });
                }
                onComplete();
              }}
              className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Añadir siguiente reto a Mi plan</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>

            <button
              onClick={onBack}
              className="w-full text-slate-600 hover:text-slate-900 font-bold text-sm py-3 text-center transition-colors cursor-pointer"
            >
              Volver a mis habilidades
            </button>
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
                src={isSeConstante ? "/se_constante/tab_dormir.png" : isEnsenaQueHacer ? "/ensena_que_hacer/tab_correr.png" : isPonLimites ? "/pon_limites/tab_dulce.png" : isAnticipate ? "/anticipate/tab_juguetes.png" : isPractiquenJuntos ? "/practiquen_juntos/tab_lonchera.png" : isDaEjemplo ? "/da_ejemplo/tab_prisa.png" : isHablaClaro ? "/habla_claro/card_una_a_la_vez.png" : isMotiva ? "/motiva/tab_vestirse.png" : "/conecta/icon_blocks.png"} 
                alt="Icono" 
                className="w-full h-full object-contain" 
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-extrabold uppercase text-amber-700">
                {isSeConstante ? 'Sé constante' : isEnsenaQueHacer ? 'Enseña qué hacer' : isPonLimites ? 'Pon límites' : isAnticipate ? 'Anticípate' : isPractiquenJuntos ? 'Practiquen juntos' : isDaEjemplo ? 'Da ejemplo' : isHablaClaro ? 'Habla claro' : isMotiva ? 'Motiva' : 'Conecta y juega'}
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
              <span className="font-semibold text-slate-700">Duración: 2 o 5 min</span>
            </div>
            <div className="flex items-center gap-2">
              <Sun className="w-3.5 h-3.5 text-amber-600" />
              <span className="font-semibold text-slate-700">Momento: Tarde</span>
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
              {isElogia ? '¿Pudiste realizar la actividad que elegiste?' : isSeConstante ? '¿Mantuviste la misma regla acordada hoy?' : isEnsenaQueHacer ? '¿Pudiste cambiar un "NO" por una acción positiva?' : isPonLimites ? '¿Pudiste practicar un límite claro con tu hijo?' : isAnticipate ? '¿Pudiste realizar la práctica?' : isPractiquenJuntos ? '¿Pudiste realizar la práctica?' : isDaEjemplo ? '¿Pudiste practicar cómo mostrarle una conducta a tu hijo?' : isMotiva ? '¿Pudiste realizar la práctica?' : isHablaClaro ? '¿Pudiste realizar la práctica?' : '¿Pudiste compartir un momento de juego?'}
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
              onClick={() => setPudoJugar('hoy_no')}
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

        {/* Si respondió 'hoy_no' (según especificación del documento) */}
        {pudoJugar === 'hoy_no' && (
          <div className="bg-rose-50 rounded-3xl p-5 border border-rose-200 flex flex-col gap-3.5 animate-fadeIn">
            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-black text-rose-900">
                No te preocupes. Puedes intentarlo en otro momento.
              </h4>
              <p className="text-xs font-bold text-rose-700">
                ¿Qué quieres hacer?
              </p>
            </div>

            {!showReschedulePicker ? (
              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={() => setShowReschedulePicker(true)}
                  className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-xs py-3.5 px-4 rounded-2xl transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reprogramar práctica</span>
                </button>

                <button
                  onClick={onBack}
                  className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-extrabold text-xs py-3 px-4 rounded-2xl transition-all cursor-pointer"
                >
                  <span>Guardar y salir</span>
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-3.5 border border-rose-200 flex flex-col gap-2.5 animate-fadeIn">
                <span className="text-xs font-extrabold text-[#0F2942]">
                  Elige el nuevo momento para practicar:
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: 'manana', label: 'Mañana' },
                    { id: 'tarde', label: 'Tarde' },
                    { id: 'noche', label: 'Noche' },
                    { id: 'despues', label: 'Después' }
                  ].map(m => (
                    <button
                      key={m.id}
                      onClick={() => setNewRescheduleMoment(m.id)}
                      className={`py-2 px-1 text-[11px] font-bold rounded-xl border text-center transition-all cursor-pointer ${
                        newRescheduleMoment === m.id
                          ? 'bg-[#EBF7F5] border-[#00A896] text-[#00A896]'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 mt-1">
                  <button
                    onClick={handleConfirmReschedule}
                    className="flex-1 bg-[#00A896] hover:bg-[#009282] text-white font-extrabold text-xs py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Guardar reprogramación
                  </button>
                  <button
                    onClick={() => setShowReschedulePicker(false)}
                    className="px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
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
                        onClick={() => setOportunidadElogio(item.id)}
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
                      { id: 'especificidad', label: 'Decir exactamente qué hizo bien.' },
                      { id: 'inmediato', label: 'Elogiar enseguida.' },
                      { id: 'entusiasmo', label: 'Mostrar entusiasmo o aprobación.' },
                      { id: 'oportunidades', label: 'Encontrar oportunidades para elogiar.' },
                      { id: 'habilidad_anterior', label: 'Aplicar lo aprendido anteriormente.' },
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
                      { id: 'dar_instruccion_concreta', title: 'Instrucción concreta', desc: 'Pedir una acción observable.' },
                      { id: 'esperar_respuesta', title: 'Esperar respuesta', desc: 'Pausar sin repetir de inmediato.' },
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
                      { id: 'no_hubo_avance', title: 'No hubo un avance', desc: 'Todavía no consiguió realizar el paso propuesto.' }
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

                {/* Pregunta 4 (Motiva): ¿Qué hiciste durante la práctica? (multiselección) */}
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

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'preparar_necesario', label: 'Preparé lo necesario antes de comenzar' },
                      { id: 'instruccion_clara', label: 'Di una instrucción clara y concreta' },
                      { id: 'mostre_ayude', label: 'Le mostré cómo hacerlo o lo ayudé a comenzar' },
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
                      { id: 'nada', title: 'Nada en particular', desc: 'Todo fluyó bien.' },
                      { id: 'elegir_paso', title: 'Elegir un paso posible', desc: 'Dividir la actividad en un paso alcanzable.' },
                      { id: 'dar_ayuda', title: 'Dar la ayuda necesaria', desc: 'Ayudar sin resolverlo todo por él.' },
                      { id: 'reconocer_avance', title: 'Reconocer el avance', desc: 'Notar y celebrar el pequeño logro.' },
                      { id: 'no_exigir', title: 'No exigir demasiado', desc: 'Evitar pedir toda la tarea de una vez.' }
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
                      { id: 'no_hubo_oportunidad', title: 'No hubo oportunidad', desc: 'No se dieron las condiciones para probar.' }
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
                        ¿Qué herramientas utilizaste?
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Opcional
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">
                    Marca las herramientas aplicadas (opcional, 0 a 5):
                  </p>

                  <div className="space-y-1.5 mt-1">
                    {[
                      { id: 'A', title: 'Seguí su iniciativa', desc: 'Durante un momento de interacción o juego.' },
                      { id: 'B', title: 'Reconocí con elogio específico', desc: 'Una conducta o un intento adecuado.' },
                      { id: 'C', title: 'Di una instrucción breve', desc: 'Instrucción breve y concreta.' },
                      { id: 'D', title: 'Preparé el ambiente', desc: 'O anticipé lo que iba a pasar.' },
                      { id: 'E', title: 'Mostré cómo hacerlo', desc: 'Modelé cómo realizar una acción sencilla.' }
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
                            <span className="text-xs font-black text-[#0F2942] leading-tight">{item.title}</span>
                            <span className="text-[10px] text-slate-500 leading-tight mt-0.5">{item.desc}</span>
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
                      { id: 'mostrar_solo_un_paso', title: 'Mostrar solo un paso', desc: 'No sobrecargar con muchos pasos.' },
                      { id: 'darle_tiempo_intentar', title: 'Dar tiempo para intentar', desc: 'Esperar sin hacer todo por él.' },
                      { id: 'reconocer_su_intento', title: 'Reconocer su intento', desc: 'Elogiar sin exigir perfección.' },
                      { id: 'adaptar_el_ejemplo', title: 'Adaptar el ejemplo', desc: 'Simplificarlo cuando fue necesario.' },
                      { id: 'nada', title: 'Nada en particular', desc: 'La práctica fluyó adecuadamente.' }
                    ].map((item) => {
                      const isSelected = dificultadDaEjemplo === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setDificultadDaEjemplo(item.id)}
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

                {/* Pregunta 2 (Practiquen Juntos): ¿Mostraste cómo hacerlo cuando tu hijo lo necesitó? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Mostraste cómo hacerlo cuando tu hijo lo necesitó?
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí', desc: 'Mostré el paso cuando hizo falta.' },
                      { id: 'a_veces', title: 'A veces', desc: 'Me costó saber cuándo mostrar.' },
                      { id: 'me_costo', title: 'Me costó', desc: 'No alcancé a mostrar el paso.' },
                      { id: 'no_necesito_demostracion', title: 'No necesitó demostración', desc: 'Pudo empezar sin que le mostrara.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setMostroComo(item.id);
                          setPractiquenJuntosInconsistencyError('');
                        }}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          mostroComo === item.id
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

                {/* Pregunta 3 (Practiquen Juntos): ¿Le diste tiempo y oportunidad de intentar la acción? */}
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

                {/* Pregunta 4 (Practiquen Juntos): ¿Qué hiciste durante la práctica? (multiselección 0-8) */}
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
                    Marca las acciones que aplicaste (0 a 8):
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'preparar_necesario', title: 'Preparé lo necesario', desc: 'Dejé el espacio y materiales listos.' },
                      { id: 'instruccion_clara', title: 'Di una instrucción clara', desc: 'Pedí una sola acción comprensible.' },
                      { id: 'mostre_como', title: 'Mostré cómo hacerlo', desc: 'Modelé el paso inicial brevemente.' },
                      { id: 'tiempo_intentar', title: 'Le di tiempo para intentar', desc: 'Esperé a que participara.' },
                      { id: 'ajuste_ayuda', title: 'Ajusté la ayuda a lo que necesitaba', desc: 'Apoyé solo en la parte difícil.' },
                      { id: 'reduje_ayuda', title: 'Reduje una ayuda cuando pudo avanzar', desc: 'Retiré apoyo al ver progreso.' },
                      { id: 'reconoci_esfuerzo', title: 'Reconocí su esfuerzo o avance', desc: 'Elogié de inmediato su logro.' },
                      { id: 'segui_iniciativa', title: 'Seguí su iniciativa durante el juego', desc: 'Compartí el momento lúdico.' }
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
                          className={`p-2.5 rounded-2xl border text-left flex items-start gap-2 transition-all cursor-pointer ${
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
                            <span className="text-xs font-black text-[#0F2942] leading-tight">{item.title}</span>
                            <span className="text-[10px] text-slate-500 leading-tight mt-0.5">{item.desc}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pregunta 5 (Practiquen Juntos): ¿Qué fue lo más difícil? (única) */}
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
                      { id: 'mostrar_como', title: 'Mostrarle cómo', desc: 'Cuando lo necesitaba.' },
                      { id: 'dejar_intentar', title: 'Dejar que lo intentara', desc: 'Esperar su intento.' },
                      { id: 'ajustar_ayuda', title: 'Ajustar la ayuda', desc: 'Solo en lo necesario.' },
                      { id: 'reducir_ayuda', title: 'Reducir la ayuda', desc: 'Poco a poco.' },
                      { id: 'nada', title: 'Nada en particular', desc: 'Fluyó adecuadamente.' }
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
                      { id: 'no_hubo_protesta', title: 'No hubo protesta', desc: 'Colaboró sin quejas ni insistencia.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMantuvoSinCeder(item.id)}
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

                {/* Pregunta 4 (Pon Límites): ¿Qué hiciste durante la práctica? (multiselección 0-9) */}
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
                    Marca las acciones que aplicaste (0 a 9):
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                    {[
                      { id: 'A', title: 'Seguí su iniciativa', desc: 'Durante un momento de juego.' },
                      { id: 'B', title: 'Reconocí un intento adecuado', desc: 'Con un elogio específico.' },
                      { id: 'C', title: 'Di una instrucción clara', desc: 'Clara y concreta.' },
                      { id: 'D', title: 'Preparé el ambiente', desc: 'O anticipé lo que iba a pasar.' },
                      { id: 'E', title: 'Propuse un paso alcanzable', desc: 'Dividí en un reto posible.' },
                      { id: 'F', title: 'Mostré cómo hacerlo', desc: 'O ajusté mi ayuda.' },
                      { id: 'G', title: 'Reconocí su emoción', desc: 'Acompañé lo que sentía.' },
                      { id: 'H', title: 'Comuniqué un límite claro', desc: 'Y lo mantuve con respeto.' },
                      { id: 'I', title: 'Detuve conducta insegura', desc: 'Y enseñé una alternativa.' }
                    ].map((item) => {
                      const isSelected = accionesPonLimites.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleAccionPonLimites(item.id)}
                          className={`p-2.5 rounded-2xl border text-left flex items-start gap-2 transition-all cursor-pointer ${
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
                            <span className="text-xs font-black text-[#0F2942] leading-tight">{item.title}</span>
                            <span className="text-[10px] text-slate-500 leading-tight mt-0.5">{item.desc}</span>
                          </div>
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

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'calma', title: 'Mantener mi calma', desc: 'Conservar un tono sereno.' },
                      { id: 'claridad', title: 'Expresar límite claro', desc: 'Pocas palabras.' },
                      { id: 'sostener', title: 'Sostener ante protesta', desc: 'No ceder.' },
                      { id: 'seguridad_alternativa', title: 'Detener y enseñar', desc: 'Frenar y dar alternativa.' },
                      { id: 'nada', title: 'Nada en particular', desc: 'Fluyó adecuadamente.' }
                    ].map((item) => {
                      const isSelected = dificultadPonLimites === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setDificultadPonLimites(item.id)}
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
            ) : isEnsenaQueHacer ? (
              <>
                {/* Pregunta 2 (Enseña qué hacer): ¿Sustituiste el "No" por una indicación de acción positiva? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#10B981] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Sustituiste el "No" por una indicación positiva de acción?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí, acción positiva', desc: 'Dije la acción que sí esperaba.' },
                      { id: 'a_veces', title: 'Dije ambos', desc: 'Dije “no hagas eso, haz esto”.' },
                      { id: 'solo_prohibi', title: 'Solo prohibí', desc: 'Salió el “¡No!” en automático.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSustituyoNo(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          sustituyoNo === item.id
                            ? 'bg-emerald-50 border-[#10B981] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Enseña qué hacer): ¿Nombraste la parte del cuerpo (manos, pies, voz)? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#10B981] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Nombraste qué hacer con las manos, pies o voz?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí, parte exacta', desc: 'Pies despacio, voz bajita.' },
                      { id: 'orden_abstracta', title: 'Abstracto', desc: 'Dije “pórtate bien / sé educado”.' },
                      { id: 'sin_detalle', title: 'Vago', desc: 'Solo dije “ten cuidado”.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setNombroCuerpo(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          nombroCuerpo === item.id
                            ? 'bg-emerald-50 border-[#10B981] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Enseña qué hacer): ¿Ofreciste una salida o canal seguro para su energía? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#10B981] text-white text-xs font-black flex items-center justify-center">
                      4
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Ofreciste un canal o salida segura para su energía?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí, canal seguro', desc: 'Encestar en cesta, saltar en cojín.' },
                      { id: 'sin_alternativa', title: 'Sin opción', desc: 'Solo pedí que se quedara quieto.' },
                      { id: 'no_necesario', title: 'No aplicaba', desc: 'Fue una instrucción simple.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setCanalSeguro(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          canalSeguro === item.id
                            ? 'bg-emerald-50 border-[#10B981] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 5 (Enseña qué hacer): ¿Qué fue lo más retador? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#10B981] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más retador de enseñar qué hacer?
                    </h3>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mt-1">
                    {[
                      { id: 'ninguna', icon: Sparkles, title: 'Ninguna', desc: 'Fluyó en paz.' },
                      { id: 'bombardeo_no', icon: AlertCircle, title: 'Frenar “No”', desc: 'Hábito.' },
                      { id: 'discursos_largos', icon: Clock, title: 'Concreción', desc: 'Sin sermón.' },
                      { id: 'prohibir_sin_canal', icon: Heart, title: 'Canal', desc: 'Opción útil.' }
                    ].map((item) => {
                      const Icon = item.icon;
                      const isSelected = dificultadEnsenaQueHacer === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setDificultadEnsenaQueHacer(item.id)}
                          className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-emerald-50 border-[#10B981] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-[#10B981]' : 'text-slate-400'}`} />
                          <span className="text-[10px] font-black text-[#0F2942] leading-tight">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : isSeConstante ? (
              <>
                {/* Pregunta 2 (Sé Constante): ¿Mantuviste el mismo mensaje sin vacilar ni cambiar de opinión? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0D9488] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Mantuviste el mismo mensaje sin vacilar ni cambiar de opinión?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Mismo mensaje', desc: 'Fui predecible y claro.' },
                      { id: 'a_veces', title: 'Dudé un poco', desc: 'Cambié según insistencia.' },
                      { id: 'cambie_opinion', title: 'Cedí al final', desc: 'Terminé permitiéndolo.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setMismoMensaje(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          mismoMensaje === item.id
                            ? 'bg-teal-50 border-[#0D9488] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 3 (Sé Constante): ¿Lograste sostener la regla aun sintiendo cansancio o prisa? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0D9488] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Lograste sostener la regla aun sintiendo cansancio o prisa?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Sí, firme', desc: 'No cedí ante la fatiga.' },
                      { id: 'cedi_cansancio', title: 'Cedí por fatiga', desc: 'Estaba agotado/a.' },
                      { id: 'sin_cansancio', title: 'Día tranquilo', desc: 'No hubo fatiga extrema.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setAnticipoCansancio(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          anticipoCansancio === item.id
                            ? 'bg-teal-50 border-[#0D9488] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 4 (Sé Constante): ¿Combinaste firmeza con afecto (sin gritar ni frialdad)? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0D9488] text-white text-xs font-black flex items-center justify-center">
                      4
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Combinaste firmeza con afecto (sin gritar ni frialdad)?
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: 'si', title: 'Firme con amor', desc: 'Validación y cercanía serena.' },
                      { id: 'con_enojo', title: 'Con enojo', desc: 'Se me escapó la impaciencia.' },
                      { id: 'distante', title: 'Frialdad', desc: 'Me mostré distante.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setAfectoFirmeza(item.id)}
                        className={`p-2.5 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          afectoFirmeza === item.id
                            ? 'bg-teal-50 border-[#0D9488] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-black text-[#0F2942]">{item.title}</span>
                        <span className="text-[10px] text-slate-500 leading-tight">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 5 (Sé Constante): ¿Qué fue lo más retador de mantener la constancia? */}
                <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0D9488] text-white text-xs font-black flex items-center justify-center">
                      5
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      ¿Qué fue lo más retador de mantener la constancia?
                    </h3>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mt-1">
                    {[
                      { id: 'ninguna', icon: Sparkles, title: 'Ninguna', desc: 'Fluyó en paz.' },
                      { id: 'reglas_humor', icon: AlertCircle, title: 'El humor', desc: 'Mi paciencia.' },
                      { id: 'ceder_agotamiento', icon: Clock, title: 'Cansancio', desc: 'Insistencia.' },
                      { id: 'amenazas_sin_cumplir', icon: Heart, title: 'Cumplir', desc: 'Sin amenazas.' }
                    ].map((item) => {
                      const Icon = item.icon;
                      const isSelected = dificultadSeConstante === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setDificultadSeConstante(item.id)}
                          className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-teal-50 border-[#0D9488] shadow-xs' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-[#0D9488]' : 'text-slate-400'}`} />
                          <span className="text-[10px] font-black text-[#0F2942] leading-tight">{item.title}</span>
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
                      { id: 'comente', icon: MessageCircle, title: 'Comenté', desc: 'Hice comentarios sobre lo que hacía.' },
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
                      { id: 'no_instrucciones', icon: Ban, title: 'No dar instrucciones', desc: 'Me costó no dirigir.' },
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

            {/* Comentarios adicionales opcionales */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600">
                Comentarios adicionales (opcional)
              </label>
              <textarea
                value={comentarios}
                onChange={(e) => setComentarios(e.target.value.slice(0, 200))}
                rows={2}
                placeholder="Cuéntanos algo más si lo consideras importante..."
                className="w-full p-3 rounded-2xl bg-white border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#00A896] resize-none"
              />
              <span className="text-[10px] text-slate-400 self-end">
                {comentarios.length}/200
              </span>
            </div>

            {/* Botón Guardar y ver recomendación */}
            <button
              onClick={handleSubmit}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Guardar y ver mi recomendación</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
