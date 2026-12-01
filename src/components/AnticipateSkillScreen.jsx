import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ArrowRight, 
  Check, 
  RotateCcw, 
  Lightbulb, 
  Clock, 
  Calendar, 
  Sun, 
  Sunset, 
  Moon, 
  CheckCircle2, 
  Sparkles,
  Award,
  X
} from 'lucide-react';
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

// Total de pasos del recorrido
const TOTAL_DOTS = 9;

export default function AnticipateSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('recoger_juguetes');
  const [step4Selections, setStep4Selections] = useState({});
  const [step4FeedbackVisible, setStep4FeedbackVisible] = useState({});
  const [step4Completed, setStep4Completed] = useState({});

  // --- Step 7 (Pruébalo hoy) state ---
  const [selectedDuration, setSelectedDuration] = useState('5min'); // '2min' | '5min'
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

  // Step 2 selection handler (neutral hasta pulsar "Ver mi respuesta")
  const handleSelectStep2 = (optionId) => {
    setStep2Selection(optionId);
    setStep2FeedbackVisible(false);
  };

  const handleVerifyStep2 = () => {
    if (!step2Selection) return;
    setStep2FeedbackVisible(true);
    recordQuizAttempt('anticipate', 'elige_anticipacion', step2Selection, step2Selection === 'b');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2FeedbackVisible(false);
  };

  const isCorrectForActivity = (actId, optId) =>
    (actId === 'recoger_juguetes' && optId === 'b') ||
    (actId === 'salir_casa' && optId === 'b') ||
    (actId === 'parque' && optId === 'a') ||
    (actId === 'dormir' && optId === 'c');

  // Step 4 selection handler (neutral hasta pulsar "Ver mi respuesta")
  const handleSelectStep4 = (optionId) => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: optionId }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  const handleVerifyStep4 = () => {
    const chosen = step4Selections[activeActivity];
    if (!chosen) return;
    const isCorrect = isCorrectForActivity(activeActivity, chosen);
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: true }));
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activeActivity]: true }));
    }
    recordQuizAttempt('anticipate', `practica_${activeActivity}`, chosen, isCorrect);
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  // Step 7 confirmation handler
  const handleSaveMission = () => {
    const habitData = {
      id: 'anticipate_mision_cambio',
      habitKey: 'anticipate_mision_cambio',
      skillId: 'anticipate',
      title: 'Anticipa un cambio cotidiano',
      skillTitle: 'Anticípate',
      description: 'Prepara una transición, avisa con tiempo y acompaña al niño para comenzar.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' 
                : selectedMoment === 'tarde' ? 'Tarde' 
                : selectedMoment === 'noche' ? 'Noche' 
                : 'Elegir después',
      status: 'Pendiente',
      icon: '/anticipate/illustration_mision.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('anticipate', 'mision_programada', 'revisado');
    setCurrentStep(8); // Ir a pantalla ¡Listo!
  };

  // Datos para Paso 4: Practica
  const activitiesData = {
    recoger_juguetes: {
      name: 'Recoger juguetes',
      icon: '/anticipate/tab_juguetes.png',
      image: '/anticipate/practica_juguetes.png',
      sceneDescription: 'Tu hijo está jugando con carros y muñecos. Has compartido un rato de juego siguiendo su iniciativa y pronto necesitan recoger los juguetes para merendar.',
      question: '¿Qué podrías hacer para facilitar el cambio?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Elogias su juego y luego le dices que guarde todos los juguetes inmediatamente.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Reconocer su juego es positivo, pero pedir un cambio repentino no lo prepara. Organiza lo necesario y avísale antes.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Continúas el juego un momento, acercas la caja y avisas que pronto recogerán. Cuando llega el momento, le pides guardar un carro y reconoces cuando comienza.',
          isCorrect: true,
          feedback: '¡Muy bien! Compartiste el juego, preparaste la transición, diste una instrucción concreta y reconociste su participación. Así integras las habilidades aprendidas.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Juegas un poco más y después recoges tú todos los juguetes para evitar que se moleste.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Compartir el juego ayuda a conectar, pero recoger todo por él limita su participación. Anticipa el cambio y ayúdalo a comenzar.'
        }
      ]
    },
    salir_casa: {
      name: 'Salir de casa',
      icon: '/anticipate/tab_salir.png',
      image: '/anticipate/practica_salir.png',
      sceneDescription: 'Tu hijo está jugando con sus carros. Pronto deben salir de casa y necesita ponerse los zapatos.',
      question: '¿Qué podrías hacer para facilitar la salida?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Le avisas que pronto saldrán, pero cuando llega el momento le pides que se ponga los zapatos rápidamente y sin ayuda.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Avisaste la salida, pero también es importante facilitar el comienzo. Prepara los zapatos, ofrece una opción posible y ayuda si lo necesita.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Dejas los zapatos listos, le avisas que pronto saldrán y le ofreces elegir cuál ponerse primero. Cuando llega el momento, lo ayudas a comenzar si lo necesita y reconoces su esfuerzo.',
          isCorrect: true,
          feedback: '¡Muy bien! Preparaste lo necesario, avisaste el cambio y ofreciste una elección real. Además, facilitaste el inicio y reconociste su participación.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Para evitar que se retrase, le pones tú los zapatos mientras continúa jugando, sin interrumpirlo.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Resolver todo por el niño puede limitar sus oportunidades de aprender. Prepara la salida y acompáñalo para que participe según sus posibilidades.'
        }
      ]
    },
    parque: {
      name: 'Parque',
      icon: '/anticipate/tab_parque.png',
      image: '/anticipate/practica_parque.png',
      sceneDescription: 'Estás compartiendo un rato de juego con tu hijo en el parque. Pronto será hora de regresar a casa, pero él quiere continuar jugando.',
      question: '¿Qué podrías hacer para facilitar la salida?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Le avisas que pronto se irán y le ofreces elegir entre una última vez en el columpio o en el tobogán. Cuando termina, le pides que camine contigo y reconoces su colaboración.',
          isCorrect: true,
          feedback: '¡Muy bien! Anticipaste la salida, ofreciste dos opciones posibles, diste una indicación clara y reconociste su colaboración. Así facilitas el cambio sin dejar de acompañarlo.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Para evitar que se moleste, le permites seguir jugando hasta que quiera irse.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Permitir que decida cuándo irse puede dificultar la transición. Puedes respetar su deseo de jugar y, al mismo tiempo, anticipar el final y ofrecer una elección limitada.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Le dices que ya es hora de irse y que, si llora, no volverán al parque.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Las amenazas no ayudan a prepararse para el cambio. Avísale antes, indícale qué ocurrirá y acompáñalo aunque se sienta frustrado.'
        }
      ]
    },
    dormir: {
      name: 'Dormir',
      icon: '/anticipate/tab_dormir.png',
      image: '/anticipate/practica_dormir.png',
      sceneDescription: 'Tu hijo está terminando de escuchar un cuento. Es hora de comenzar la rutina para dormir y necesita ponerse la pijama.',
      question: '¿Qué podrías hacer para facilitar el cambio?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Cuando termina el cuento, le dices que se ponga la pijama, se lave los dientes y se acueste de inmediato.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Dar varias instrucciones al mismo tiempo puede dificultar la transición. Prepara lo necesario, anticipa el cambio y comienza por una acción concreta.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Le dices que puede escuchar otro cuento si promete ponerse la pijama después, y repites esta negociación cuando vuelve a pedir otro.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Negociar repetidamente puede hacer menos predecible la rutina. Anticipa cuándo termina el cuento y acompaña el siguiente paso con calma.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Dejas la pijama preparada y le avisas que, al terminar el cuento, van a ponérsela. Después le pides que meta un brazo en la manga, lo ayudas si lo necesita y reconoces su participación.',
          isCorrect: true,
          feedback: '¡Muy bien! Preparaste la pijama, avisaste el cambio, pediste una acción concreta y ofreciste ayuda ajustada. También reconociste la participación de tu hijo.'
        }
      ]
    }
  };

  const allPracticeCompleted = 
    Boolean(step4Completed['recoger_juguetes']) &&
    Boolean(step4Completed['salir_casa']) &&
    Boolean(step4Completed['parque']) &&
    Boolean(step4Completed['dormir']);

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
            Habilidad 4 de 10 · Anticípate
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
                <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-2">
                  Anticípate
                </h1>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Cuando preparas las cosas antes de pedirle algo a tu hijo, le ayudas a comprender qué va a pasar y qué puede hacer. Avisar, ofrecer opciones y facilitar el comienzo puede hacer más sencillos los cambios de actividad y favorecer su participación.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/anticipate/illustration_intro.png" 
                  alt="Madre preparando una actividad con su hijo" 
                  className="w-full h-auto object-cover max-h-72 mx-auto"
                />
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
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  1
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Mira qué pasa
                </span>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/anticipate/illustration_mira.png" 
                  alt="Madre interrumpiendo abruptamente el juego" 
                  className="w-full h-auto object-cover max-h-64 mx-auto"
                />
                <div className="p-4 bg-slate-50/60 border-t border-slate-100 text-xs text-slate-600 italic">
                  El niño está construyendo una torre de bloques. La mamá se acerca y le dice: «¡Guarda los bloques ya, vamos a comer!». El niño se enoja porque no esperaba que terminara el juego.
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-2">
                <h2 className="text-lg font-black text-[#0F2942]">
                  ¿Te ha pasado?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Cuando interrumpimos una actividad sin preparar el cambio, a los niños puede costarles dejar lo que están haciendo. Anticipar lo que va a pasar puede facilitar su participación.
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
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  2
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Elige
                </span>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/anticipate/illustration_elige.png" 
                  alt="Madre e hijo jugando con bloques" 
                  className="w-full h-auto object-cover max-h-56 mx-auto"
                />
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs">
                <p className="text-sm font-extrabold text-[#0F2942]">
                  Tu hijo está construyendo una torre de bloques y pronto será hora de comer. ¿Qué harías?
                </p>
              </div>

              {/* Opciones A, B, C */}
              <div className="space-y-2.5">
                {[
                  {
                    id: 'a',
                    label: 'A',
                    text: '«¡Guarda los bloques ya, vamos a comer!».',
                    isCorrect: false,
                    feedback: '¡Probemos otra forma! Pedir un cambio de repente no prepara al niño. Organiza lo necesario y avísale antes de interrumpir.'
                  },
                  {
                    id: 'b',
                    label: 'B',
                    text: 'Acerco la caja y le digo: «Cuando termines esta torre, guardaremos los bloques para comer».',
                    isCorrect: true,
                    feedback: '¡Muy bien! Preparaste lo necesario y utilizaste un momento concreto del juego para anunciar el cambio. Así facilitas la transición.'
                  },
                  {
                    id: 'c',
                    label: 'C',
                    text: '«Si no guardas los bloques ahora, no podrás jugar después».',
                    isCorrect: false,
                    feedback: '¡Probemos otra forma! Las amenazas no preparan al niño para el cambio. Es mejor organizar lo necesario y anticipar lo que ocurrirá.'
                  }
                ].map((option) => {
                  const isSelected = step2Selection === option.id;
                  const showCorrect = step2FeedbackVisible && isSelected && option.isCorrect;
                  const showIncorrect = step2FeedbackVisible && isSelected && !option.isCorrect;
                  return (
                    <div key={option.id} className="space-y-2">
                      <button
                        onClick={() => handleSelectStep2(option.id)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                          showCorrect
                            ? 'bg-emerald-50/80 border-emerald-400 shadow-xs'
                            : showIncorrect
                            ? 'bg-amber-50/80 border-amber-300 shadow-xs'
                            : isSelected
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                          showCorrect
                            ? 'bg-emerald-600 text-white'
                            : showIncorrect
                            ? 'bg-amber-500 text-white'
                            : isSelected
                            ? 'bg-[#00A896] text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {option.label}
                        </span>
                        <span className="text-sm text-slate-800 leading-snug">
                          {option.text}
                        </span>
                      </button>

                      {/* Feedback visible únicamente tras pulsar "Ver mi respuesta" */}
                      {isSelected && step2FeedbackVisible && (
                        <div className={`p-4 rounded-2xl border text-xs leading-relaxed animate-fadeIn ${
                          option.isCorrect 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}>
                          <div>{option.feedback}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-6">
              {!step2FeedbackVisible ? (
                <button
                  onClick={handleVerifyStep2}
                  disabled={!step2Selection}
                  className={`w-full font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-all ${
                    step2Selection
                      ? 'bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white shadow-sm cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>Ver mi respuesta</span>
                </button>
              ) : step2Selection === 'b' ? (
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
                  className="w-full bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-700 font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Intentar otra vez</span>
                </button>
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
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  3
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Mira cómo se hace
                </span>
              </div>

              {/* Escena 1: Prepara y avisa */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 1 · Prepara y avisa
                  </h3>
                </div>
                <img 
                  src="/anticipate/demo_panel_1.png" 
                  alt="Madre acercando la caja de bloques y avisando" 
                  className="w-full h-auto object-cover max-h-48 mx-auto"
                />
                <div className="p-3 text-xs text-slate-700 leading-relaxed">
                  Antes de pedirle que guarde, la mamá acerca la caja y le avisa: «Cuando termines esta torre, guardaremos los bloques para comer».
                </div>
              </div>

              {/* Escena 2: Facilita y reconoce */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 2 · Facilita y reconoce
                  </h3>
                </div>
                <img 
                  src="/anticipate/demo_panel_2.png" 
                  alt="Madre facilitando el guardado y elogiando al niño" 
                  className="w-full h-auto object-cover max-h-48 mx-auto"
                />
                <div className="p-3 text-xs text-slate-700 leading-relaxed">
                  La mamá le muestra dónde guardar los bloques y le dice: «Vamos a ponerlos aquí. Puedes empezar por el rojo». Cuando el niño comienza, reconoce: «¡Muy bien! Ya empezaste a guardarlos».
                </div>
              </div>

              {/* Recuerda */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-[#00A896]">Recuerda: </span>
                  Prepara lo necesario, avisa antes del cambio y ayuda a tu hijo a comenzar. Reconoce su participación.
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
        {/* PASO 4: PRACTICA (4 SITUACIONES) */}
        {/* ========================================================= */}
        {currentStep === 4 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  4
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Practica
                </span>
              </div>

              {/* Pestañas de las 4 situaciones */}
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'recoger_juguetes', label: 'Recoger juguetes', icon: '/anticipate/tab_juguetes.png' },
                  { id: 'salir_casa', label: 'Salir de casa', icon: '/anticipate/tab_salir.png' },
                  { id: 'parque', label: 'Parque', icon: '/anticipate/tab_parque.png' },
                  { id: 'dormir', label: 'Dormir', icon: '/anticipate/tab_dormir.png' }
                ].map((tab) => {
                  const isCurrent = activeActivity === tab.id;
                  const isCompleted = Boolean(step4Completed[tab.id]);

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveActivity(tab.id)}
                      className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                          : isCompleted
                            ? 'bg-emerald-50/60 border-emerald-200'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-white p-0.5 border border-slate-100">
                        <img src={tab.icon} alt={tab.label} className="w-full h-full object-contain" />
                      </div>
                      <span className="text-[10px] font-black text-[#0F2942] leading-tight line-clamp-2">
                        {tab.label}
                      </span>
                      {isCompleted && (
                        <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Detalle de la situación activa */}
              {(() => {
                const act = activitiesData[activeActivity];
                const selectedOpt = step4Selections[activeActivity];
                const feedbackShown = Boolean(step4FeedbackVisible[activeActivity]);

                return (
                  <div className="space-y-3">
                    <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                      <img 
                        src={act.image} 
                        alt={act.name} 
                        className="w-full h-auto object-cover max-h-48 mx-auto"
                      />
                      <div className="p-3 bg-slate-50/60 border-t border-slate-100 text-xs text-slate-600">
                        {act.sceneDescription}
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs">
                      <p className="text-xs font-extrabold text-[#0F2942]">
                        {act.question}
                      </p>
                    </div>

                    {/* Opciones (neutrales hasta pulsar "Ver mi respuesta") */}
                    <div className="space-y-2">
                      {act.options.map((option) => {
                        const isSelected = selectedOpt === option.id;
                        const showCorrect = feedbackShown && isSelected && option.isCorrect;
                        const showIncorrect = feedbackShown && isSelected && !option.isCorrect;
                        return (
                          <div key={option.id} className="space-y-1.5">
                            <button
                              onClick={() => handleSelectStep4(option.id)}
                              className={`w-full p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                                showCorrect
                                  ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                                  : showIncorrect
                                  ? 'bg-amber-50 border-amber-300 shadow-xs'
                                  : isSelected
                                  ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                                  : 'bg-white border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              <span className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                                showCorrect
                                  ? 'bg-emerald-600 text-white'
                                  : showIncorrect
                                  ? 'bg-amber-500 text-white'
                                  : isSelected
                                  ? 'bg-[#00A896] text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}>
                                {option.label}
                              </span>
                              <span className="text-xs text-slate-800 leading-snug">
                                {option.text}
                              </span>
                            </button>

                            {isSelected && feedbackShown && (
                              <div className={`p-3 rounded-xl border text-xs leading-relaxed animate-fadeIn ${
                                option.isCorrect
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                  : 'bg-amber-50 border-amber-200 text-amber-900'
                              }`}>
                                <div>{option.feedback}</div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="pt-4 space-y-2">
              {(() => {
                const selectedOpt = step4Selections[activeActivity];
                const feedbackShown = Boolean(step4FeedbackVisible[activeActivity]);
                const isCurrentCorrect = feedbackShown && isCorrectForActivity(activeActivity, selectedOpt);

                if (!feedbackShown) {
                  return (
                    <button
                      onClick={handleVerifyStep4}
                      disabled={!selectedOpt}
                      className={`w-full font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-all ${
                        selectedOpt
                          ? 'bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white shadow-sm cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <span>Ver mi respuesta</span>
                    </button>
                  );
                }

                if (!isCurrentCorrect) {
                  return (
                    <button
                      onClick={handleRetryStep4}
                      className="w-full bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-700 font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-5 h-5" />
                      <span>Intentar otra vez</span>
                    </button>
                  );
                }

                if (allPracticeCompleted) {
                  return (
                    <button
                      onClick={handleNext}
                      className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  );
                }

                return (
                  <button
                    onClick={() => {
                      const order = ['recoger_juguetes', 'salir_casa', 'parque', 'dormir'];
                      const nextIncomplete = order.find(id => !step4Completed[id]);
                      if (nextIncomplete) {
                        setActiveActivity(nextIncomplete);
                      } else {
                        handleNext();
                      }
                    }}
                    className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <span>Siguiente situación ({Object.keys(step4Completed).length}/4)</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                );
              })()}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 5: PUEDES DECIR O HACER */}
        {/* ========================================================= */}
        {currentStep === 5 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  5
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Puedes decir o hacer
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    title: 'Prepara',
                    desc: 'Organiza lo necesario y quita lo que pueda dificultar el cambio.',
                    image: '/anticipate/card_prepara.png'
                  },
                  {
                    title: 'Avisa',
                    desc: 'Dile con anticipación qué va a pasar y cuándo ocurrirá.',
                    image: '/anticipate/card_avisa.png'
                  },
                  {
                    title: 'Ofrece opciones',
                    desc: 'Dale dos alternativas posibles cuando pueda elegir.',
                    image: '/anticipate/card_ofrece_opciones.png'
                  },
                  {
                    title: 'Facilita',
                    desc: 'Muéstrale cómo empezar o ayúdalo si lo necesita.',
                    image: '/anticipate/card_facilita.png'
                  }
                ].map((card, idx) => (
                  <div 
                    key={idx}
                    className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col items-center text-center space-y-2"
                  >
                    <div className="w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                      <img src={card.image} alt={card.title} className="w-full h-28 object-contain" />
                    </div>
                    <h3 className="text-xs font-black text-[#0F2942]">
                      {card.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-tight">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-[#00A896]">Recuerda: </span>
                  No siempre necesitas utilizar las cuatro acciones. Elige las que ayuden a tu hijo en cada situación.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => {
                  recordLearningStep('anticipate', 'puedes_decir_hacer', 'revisado');
                  handleNext();
                }}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continuar</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 6: EVITA */}
        {/* ========================================================= */}
        {currentStep === 6 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  6
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Evita
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    title: 'Avisar demasiado tarde',
                    desc: 'Mejor: avisa antes de que termine la actividad.',
                    image: '/anticipate/card_aviso_tarde.png'
                  },
                  {
                    title: 'Cambiar de golpe',
                    desc: 'Mejor: prepara lo necesario antes del cambio.',
                    image: '/anticipate/card_golpe.png'
                  },
                  {
                    title: 'Dar muchas órdenes juntas',
                    desc: 'Mejor: comienza por un paso concreto.',
                    image: '/anticipate/card_muchas_ordenes.png'
                  },
                  {
                    title: 'Amenazar',
                    desc: 'Mejor: anticipa lo que ocurrirá y acompaña con calma.',
                    image: '/anticipate/card_amenazar.png'
                  }
                ].map((card, idx) => (
                  <div 
                    key={idx}
                    className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col items-center text-center space-y-2"
                  >
                    <div className="w-full rounded-2xl overflow-hidden bg-rose-50/40 border border-rose-100">
                      <img src={card.image} alt={card.title} className="w-full h-28 object-contain" />
                    </div>
                    <h3 className="text-xs font-black text-[#0F2942]">
                      {card.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-tight">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-[#00A896]">Recuerda: </span>
                  Evita los cambios repentinos. Prepara lo necesario, avisa con tiempo y ayuda a tu hijo a comenzar.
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
        {/* PASO 7: PRUÉBALO HOY */}
        {/* ========================================================= */}
        {currentStep === 7 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  7
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Pruébalo hoy
                </span>
              </div>

              {/* Tarjeta de Misión */}
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-[#00A896]/10 text-[#00A896] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    Tu misión
                  </span>
                </div>
                <h2 className="text-lg font-black text-[#0F2942]">
                  Anticipa un cambio cotidiano
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Busca un momento del día en el que necesites ayudar a tu hijo a pasar de una actividad a otra. Prepara lo necesario, avísale con tiempo y ayúdalo a comenzar si lo necesita. Si es posible, usa una indicación clara y reconoce su participación.
                </p>

                <div className="rounded-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="/anticipate/illustration_mision.png" 
                    alt="Misión anticipar cambio cotidiano" 
                    className="w-full h-auto object-cover max-h-44 mx-auto"
                  />
                </div>
              </div>

              {/* Selector de Duración */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2">
                <span className="text-xs font-extrabold text-[#0F2942]">
                  Duración
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: '2min', label: '2 minutos', sub: 'Versión breve' },
                    { id: '5min', label: '5 minutos', sub: 'Tiempo completo' }
                  ].map((dur) => (
                    <button
                      key={dur.id}
                      onClick={() => setSelectedDuration(dur.id)}
                      className={`p-3 rounded-2xl border text-left flex flex-col gap-0.5 transition-all cursor-pointer ${
                        selectedDuration === dur.id
                          ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-xs font-black text-[#0F2942]">{dur.label}</span>
                      <span className="text-[10px] text-slate-500">{dur.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector de Momento */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2">
                <span className="text-xs font-extrabold text-[#0F2942]">
                  Momento
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: 'manana', label: 'Mañana', icon: Sun },
                    { id: 'tarde', label: 'Tarde', icon: Sunset },
                    { id: 'noche', label: 'Noche', icon: Moon },
                    { id: 'despues', label: 'Elegir después', icon: Calendar }
                  ].map((mom) => {
                    const Icon = mom.icon;
                    return (
                      <button
                        key={mom.id}
                        onClick={() => setSelectedMoment(mom.id)}
                        className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                          selectedMoment === mom.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${selectedMoment === mom.id ? 'text-[#00A896]' : 'text-slate-400'}`} />
                        <span className="text-[10px] font-black text-[#0F2942] leading-tight">{mom.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Recuerda */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-[#00A896]">Recuerda: </span>
                  No necesitas hacerlo perfecto. Elige una situación cotidiana y practica una o dos acciones que ayuden a tu hijo a prepararse para el cambio.
                </p>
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
              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/anticipate/illustration_listo.png" 
                  alt="Práctica guardada" 
                  className="w-full h-auto object-cover max-h-56 mx-auto"
                />
              </div>

              {/* Recuadro 1: Confirmación */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-5 text-center shadow-xs space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#00A896] text-white flex items-center justify-center mx-auto shadow-sm">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h1 className="text-xl font-black text-[#0F2942]">
                  ¡Listo!
                </h1>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Tu práctica quedó guardada en Mi plan.
                  <br />
                  Cuando la realices, vuelve para contarnos cómo te fue.
                </p>
              </div>

              {/* Recuadro 2: Misión pendiente */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-4 shadow-xs space-y-2 text-xs">
                <div className="font-black text-[#0F2942] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#00A896]" />
                  <span>Tu práctica pendiente:</span>
                </div>
                <div className="text-slate-800 font-extrabold">
                  Anticipa un cambio cotidiano
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600">
                  <div>
                    <span className="font-bold text-slate-700">Duración: </span>
                    {selectedDuration === '2min' ? '2 minutos' : '5 minutos'}
                  </div>
                  <div>
                    <span className="font-bold text-slate-700">Momento: </span>
                    {selectedMoment === 'manana' ? 'Mañana' 
                      : selectedMoment === 'tarde' ? 'Tarde' 
                      : selectedMoment === 'noche' ? 'Noche' 
                      : 'Por definir'}
                  </div>
                </div>
                <div className="pt-1 text-[11px]">
                  <span className="font-bold text-slate-700">Estado: </span>
                  <span className="inline-block bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                    Pendiente
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => {
                  onGoToPlan ? onGoToPlan() : onComplete?.();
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
