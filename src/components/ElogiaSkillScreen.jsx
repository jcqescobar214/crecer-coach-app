import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ArrowRight, 
  Check, 
  RotateCcw, 
  Clock, 
  Calendar, 
  Sun, 
  Sunset, 
  Moon, 
  CheckCircle2, 
  Sparkles,
  Lightbulb,
  Award
} from 'lucide-react';
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

// Dots pagination count for Elogia
const TOTAL_DOTS = 9;

export default function ElogiaSkillScreen({ initialStep = null, onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(typeof initialStep === 'number' ? initialStep : 0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('guardar'); // 'guardar' | 'turno' | 'vestirse' | 'compartir'
  const [step4Selections, setStep4Selections] = useState({}); // { [activityId]: optionId }
  const [step4FeedbackVisible, setStep4FeedbackVisible] = useState({}); // { [activityId]: boolean }
  const [step4Completed, setStep4Completed] = useState({}); // { [activityId]: boolean }

  // --- Step 7 (Pruébalo hoy) state ---
  const [selectedActivity, setSelectedActivity] = useState('jugar'); // 'jugar' | 'recoger' | 'vestirse' | 'dibujar'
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

  // Step 2 selection handler (neutral; feedback solo al pulsar "Ver mi respuesta")
  const handleSelectStep2 = (optionId) => {
    setStep2Selection(optionId);
    setStep2FeedbackVisible(false);
  };

  const handleVerifyStep2 = () => {
    if (!step2Selection) return;
    setStep2FeedbackVisible(true);
    recordQuizAttempt('elogia', 'elige_elogio', step2Selection, step2Selection === 'b');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2FeedbackVisible(false);
  };

  // Practice activities definitions for Step 4
  const activitiesData = {
    guardar: {
      name: 'Guardar juguetes',
      shortName: 'Juguetes',
      icon: '/elogia/tab_guardar.png',
      image: '/elogia/practica_bloques.png',
      sceneDescription: 'El niño acaba de guardar un bloque en la caja.',
      question: '¿Qué le dirías?',
      options: [
        { 
          id: 'a', 
          text: 'A. Qué niño tan bueno eres.', 
          isCorrect: false, 
          feedback: 'No nombras la conducta concreta que quieres fortalecer.' 
        },
        { 
          id: 'b', 
          text: 'B. ¡Muy bien! Guardaste el bloque en la caja.', 
          isCorrect: true, 
          feedback: 'Reconociste inmediatamente la conducta específica.' 
        },
        { 
          id: 'c', 
          text: 'C. Bien, pero faltan los demás.', 
          isCorrect: false, 
          feedback: 'Evita añadir un reproche al elogio. Primero reconoce el logro.' 
        }
      ]
    },
    turno: {
      name: 'Esperar turno',
      shortName: 'Turno',
      icon: '/elogia/tab_turno.png',
      image: '/elogia/practica_turno.png',
      sceneDescription: 'El niño espera mientras otra niña usa el columpio.',
      question: '¿Qué le dirías?',
      options: [
        { 
          id: 'a', 
          text: 'A. ¡Muy bien! Esperaste tu turno.', 
          isCorrect: true, 
          feedback: 'Elogiaste claramente la espera justo después de observarla.' 
        },
        { 
          id: 'b', 
          text: 'B. Eres el mejor niño de todos.', 
          isCorrect: false, 
          feedback: 'Es un elogio general; nombra lo que hizo para que pueda repetirlo.' 
        },
        { 
          id: 'c', 
          text: 'C. Si sigues así, después te compro algo.', 
          isCorrect: false, 
          feedback: 'Estás prometiendo una recompensa futura en vez de reconocer la conducta que acaba de ocurrir.' 
        }
      ]
    },
    vestirse: {
      name: 'Vestirse',
      shortName: 'Vestirse',
      icon: '/elogia/tab_vestirse.png',
      image: '/elogia/practica_vestirse.png',
      sceneDescription: 'El niño acaba de ponerse un zapato.',
      question: '¿Qué le dirías?',
      options: [
        { 
          id: 'a', 
          text: 'A. Todavía tienes que ponerte el otro.', 
          isCorrect: false, 
          feedback: 'El primer paso pasó sin reconocimiento. Elogia lo que ya consiguió.' 
        },
        { 
          id: 'b', 
          text: 'B. Qué bonito zapato tienes.', 
          isCorrect: false, 
          feedback: 'Describes un objeto, no la conducta que quieres fortalecer.' 
        },
        { 
          id: 'c', 
          text: 'C. ¡Lo hiciste! Te pusiste el zapato.', 
          isCorrect: true, 
          feedback: 'Reconociste un paso concreto de la actividad.' 
        }
      ]
    },
    compartir: {
      name: 'Compartir materiales',
      shortName: 'Compartir',
      icon: '/elogia/tab_compartir.png',
      image: '/elogia/practica_compartir.png',
      sceneDescription: 'El niño ofrece voluntariamente un bloque a otra persona.',
      question: '¿Qué le dirías?',
      options: [
        { 
          id: 'a', 
          text: 'A. Gracias por darle el bloque para jugar.', 
          isCorrect: true, 
          feedback: 'Nombraste específicamente el comportamiento prosocial.' 
        },
        { 
          id: 'b', 
          text: 'B. Así sí eres un niño bueno.', 
          isCorrect: false, 
          feedback: 'Es una valoración global de la persona, no del comportamiento.' 
        },
        { 
          id: 'c', 
          text: 'C. Por fin compartiste; antes no lo hacías.', 
          isCorrect: false, 
          feedback: 'El reproche quita claridad al reconocimiento. Elogia la acción actual.' 
        }
      ]
    }
  };

  const activityOrder = ['guardar', 'turno', 'vestirse', 'compartir'];
  const allStep4Completed = activityOrder.every(key => Boolean(step4Completed[key]));

  // Step 4 selection handler (neutral; retroalimentación solo al pulsar "Ver mi respuesta")
  const handleSelectStep4 = (optionId) => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: optionId }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  const handleVerifyStep4 = () => {
    const chosen = step4Selections[activeActivity];
    if (!chosen) return;
    const isCorrect = Boolean(activitiesData[activeActivity]?.options?.find(o => o.id === chosen)?.isCorrect);
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: true }));
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activeActivity]: true }));
    }
    recordQuizAttempt('elogia', `practica_${activeActivity}`, chosen, isCorrect);
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  // Step 7 cumulative mission activity definitions
  const missionActivities = {
    jugar: {
      id: 'jugar',
      title: 'Jugar juntos',
      instruction: 'Deja que tu hijo elija un juego seguro y acompáñalo siguiendo sus ideas. Cuando haga algo positivo que quieras fortalecer, elógialo enseguida y dile exactamente qué hizo bien.',
      ejemplo: '¡Guardaste el bloque en la caja!',
      recuerda: 'Deja que tu hijo elija, presta atención y acompáñalo sin dirigir.'
    },
    recoger: {
      id: 'recoger',
      title: 'Recoger juguetes',
      instruction: 'Acompaña a tu hijo mientras recoge sus juguetes. Dale la oportunidad de participar y reconoce inmediatamente un avance concreto, aunque todavía no haya terminado.',
      ejemplo: '¡Guardaste los carros en su caja!',
      recuerda: 'Atención positiva y evitar intervenir innecesariamente.'
    },
    vestirse: {
      id: 'vestirse',
      title: 'Vestirse',
      instruction: 'Dale tiempo a tu hijo para intentar vestirse. Observa lo que logra hacer por sí mismo y elogia enseguida un paso concreto, aunque necesite ayuda para terminar.',
      ejemplo: '¡Te pusiste un zapato tú solo!',
      recuerda: 'Respetar iniciativa y darle tiempo.'
    },
    dibujar: {
      id: 'dibujar',
      title: 'Dibujar',
      instruction: 'Deja que tu hijo elija qué dibujar y acompáñalo sin corregir su dibujo. Cuando aparezca una conducta positiva que quieras fortalecer, reconócela de inmediato.',
      ejemplo: '¡Guardaste los colores cuando terminaste!',
      recuerda: 'Seguir iniciativa sin dirigir.'
    }
  };

  // Step 7 confirmation handler
  const handleSaveMission = () => {
    const act = missionActivities[selectedActivity];
    const habitData = {
      id: 'elogia_mision_reconoce',
      habitKey: 'elogia_mision_reconoce',
      skillId: 'elogia',
      activityKey: selectedActivity,
      activityTitle: act.title,
      title: 'Reconoce lo que hace bien',
      skillTitle: 'Conecta y juega + Elogia',
      description: act.instruction,
      ejemploElogio: act.ejemplo,
      recuerdaAnterior: act.recuerda,
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' 
                : selectedMoment === 'tarde' ? 'Tarde' 
                : selectedMoment === 'noche' ? 'Noche' 
                : 'Elegir después',
      status: 'Pendiente',
      icon: '/elogia/demo_panel_1.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('elogia', 'mision_programada', 'revisado');
    setCurrentStep(8); // Ir a pantalla ¡Listo!
  };

  // Top header rendering
  const renderHeader = () => {
    const activeDotIndex = currentStep;
    return (
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-2.5 flex flex-col items-center">
        <div className="w-full flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Volver atrás"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex flex-col items-center text-center">
            <span className="text-base font-black tracking-wider text-[#0F2942] uppercase">
              CRECER
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              Habilidad 2 de 10 · Elogia
            </span>
          </div>

          <div className="w-10 h-10 flex items-center justify-center">
            <img 
              src="/conecta/sprout_logo.png" 
              alt="Crecer Sprout" 
              className="w-8 h-8 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }} 
            />
          </div>
        </div>

        {/* 9 Dots Pagination Indicator */}
        <div className="flex items-center gap-1.5 mt-2 mb-1">
          {Array.from({ length: TOTAL_DOTS }).map((_, index) => {
            const isActive = index === activeDotIndex;
            return (
              <span
                key={index}
                className={`transition-all duration-300 rounded-full ${
                  isActive 
                    ? 'w-5 h-2 bg-[#00A896]' 
                    : 'w-2 h-2 bg-slate-200'
                }`}
              />
            );
          })}
        </div>
      </header>
    );
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto w-full relative pb-10">
      {renderHeader()}

      <div className="p-4 flex flex-col gap-4 flex-1">
        {/* ========================================================================= */}
        {/* PASO 0: PANTALLA INICIAL · ELOGIA                                         */}
        {/* ========================================================================= */}
        {currentStep === 0 && (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <h1 className="text-3xl font-black text-[#0F2942] text-center tracking-tight mt-1">
              Elogia
            </h1>

            {/* Ilustración Hero */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-[#E8F8F7]/50">
              <img 
                src="/elogia/illustration_intro.png" 
                alt="Madre reconociendo con cariño a su hijo" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* Tarjeta ¿Por qué es importante? */}
            <div className="bg-[#EBF7F5] rounded-3xl p-5 border border-[#B2EBF2]/80 flex flex-col items-center text-center shadow-xs">
              <h2 className="text-lg font-black text-[#0F2942] mb-2 tracking-tight">
                ¿Por qué es importante?
              </h2>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Cuando elogias una conducta específica, ayudas a tu hijo a reconocer qué hizo bien y favoreces que vuelva a hacerlo.
              </p>
            </div>

            {/* Botón ¡Vamos a empezar! */}
            <button
              onClick={handleNext}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>¡Vamos a empezar!</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 1: 1. MIRA QUÉ PASA                                                  */}
        {/* ========================================================================= */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#00A896] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight">
                1. Mira qué pasa
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Observa cómo el adulto reconoce una conducta del niño.
            </p>

            {/* Ilustración con diálogo */}
            <div className="relative w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50">
              <img 
                src="/elogia/illustration_mira.png" 
                alt="El niño guarda un bloque y la madre dice Bien" 
                className="w-full h-auto object-cover rounded-3xl"
              />
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-sm border border-slate-200">
                <span className="text-xs font-black text-[#0F2942]">
                  “¡Bien!”
                </span>
              </div>
            </div>

            {/* Tarjeta ¿Te ha pasado? */}
            <div className="bg-[#EBF7F5] rounded-3xl p-5 border border-[#B2EBF2]/80 flex flex-col gap-2 shadow-xs">
              <h3 className="text-base font-black text-[#0F2942]">
                ¿Te ha pasado?
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                A veces decimos <em>«¡Bien!»</em> cuando nuestro hijo hace algo positivo. Es una expresión de aprobación, pero no le indica exactamente qué conducta estamos reconociendo.
              </p>
            </div>

            {/* Botón Continuar */}
            <button
              onClick={handleNext}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 2: 2. ELIGE                                                          */}
        {/* ========================================================================= */}
        {currentStep === 2 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#00A896] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight">
                2. Elige
              </span>
            </div>

            {/* Pregunta */}
            <p className="text-sm font-medium text-slate-800 leading-snug">
              Tu hijo guardó un bloque en la caja. <span className="font-extrabold">¿Qué le dirías?</span>
            </p>

            {/* Ilustración de situación */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50">
              <img 
                src="/elogia/illustration_elige.png" 
                alt="Niño guardando bloque en la caja con carro de juguete" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* Opciones A, B, C (presentación neutral antes de verificar) */}
            <div className="flex flex-col gap-2.5">
              {[
                { id: 'a', letter: 'A', text: '“¡Qué buen niño eres!”' },
                { id: 'b', letter: 'B', text: '“¡Muy bien! Guardaste el bloque en la caja.”' },
                { id: 'c', letter: 'C', text: '“Muy bien, pero faltan muchos juguetes.”' }
              ].map((opt) => {
                const isSelected = step2Selection === opt.id;
                const showCorrect = step2FeedbackVisible && isSelected && opt.id === 'b';
                const showIncorrect = step2FeedbackVisible && isSelected && opt.id !== 'b';
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectStep2(opt.id)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                      showCorrect
                        ? 'border-[#00A896] bg-[#EBF7F5] shadow-xs'
                        : showIncorrect
                        ? 'border-rose-400 bg-rose-50/50 shadow-xs'
                        : isSelected
                        ? 'border-[#00A896] bg-[#EBF7F5]/60 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#00A896] text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {opt.letter}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Feedback desplegable */}
            {step2FeedbackVisible && (
              <div 
                className={`p-4 rounded-2xl border flex flex-col gap-1.5 animate-fadeIn ${
                  step2Selection === 'b'
                    ? 'bg-[#EBF7F5] border-[#00A896]'
                    : 'bg-rose-50 border-rose-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">
                    {step2Selection === 'b' ? '💡' : '⚠️'}
                  </span>
                  <h4 className="text-sm font-black text-[#0F2942]">
                    {step2Selection === 'b' ? '¡Eso es!' : '¡Probemos otra forma!'}
                  </h4>
                </div>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">
                  {step2Selection === 'b' && '¡Muy bien! Nombraste la conducta que acaba de realizar.'}
                  {step2Selection === 'a' && 'Es una frase cariñosa, pero no dice qué conducta quieres fortalecer. Nombra lo que tu hijo acaba de hacer.'}
                  {step2Selection === 'c' && 'Cuando añades una corrección al elogio, el reconocimiento pierde claridad. Primero reconoce lo que consiguió.'}
                </p>
              </div>
            )}

            {/* Botón de acción */}
            {!step2FeedbackVisible ? (
              <button
                onClick={handleVerifyStep2}
                disabled={!step2Selection}
                className={`mt-2 w-full py-4 px-6 rounded-full font-extrabold text-base flex items-center justify-center gap-2 transition-all ${
                  step2Selection
                    ? 'bg-[#00A896] hover:bg-[#009282] text-white cursor-pointer active:scale-[0.99] shadow-sm'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Ver mi respuesta</span>
              </button>
            ) : step2Selection === 'b' ? (
              <button
                onClick={handleNext}
                className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continuar</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </button>
            ) : (
              <button
                onClick={handleRetryStep2}
                className="mt-2 w-full py-4 px-6 rounded-full font-extrabold text-base flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white cursor-pointer active:scale-[0.99] transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Intentar otra vez</span>
              </button>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 3: 3. MIRA CÓMO SE HACE                                              */}
        {/* ========================================================================= */}
        {currentStep === 3 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#00A896] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight">
                3. Mira cómo se hace
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Observa cómo se utiliza un elogio en el momento adecuado.
            </p>

            {/* Viñeta 1: Escena 1. Observa */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  1
                </span>
                <h3 className="text-sm font-extrabold text-[#0F2942]">
                  Escena 1. Observa
                </h3>
              </div>

              <div className="w-full rounded-2xl overflow-hidden border border-slate-100 bg-slate-50">
                <img 
                  src="/elogia/demo_panel_1.png" 
                  alt="Madre observando al niño guardar el bloque sin interrumpir" 
                  className="w-full h-auto object-cover"
                />
              </div>

              <p className="text-xs font-medium text-slate-700 leading-relaxed">
                El niño guarda un bloque. La mamá observa lo que hace, sin interrumpirlo.
              </p>
            </div>

            {/* Viñeta 2: Escena 2. Reconoce */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  2
                </span>
                <h3 className="text-sm font-extrabold text-[#0F2942]">
                  Escena 2. Reconoce
                </h3>
              </div>

              <div className="w-full rounded-2xl overflow-hidden border border-slate-100 bg-slate-50">
                <img 
                  src="/elogia/demo_panel_2.png" 
                  alt="Madre sonriendo con entusiasmo diciendo Muy bien Guardaste el bloque en la caja" 
                  className="w-full h-auto object-cover"
                />
              </div>

              <p className="text-xs font-medium text-slate-700 leading-relaxed">
                La mamá se acerca, sonríe y dice con entusiasmo: <strong className="text-[#0F2942]">«¡Muy bien! Guardaste el bloque en la caja»</strong>.
              </p>
            </div>

            {/* Tarjeta Recuerda */}
            <div className="bg-[#EBF7F5] rounded-3xl p-4 border border-[#B2EBF2]/80 flex items-start gap-3 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-black text-[#0F2942]">Recuerda</span>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">
                  Elogia justo después de la conducta. Di qué hizo bien, con voz cálida y una sonrisa o un gesto que le agrade. Repítelo cuando vuelva a ocurrir.
                </p>
              </div>
            </div>

            {/* Botón Ahora practico */}
            <button
              onClick={handleNext}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Ahora practico</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 4: 4. PRACTICA                                                       */}
        {/* ========================================================================= */}
        {currentStep === 4 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#00A896] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight">
                4. Practica
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Elige una situación y descubre cómo reconocer lo que tu hijo hizo bien.
            </p>

            {/* Selector de Actividades (4 pestañas) */}
            <div className="grid grid-cols-4 gap-2">
              {Object.keys(activitiesData).map((key) => {
                const act = activitiesData[key];
                const isSelected = activeActivity === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveActivity(key)}
                    className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#00A896] bg-[#EBF7F5] shadow-xs scale-[1.02]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center">
                      <img src={act.icon} alt={act.name} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-[10px] font-black text-[#0F2942] leading-tight line-clamp-1">
                      {act.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tarjeta de la situación activa */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#00A896] uppercase tracking-wider">
                  {activitiesData[activeActivity].name}
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  Situación {activeActivity === 'guardar' ? '1' : activeActivity === 'turno' ? '2' : activeActivity === 'vestirse' ? '3' : '4'} de 4
                </span>
              </div>

              {/* Imagen de la situación */}
              <div className="w-full rounded-2xl overflow-hidden border border-slate-100 bg-slate-50">
                <img 
                  src={activitiesData[activeActivity].image} 
                  alt={activitiesData[activeActivity].name} 
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Descripción de la escena */}
              <p className="text-xs font-medium text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                {activitiesData[activeActivity].sceneDescription}
              </p>

              {/* Pregunta */}
              <h4 className="text-sm font-black text-[#0F2942]">
                {activitiesData[activeActivity].question}
              </h4>

              {/* Opciones (neutrales antes de pulsar "Ver mi respuesta") */}
              <div className="flex flex-col gap-2">
                {activitiesData[activeActivity].options.map((opt) => {
                  const isSelected = step4Selections[activeActivity] === opt.id;
                  const isVerified = Boolean(step4FeedbackVisible[activeActivity]);
                  const showCorrect = isVerified && isSelected && opt.isCorrect;
                  const showIncorrect = isVerified && isSelected && !opt.isCorrect;
                  const cleanText = opt.text.replace(/^[ABC]\.\s*/, '');
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectStep4(opt.id)}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                        showCorrect
                          ? 'border-[#00A896] bg-[#EBF7F5] shadow-xs'
                          : showIncorrect
                          ? 'border-rose-400 bg-rose-50/50 shadow-xs'
                          : isSelected
                          ? 'border-[#00A896] bg-[#EBF7F5]/60 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 ${
                        showCorrect
                          ? 'bg-[#00A896] text-white'
                          : showIncorrect
                          ? 'bg-rose-500 text-white'
                          : isSelected
                          ? 'bg-[#00A896] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {opt.id.toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-slate-800 leading-snug">
                        {cleanText}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback */}
              {step4FeedbackVisible[activeActivity] && (
                <div 
                  className={`p-3.5 rounded-2xl border flex flex-col gap-1 animate-fadeIn ${
                    activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect
                      ? 'bg-[#EBF7F5] border-[#00A896]'
                      : 'bg-rose-50 border-rose-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm">
                      {activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect ? '💡' : '⚠️'}
                    </span>
                    <h5 className="text-xs font-black text-[#0F2942]">
                      {activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect ? '¡Muy bien!' : '¡Probemos otra forma!'}
                    </h5>
                  </div>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">
                    {activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.feedback}
                  </p>
                </div>
              )}
            </div>

            {/* Botón de acción */}
            {!step4FeedbackVisible[activeActivity] ? (
              <button
                onClick={handleVerifyStep4}
                disabled={!step4Selections[activeActivity]}
                className={`mt-2 w-full py-4 px-6 rounded-full font-extrabold text-base flex items-center justify-center gap-2 transition-all ${
                  step4Selections[activeActivity]
                    ? 'bg-[#00A896] hover:bg-[#009282] text-white cursor-pointer active:scale-[0.99] shadow-sm'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Ver mi respuesta</span>
              </button>
            ) : activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect ? (
              allStep4Completed ? (
                <button
                  onClick={handleNext}
                  className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    const nextPending = activityOrder.find(k => !step4Completed[k]);
                    if (nextPending) setActiveActivity(nextPending);
                  }}
                  className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Siguiente situación ({Object.keys(step4Completed).length}/4)</span>
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </button>
              )
            ) : (
              <button
                onClick={handleRetryStep4}
                className="mt-2 w-full py-4 px-6 rounded-full font-extrabold text-base flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white cursor-pointer active:scale-[0.99] transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Intentar otra vez</span>
              </button>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 5: 5. PUEDES DECIR O HACER                                           */}
        {/* ========================================================================= */}
        {currentStep === 5 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#00A896] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight">
                5. Puedes decir o hacer
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Aquí te mostramos cuatro formas de reconocer lo que tu hijo hizo bien:
            </p>

            {/* 2x2 Grid de Tarjetas */}
            <div className="grid grid-cols-2 gap-3">
              {/* Observa y acércate */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_observa_acercate.png" 
                  alt="Observa y acércate" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Observa y acércate</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  Identifica qué hizo bien tu hijo y acércate para reconocerlo.
                </p>
              </div>

              {/* Díselo claramente */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_diselo_claramente.png" 
                  alt="Díselo claramente" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Díselo claramente</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  Nombra la conducta con entusiasmo y palabras sencillas.
                </p>
              </div>

              {/* Muestra alegría */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_muestra_alegria.png" 
                  alt="Muestra alegría" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Muestra alegría</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  Sonríe o utiliza un gesto positivo que le agrade.
                </p>
              </div>

              {/* Hazlo enseguida */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_hazlo_enseguida.png" 
                  alt="Hazlo enseguida" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Hazlo enseguida</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  Elogia cuando ocurra y repite el reconocimiento en nuevas oportunidades.
                </p>
              </div>
            </div>

            {/* Tarjeta Recuerda */}
            <div className="bg-[#EBF7F5] rounded-3xl p-4 border border-[#B2EBF2]/80 flex items-start gap-3 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-black text-[#0F2942]">Recuerda</span>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">
                  Acércate, reconoce lo que hizo bien con palabras claras, voz cálida y un gesto positivo. Hazlo enseguida y repítelo cuando vuelva a ocurrir.
                </p>
              </div>
            </div>

            {/* Botón Continuar */}
            <button
              onClick={() => {
                recordLearningStep('elogia', 'puedes_decir_hacer', 'revisado');
                handleNext();
              }}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 6: 6. EVITA                                                          */}
        {/* ========================================================================= */}
        {currentStep === 6 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#00A896] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight">
                6. Evita
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Algunas formas de elogiar pueden quitarle fuerza al reconocimiento. Aquí te mostramos cuatro cosas que conviene evitar:
            </p>

            {/* 2x2 Grid de Tarjetas */}
            <div className="grid grid-cols-2 gap-3">
              {/* Elogios vagos */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_elogios_vagos.png" 
                  alt="Elogios vagos" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Elogios vagos</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  Decir solo «¡Bien!» sin nombrar la conducta que quieres fortalecer.
                </p>
              </div>

              {/* Elogiar tarde */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_elogiar_tarde.png" 
                  alt="Elogiar tarde" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Elogiar tarde</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  Reconocer la conducta mucho tiempo después de que ocurrió.
                </p>
              </div>

              {/* Añadir reproches */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_anadir_reproches.png" 
                  alt="Añadir reproches" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Añadir reproches</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  Decir «Muy bien, pero todavía te falta...».
                </p>
              </div>

              {/* Elogiar una sola vez */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-1">
                <img 
                  src="/elogia/card_elogiar_una_vez.png" 
                  alt="Elogiar una sola vez" 
                  className="w-full h-auto object-cover rounded-2xl mb-1.5" 
                />
                <span className="text-xs font-black text-[#0F2942]">Elogiar una sola vez</span>
                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                  No buscar nuevas oportunidades para reconocer la conducta.
                </p>
              </div>
            </div>

            {/* Tarjeta Recuerda */}
            <div className="bg-[#EBF7F5] rounded-3xl p-4 border border-[#B2EBF2]/80 flex items-start gap-3 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-black text-[#0F2942]">Recuerda</span>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">
                  Reconoce lo que tu hijo hizo bien, justo cuando ocurra, con palabras claras y una expresión positiva. Vuelve a elogiar esa conducta cuando aparezca en otras oportunidades.
                </p>
              </div>
            </div>

            {/* Botón Continuar */}
            <button
              onClick={() => {
                recordLearningStep('elogia', 'evita_conductas', 'revisado');
                handleNext();
              }}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 7: 7. PRUÉBALO HOY · UNA MISIÓN ACUMULATIVA                          */}
        {/* ========================================================================= */}
        {currentStep === 7 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#00A896] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight">
                7. Pruébalo hoy
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Te proponemos una actividad sencilla para que practiques el elogio en casa.
            </p>

            {/* Tarjeta de Misión Acumulativa */}
            <div className="bg-gradient-to-br from-[#EBF7F5] to-teal-50 rounded-3xl p-4 border border-[#B2EBF2]/80 shadow-xs flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#00A896] text-white flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black uppercase text-[#00A896] tracking-wider">
                    Tu misión
                  </span>
                  <h3 className="text-base font-black text-[#0F2942]">
                    Reconoce lo que hace bien
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                Elige una actividad con tu hijo. Observa una conducta positiva y elógiala enseguida.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/60 shadow-xs">
                <img 
                  src="/elogia/illustration_mision.png" 
                  alt="Madre reconociendo al hijo" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Selector de Actividad a Realizar */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
              <label className="text-xs font-black text-[#0F2942]">
                Puedes elegir la actividad que vas a realizar:
              </label>

              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'jugar', label: 'Jugar juntos', icon: '🧸' },
                  { id: 'recoger', label: 'Recoger juguetes', icon: '📦' },
                  { id: 'vestirse', label: 'Vestirse', icon: '👕' },
                  { id: 'dibujar', label: 'Dibujar', icon: '🎨' }
                ].map((act) => {
                  const isSelected = selectedActivity === act.id;
                  return (
                    <button
                      key={act.id}
                      onClick={() => setSelectedActivity(act.id)}
                      className={`p-2.5 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#00A896] bg-[#EBF7F5] shadow-xs scale-[1.02]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className="text-lg">{act.icon}</span>
                      <span className="text-[10px] font-black text-[#0F2942] leading-tight line-clamp-1">
                        {act.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Detalle dinámico de la actividad elegida */}
              <div className="mt-1 p-3 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-extrabold text-[#00A896]">
                    {missionActivities[selectedActivity].title}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {missionActivities[selectedActivity].instruction}
                </p>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 flex flex-col gap-1">
                  <span className="text-[10px] font-black text-[#0F2942] uppercase tracking-wide">
                    Ejemplo de elogio:
                  </span>
                  <span className="text-xs font-bold text-[#00A896] italic">
                    «{missionActivities[selectedActivity].ejemplo}»
                  </span>
                </div>
                <div className="bg-[#EBF7F5]/60 p-2.5 rounded-xl border border-teal-100 flex items-start gap-1.5">
                  <span className="text-xs">💡</span>
                  <p className="text-[11px] text-slate-600 font-medium leading-tight">
                    <strong className="text-[#0F2942]">Recuerda lo que ya aprendiste:</strong> {missionActivities[selectedActivity].recuerda}
                  </p>
                </div>
              </div>
            </div>

            {/* Selector de Duración */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
              <label className="text-xs font-black text-[#0F2942]">
                Elige el tiempo:
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => setSelectedDuration('2min')}
                  className={`p-3 rounded-2xl border text-left flex flex-col gap-0.5 transition-all cursor-pointer ${
                    selectedDuration === '2min'
                      ? 'border-[#00A896] bg-[#EBF7F5] shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs font-black text-[#0F2942]">2 minutos</span>
                  <span className="text-[11px] text-slate-500 font-medium">Versión breve</span>
                </button>

                <button
                  onClick={() => setSelectedDuration('5min')}
                  className={`p-3 rounded-2xl border text-left flex flex-col gap-0.5 transition-all cursor-pointer ${
                    selectedDuration === '5min'
                      ? 'border-[#00A896] bg-[#EBF7F5] shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs font-black text-[#0F2942]">5 minutos</span>
                  <span className="text-[11px] text-slate-500 font-medium">Tiempo completo</span>
                </button>
              </div>
            </div>

            {/* Selector de Momento del Día */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
              <label className="text-xs font-black text-[#0F2942]">
                ¿Cuándo podrías hacerlo?
              </label>

              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'manana', label: 'Mañana', icon: Sun },
                  { id: 'tarde', label: 'Tarde', icon: Sunset },
                  { id: 'noche', label: 'Noche', icon: Moon },
                  { id: 'despues', label: 'Elegir después', icon: Calendar }
                ].map((m) => {
                  const Icon = m.icon;
                  const isSelected = selectedMoment === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMoment(m.id)}
                      className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#00A896] bg-[#EBF7F5] shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-[#00A896]' : 'text-slate-500'}`} />
                      <span className="text-[10px] font-black text-[#0F2942] leading-tight">
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Botón Añadir a Mi plan */}
            <button
              onClick={handleSaveMission}
              className="mt-2 w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Añadir a Mi plan</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 8: ¡LISTO! · CONFIRMACIÓN                                            */}
        {/* ========================================================================= */}
        {currentStep === 8 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <h1 className="text-3xl font-black text-[#0F2942] text-center tracking-tight mt-1">
              ¡Listo!
            </h1>

            {/* Ilustración Hero */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50">
              <img 
                src="/elogia/illustration_listo.png" 
                alt="Práctica guardada" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* Tarjeta de Confirmación */}
            <div className="bg-[#EBF7F5] rounded-3xl p-5 border border-[#B2EBF2]/80 flex flex-col gap-1.5 shadow-xs">
              <h2 className="text-lg font-black text-[#0F2942] tracking-tight">
                Tu práctica quedó guardada
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                Cuando la realices, vuelve a Mi plan y cuéntanos cómo te fue.
              </p>
            </div>

            {/* Tarjeta de Resumen Dinámico */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#00A896] uppercase tracking-wider">
                  Conecta y juega + Elogia
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800">
                  Pendiente
                </span>
              </div>

              <h4 className="text-base font-extrabold text-[#0F2942]">
                {missionActivities[selectedActivity].title}
              </h4>
              <p className="text-xs text-slate-500 font-medium leading-tight">
                Reconoce lo que hace bien · {selectedDuration === '2min' ? '2 minutos' : '5 minutos'} · {
                  selectedMoment === 'manana' ? 'Mañana' :
                  selectedMoment === 'tarde' ? 'Tarde' :
                  selectedMoment === 'noche' ? 'Noche' : 'Elegir después'
                }
              </p>
            </div>

            {/* Botón Principal */}
            <div className="flex flex-col gap-2 mt-2">
              <button
                onClick={onGoToPlan}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Ir a Mi plan</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
