import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ArrowRight, 
  RotateCcw, 
  Lightbulb, 
  Clock, 
  Calendar, 
  Sun, 
  Sunset, 
  Moon, 
  CheckCircle2, 
  Sparkles, 
  Award
} from 'lucide-react';
import { savePlanHabit, recordLearningStep } from '../data/planStorage';

// Total de pasos del recorrido (0 a 8)
const TOTAL_DOTS = 9;

export default function PonLimitesSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('golosina'); // 'golosina' | 'lanza_juguete' | 'guardar_juguetes' | 'empuja_turno'
  const [step4Selections, setStep4Selections] = useState({});
  const [step4FeedbackVisible, setStep4FeedbackVisible] = useState({});

  // --- Step 7 (Pruébalo hoy) state ---
  const [selectedDuration, setSelectedDuration] = useState('2min'); // '2min' | '5min'
  const [selectedMoment, setSelectedMoment] = useState('tarde'); // 'manana' | 'tarde' | 'noche' | 'despues'

  // Navigation handlers
  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      onBack?.();
    }
  };

  const handleNext = () => {
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  // Step 2 selection handler
  const handleSelectStep2 = (optionId) => {
    setStep2Selection(optionId);
    setStep2FeedbackVisible(true);
    if (optionId === 'b') {
      recordLearningStep('pon_limites', 'elige_limite_respetuoso', 'identificado');
    } else {
      recordLearningStep('pon_limites', 'elige_limite_respetuoso', 'practicando');
    }
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2FeedbackVisible(false);
  };

  // Step 4 selection handlers
  const handleSelectStep4 = (activityId, optionId) => {
    setStep4Selections(prev => ({ ...prev, [activityId]: optionId }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activityId]: true }));
    recordLearningStep('pon_limites', `practica_${activityId}`, optionId);
  };

  const handleRetryStep4 = (activityId) => {
    setStep4Selections(prev => ({ ...prev, [activityId]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activityId]: false }));
  };

  // Step 7 save mission
  const handleSaveMission = () => {
    const habitData = {
      skillId: 'pon_limites',
      title: 'Un límite claro y respetuoso',
      description: 'Elige una situación cotidiana en la que sea necesario establecer o mantener un límite. Acércate, explica con pocas palabras qué no se permite y qué puede hacer tu hijo en su lugar. Acompaña su emoción, ofrece ayuda si la necesita y reconoce un intento de responder adecuadamente. Retoma las habilidades anteriores solo cuando correspondan.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' : selectedMoment === 'tarde' ? 'Tarde' : selectedMoment === 'noche' ? 'Noche' : 'Elegir después',
      category: 'limits',
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    savePlanHabit(habitData);
    recordLearningStep('pon_limites', 'mision_creada', 'guardada');
    setCurrentStep(8);
  };

  // 4 situations for Step 4
  const practiceActivities = {
    golosina: {
      name: 'Golosina antes de comer',
      icon: '/pon_limites/tab_dulce.png',
      image: '/pon_limites/practica_dulce.png',
      sceneDescription: 'Faltan pocos minutos para la comida. Tu hija pide una golosina, insiste y se molesta porque le dices que ahora no.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Bueno, toma una, pero deja de pedir tantas veces».',
          isCorrect: false,
          feedback: 'Ceder después de insistir puede aumentar esa forma de pedir. Mantén una regla razonable y ofrece una alternativa posible sin discutir repetidamente.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Ahora vamos a comer; la golosina no es antes de la comida. Puedes ayudarme a poner estas dos servilletas».',
          isCorrect: true,
          feedback: '¡Bien! Mantienes una regla específica, propones una acción alcanzable y no conviertes la molestia en una falta. Reconoce su colaboración cuando ocurra.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Ya te dije que no. Ve a tu cuarto hasta que aprendas a obedecer».',
          isCorrect: false,
          feedback: 'Alejarla como castigo por sentirse molesta no enseña una forma apropiada de esperar. Expresa la regla con calma y ofrece una actividad breve y posible.'
        }
      ]
    },
    lanza_juguete: {
      name: 'Lanza un juguete',
      icon: '/pon_limites/tab_agresion.png',
      image: '/pon_limites/practica_agresion.png',
      sceneDescription: 'Tu hijo se enoja durante el juego y lanza un carro cerca de otra persona.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«No voy a dejar que lances carros: pueden lastimar. Lo aparto por ahora. Si quieres, puedes decir “estoy enojado” o pedirme ayuda. Cuando estemos seguros, volvemos a jugar».',
          isCorrect: true,
          feedback: '¡Bien! Proteges a las personas, detienes el objeto peligroso y ofreces una conducta alternativa. El regreso al juego depende de que pueda hacerse con seguridad, no de que deje de sentir enojo.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Le digo varias veces que no debe lanzar los carros e intento tranquilizarlo hablando, pero dejo los juguetes a su alcance mientras sigue lanzándolos».',
          isCorrect: false,
          feedback: 'Explicarle el límite mientras el lanzamiento continúa no protege a las personas. Primero detén con calma la conducta insegura y aparta el objeto si es necesario; después acompaña la emoción y enseña una alternativa.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Le quito todos los juguetes y termino el juego sin explicarle qué puede hacer cuando se enoje».',
          isCorrect: false,
          feedback: 'Retirar temporalmente el objeto inseguro puede ser necesario, pero quitarle todos los juguetes sin enseñarle una alternativa no desarrolla la conducta esperada. Protege, establece un límite concreto y enséñale cómo pedir ayuda o expresar su enojo.'
        }
      ]
    },
    guardar_juguetes: {
      name: 'Guardar juguetes',
      icon: '/pon_limites/tab_tienda.png',
      image: '/pon_limites/practica_tienda.png',
      sceneDescription: 'Es hora de salir. Tu hijo se resiste a guardar sus juguetes; todavía le cuesta organizarse solo y dice que no quiere.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Si no guardas todo tú solo en este momento, no saldremos».',
          isCorrect: false,
          feedback: 'Puede ser una exigencia demasiado amplia para un niño que aún está aprendiendo. Da una instrucción concreta y ajusta la ayuda antes de concluir que no quiere cumplir.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Está bien, yo siempre los guardaré para evitar peleas».',
          isCorrect: false,
          feedback: 'Resolverlo todo evita oportunidades de aprender. Puedes ayudarlo sin reemplazar permanentemente la tarea; empieza con un paso que sí pueda hacer.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Antes de salir guardamos los juguetes. Pon estos dos carros en la caja; yo sostengo la caja».',
          isCorrect: true,
          feedback: '¡Bien! El límite está claro y el primer paso es realizable. Ofreces ayuda y puedes reconocer cuando coloque los carros, sin esperar que termine toda la tarea solo.'
        }
      ]
    },
    empuja_turno: {
      name: 'Empuja por un turno',
      icon: '/pon_limites/tab_dormir.png',
      image: '/pon_limites/practica_dormir.png',
      sceneDescription: 'En el parque, tu hijo empuja a otra niña para acercarse al columpio.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Te entiendo, querías subir. Mejor déjalo pasar porque está muy alterado».',
          isCorrect: false,
          feedback: 'Comprender el enojo no significa permitir empujar. Detén la conducta y protege a la otra niña; luego enseña cómo pedir o esperar el turno.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Me interpongo y digo: «No voy a dejar que empujes. El turno es de ella. Esperamos aquí y puedes decir “quiero mi turno”». Cuando mantiene las manos quietas, lo reconozco.',
          isCorrect: true,
          feedback: '¡Bien! Actúas de inmediato para proteger, nombras el límite, ofreces una alternativa observable y reconoces su intento. No exiges que desaparezca el enojo.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Discúlpate ahora mismo y luego te dejo subir antes para que no llores».',
          isCorrect: false,
          feedback: 'Exigir una disculpa inmediata no sustituye enseñar la alternativa; darle el turno por protestar también puede reforzar la presión. Primero seguridad, después espera y reparación cuando esté disponible.'
        }
      ]
    }
  };

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen w-full relative pb-16">
      {/* Header fijo superior con botón atrás, badge y barra de progreso */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer"
          aria-label="Volver"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
        </button>

        <div className="flex flex-col items-center">
          <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
            Habilidad 8 de 9 · Pon límites
          </span>
          <div className="flex items-center gap-1.5 mt-1">
            {Array.from({ length: TOTAL_DOTS }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentStep 
                    ? 'w-6 bg-[#00A896]' 
                    : idx < currentStep 
                      ? 'w-2 bg-[#00A896]/40' 
                      : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="w-10 h-10" />
      </header>

      {/* Contenido principal con ancho controlado */}
      <main className="max-w-md mx-auto w-full px-4 pt-4 flex-1 flex flex-col">
        {/* ========================================================= */}
        {/* PASO 0: ¿POR QUÉ ES IMPORTANTE? */}
        {/* ========================================================= */}
        {currentStep === 0 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-5 text-center shadow-xs">
                <span className="inline-block bg-[#00A896] text-white text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  ¿Por qué es importante?
                </span>
                <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-1">
                  Pon límites
                </h1>
                <p className="text-xs font-bold text-[#00A896] mb-3">
                  Una regla clara también puede expresarse con respeto.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Los límites ayudan a tu hijo a saber qué puede hacer y qué no. Cuando se los dices con calma, le enseñas otra forma de actuar y mantienes lo acordado, le das seguridad para aprender. Puede molestarse o llorar, y aun así puedes sostener el límite con respeto.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/pon_limites/illustration_intro.png" 
                  alt="Madre e hijo estableciendo un límite con serenidad" 
                  className="w-full h-auto object-cover max-h-72 mx-auto"
                />
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2">
                <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                  ¿Qué aprenderás?
                </h3>
                <ul className="text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Decir un límite claro y posible de cumplir.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Mantenerlo sin gritar, amenazar ni ceder solo para detener la protesta.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Detener conductas que pueden lastimar y enseñar una alternativa.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Reconocer los intentos de cumplirlo.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>¡Vamos a empezar!</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 1: MIRA QUÉ PASA */}
        {/* ========================================================= */}
        {currentStep === 1 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  1
                </span>
                <h2 className="text-base font-black text-[#0F2942]">
                  Mira qué pasa
                </h2>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/pon_limites/illustration_mira.png" 
                  alt="Madre cediendo ante la queja del niño con la pantalla" 
                  className="w-full h-auto object-cover max-h-72 mx-auto"
                />
              </div>

              <div className="bg-amber-50/70 border border-amber-200/60 rounded-3xl p-4 shadow-xs">
                <p className="text-sm font-semibold text-amber-950 italic text-center">
                  La mamá avisa que se terminó el tiempo de pantalla. El niño protesta: «¡Cinco minutos más!». Ella responde: «Bueno, pero solo si dejas de llorar». El niño insiste y sigue mirando la pantalla.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#00A896]">
                  <Lightbulb className="w-4 h-4" />
                  <span>¿Te ha pasado?</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Si cambiamos la regla para terminar una protesta, el niño puede aprender que insistir consigue más tiempo. Podemos acompañar su enojo sin cambiar un límite que era claro y adecuado.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continuar</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 2: ELIGE */}
        {/* ========================================================= */}
        {currentStep === 2 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  2
                </span>
                <h2 className="text-base font-black text-[#0F2942]">
                  Elige
                </h2>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/pon_limites/illustration_elige.png" 
                  alt="Termina el tiempo de pantalla" 
                  className="w-full h-auto object-cover max-h-60 mx-auto"
                />
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5">
                <p className="text-xs sm:text-sm font-bold text-[#0F2942] leading-snug">
                  Acordaron apagar la pantalla cuando sonara la alarma. Suena; tu hijo pide cinco minutos más y se queja. ¿Qué harías?
                </p>
              </div>

              {/* Opciones A, B, C */}
              <div className="space-y-2.5">
                {[
                  {
                    id: 'a',
                    label: 'A',
                    text: '«Está bien, cinco minutos más, pero deja de insistir».',
                    isCorrect: false,
                    feedback: 'Parece una solución rápida, pero cambiar el acuerdo después de la insistencia puede enseñar que protestar prolonga el tiempo. Acompaña la molestia sin cambiar el límite.'
                  },
                  {
                    id: 'b',
                    label: 'B',
                    text: '«Se terminó el tiempo. Apagamos ahora. Sé que querías seguir; puedes elegir si guardas la tableta tú o la guardo yo».',
                    isCorrect: true,
                    feedback: '¡Bien! Dijiste qué ocurre, mantuviste el acuerdo y ofreciste una elección posible dentro del límite. Puedes reconocer cuando empiece a guardar.'
                  },
                  {
                    id: 'c',
                    label: 'C',
                    text: '«¡Ya dije que no! Si vuelves a pedirlo, nunca más usarás la tableta».',
                    isCorrect: false,
                    feedback: 'La amenaza desproporcionada puede aumentar el conflicto y no enseña qué hacer ahora. Usa una frase concreta, aplica el cierre acordado y ofrece una alternativa alcanzable.'
                  }
                ].map((opt) => {
                  const isSelected = step2Selection === opt.id;
                  let cardStyle = "bg-white border-slate-200 hover:border-slate-300";
                  
                  if (isSelected && step2FeedbackVisible) {
                    cardStyle = opt.isCorrect 
                      ? "bg-emerald-50 border-emerald-300 shadow-xs" 
                      : "bg-rose-50 border-rose-300 shadow-xs";
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => !step2FeedbackVisible && handleSelectStep2(opt.id)}
                      disabled={step2FeedbackVisible}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${cardStyle}`}
                    >
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                        isSelected && step2FeedbackVisible
                          ? (opt.isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-500 text-white')
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {opt.label}
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-slate-800 leading-snug pt-0.5">
                        {opt.text}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Feedback de la opción seleccionada */}
              {step2FeedbackVisible && (
                <div className={`p-4 rounded-2xl border animate-fadeIn ${
                  step2Selection === 'b'
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/90 border-amber-200 text-amber-950'
                }`}>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed">
                    {step2Selection === 'b'
                      ? '¡Bien! Dijiste qué ocurre, mantuviste el acuerdo y ofreciste una elección posible dentro del límite. Puedes reconocer cuando empiece a guardar.'
                      : step2Selection === 'a'
                        ? 'Parece una solución rápida, pero cambiar el acuerdo después de la insistencia puede enseñar que protestar prolonga el tiempo. Acompaña la molestia sin cambiar el límite.'
                        : 'La amenaza desproporcionada puede aumentar el conflicto y no enseña qué hacer ahora. Usa una frase concreta, aplica el cierre acordado y ofrece una alternativa alcanzable.'}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-6">
              {step2FeedbackVisible ? (
                step2Selection === 'b' ? (
                  <button
                    onClick={handleNext}
                    className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={handleRetryStep2}
                    className="w-full bg-slate-800 hover:bg-slate-900 active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Intentar otra vez</span>
                  </button>
                )
              ) : (
                <div className="text-center py-2 text-xs text-slate-400 font-medium">
                  Elige una opción para ver la retroalimentación
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 3: MIRA CÓMO SE HACE */}
        {/* ========================================================= */}
        {currentStep === 3 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  3
                </span>
                <h2 className="text-base font-black text-[#0F2942]">
                  Mira cómo poner límites con calma y respeto
                </h2>
              </div>

              {/* Viñeta 1: Expresar el límite con claridad */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs space-y-2">
                <span className="text-[11px] font-black uppercase text-[#00A896] tracking-wider block px-1">
                  Paso 1: Expresar el límite con claridad
                </span>
                <div className="rounded-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="/pon_limites/demo_panel_1.png" 
                    alt="La madre se acerca y avisa que terminó el tiempo de pantalla" 
                    className="w-full h-auto object-cover max-h-48 mx-auto"
                  />
                </div>
                <p className="text-xs text-slate-700 leading-relaxed px-1">
                  La alarma suena. La madre se acerca, se pone a su altura y dice: «Se terminó el tiempo de pantalla. Ahora la apagamos». El niño protesta: «¡Pero yo quiero más!».
                </p>
              </div>

              {/* Viñeta 2: Sostener el límite y acompañar */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs space-y-2">
                <span className="text-[11px] font-black uppercase text-[#00A896] tracking-wider block px-1">
                  Paso 2: Sostener el límite y acompañar
                </span>
                <div className="rounded-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="/pon_limites/demo_panel_2.png" 
                    alt="La madre responde validando la emoción y ofreciendo opción limitada" 
                    className="w-full h-auto object-cover max-h-48 mx-auto"
                  />
                </div>
                <p className="text-xs text-slate-700 leading-relaxed px-1">
                  La madre responde: «Veo que te molesta terminar. Hoy no vamos a usar más la tableta. Puedes guardarla tú o la guardo yo». Si el niño necesita ayuda, ella realiza el cierre sin discutir ni retirar su apoyo emocional. Cuando el niño colabora, dice: «Gracias por entregarla cuando terminamos».
                </p>
              </div>

              {/* Mensaje del coach */}
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3.5 shadow-xs flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-950 font-medium leading-relaxed">
                  «El límite se expresa con pocas palabras, se mantiene y se acompaña. Primero cuida la seguridad; después enseña y reconoce una respuesta adecuada».
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Ahora practico</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 4: PRACTICA (COMPONENTE ÚNICO CON 4 SITUACIONES) */}
        {/* ========================================================= */}
        {currentStep === 4 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                    4
                  </span>
                  <h2 className="text-base font-black text-[#0F2942]">
                    Practica
                  </h2>
                </div>
                <span className="text-[11px] font-bold text-slate-500">
                  4 situaciones
                </span>
              </div>

              <p className="text-xs text-slate-600">
                Selecciona una situación para practicar cómo poner y sostener límites:
              </p>

              {/* Pestañas de situaciones */}
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(practiceActivities).map(([key, act]) => {
                  const isCurrent = activeActivity === key;
                  const isAnswered = !!step4Selections[key];
                  const isCorrectAnswer = step4Selections[key] && act.options.find(o => o.id === step4Selections[key])?.isCorrect;

                  return (
                    <button
                      key={key}
                      onClick={() => setActiveActivity(key)}
                      className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer relative ${
                        isCurrent 
                          ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs' 
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {isAnswered && (
                        <span className={`absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] text-white font-bold ${
                          isCorrectAnswer ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}>
                          ✓
                        </span>
                      )}
                      <img src={act.icon} alt={act.name} className="w-7 h-7 object-contain" />
                      <span className="text-[10px] font-bold text-slate-700 line-clamp-1">
                        {act.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Contenido interactivo de la situación activa */}
              {(() => {
                const act = practiceActivities[activeActivity];
                const selectedOptId = step4Selections[activeActivity];
                const feedbackVisible = step4FeedbackVisible[activeActivity];
                const selectedOpt = act.options.find(o => o.id === selectedOptId);

                return (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-xs bg-white">
                      <img 
                        src={act.image} 
                        alt={act.name} 
                        className="w-full h-auto object-cover max-h-52 mx-auto"
                      />
                    </div>

                    <div className="bg-slate-100/70 rounded-2xl p-3 border border-slate-200/60">
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">
                        {act.sceneDescription}
                      </p>
                    </div>

                    <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3">
                      <p className="text-xs sm:text-sm font-bold text-[#0F2942]">
                        {act.question}
                      </p>
                    </div>

                    {/* Opciones */}
                    <div className="space-y-2">
                      {act.options.map((opt) => {
                        const isSelected = selectedOptId === opt.id;
                        let cardStyle = "bg-white border-slate-200 hover:border-slate-300";

                        if (isSelected && feedbackVisible) {
                          cardStyle = opt.isCorrect 
                            ? "bg-emerald-50 border-emerald-300 shadow-xs" 
                            : "bg-rose-50 border-rose-300 shadow-xs";
                        }

                        return (
                          <button
                            key={opt.id}
                            onClick={() => !feedbackVisible && handleSelectStep4(activeActivity, opt.id)}
                            disabled={feedbackVisible}
                            className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-2.5 cursor-pointer ${cardStyle}`}
                          >
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                              isSelected && feedbackVisible
                                ? (opt.isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-500 text-white')
                                : 'bg-slate-100 text-slate-700'
                            }`}>
                              {opt.label}
                            </span>
                            <p className="text-xs sm:text-sm font-medium text-slate-800 leading-snug pt-0.5">
                              {opt.text}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Feedback */}
                    {feedbackVisible && selectedOpt && (
                      <div className={`p-3.5 rounded-2xl border animate-fadeIn space-y-2 ${
                        selectedOpt.isCorrect 
                          ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950' 
                          : 'bg-amber-50/90 border-amber-200 text-amber-950'
                      }`}>
                        <p className="text-xs sm:text-sm font-medium leading-relaxed">
                          {selectedOpt.feedback}
                        </p>
                        {!selectedOpt.isCorrect && (
                          <button
                            onClick={() => handleRetryStep4(activeActivity)}
                            className="bg-slate-800 hover:bg-slate-900 active:scale-[0.99] text-white text-xs font-extrabold py-2 px-3.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Intentar otra vez</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continuar</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 5: PUEDES DECIR O HACER (2x2 GRID CON ILUSTRACIONES) */}
        {/* ========================================================= */}
        {currentStep === 5 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  5
                </span>
                <h2 className="text-base font-black text-[#0F2942]">
                  Puedes decir o hacer
                </h2>
              </div>

              <p className="text-xs text-slate-600">
                Cuatro acciones para poner límites con respeto:
              </p>

              {/* Cuadrícula 2x2 */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: 'valida_primero',
                    title: 'Di el límite claro',
                    desc: '«No voy a dejar que tires los carros». Una regla breve y observable.',
                    image: '/pon_limites/card_valida_primero.png'
                  },
                  {
                    id: 'tono_neutro',
                    title: 'Indica qué sí puede hacer',
                    desc: '«Puedes dejarlos en el suelo o pedirme ayuda». Enseña una alternativa.',
                    image: '/pon_limites/card_tono_neutro.png'
                  },
                  {
                    id: 'pocas_palabras',
                    title: 'Mantén lo acordado',
                    desc: 'No cambies el límite solo por la protesta. Acompaña su emoción.',
                    image: '/pon_limites/card_pocas_palabras.png'
                  },
                  {
                    id: 'presencia_cercana',
                    title: 'Reconoce los intentos',
                    desc: '«Gracias por esperar tu turno». Elogia un comportamiento específico.',
                    image: '/pon_limites/card_presencia_cercana.png'
                  }
                ].map((card) => (
                  <div 
                    key={card.id} 
                    className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col justify-between"
                  >
                    <div className="rounded-2xl overflow-hidden border border-slate-100 mb-2">
                      <img 
                        src={card.image} 
                        alt={card.title} 
                        className="w-full h-auto object-cover max-h-28 mx-auto"
                      />
                    </div>
                    <div>
                      <h3 className="text-xs font-black text-[#0F2942] mb-1">
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tarjeta de recordatorio */}
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3.5 shadow-xs flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-black uppercase text-amber-900 tracking-wider block">
                    Recuerda
                  </span>
                  <p className="text-xs text-amber-950 font-medium leading-relaxed">
                    «El límite se expresa con pocas palabras, se mantiene y se acompaña. Primero cuida la seguridad; después enseña y reconoce una respuesta adecuada».
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continuar</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 6: EVITA (2x2 GRID CON ILUSTRACIONES) */}
        {/* ========================================================= */}
        {currentStep === 6 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-rose-500 text-white text-xs font-black flex items-center justify-center">
                  6
                </span>
                <h2 className="text-base font-black text-[#0F2942]">
                  Evita
                </h2>
              </div>

              <p className="text-xs text-slate-600">
                Estas respuestas pueden dificultar que tu hijo aprenda a respetar los límites:
              </p>

              {/* Cuadrícula 2x2 */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: 'ceder_cansancio',
                    title: 'Ceder después de insistir',
                    desc: 'Cambiar una regla para detener una protesta, aunque sigue siendo adecuada.',
                    image: '/pon_limites/card_ceder_cansancio.png'
                  },
                  {
                    id: 'amenazas_vacias',
                    title: 'Amenazar o gritar',
                    desc: 'Usar castigos desproporcionados o frases que asustan en lugar de enseñar.',
                    image: '/pon_limites/card_amenazas_vacias.png'
                  },
                  {
                    id: 'culpa',
                    title: 'Castigar la emoción',
                    desc: 'Tratar el llanto o la frustración como desobediencia.',
                    image: '/pon_limites/card_culpa.png'
                  },
                  {
                    id: 'debatir',
                    title: 'Exigir sin enseñar',
                    desc: 'Pedir una conducta que todavía no sabe realizar sin apoyos ni pasos claros.',
                    image: '/pon_limites/card_debatir.png'
                  }
                ].map((card) => (
                  <div 
                    key={card.id} 
                    className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col justify-between"
                  >
                    <div className="rounded-2xl overflow-hidden border border-slate-100 mb-2">
                      <img 
                        src={card.image} 
                        alt={card.title} 
                        className="w-full h-auto object-cover max-h-28 mx-auto"
                      />
                    </div>
                    <div>
                      <h3 className="text-xs font-black text-rose-900 mb-1">
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tarjeta de recordatorio */}
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3.5 shadow-xs flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-black uppercase text-amber-900 tracking-wider block">
                    Recuerda
                  </span>
                  <p className="text-xs text-amber-950 font-medium leading-relaxed">
                    «Recuerda: una emoción puede acompañarse mientras el límite se mantiene. Detén el daño y enseña qué hacer en su lugar».
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continuar</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 7: PRUÉBALO HOY (MISIÓN ACUMULATIVA) */}
        {/* ========================================================= */}
        {currentStep === 7 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  7
                </span>
                <h2 className="text-base font-black text-[#0F2942]">
                  Pruébalo hoy
                </h2>
              </div>

              {/* Tarjeta principal de misión */}
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-[#EBF7F5] text-[#00A896] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                    Tu misión
                  </span>
                  <Award className="w-5 h-5 text-amber-500" />
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="/pon_limites/illustration_mision.png" 
                    alt="Misión: Un límite claro y respetuoso" 
                    className="w-full h-auto object-cover max-h-48 mx-auto"
                  />
                </div>

                <h3 className="text-lg font-black text-[#0F2942]">
                  Un límite claro y respetuoso
                </h3>

                <p className="text-xs text-slate-700 leading-relaxed">
                  Elige una situación cotidiana en la que sea necesario establecer o mantener un límite. Acércate, explica con pocas palabras qué no se permite y qué puede hacer tu hijo en su lugar. Acompaña su emoción, ofrece ayuda si la necesita y reconoce un intento de responder adecuadamente. Retoma las habilidades anteriores solo cuando correspondan.
                </p>

                <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3 shadow-xs">
                  <p className="text-[11px] text-amber-950 font-medium leading-relaxed">
                    «No necesitas provocar un conflicto ni aplicar todas las habilidades. Si aparece una conducta que puede lastimar, primero detén el riesgo. Si tu hijo llora, puedes sostener el límite y acompañarlo».
                  </p>
                </div>
              </div>

              {/* Selector de duración */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2">
                <label className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#00A896]" />
                  <span>Duración de la práctica</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: '2min', label: '2 minutos', sub: 'Versión breve' },
                    { id: '5min', label: '5 minutos', sub: 'Tiempo completo' }
                  ].map((dur) => (
                    <button
                      key={dur.id}
                      onClick={() => setSelectedDuration(dur.id)}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        selectedDuration === dur.id
                          ? 'bg-[#EBF7F5] border-[#00A896] text-[#00A896] shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-xs font-black block">{dur.label}</span>
                      <span className="text-[10px] text-slate-500">{dur.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector de momento */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2">
                <label className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#00A896]" />
                  <span>Momento del día</span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'manana', label: 'Mañana', icon: Sun },
                    { id: 'tarde', label: 'Tarde', icon: Sunset },
                    { id: 'noche', label: 'Noche', icon: Moon },
                    { id: 'despues', label: 'Después', icon: Calendar }
                  ].map((mom) => {
                    const IconComponent = mom.icon;
                    const isSelected = selectedMoment === mom.id;
                    return (
                      <button
                        key={mom.id}
                        onClick={() => setSelectedMoment(mom.id)}
                        className={`p-2.5 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#EBF7F5] border-[#00A896] text-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                        <span className="text-[11px] font-bold">{mom.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleSaveMission}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Añadir a Mi plan</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 8: ¡LISTO! */}
        {/* ========================================================= */}
        {currentStep === 8 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs text-center space-y-3">
                <div className="rounded-2xl overflow-hidden border border-slate-100 max-w-xs mx-auto">
                  <img 
                    src="/pon_limites/illustration_listo.png" 
                    alt="Celebración práctica guardada" 
                    className="w-full h-auto object-cover max-h-56 mx-auto"
                  />
                </div>

                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>¡Listo! Práctica guardada</span>
                </div>

                <h2 className="text-xl font-black text-[#0F2942]">
                  ¡Listo! Tu práctica quedó en Mi plan
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Cuando llegue el momento que elegiste, podrás poner en práctica lo aprendido y registrar cómo te fue.
                </p>
              </div>

              {/* Resumen de la práctica guardada */}
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-3xl p-4 shadow-xs space-y-2">
                <span className="text-[11px] font-black uppercase text-amber-900 tracking-wider block">
                  Tu práctica pendiente
                </span>
                <h3 className="text-sm font-black text-[#0F2942]">
                  Un límite claro y respetuoso
                </h3>
                <div className="flex items-center gap-3 text-xs text-slate-700">
                  <span className="flex items-center gap-1 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#00A896]" />
                    {selectedDuration === '2min' ? '2 minutos' : '5 minutos'}
                  </span>
                  <span>•</span>
                  <span className="font-semibold capitalize">
                    {selectedMoment === 'manana' ? 'Mañana' : selectedMoment === 'tarde' ? 'Tarde' : selectedMoment === 'noche' ? 'Noche' : 'Elegir después'}
                  </span>
                  <span>•</span>
                  <span className="inline-block bg-amber-200/70 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Pendiente
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => {
                  if (onGoToPlan) {
                    onGoToPlan();
                  } else {
                    onComplete?.();
                  }
                }}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Ir a Mi plan</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
