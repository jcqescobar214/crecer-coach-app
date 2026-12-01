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
  Eye,
  Hourglass,
  SlidersHorizontal,
  ArrowDownRight,
  Hand,
  TimerOff,
  Unlink,
  Repeat,
  Briefcase,
  Puzzle,
  Sprout,
  BookOpen,
  Users
} from 'lucide-react';
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

const TOTAL_DOTS = 9;

export default function PractiquenJuntosSkillScreen({ onBack, onComplete, onGoToPlan, initialStep = 0 }) {
  // 0 = Inicio, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace,
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(initialStep);

  // --- Paso 2 (Elige · doblar un pañito) ---
  const [step2Selection, setStep2Selection] = useState(null);
  const [step2Verified, setStep2Verified] = useState(false);

  // --- Paso 4 (Practica · 4 situaciones internas, secuencia B / A / C / B) ---
  const [activeActivity, setActiveActivity] = useState('lonchera');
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
      recordLearningStep('practiquen_juntos', 'intro_revisada', 'revisado');
    } else if (currentStep === 5) {
      recordLearningStep('practiquen_juntos', 'puedes_decir_hacer', 'revisado');
    } else if (currentStep === 6) {
      recordLearningStep('practiquen_juntos', 'evita_conductas', 'revisado');
    }
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  // Paso 2: Elige · doblar un pañito
  const step2Options = [
    {
      id: 'a',
      label: 'A',
      text: 'Déjame, yo lo doblo para terminar rápido.',
      isCorrect: false,
      feedback: 'Probemos otra forma. Si lo haces por él, pierde la oportunidad de intentarlo. Muéstrale un movimiento y deja que participe.'
    },
    {
      id: 'b',
      label: 'B',
      text: 'Mira cómo uno estas dos puntas. Ahora inténtalo tú; te ayudo si lo necesitas.',
      isCorrect: true,
      feedback: '¡Muy bien! Mostraste un paso sencillo, le diste oportunidad de intentarlo y ofreciste ayuda solo si la necesita.'
    },
    {
      id: 'c',
      label: 'C',
      text: 'Dóblalo tú solo; ya estás grande para hacerlo.',
      isCorrect: false,
      feedback: 'Probemos otra forma. Si aún no sabe cómo empezar, exigir que lo haga solo puede ser demasiado. Demuéstrale el primer movimiento y acompáñalo.'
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
    recordQuizAttempt('practiquen_juntos', 'elige_panito', step2Selection, isCorrect);
    recordLearningStep('practiquen_juntos', 'elige_apoyo_gradual', isCorrect ? 'identificado' : 'practicando');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2Verified(false);
  };

  // Paso 4: Practica · 4 situaciones (secuencia fija B / A / C / B)
  const activitiesOrder = ['lonchera', 'rompecabezas', 'planta', 'libro'];

  const practiceActivities = {
    lonchera: {
      name: 'Abrir una lonchera',
      tabLabel: 'Lonchera',
      icon: Briefcase,
      sceneDescription: 'El niño mira un broche sencillo que todavía no sabe abrir; quiere intentarlo. El adulto está junto a él sin tomar inmediatamente la lonchera.',
      question: '¿Cómo lo ayudarías a aprender a abrirla?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Yo la abro por ti para que puedas comer.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Abrirla por él resuelve el momento, pero no le permite practicar. Muéstrale cómo se mueve el broche.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Mira: presiono aquí y levanto la tapa. Ahora intenta tú; estoy cerca si necesitas ayuda.',
          isCorrect: true,
          feedback: '¡Muy bien! Mostraste el movimiento y le diste oportunidad de practicarlo. Si necesita apoyo, ofrécelo de forma ajustada.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Inténtalo hasta que puedas, sin que te ayude.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Si aún no comprende el movimiento, una demostración breve puede facilitar el primer intento.'
        }
      ]
    },
    rompecabezas: {
      name: 'Armar un rompecabezas sencillo',
      tabLabel: 'Pieza',
      icon: Puzzle,
      sceneDescription: 'El niño gira una pieza grande y prueba posiciones; la madre observa a su lado.',
      question: '¿Qué harías mientras busca dónde poner la pieza?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Tómate un momento para probar. Si necesitas ayuda, miramos juntos la forma.',
          isCorrect: true,
          feedback: '¡Muy bien! Respetaste su intento y ofreciste una pista solo si la necesita.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Dame la pieza, yo sé dónde va.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Si colocas tú la pieza, reduces su oportunidad de ensayar. Espera y observa antes de intervenir.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'No, así no; ponla aquí.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Corregir inmediatamente puede interrumpir la exploración. Permite que pruebe y da una pista cuando haga falta.'
        }
      ]
    },
    planta: {
      name: 'Regar una planta',
      tabLabel: 'Planta',
      icon: Sprout,
      sceneDescription: 'El niño sostiene una jarrita liviana pero se le dificulta dirigir el agua hacia la tierra; el adulto supervisa una cantidad pequeña y segura de agua.',
      question: '¿Qué ayuda sería más adecuada?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Yo riego la planta porque tú derramas.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Hacerlo por él elimina la oportunidad de practicar. Prueba una ayuda que le permita participar.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Hazlo completamente solo, aunque se derrame todo.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Retirar toda la ayuda antes de tiempo puede dificultar el aprendizaje. Ofrece el apoyo necesario y redúcelo poco a poco.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Sostén la jarrita; yo te ayudo a dirigirla hacia la tierra y luego lo intentas con menos ayuda.',
          isCorrect: true,
          feedback: '¡Muy bien! Ajustaste el apoyo al movimiento que necesita y planeaste reducirlo progresivamente.'
        }
      ]
    },
    libro: {
      name: 'Guardar un libro en el estante',
      tabLabel: 'Libro',
      icon: BookOpen,
      sceneDescription: 'El niño ya ha guardado libros cuando su madre señala el estante. Tiene un libro en las manos y reconoce dónde va; la madre puede esperar antes de volver a señalar.',
      question: '¿Qué harías para favorecer que lo haga con menos ayuda?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Señalo el estante y le indico cada movimiento, como siempre.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Si ya sabe dónde va, puedes esperar antes de repetir la misma ayuda y observar si lo hace por sí mismo.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Espero unos segundos para que lo guarde solo; si lo necesita, vuelvo a señalar el lugar.',
          isCorrect: true,
          feedback: '¡Muy bien! Le diste oportunidad de responder con menos ayuda, sin retirarla de forma rígida.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Como ya lo hizo otras veces, no lo ayudaré aunque me lo pida.',
          isCorrect: false,
          feedback: 'Probemos otra forma. Reducir la ayuda no significa negarla. Si vuelve a necesitar una pista, puedes ofrecérsela.'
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
    const act = practiceActivities[activeActivity];
    const opt = act.options.find(o => o.id === sel);
    const isCorrect = Boolean(opt?.isCorrect);
    setStep4Verified(prev => ({ ...prev, [activeActivity]: true }));
    recordQuizAttempt('practiquen_juntos', `practica_${activeActivity}`, sel, isCorrect);
    recordLearningStep('practiquen_juntos', `practica_${activeActivity}`, isCorrect ? 'identificado' : 'practicando');
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activeActivity]: true }));
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4Verified(prev => ({ ...prev, [activeActivity]: false }));
  };

  const allPracticeCompleted = activitiesOrder.every(id => Boolean(step4Completed[id]));

  // Paso 7: Guardar única misión acumulativa (corregido: id, habitKey, skillTitle, status: 'Pendiente')
  const handleSaveMission = () => {
    const habitData = {
      id: 'practiquen_juntos_intentemoslo',
      habitKey: 'practiquen_juntos_intentemoslo',
      skillId: 'practiquen_juntos',
      skillTitle: 'Practiquemos juntos',
      title: 'Intentémoslo juntos',
      description: 'Elige una acción sencilla que tu hijo esté aprendiendo. Prepara lo necesario y, cuando corresponda, avísale lo que harán. Acércate, pide una acción concreta y déjalo intentar. Si necesita una demostración, muéstrale un paso; si necesita ayuda, ofrécele solo la necesaria. Reconoce sus intentos y avances y, cuando pueda responder con mayor independencia, reduce una ayuda. Si la actividad incluye juego, comparte el momento y sigue su iniciativa.',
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
    recordLearningStep('practiquen_juntos', 'mision_creada', 'guardada');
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
            Habilidad 7 de 10 · Practiquemos juntos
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
        {/* PASO 0: INICIO — ¿POR QUÉ ES IMPORTANTE? */}
        {/* ========================================================= */}
        {currentStep === 0 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-5 text-center shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-white border border-[#B2EBF2] flex items-center justify-center mx-auto mb-3 shadow-xs">
                  <Users className="w-7 h-7 text-[#00A896]" />
                </div>
                <span className="inline-block bg-[#00A896] text-white text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  Habilidad 7 de 10
                </span>
                <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-1">
                  Practiquemos juntos
                </h1>
                <p className="text-xs font-bold text-[#00A896] mb-3">
                  ¡Con tu ayuda, cada vez puede hacer más por sí mismo!
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Cuando tu hijo aprende algo nuevo, a veces necesita que le muestres cómo hacerlo o que lo acompañes mientras practica. Si le das la ayuda necesaria y la reduces poco a poco, le ofreces oportunidades para hacerlo con mayor independencia.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2.5">
                <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                  ¿Qué aprenderás?
                </h3>
                <ul className="text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Observar antes de ayudar.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Darle tiempo para intentar.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Ajustar la ayuda a lo que necesita.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Disminuirla progresivamente cuando pueda avanzar.</span>
                  </li>
                </ul>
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
                    <Puzzle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="text-xs font-black text-[#0F2942]">
                      Mira qué pasa cuando ayudamos tanto que el niño no alcanza a intentarlo.
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    El niño intenta colocar una pieza grande de rompecabezas. Antes de que pruebe, la madre toma la pieza y la ubica por él. El niño aparta las manos y observa.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-2">
                <h2 className="text-lg font-black text-[#0F2942]">
                  ¿Te ha pasado?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  A veces, por ayudar o terminar rápido, hacemos una tarea que nuestro hijo podría empezar a practicar. Cuando le damos tiempo y lo acompañamos solo en lo necesario, tiene más oportunidades de aprender.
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
        {/* PASO 2: ELIGE · DOBLAR UN PAÑITO */}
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
                  Doblar un pañito
                </span>
                <p className="text-sm font-extrabold text-[#0F2942] leading-snug">
                  Tu hijo quiere doblar un pañito, pero todavía no sabe cómo empezar. ¿Qué harías?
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
                  <span>Siguiente</span>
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
        {/* PASO 3: MIRA CÓMO SE HACE (DOS VIÑETAS ESTÁTICAS DISTINTAS) */}
        {/* ========================================================= */}
        {currentStep === 3 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  3
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Mira cómo se aprende practicando juntos
                </span>
              </div>

              {/* Escena 1 */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-[#EBF7F5]/70 border-b border-[#B2EBF2]/60 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 1 · Muestra y permite intentar
                  </h3>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed space-y-2">
                  <p>
                    La mamá dobla una punta del pañito: <span className="font-bold text-[#0F2942]">«Mira, junto estas dos puntas»</span>.
                  </p>
                  <p className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-xl p-2.5 text-[#0F2942] font-semibold">
                    Luego se lo entrega: «Ahora inténtalo tú».
                  </p>
                  <p className="text-slate-600">
                    El niño participa y el adulto espera sin reemplazar su acción.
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
                      Escena 2 · Ayuda que se retira
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold text-[#00A896] bg-white border border-[#B2EBF2] px-2 py-0.5 rounded-full shrink-0">
                    Oportunidades posteriores
                  </span>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed space-y-2">
                  <p>
                    En un primer intento, mamá sostiene una punta y el niño dobla la otra.
                  </p>
                  <p>
                    En oportunidades posteriores, cuando el niño realiza la acción con menos apoyo, mamá deja de sostener la punta y observa. Si la necesita nuevamente, ofrece una pista breve.
                  </p>
                </div>
              </div>

              {/* Mensaje del coach */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  Observa primero qué puede hacer. Muéstrale cómo empezar si hace falta, dale tiempo, ajusta la ayuda y redúcela cuando pueda avanzar.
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
        {/* PASO 4: PRACTICA (4 SITUACIONES · SECUENCIA B / A / C / B) */}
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

              <div className="grid grid-cols-4 gap-1.5">
                {activitiesOrder.map((id) => {
                  const tab = practiceActivities[id];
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

              {(() => {
                const act = practiceActivities[activeActivity];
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
                const act = practiceActivities[activeActivity];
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
                      <span>Siguiente</span>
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
                    title: 'Observa primero',
                    desc: 'Mira qué puede intentar tu hijo antes de intervenir.',
                    icon: Eye
                  },
                  {
                    title: 'Dale tiempo',
                    desc: 'Espera y deja que lo intente antes de intervenir.',
                    icon: Hourglass
                  },
                  {
                    title: 'Ajusta la ayuda',
                    desc: 'Ayúdalo solo en la parte que todavía le cuesta.',
                    icon: SlidersHorizontal
                  },
                  {
                    title: 'Retira poco a poco',
                    desc: 'Cuando avance, prueba darle menos ayuda; ofrécela de nuevo si la necesita.',
                    icon: ArrowDownRight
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
                  No necesitas demostrar o ayudar siempre. Observa primero qué puede intentar tu hijo.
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
                    title: 'Hacerlo por él',
                    desc: 'Terminar una tarea que tu hijo podría intentar.',
                    icon: Hand
                  },
                  {
                    title: 'Ayudar demasiado pronto',
                    desc: 'Intervenir antes de darle tiempo para probar.',
                    icon: TimerOff
                  },
                  {
                    title: 'Quitar toda la ayuda',
                    desc: 'Exigir que lo haga solo cuando todavía necesita apoyo.',
                    icon: Unlink
                  },
                  {
                    title: 'Mantener la misma ayuda',
                    desc: 'Seguir guiándolo igual cuando ya puede hacerlo con menos apoyo.',
                    icon: Repeat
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
                  La ayuda sirve para que participe: ajústala, dale tiempo y disminúyela cuando pueda.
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
        {/* PASO 7: PRUÉBALO HOY · MISIÓN ACUMULATIVA */}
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
                  Tu misión: intentémoslo juntos
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Elige una acción sencilla que tu hijo esté aprendiendo. Prepara lo necesario y, cuando corresponda, avísale lo que harán. Acércate, pide una acción concreta y déjalo intentar. Si necesita una demostración, muéstrale un paso; si necesita ayuda, ofrécele solo la necesaria. Reconoce sus intentos y avances y, cuando pueda responder con mayor independencia, reduce una ayuda. Si la actividad incluye juego, comparte el momento y sigue su iniciativa.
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
                  Es una sola oportunidad de práctica. Utiliza las estrategias anteriores que correspondan; no necesitas aplicar todas cada vez.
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

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-4 shadow-xs space-y-2 text-xs">
                <div className="font-black text-[#0F2942] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#00A896]" />
                  <span>Tu práctica pendiente:</span>
                </div>
                <div className="text-slate-800 font-extrabold">
                  Intentémoslo juntos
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
