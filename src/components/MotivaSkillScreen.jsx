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
  Sparkles,
  HandHelping,
  Star,
  TrendingUp,
  Layers,
  AlertTriangle,
  FastForward,
  Target,
  UserCheck,
  Shirt,
  Footprints,
  Droplets,
  Utensils
} from 'lucide-react';
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

const TOTAL_DOTS = 9;

export default function MotivaSkillScreen({ onBack, onComplete, onGoToPlan, initialStep = 0 }) {
  // 0 = Inicio, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace,
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(initialStep);

  // --- Paso 2 (Elige) ---
  const [step2Selection, setStep2Selection] = useState(null);
  const [step2Verified, setStep2Verified] = useState(false);

  // --- Paso 4 (Practica · 4 situaciones internas) ---
  const [activeActivity, setActiveActivity] = useState('vestirse');
  const [step4Selections, setStep4Selections] = useState({});
  const [step4Verified, setStep4Verified] = useState({});
  const [step4Completed, setStep4Completed] = useState({});

  // --- Paso 7 (Pruébalo hoy) ---
  const [selectedDuration, setSelectedDuration] = useState('2min');
  const [selectedMoment, setSelectedMoment] = useState('tarde');

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      onBack?.();
    }
  };

  const handleNext = () => {
    if (currentStep === 0) {
      recordLearningStep('motiva', 'intro_revisada', 'revisado');
    } else if (currentStep === 5) {
      recordLearningStep('motiva', 'puedes_decir_hacer', 'revisado');
    } else if (currentStep === 6) {
      recordLearningStep('motiva', 'evita_conductas', 'revisado');
    }
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  // Paso 2: Elige · guardar un bloque
  const step2Options = [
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
      text: 'Empecemos poniendo este bloque en la caja. Si lo necesitas, te muestro cómo.',
      isCorrect: true,
      feedback: '¡Muy bien! Propusiste un paso que el niño puede intentar y ofreciste mostrarlo solo si lo necesita. Después de que ocurra el avance, reconócelo específicamente.'
    },
    {
      id: 'c',
      label: 'C',
      text: 'Cuando aprendas a recoger todo, te felicito.',
      isCorrect: false,
      feedback: 'Probemos otra forma. No necesitas esperar a que termine toda la tarea. Reconoce los pequeños avances mientras aprende.'
    }
  ];

  const handleSelectStep2 = (optionId) => {
    setStep2Selection(optionId);
    setStep2Verified(false);
  };

  const handleVerifyStep2 = () => {
    if (!step2Selection) return;
    const isCorrect = step2Selection === 'b';
    setStep2Verified(true);
    recordQuizAttempt('motiva', 'elige_guardar_bloque', step2Selection, isCorrect);
    recordLearningStep('motiva', 'elige_paso_pequeno', isCorrect ? 'identificado' : 'practicando');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2Verified(false);
  };

  // Paso 4: Practica · cuatro situaciones (secuencia fija B / B / C / B)
  const activitiesOrder = ['vestirse', 'zapatos', 'manos', 'mesa'];

  const activitiesData = {
    vestirse: {
      name: 'Vestirse (cierre)',
      tabLabel: 'Cierre',
      icon: Shirt,
      sceneDescription: 'La mamá sostiene la base del cierre de una chaqueta ya enganchada. El niño ha logrado subir el deslizador unos pocos centímetros en varias oportunidades, sin dificultad.',
      question: 'Ya logra subir un poco el cierre de su chaqueta varias veces. ¿Qué harías para ayudarlo a avanzar?',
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
      tabLabel: 'Zapatos',
      icon: Footprints,
      sceneDescription: 'Al prepararse para salir, el niño ya introduce el pie en el zapato mientras la mamá sostiene la abertura; lo ha conseguido en varias oportunidades.',
      question: 'Ya mete el pie mientras sostienes el zapato. Lo ha logrado varias veces. ¿Qué harías para ayudarlo a avanzar sin retirarle la ayuda de golpe?',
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
          text: 'Hoy prueba meter el pie mientras sostengo un poco menos el zapato; si te cuesta, vuelvo a ayudarte.',
          isCorrect: true,
          feedback: '¡Muy bien! Propusiste un cambio gradual después de varios intentos y mantuviste la ayuda disponible. Reconoce el avance si ocurre; si no, conserva el apoyo que necesita.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Ahora ponte ambos zapatos completamente solo, sin ayuda.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Exigir toda la secuencia de inmediato puede ser demasiado difícil. Cambia una condición pequeña y conserva la ayuda necesaria.'
        }
      ]
    },
    manos: {
      name: 'Lavarse las manos',
      tabLabel: 'Manos',
      icon: Droplets,
      sceneDescription: 'Frente al lavamanos, el niño ya abre el grifo y moja sus manos con supervisión. Ahora está comenzando a ponerse el jabón.',
      question: 'Ya sabe mojarse las manos y está comenzando a ponerse el jabón. ¿Qué harías para ayudarlo a adquirir el paso nuevo?',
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
          text: 'Mira cómo pongo una vez el jabón. Ahora inténtalo tú; si te cuesta, te ayudo. Cuando consigas ponerlo, reconoceré ese paso.',
          isCorrect: true,
          feedback: '¡Muy bien! Mostraste un paso nuevo, ofreciste una oportunidad real y prevés reconocerlo cuando ocurra. Repite ese paso antes de añadir otros; modelar y enseñar una secuencia no es por sí mismo moldeamiento.'
        }
      ]
    },
    mesa: {
      name: 'Ayudar a poner la mesa',
      tabLabel: 'Mesa',
      icon: Utensils,
      sceneDescription: 'En la mesa familiar, el niño ya puede colocar UNA servilleta; cuando intenta llevar una segunda, a veces necesita ayuda.',
      question: 'Tu hijo colocó una servilleta. Ya lo ha conseguido varias veces; ¿qué dirías ahora y qué propondrías en otra oportunidad?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Te falta otra servilleta. Todavía no has terminado.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Señalaste lo que falta sin reconocer el paso conseguido. Describe la conducta observada y deja el aumento de dificultad para otra oportunidad.'
        },
        {
          id: 'b',
          label: 'B',
          text: '¡Pusiste la servilleta en la mesa! Como ya puedes hacerlo, otro día intentaremos poner dos.',
          isCorrect: true,
          feedback: '¡Muy bien! Reconociste la acción observada y propusiste un avance pequeño para una oportunidad posterior, después de respuestas consistentes.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Te felicito cuando pongas toda la mesa.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Esperar que ponga toda la mesa omite los avances intermedios; reconoce el paso observado y aumenta el criterio poco a poco.'
        }
      ]
    }
  };

  const handleSelectStep4 = (optionId) => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: optionId }));
    setStep4Verified(prev => ({ ...prev, [activeActivity]: false }));
  };

  const handleVerifyStep4 = () => {
    const sel = step4Selections[activeActivity];
    if (!sel) return;
    const act = activitiesData[activeActivity];
    const opt = act.options.find(o => o.id === sel);
    const isCorrect = Boolean(opt?.isCorrect);
    setStep4Verified(prev => ({ ...prev, [activeActivity]: true }));
    recordQuizAttempt('motiva', `practica_${activeActivity}`, sel, isCorrect);
    recordLearningStep('motiva', `practica_${activeActivity}`, isCorrect ? 'identificado' : 'practicando');
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activeActivity]: true }));
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4Verified(prev => ({ ...prev, [activeActivity]: false }));
  };

  const allPracticeCompleted = activitiesOrder.every(id => Boolean(step4Completed[id]));

  // Paso 7: Guardar única misión acumulativa
  const handleSaveMission = () => {
    const habitData = {
      id: 'motiva_mision_pequeno_paso',
      habitKey: 'motiva_mision_pequeno_paso',
      skillId: 'motiva',
      title: 'Un pequeño paso, integrando lo aprendido.',
      skillTitle: 'Motiva',
      description: 'Elige una conducta que tu hijo está aprendiendo y, en UNA situación cotidiana, proponle un paso que pueda intentar. Recupera las herramientas que necesites: comparte una interacción positiva si es pertinente, prepara el ambiente, da una instrucción concreta y muestra cómo empezar solo si hace falta. Ofrécele ayuda ajustada, permite que lo intente y reconoce de inmediato cualquier avance observado. No tienes que utilizar todas las habilidades anteriores ni completar toda la tarea.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana'
        : selectedMoment === 'tarde' ? 'Tarde'
        : selectedMoment === 'noche' ? 'Noche'
        : 'Elegir después',
      status: 'Pendiente',
      icon: '/conecta/sprout_logo.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('motiva', 'mision_programada', 'completado');
    setCurrentStep(8);
  };

  const momentLabel = selectedMoment === 'manana' ? 'Mañana'
    : selectedMoment === 'tarde' ? 'Tarde'
    : selectedMoment === 'noche' ? 'Noche'
    : 'Elegir después';

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen w-full relative pb-16">
      {/* Header fijo superior unificado CRECER */}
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
            Habilidad 6 de 10 · Motiva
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

        <div className="w-10 h-10 flex items-center justify-center">
          <img src="/conecta/sprout_logo.png" alt="CRECER" className="w-7 h-7 object-contain" />
        </div>
      </header>

      <main className="max-w-md mx-auto w-full px-4 pt-4 flex-1 flex flex-col">
        {/* ========================================================= */}
        {/* PASO 0: INICIO */}
        {/* ========================================================= */}
        {currentStep === 0 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-5 text-center shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-white border border-[#B2EBF2] flex items-center justify-center mx-auto mb-3 shadow-xs">
                  <TrendingUp className="w-7 h-7 text-[#00A896]" />
                </div>
                <span className="inline-block bg-[#00A896] text-white text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  Habilidad 6 de 10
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

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2.5">
                <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                  ¿Qué aprenderás?
                </h3>
                <ul className="text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Elegir una conducta y un paso que tu hijo pueda intentar.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Preparar una oportunidad y ayudar o mostrar cómo hacerlo si hace falta.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Reconocer lo que realmente consiga.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Repetir y ajustar poco a poco el paso según su respuesta.</span>
                  </li>
                </ul>
                <p className="text-[11px] font-semibold text-slate-500 pt-1 border-t border-slate-100">
                  No necesitas aplicar todas las habilidades anteriores en cada ocasión.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Comenzar</span>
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

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3">
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="text-xs font-black text-[#0F2942]">
                      Mira lo que pasa cuando pedimos demasiado de una vez.
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    La mamá pide recoger muchos juguetes a la vez. El niño se queda quieto ante la cantidad, con expresión de duda o frustración leve.
                  </p>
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
        {/* PASO 2: ELIGE · GUARDAR UN BLOQUE */}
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

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#00A896] bg-[#EBF7F5] px-2.5 py-0.5 rounded-full">
                  Guardar un bloque
                </span>
                <p className="text-sm font-extrabold text-[#0F2942] leading-snug">
                  Tu hijo todavía está aprendiendo a guardar sus juguetes; algunos días puede guardar uno cuando le acercas la caja. ¿Qué harías para ayudarlo a comenzar?
                </p>
              </div>

              <div className="space-y-2.5">
                {step2Options.map((option) => {
                  const isSelected = step2Selection === option.id;
                  const showResult = isSelected && step2Verified;
                  return (
                    <div key={option.id} className="space-y-2">
                      <button
                        type="button"
                        onClick={() => handleSelectStep2(option.id)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                          showResult
                            ? option.isCorrect
                              ? 'bg-emerald-50/80 border-emerald-400 shadow-xs'
                              : 'bg-amber-50/80 border-amber-300 shadow-xs'
                            : isSelected
                              ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                          showResult
                            ? option.isCorrect ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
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

                      {showResult && (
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
              {!step2Verified ? (
                <button
                  type="button"
                  disabled={!step2Selection}
                  onClick={handleVerifyStep2}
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
                  type="button"
                  onClick={handleNext}
                  className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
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
        {/* PASO 3: MIRA CÓMO SE HACE (1 → 2 BLOQUES EN OTRA OPORTUNIDAD) */}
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

              {/* Escena 1 */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-[#EBF7F5]/70 border-b border-[#B2EBF2]/60 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 1 · Momento inicial (1 bloque)
                  </h3>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed space-y-2">
                  <p>
                    El adulto acerca la caja y señala <span className="font-bold text-[#0F2942]">UN bloque</span>: «Comencemos con este bloque». Si el niño necesita una demostración, muestra una vez cómo hacerlo y le da su turno.
                  </p>
                  <p className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-xl p-2.5 text-[#0F2942] font-semibold">
                    Cuando el niño lo coloca: «¡Pusiste el bloque en la caja!».
                  </p>
                  <p className="text-slate-600">
                    Si no lo consigue, ajusta el paso o la ayuda sin afirmar logro.
                  </p>
                </div>
              </div>

              {/* Escena 2 */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-sky-50/70 border-b border-sky-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-xs font-extrabold text-[#0F2942]">
                      Escena 2 · Avanza poco a poco (2 bloques)
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold text-[#00A896] bg-white border border-[#B2EBF2] px-2 py-0.5 rounded-full shrink-0">
                    Después de varias oportunidades
                  </span>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed space-y-2">
                  <p>
                    En una oportunidad posterior, después de que el niño ha colocado un bloque en varias ocasiones:
                  </p>
                  <p className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-xl p-2.5 text-[#0F2942] font-semibold">
                    «Ya has podido guardar uno varias veces. Hoy probemos con dos».
                  </p>
                  <p className="text-slate-600">
                    Si dos resulta demasiado difícil, vuelve a uno o ajusta la ayuda; no aumentes automáticamente tras un único éxito.
                  </p>
                </div>
              </div>

              {/* Mensaje del coach */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  Elige un paso que tu hijo pueda intentar, reconoce lo que realmente consigue y repite las oportunidades. Cuando el paso sea consistente, propone uno un poco más difícil; si todavía cuesta, mantén o simplifica el paso y ajusta tu ayuda.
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
        {/* PASO 4: PRACTICA (4 SITUACIONES INTERNAS · B / B / C / B) */}
        {/* ========================================================= */}
        {currentStep === 4 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                    4
                  </span>
                  <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                    Practica
                  </span>
                </div>
                <span className="text-[11px] font-bold text-slate-500">
                  {activitiesOrder.filter(id => step4Completed[id]).length} de 4 completadas
                </span>
              </div>

              {/* Selector de 4 situaciones */}
              <div className="grid grid-cols-4 gap-1.5">
                {activitiesOrder.map((id) => {
                  const tab = activitiesData[id];
                  const Icon = tab.icon;
                  const isCurrent = activeActivity === id;
                  const isCompleted = Boolean(step4Completed[id]);

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveActivity(id)}
                      className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                          : isCompleted
                            ? 'bg-emerald-50/60 border-emerald-200'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isCurrent ? 'bg-[#00A896] text-white' : isCompleted ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : <Icon className="w-4 h-4" />}
                      </div>
                      <span className="text-[10px] font-black text-[#0F2942] leading-tight">
                        {tab.tabLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Situación activa */}
              {(() => {
                const act = activitiesData[activeActivity];
                const selectedOpt = step4Selections[activeActivity];
                const isVerified = Boolean(step4Verified[activeActivity]);

                return (
                  <div className="space-y-3">
                    <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#00A896] bg-[#EBF7F5] px-2.5 py-0.5 rounded-full">
                        {act.name}
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {act.sceneDescription}
                      </p>
                      <p className="text-sm font-extrabold text-[#0F2942] leading-snug pt-1">
                        {act.question}
                      </p>
                    </div>

                    <div className="space-y-2">
                      {act.options.map((option) => {
                        const isSelected = selectedOpt === option.id;
                        const showResult = isSelected && isVerified;
                        return (
                          <div key={option.id} className="space-y-1.5">
                            <button
                              type="button"
                              onClick={() => handleSelectStep4(option.id)}
                              className={`w-full p-3.5 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                                showResult
                                  ? option.isCorrect
                                    ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                                    : 'bg-amber-50 border-amber-300 shadow-xs'
                                  : isSelected
                                    ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                                    : 'bg-white border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              <span className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                                showResult
                                  ? option.isCorrect ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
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

                            {showResult && (
                              <div className={`p-3.5 rounded-xl border text-xs leading-relaxed animate-fadeIn ${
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
                const act = activitiesData[activeActivity];
                const selectedOpt = step4Selections[activeActivity];
                const isVerified = Boolean(step4Verified[activeActivity]);
                const selectedObj = act.options.find(o => o.id === selectedOpt);
                const isCurrentCorrect = Boolean(isVerified && selectedObj?.isCorrect);

                if (allPracticeCompleted && (isCurrentCorrect || step4Completed[activeActivity])) {
                  return (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  );
                }

                if (!isVerified) {
                  return (
                    <button
                      type="button"
                      disabled={!selectedOpt}
                      onClick={handleVerifyStep4}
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

                if (isCurrentCorrect) {
                  return (
                    <button
                      type="button"
                      onClick={() => {
                        const nextIncomplete = activitiesOrder.find(id => !step4Completed[id]);
                        if (nextIncomplete) {
                          setActiveActivity(nextIncomplete);
                        } else {
                          handleNext();
                        }
                      }}
                      className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  );
                }

                return (
                  <button
                    type="button"
                    onClick={handleRetryStep4}
                    className="w-full bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-700 font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Intentar otra vez</span>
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
                    title: 'Empieza pequeño',
                    desc: 'Elige un primer paso que tu hijo pueda lograr.',
                    icon: Sparkles
                  },
                  {
                    title: 'Acompaña',
                    desc: 'Muestra cómo hacerlo y ayúdalo solo en lo que necesita.',
                    icon: HandHelping
                  },
                  {
                    title: 'Reconoce el avance',
                    desc: 'Reconoce enseguida lo que consiguió, aunque todavía no termine toda la tarea.',
                    icon: Star
                  },
                  {
                    title: 'Avanza poco a poco',
                    desc: 'Cuando logre ese paso varias veces, propón uno un poco más difícil.',
                    icon: TrendingUp
                  }
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col items-center text-center space-y-2"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#EBF7F5] border border-[#B2EBF2] flex items-center justify-center text-[#00A896]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xs font-black text-[#0F2942]">
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        {card.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-[#00A896]">Recuerda: </span>
                  Si todavía no consigue el paso, comprueba que sea alcanzable, hazlo más sencillo o muéstrale cómo empezar si necesita un modelo. Dale una oportunidad real y reconoce solo el avance que ocurra.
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
                    icon: AlertTriangle
                  },
                  {
                    title: 'Avanzar demasiado rápido',
                    desc: 'Aumentar la dificultad antes de que domine el paso anterior.',
                    icon: FastForward
                  },
                  {
                    title: 'Esperar perfección',
                    desc: 'Reconocer solo cuando hace toda la actividad sin errores.',
                    icon: Target
                  },
                  {
                    title: 'Hacerlo siempre por él',
                    desc: 'Quitarle la oportunidad de intentar un paso posible.',
                    icon: UserCheck
                  }
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col items-center text-center space-y-2"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xs font-black text-[#0F2942]">
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        {card.desc}
                      </p>
                    </div>
                  );
                })}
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
        {/* PASO 7: PRUÉBALO HOY · ÚNICA MISIÓN ACUMULATIVA */}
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

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-[#00A896]/10 text-[#00A896] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    Tu misión
                  </span>
                </div>
                <h2 className="text-lg font-black text-[#0F2942] leading-snug">
                  Un pequeño paso, integrando lo aprendido.
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Elige una conducta que tu hijo está aprendiendo y, en UNA situación cotidiana, proponle un paso que pueda intentar. Recupera las herramientas que necesites: comparte una interacción positiva si es pertinente, prepara el ambiente, da una instrucción concreta y muestra cómo empezar solo si hace falta. Ofrécele ayuda ajustada, permite que lo intente y reconoce de inmediato cualquier avance observado. No tienes que utilizar todas las habilidades anteriores ni completar toda la tarea.
                </p>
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
                      type="button"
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
                        type="button"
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
                  Repite oportunidades para practicar ese paso en otros momentos. Si lo consigue de manera consistente, aumenta un poco el reto; si no, mantenlo o simplifícalo y ajusta la ayuda. Todo pertenece a UNA sola misión, sin tareas separadas de habilidades anteriores.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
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
              {/* Tarjeta 1: Confirmación */}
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

              {/* Tarjeta 2: Misión pendiente */}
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
                    {momentLabel}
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
                type="button"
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
