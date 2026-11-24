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
import { savePlanHabit, recordLearningStep } from '../data/planStorage';

// Total de pasos del recorrido
const TOTAL_DOTS = 9;

export default function MotivaSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('vestirse');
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
      recordLearningStep('motiva', 'elige_paso_pequeno', 'identificado');
    } else {
      recordLearningStep('motiva', 'elige_paso_pequeno', 'practicando');
    }
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2FeedbackVisible(false);
  };

  // Step 4 selection handler
  const handleSelectStep4 = (optionId) => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: optionId }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: true }));
    const isCorrect = (activeActivity === 'vestirse' && optionId === 'b') ||
                      (activeActivity === 'zapatos' && optionId === 'b') ||
                      (activeActivity === 'manos' && optionId === 'c') ||
                      (activeActivity === 'mesa' && optionId === 'b');
    if (isCorrect) {
      recordLearningStep('motiva', `practica_${activeActivity}`, 'identificado');
    } else {
      recordLearningStep('motiva', `practica_${activeActivity}`, 'practicando');
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  // Step 7 confirmation handler
  const handleSaveMission = () => {
    const habitData = {
      id: 'motiva_mision_pequeno_paso',
      habitKey: 'motiva_mision_pequeno_paso',
      skillId: 'motiva',
      title: 'Un pequeño paso',
      skillTitle: 'Motiva',
      description: 'Elige algo que tu hijo esté aprendiendo. Prepara lo necesario, acércate y dale una instrucción clara y concreta, pidiéndole una sola acción que pueda realizar. Ayúdalo si lo necesita y reconoce de inmediato su avance.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' 
                : selectedMoment === 'tarde' ? 'Tarde' 
                : selectedMoment === 'noche' ? 'Noche' 
                : 'Elegir después',
      status: 'Pendiente',
      icon: '/motiva/illustration_mision.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('motiva', 'mision_programada', 'completado');
    setCurrentStep(8); // Ir a pantalla ¡Listo!
  };

  // Datos para Paso 4: Practica
  const activitiesData = {
    vestirse: {
      name: 'Subir el cierre',
      icon: '/motiva/tab_vestirse.png',
      image: '/motiva/practica_vestirse.png',
      sceneDescription: 'Ya logra subir un poco el cierre de su chaqueta varias veces.',
      question: '¿Qué harías para ayudarlo a avanzar?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Ahora sube todo el cierre tú solo.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Le estás pidiendo un salto muy grande. Aumenta un poco la dificultad a partir de lo que ya logra.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Ya logras subirlo hasta aquí. Hoy intenta subirlo un poquito más; yo sujeto la base.',
          isCorrect: true,
          feedback: '¡Muy bien! Esperaste a que lograra el paso varias veces y propusiste una aproximación un poco más difícil, manteniendo la ayuda necesaria.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Sigue subiéndolo solo hasta el mismo lugar, aunque ya lo hagas con facilidad.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Cuando ese paso ya se logra de forma consistente, puedes proponer un avance pequeño y posible.'
        }
      ]
    },
    zapatos: {
      name: 'Ponerse los zapatos',
      icon: '/motiva/tab_zapatos.png',
      image: '/motiva/practica_zapatos.png',
      sceneDescription: 'Antes de salir, el niño ya introduce el pie en el zapato, pero necesita que la mamá sostenga la abertura para terminar de acomodarlo.',
      question: '¿Cómo podrías acompañarlo para que practique la parte que ya puede hacer?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Déjame, yo te pongo el zapato completo.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Si haces toda la tarea, reduces la oportunidad de que practique el paso que ya puede realizar.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Mete el pie como ya sabes; yo sostengo el zapato para ayudarte.',
          isCorrect: true,
          feedback: '¡Muy bien! Dejaste que realizara la parte aprendida y ofreciste la ayuda necesaria para continuar.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Hazlo todo solo; ya no necesitas ayuda.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Retirar la ayuda antes de tiempo puede dificultar el aprendizaje. Ajústala a lo que todavía necesita.'
        }
      ]
    },
    manos: {
      name: 'Lavarse las manos',
      icon: '/motiva/tab_manos.png',
      image: '/motiva/practica_manos.png',
      sceneDescription: 'El niño ya sabe abrir el grifo y mojarse las manos con supervisión. Ahora está aprendiendo a ponerse jabón y frotarlas.',
      question: '¿Qué harías para enseñarle el siguiente paso?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Ya sabes mojarte las manos; ahora haz todo lo demás tú solo.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Le estás pidiendo varios pasos nuevos juntos. Enséñale el siguiente de manera clara y dale oportunidad de practicar.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Yo te lavo las manos para terminar rápido.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Hacerlo por él resuelve la tarea, pero reduce sus oportunidades de aprender la secuencia.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Ahora ponemos jabón. Mira cómo froto mis manos y luego inténtalo tú.',
          isCorrect: true,
          feedback: '¡Muy bien! Mostraste el siguiente paso y le diste la oportunidad de practicarlo antes de avanzar en la secuencia.'
        }
      ]
    },
    mesa: {
      name: 'Poner la mesa',
      icon: '/motiva/tab_mesa.png',
      image: '/motiva/practica_mesa.png',
      sceneDescription: 'La mamá le pidió al niño poner dos servilletas sobre la mesa. El niño lleva una y la deja en su lugar.',
      question: '¿Cómo responderías a ese primer logro?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Te falta otra servilleta. Todavía no has terminado.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Señalaste lo que falta sin reconocer la acción que ya consiguió. Refuerza el avance concreto.'
        },
        {
          id: 'b',
          label: 'B',
          text: '¡Muy bien! Pusiste una servilleta en la mesa. Ahora vamos con la otra.',
          isCorrect: true,
          feedback: '¡Muy bien! Reconociste de inmediato la acción lograda y luego propusiste continuar con el siguiente paso.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Te felicito cuando pongas toda la mesa.',
          isCorrect: false,
          feedback: 'Probemos otra forma. No necesitas esperar al resultado completo. Reconoce también las aproximaciones que van acercándolo a la meta.'
        }
      ]
    }
  };

  const allPracticeCompleted = 
    step4Selections['vestirse'] === 'b' &&
    step4Selections['zapatos'] === 'b' &&
    step4Selections['manos'] === 'c' &&
    step4Selections['mesa'] === 'b';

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
            Habilidad 5 de 9 · Motiva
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
                  Motiva
                </h1>
                <p className="text-xs font-bold text-[#00A896] mb-3">
                  ¡Los pequeños pasos también son grandes logros!
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Tu hijo está aprendiendo muchas cosas y no siempre puede hacerlas solo desde el principio. Cuando lo ayudas a comenzar con pequeños pasos y reconoces sus avances, le das oportunidades para aprender y hacer cada vez más por sí mismo.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/motiva/illustration_intro.png" 
                  alt="Madre animando a su hijo con bloques" 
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
                    <span>Elegir un primer paso que tu hijo pueda realizar.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Mostrarle cómo hacerlo y ofrecerle la ayuda necesaria.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Reconocer de inmediato sus pequeños avances.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Aumentar poco a poco la dificultad cuando consiga el paso varias veces.</span>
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
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  1
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Mira qué pasa
                </span>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/motiva/illustration_mira.png" 
                  alt="Madre pidiendo recoger muchos juguetes a la vez" 
                  className="w-full h-auto object-cover max-h-64 mx-auto"
                />
                <div className="p-4 bg-slate-50/60 border-t border-slate-100 text-xs text-slate-600 italic">
                  La mamá pide recoger muchos juguetes a la vez. El niño se queda quieto ante la cantidad, abrumado por la tarea completa.
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-2">
                <h2 className="text-lg font-black text-[#0F2942]">
                  ¿Te ha pasado?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  A veces esperamos que nuestros hijos hagan una tarea completa, aunque todavía estén aprendiendo. Si comenzamos con algo que pueden lograr y reconocemos cada avance, les ayudamos a aprender poco a poco.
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
                  src="/motiva/illustration_elige.png" 
                  alt="Madre e hijo con juguetes" 
                  className="w-full h-auto object-cover max-h-56 mx-auto"
                />
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs">
                <p className="text-sm font-extrabold text-[#0F2942]">
                  Tu hijo todavía está aprendiendo a guardar sus juguetes. ¿Qué harías para ayudarlo a comenzar?
                </p>
              </div>

              {/* Opciones A, B, C */}
              <div className="space-y-2.5">
                {[
                  {
                    id: 'a',
                    label: 'A',
                    text: 'Guarda todos los juguetes tú solo.',
                    isCorrect: false,
                    feedback: 'Probemos otra forma. Pedir toda la tarea desde el comienzo puede ser demasiado difícil. Empieza con un paso que sí pueda lograr.'
                  },
                  {
                    id: 'b',
                    label: 'B',
                    text: 'Empecemos guardando estos dos bloques. Yo te ayudo.',
                    isCorrect: true,
                    feedback: '¡Muy bien! Elegiste un primer paso posible y ofreciste ayuda para comenzar.'
                  },
                  {
                    id: 'c',
                    label: 'C',
                    text: 'Cuando aprendas a recoger todo, te felicito.',
                    isCorrect: false,
                    feedback: 'Probemos otra forma. No necesitas esperar a que termine toda la tarea. Reconoce los pequeños avances mientras aprende.'
                  }
                ].map((option) => {
                  const isSelected = step2Selection === option.id;
                  return (
                    <div key={option.id} className="space-y-2">
                      <button
                        onClick={() => handleSelectStep2(option.id)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                          isSelected
                            ? option.isCorrect
                              ? 'bg-emerald-50/80 border-emerald-400 shadow-xs'
                              : 'bg-amber-50/80 border-amber-300 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? option.isCorrect ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {option.label}
                        </span>
                        <span className="text-sm text-slate-800 leading-snug">
                          {option.text}
                        </span>
                      </button>

                      {isSelected && step2FeedbackVisible && (
                        <div className={`p-4 rounded-2xl border text-xs leading-relaxed animate-fadeIn ${
                          option.isCorrect 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}>
                          <div className="font-extrabold mb-1">
                            {option.isCorrect ? '¡Muy bien!' : '¡Probemos otra forma!'}
                          </div>
                          <div>{option.feedback}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-6">
              {step2Selection === 'b' ? (
                <button
                  onClick={handleNext}
                  className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : step2Selection ? (
                <button
                  onClick={handleRetryStep2}
                  className="w-full bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-700 font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Intentar otra vez</span>
                </button>
              ) : (
                <button
                  disabled
                  className="w-full bg-slate-200 text-slate-400 font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  <span>Elige una opción</span>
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

              {/* Escena 1: Comienza y reconoce */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 1. Comienza y reconoce
                  </h3>
                </div>
                <img 
                  src="/motiva/demo_panel_1.png" 
                  alt="Madre acercando la caja y señalando dos bloques" 
                  className="w-full h-auto object-cover max-h-48 mx-auto"
                />
                <div className="p-3 text-xs text-slate-700 leading-relaxed">
                  Mamá acerca la caja y señala dos bloques: «Empecemos con estos dos. Te acompaño». Cuando el niño los guarda: «¡Muy bien! Guardaste los dos bloques».
                </div>
              </div>

              {/* Escena 2: Avanza poco a poco */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 2. Avanza poco a poco
                  </h3>
                </div>
                <img 
                  src="/motiva/demo_panel_2.png" 
                  alt="Madre proponiendo aumentar a tres bloques" 
                  className="w-full h-auto object-cover max-h-48 mx-auto"
                />
                <div className="p-3 text-xs text-slate-700 leading-relaxed">
                  Después de varias oportunidades en que el niño guarda dos bloques con facilidad: «¡Ya sabes guardar dos! Hoy intentemos guardar tres».
                </div>
              </div>

              {/* Mensaje del coach */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-[#00A896]">Recuerda: </span>
                  Empieza con un paso que tu hijo pueda lograr. Reconoce sus avances y, cuando lo consiga varias veces, aumenta un poco el reto.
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
                  { id: 'vestirse', label: 'Cierre', icon: '/motiva/tab_vestirse.png' },
                  { id: 'zapatos', label: 'Zapatos', icon: '/motiva/tab_zapatos.png' },
                  { id: 'manos', label: 'Manos', icon: '/motiva/tab_manos.png' },
                  { id: 'mesa', label: 'Mesa', icon: '/motiva/tab_mesa.png' }
                ].map((tab) => {
                  const isCurrent = activeActivity === tab.id;
                  const isCompleted = 
                    (tab.id === 'vestirse' && step4Selections['vestirse'] === 'b') ||
                    (tab.id === 'zapatos' && step4Selections['zapatos'] === 'b') ||
                    (tab.id === 'manos' && step4Selections['manos'] === 'c') ||
                    (tab.id === 'mesa' && step4Selections['mesa'] === 'b');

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
                      <span className="text-[10px] font-black text-[#0F2942] leading-tight">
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
                const feedbackShown = step4FeedbackVisible[activeActivity];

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

                    {/* Opciones */}
                    <div className="space-y-2">
                      {act.options.map((option) => {
                        const isSelected = selectedOpt === option.id;
                        return (
                          <div key={option.id} className="space-y-1.5">
                            <button
                              onClick={() => handleSelectStep4(option.id)}
                              className={`w-full p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                                isSelected
                                  ? option.isCorrect
                                    ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                                    : 'bg-amber-50 border-amber-300 shadow-xs'
                                  : 'bg-white border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              <span className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                                isSelected
                                  ? option.isCorrect ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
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
                                <div className="font-extrabold mb-0.5">
                                  {option.isCorrect ? '¡Muy bien!' : 'Probemos otra forma'}
                                </div>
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
              {allPracticeCompleted ? (
                <button
                  onClick={handleNext}
                  className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                (() => {
                  const selectedOpt = step4Selections[activeActivity];
                  const isCurrentCorrect = 
                    (activeActivity === 'vestirse' && selectedOpt === 'b') ||
                    (activeActivity === 'zapatos' && selectedOpt === 'b') ||
                    (activeActivity === 'manos' && selectedOpt === 'c') ||
                    (activeActivity === 'mesa' && selectedOpt === 'b');

                  if (isCurrentCorrect) {
                    return (
                      <button
                        onClick={() => {
                          const order = ['vestirse', 'zapatos', 'manos', 'mesa'];
                          const nextIncomplete = order.find(id => {
                            if (id === 'vestirse') return step4Selections[id] !== 'b';
                            if (id === 'zapatos') return step4Selections[id] !== 'b';
                            if (id === 'manos') return step4Selections[id] !== 'c';
                            if (id === 'mesa') return step4Selections[id] !== 'b';
                            return true;
                          });
                          if (nextIncomplete) {
                            setActiveActivity(nextIncomplete);
                          } else {
                            handleNext();
                          }
                        }}
                        className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                      >
                        <span>Siguiente situación</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    );
                  }

                  if (selectedOpt) {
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

                  return (
                    <button
                      disabled
                      className="w-full bg-slate-200 text-slate-400 font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 cursor-not-allowed"
                    >
                      <span>Elige una opción</span>
                    </button>
                  );
                })()
              )}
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
                    title: 'Empieza pequeño',
                    desc: 'Elige un primer paso que tu hijo pueda lograr.',
                    image: '/motiva/card_empieza_pequeno.png'
                  },
                  {
                    title: 'Acompaña',
                    desc: 'Muestra cómo hacerlo y ayúdalo solo en lo que necesita.',
                    image: '/motiva/card_acompana.png'
                  },
                  {
                    title: 'Reconoce el avance',
                    desc: 'Reconoce enseguida lo que consiguió, aunque todavía no termine toda la tarea.',
                    image: '/motiva/card_reconoce_avance.png'
                  },
                  {
                    title: 'Avanza poco a poco',
                    desc: 'Cuando logre ese paso varias veces, propón uno un poco más difícil.',
                    image: '/motiva/card_avanza_poco.png'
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
                  Si todavía no lo consigue, haz el paso más sencillo o muéstrale cómo empezar. Dale otra oportunidad de intentarlo.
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
                    title: 'Exigir todo',
                    desc: 'Pedir la tarea completa cuando apenas está aprendiendo.',
                    image: '/motiva/card_exigir_todo.png'
                  },
                  {
                    title: 'Avanzar demasiado rápido',
                    desc: 'Aumentar la dificultad antes de que domine el paso anterior.',
                    image: '/motiva/card_avanzar_rapido.png'
                  },
                  {
                    title: 'Esperar perfección',
                    desc: 'Reconocer solo cuando hace toda la actividad sin errores.',
                    image: '/motiva/card_esperar_perfeccion.png'
                  },
                  {
                    title: 'Hacerlo siempre por él',
                    desc: 'Quitarle la oportunidad de intentar un paso posible.',
                    image: '/motiva/card_hacerlo_siempre.png'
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
                  Si un paso todavía le cuesta, ajusta la ayuda o la dificultad. Dale oportunidades para practicar antes de aumentar el reto.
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
                  Un pequeño paso
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Elige algo que tu hijo esté aprendiendo. Prepara lo necesario, acércate y dale una instrucción clara y concreta, pidiéndole una sola acción que pueda realizar. Ayúdalo si lo necesita y reconoce de inmediato su avance.
                </p>

                <div className="rounded-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="/motiva/illustration_mision.png" 
                    alt="Misión un pequeño paso" 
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
                  Busca un momento tranquilo para compartir con tu hijo. Si la situación permite jugar, sigue su iniciativa. Cuando consiga ese paso varias veces, podrás proponerle uno un poco más difícil.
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
                  src="/motiva/illustration_listo.png" 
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
                  Un pequeño paso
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
