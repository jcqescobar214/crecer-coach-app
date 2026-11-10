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
  Play, 
  CheckCircle2, 
  Sparkles,
  Award,
  Volume2,
  XCircle,
  CheckSquare,
  Target
} from 'lucide-react';
import { savePlanHabit, recordLearningStep } from '../data/planStorage';

// Dots pagination count for Motiva (9 steps: 0 through 8)
const TOTAL_DOTS = 9;

export default function MotivaSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 3 (Mira cómo se hace) audio / demo state ---
  const [activeAudioPanel, setActiveAudioPanel] = useState(null);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('empezar'); // 'empezar' | 'demora' | 'distrae'
  const [step4Selections, setStep4Selections] = useState({}); // { [activityId]: optionId }
  const [step4FeedbackVisible, setStep4FeedbackVisible] = useState({}); // { [activityId]: boolean }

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
    if (optionId === 'a') {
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
    const isCorrect = activitiesData[activeActivity]?.options?.find(o => o.id === optionId)?.isCorrect;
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
      id: 'motiva_paso_pequeno',
      habitKey: 'motiva_paso_pequeno',
      skillId: 'motiva',
      title: `${selectedDuration === '2min' ? '2' : '5'} min: Motiva con un paso pequeño`,
      skillTitle: 'Motiva',
      description: 'Elige una actividad sencilla. Propón un primer paso, acompáñalo sin resolverla por él y reconoce su esfuerzo.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' 
                : selectedMoment === 'tarde' ? 'Tarde' 
                : selectedMoment === 'noche' ? 'Noche' 
                : 'Elegir después',
      status: 'Pendiente',
      icon: '/motiva/demo_panel_1.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('motiva', 'mision_programada', 'completado');
    setCurrentStep(8); // Ir a pantalla ¡Listo!
  };

  // Practice activities definitions for Step 4
  const activitiesData = {
    empezar: {
      name: 'Le cuesta empezar',
      fullName: 'Le cuesta empezar una actividad',
      icon: '/motiva/tab_empezar.png',
      image: '/motiva/practica_empezar.png',
      sceneDescription: 'Tu hijo se siente abrumado al ver todo lo que debe hacer y no sabe por dónde comenzar.',
      question: '3. ¿Qué puede hacer el adulto?',
      options: [
        { 
          id: 'a', 
          text: 'A. Decirle: “¡Vamos, hazlo ya!”.', 
          isCorrect: false, 
          feedback: 'Apurarlo suele generar resistencia, frustración y bloqueos en vez de motivación.' 
        },
        { 
          id: 'b', 
          text: 'B. Proponer un primer paso pequeño, por ejemplo: “¿Te parece si empezamos solo con el dibujo?”.', 
          isCorrect: true, 
          feedback: '¡Muy bien! Dividir la actividad en un primer paso pequeño le ayuda a iniciar con más confianza y a mantener la motivación.' 
        },
        { 
          id: 'c', 
          text: 'C. Insistir hasta que comience.', 
          isCorrect: false, 
          feedback: 'La insistencia repetitiva desgasta la relación y puede aumentar el rechazo a la actividad.' 
        }
      ],
      reminder: 'Dividir la actividad en un primer paso pequeño le ayuda a iniciar con más confianza y a mantener la motivación.'
    },
    demora: {
      name: 'Se demora mucho',
      fullName: 'Se demora mucho en comenzar',
      icon: '/motiva/tab_demora.png',
      image: '/motiva/practica_demora.png',
      sceneDescription: 'Da vueltas por la casa, revisa cosas y tarda mucho tiempo en dar el primer paso para prepararse.',
      question: '3. ¿Qué puede hacer el adulto?',
      options: [
        { 
          id: 'a', 
          text: 'A. Apurarlo y decirle: “¡Vamos, que se hace tarde!”.', 
          isCorrect: false, 
          feedback: 'Apurarlo genera ansiedad y suele ralentizar aún más la respuesta del niño por bloqueo.' 
        },
        { 
          id: 'b', 
          text: 'B. Anticipar el tiempo y acordar pequeños pasos con apoyo visual (reloj, alarma o rutina).', 
          isCorrect: true, 
          feedback: '¡Excelente! Anticipar el tiempo y usar apoyos visuales le ayuda a organizarse y comenzar con más calma.' 
        },
        { 
          id: 'c', 
          text: 'C. Quitarle la actividad para que no se estrese.', 
          isCorrect: false, 
          feedback: 'Hacer las cosas por él le quita la oportunidad de desarrollar hábitos de autonomía y perseverancia.' 
        }
      ],
      reminder: 'Anticipar el tiempo y usar apoyos visuales (como un reloj, alarma o rutina) le ayuda a organizarse y comenzar con más calma.'
    },
    distrae: {
      name: 'Se distrae',
      fullName: 'Se distrae y no termina',
      icon: '/motiva/tab_distrae.png',
      image: '/motiva/practica_distrae.png',
      sceneDescription: 'Inicia la tarea pero al poco tiempo mira a otro lado, sueña despierto o se dispersa con estímulos alrededor.',
      question: '3. ¿Qué puede hacer el adulto?',
      options: [
        { 
          id: 'a', 
          text: 'A. Decirle: “Concéntrate, por favor”.', 
          isCorrect: false, 
          feedback: 'Una orden abstracta no le da herramientas concretas para enfocar su atención.' 
        },
        { 
          id: 'b', 
          text: 'B. Ayudarle a reducir distracciones y dividir la tarea en pasos, con pequeños descansos.', 
          isCorrect: true, 
          feedback: '¡Eso es! Ayudar a crear un ambiente con menos distracciones y trabajar por pasos le permite mantener la atención y completar la actividad.' 
        },
        { 
          id: 'c', 
          text: 'C. Recordarle que debe terminarla sin interrupciones.', 
          isCorrect: false, 
          feedback: 'Exigir concentración prolongada agota rápidamente la energía atencional del niño.' 
        }
      ],
      reminder: 'Ayudar a crear un ambiente con menos distracciones y trabajar por pasos le permite mantener la atención y completar la actividad.'
    }
  };

  // Synthesize audio sample for Step 3 panels
  const playSampleAudio = (panelId, phrase) => {
    setActiveAudioPanel(panelId);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      utterance.onend = () => setActiveAudioPanel(null);
      utterance.onerror = () => setActiveAudioPanel(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setActiveAudioPanel(null), 2500);
    }
  };

  // Top Header with 9-dot pagination
  const renderHeader = () => {
    const activeDotIndex = currentStep;

    return (
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-2.5 flex flex-col items-center">
        <div className="w-full flex items-center justify-between">
          <button 
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-teal-50 text-[#008980] hover:bg-teal-100 active:scale-95 flex items-center justify-center transition-all cursor-pointer shadow-xs"
            aria-label="Volver"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="flex flex-col items-center text-center">
            <span className="text-base font-black tracking-wider text-[#0F2942] uppercase">
              CRECER
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              Habilidad 3 de 9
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
                    ? 'w-5 h-2 bg-[#008980]' 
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
        {/* PASO 0: PANTALLA INICIAL · MOTIVA                                         */}
        {/* ========================================================================= */}
        {currentStep === 0 && (
          <div className="flex flex-col gap-5 animate-fadeIn">
            {/* Título Principal */}
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold text-sm shadow-xs">
                ⭐
              </span>
              <h1 className="text-3xl font-black text-[#0F2942] tracking-tight">
                Motiva
              </h1>
            </div>

            {/* Ilustración Hero */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-teal-50/40">
              <img 
                src="/motiva/illustration_intro.png" 
                alt="Madre animando a su hijo a guardar juguetes paso a paso" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* ¿Para qué sirve esta habilidad? */}
            <div className="bg-[#EBF7F5] rounded-3xl p-5 border border-[#C8EEEC] flex flex-col gap-2.5 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="text-lg">✨</span>
                <h2 className="text-base font-extrabold text-[#0F2942]">
                  ¿Para qué sirve esta habilidad?
                </h2>
              </div>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Motiva te ayuda a enseñar nuevas conductas a tu hijo mediante pequeños pasos y experiencias positivas. Aprenderás a reconocer sus avances y animarlo a seguir practicando, sin presionarlo.
              </p>
            </div>

            {/* Botón Principal */}
            <button
              onClick={() => {
                recordLearningStep('motiva', 'intro', 'revisado');
                handleNext();
              }}
              className="mt-2 w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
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
              <span className="inline-block bg-[#EBF7F5] text-[#008980] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight border border-[#C8EEEC]">
                1. Mira qué pasa
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Mira lo que pasa en esta situación.
            </p>

            {/* Tarjeta de Situación con Ilustración */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-white">
              <img 
                src="/motiva/illustration_mira.png" 
                alt="Niño abrumado frente a bloques mientras el adulto le dice que lo haga rápido y bien" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* ¿Te ha pasado? */}
            <div className="bg-[#EBF7F5] rounded-3xl p-5 border border-[#C8EEEC] flex flex-col gap-2.5 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#008980] text-white flex items-center justify-center text-xs font-black">
                  ?
                </span>
                <h3 className="text-base font-extrabold text-[#0F2942]">
                  ¿Te ha pasado?
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                A veces, cuando queremos motivar a nuestros hijos, les decimos que se apresuren o que lo hagan de una sola vez. Sin darnos cuenta, esto puede hacer que se sientan más frustrados y pierdan las ganas de intentarlo.
              </p>
            </div>

            {/* Botón Siguiente */}
            <button
              onClick={() => {
                recordLearningStep('motiva', 'mira_que_pasa', 'revisado');
                handleNext();
              }}
              className="mt-2 w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Siguiente</span>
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
              <span className="inline-block bg-[#EBF7F5] text-[#008980] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight border border-[#C8EEEC]">
                2. Elige
              </span>
            </div>

            {/* Pregunta */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              En esta situación, ¿qué puede hacer el adulto para motivar a su hijo?
            </p>

            {/* Ilustración de contexto */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-teal-50/30">
              <img 
                src="/motiva/illustration_elige.png" 
                alt="Adulto y niño frente a la torre de bloques" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* Opciones Interactivas con Thumbnails */}
            <div className="flex flex-col gap-2.5">
              {/* Opción A (Correcta) */}
              <button
                onClick={() => handleSelectStep2('a')}
                disabled={step2FeedbackVisible && step2Selection === 'a'}
                className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  step2Selection === 'a'
                    ? 'bg-[#EBF7F5] border-[#008980] ring-2 ring-[#008980]/20 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step2Selection === 'a' 
                    ? 'bg-[#008980] text-white' 
                    : 'border-2 border-slate-300'
                }`}>
                  {step2Selection === 'a' && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </div>

                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 bg-slate-50">
                  <img 
                    src="/motiva/thumb_opt_a.png" 
                    alt="Proponer primer paso" 
                    className="w-full h-full object-cover" 
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-xs sm:text-sm font-semibold text-[#0F2942] leading-snug">
                    <strong className="text-[#008980]">A.</strong> Proponerle un primer paso pequeño, por ejemplo: “¿Quieres empezar con dos bloques?”.
                  </span>
                </div>
              </button>

              {/* Opción B */}
              <button
                onClick={() => handleSelectStep2('b')}
                disabled={step2FeedbackVisible && step2Selection === 'b'}
                className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  step2Selection === 'b'
                    ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step2Selection === 'b' 
                    ? 'bg-rose-500 text-white' 
                    : 'border-2 border-slate-300'
                }`}>
                  {step2Selection === 'b' && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </div>

                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 bg-slate-50">
                  <img 
                    src="/motiva/thumb_opt_b.png" 
                    alt="Apurar" 
                    className="w-full h-full object-cover" 
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-xs sm:text-sm font-semibold text-[#0F2942] leading-snug">
                    <strong className="text-slate-600">B.</strong> Decirle: “Vamos, hazlo rápido y bien”.
                  </span>
                </div>
              </button>

              {/* Opción C */}
              <button
                onClick={() => handleSelectStep2('c')}
                disabled={step2FeedbackVisible && step2Selection === 'c'}
                className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  step2Selection === 'c'
                    ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step2Selection === 'c' 
                    ? 'bg-rose-500 text-white' 
                    : 'border-2 border-slate-300'
                }`}>
                  {step2Selection === 'c' && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </div>

                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 bg-slate-50">
                  <img 
                    src="/motiva/thumb_opt_c.png" 
                    alt="Hacer la torre por él" 
                    className="w-full h-full object-cover" 
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-xs sm:text-sm font-semibold text-[#0F2942] leading-snug">
                    <strong className="text-slate-600">C.</strong> Hacer la torre por él para que no se frustre.
                  </span>
                </div>
              </button>
            </div>

            {/* Contenedor de Retroalimentación Inmediata */}
            {step2FeedbackVisible && (
              <div className={`rounded-3xl p-4.5 border flex flex-col gap-2.5 animate-fadeIn ${
                step2Selection === 'a'
                  ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/90 border-rose-200 text-rose-950'
              }`}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">
                    {step2Selection === 'a' ? '🎉' : '💡'}
                  </span>
                  <h4 className="text-base font-extrabold">
                    {step2Selection === 'a' 
                      ? '¡Muy bien!' 
                      : step2Selection === 'b' 
                      ? 'Esta opción suele generar presión' 
                      : 'Esta opción no es la mejor'}
                  </h4>
                </div>

                <p className="text-xs sm:text-sm font-medium leading-relaxed">
                  {step2Selection === 'a' && 'Proponer un primer paso pequeño le ayuda a iniciar, le da confianza y aumenta sus ganas de seguir intentando.'}
                  {step2Selection === 'b' && 'Decirle que lo haga rápido y bien suele generar presión, aumentar la frustración y disminuir sus ganas de intentarlo.'}
                  {step2Selection === 'c' && 'Hacer la tarea por él le quita la oportunidad de practicar, aprender y sentirse capaz.'}
                </p>

                {step2Selection === 'a' ? (
                  <button
                    onClick={handleNext}
                    className="mt-2 w-full bg-[#008980] hover:bg-[#00746c] text-white font-extrabold text-sm py-3 px-5 rounded-full flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </button>
                ) : (
                  <button
                    onClick={handleRetryStep2}
                    className="mt-2 w-full bg-white hover:bg-slate-50 text-slate-800 font-extrabold text-sm py-3 px-5 rounded-full border border-slate-200 flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-slate-600" />
                    <span>Intentar otra vez</span>
                  </button>
                )}
              </div>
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
              <span className="inline-block bg-[#EBF7F5] text-[#008980] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight border border-[#C8EEEC]">
                3. Mira cómo se hace
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Así puedes motivar a tu hijo a empezar, practicar y seguir intentándolo.
            </p>

            {/* 3 Paneles Demostrativos con Audio y Número */}
            <div className="flex flex-col gap-3.5">
              {/* Panel 1: Propón un primer paso pequeño */}
              <div className="bg-[#EBF7F5] rounded-3xl p-4 border border-[#C8EEEC] flex items-center gap-3.5 shadow-xs">
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-white border border-[#B2EBF2] shadow-2xs">
                  <img 
                    src="/motiva/demo_panel_1.png" 
                    alt="Propón un primer paso pequeño" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#008980] text-white text-xs font-black flex items-center justify-center flex-shrink-0">
                      1
                    </span>
                    <h3 className="text-sm font-black text-[#0F2942]">
                      Propón un primer paso pequeño
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1">
                    Divide la tarea en partes sencillas y alcanzables.
                  </p>
                  <button
                    onClick={() => playSampleAudio(1, '¿Quieres empezar poniendo solo dos bloques juntos?')}
                    className="mt-2 self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#008980] text-[11px] font-bold border border-[#B2EBF2] hover:bg-teal-50 active:scale-95 transition-all cursor-pointer"
                  >
                    <Volume2 className={`w-3.5 h-3.5 ${activeAudioPanel === 1 ? 'animate-pulse text-[#008980]' : ''}`} />
                    <span>{activeAudioPanel === 1 ? 'Escuchando ejemplo...' : 'Escuchar ejemplo'}</span>
                  </button>
                </div>
              </div>

              {/* Panel 2: Acompáñalo sin presionarlo */}
              <div className="bg-[#FFF8E7] rounded-3xl p-4 border border-[#FFE082] flex items-center gap-3.5 shadow-xs">
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-white border border-[#FFE082] shadow-2xs">
                  <img 
                    src="/motiva/demo_panel_2.png" 
                    alt="Acompáñalo sin presionarlo" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-black flex items-center justify-center flex-shrink-0">
                      2
                    </span>
                    <h3 className="text-sm font-black text-[#0F2942]">
                      Acompáñalo sin presionarlo
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1">
                    Ofrece la ayuda que necesita, con calma y tiempo.
                  </p>
                  <button
                    onClick={() => playSampleAudio(2, 'Estoy aquí a tu lado. Tómate el tiempo que necesites para colocarlo.')}
                    className="mt-2 self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-amber-700 text-[11px] font-bold border border-amber-200 hover:bg-amber-50 active:scale-95 transition-all cursor-pointer"
                  >
                    <Volume2 className={`w-3.5 h-3.5 ${activeAudioPanel === 2 ? 'animate-pulse text-amber-600' : ''}`} />
                    <span>{activeAudioPanel === 2 ? 'Escuchando ejemplo...' : 'Escuchar ejemplo'}</span>
                  </button>
                </div>
              </div>

              {/* Panel 3: Reconoce su esfuerzo */}
              <div className="bg-[#EBF3FB] rounded-3xl p-4 border border-[#BBDEFB] flex items-center gap-3.5 shadow-xs">
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-white border border-[#BBDEFB] shadow-2xs">
                  <img 
                    src="/motiva/demo_panel_3.png" 
                    alt="Reconoce su esfuerzo" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center flex-shrink-0">
                      3
                    </span>
                    <h3 className="text-sm font-black text-[#0F2942]">
                      Reconoce su esfuerzo
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1">
                    Valora sus intentos y avances, por pequeños que sean.
                  </p>
                  <button
                    onClick={() => playSampleAudio(3, '¡Excelente intento! Ya colocaste los dos primeros bloques tú solo.')}
                    className="mt-2 self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-blue-700 text-[11px] font-bold border border-blue-200 hover:bg-blue-50 active:scale-95 transition-all cursor-pointer"
                  >
                    <Volume2 className={`w-3.5 h-3.5 ${activeAudioPanel === 3 ? 'animate-pulse text-blue-600' : ''}`} />
                    <span>{activeAudioPanel === 3 ? 'Escuchando ejemplo...' : 'Escuchar ejemplo'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mensaje del Coach */}
            <div className="bg-teal-50/80 rounded-2xl p-4 border border-[#C8EEEC] flex gap-3 items-start">
              <span className="text-xl">💡</span>
              <p className="text-xs font-semibold text-[#008980] leading-relaxed">
                Acompañar con calma, dividir en pasos pequeños y valorar cada intento fortalece la confianza de tu hijo y sus ganas de cooperar.
              </p>
            </div>

            {/* Botón Continuar */}
            <button
              onClick={() => {
                recordLearningStep('motiva', 'mira_como_se_hace', 'revisado');
                handleNext();
              }}
              className="mt-1 w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Continuar</span>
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
              <span className="inline-block bg-[#EBF7F5] text-[#008980] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight border border-[#C8EEEC]">
                4. Practica
              </span>
            </div>

            {/* Subtítulo 1. Elige una situación */}
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-extrabold text-[#0F2942]">
                1. Elige una situación cotidiana.
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Selecciona la que más se parezca a lo que pasa en tu casa.
              </p>
            </div>

            {/* Pestañas de Selección de Situación */}
            <div className="grid grid-cols-3 gap-2">
              {Object.keys(activitiesData).map((key) => {
                const act = activitiesData[key];
                const isSelected = activeActivity === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveActivity(key)}
                    className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-[#EBF7F5] border-[#008980] shadow-xs' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center bg-teal-50 border border-teal-100">
                      <img 
                        src={act.icon} 
                        alt={act.name} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <span className={`text-[11px] font-bold leading-tight ${
                      isSelected ? 'text-[#008980]' : 'text-slate-600'
                    }`}>
                      {act.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 2. Observa la situación */}
            <div className="flex flex-col gap-1 mt-1">
              <h3 className="text-sm font-extrabold text-[#0F2942]">
                2. Observa la situación.
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Mira qué está pasando.
              </p>
            </div>

            {/* Tarjeta de la escena activa */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-white">
              <img 
                src={activitiesData[activeActivity].image} 
                alt={activitiesData[activeActivity].name} 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* 3. ¿Qué puede hacer el adulto? */}
            <div className="flex flex-col gap-2 mt-1">
              <h3 className="text-sm font-extrabold text-[#0F2942]">
                {activitiesData[activeActivity].question}
              </h3>

              <div className="flex flex-col gap-2">
                {activitiesData[activeActivity].options.map((opt) => {
                  const currentSelection = step4Selections[activeActivity];
                  const isSelected = currentSelection === opt.id;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectStep4(opt.id)}
                      className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                        isSelected
                          ? opt.isCorrect 
                            ? 'bg-[#EBF7F5] border-[#008980] shadow-xs' 
                            : 'bg-rose-50 border-rose-300 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        isSelected 
                          ? opt.isCorrect ? 'bg-[#008980] text-white' : 'bg-rose-500 text-white'
                          : 'border border-slate-300'
                      }`}>
                        {isSelected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback de la opción seleccionada */}
            {step4FeedbackVisible[activeActivity] && (
              <div className={`rounded-3xl p-4 border flex flex-col gap-2 animate-fadeIn ${
                activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect
                  ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/90 border-rose-200 text-rose-950'
              }`}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect ? '🎉' : '💡'}
                  </span>
                  <h4 className="text-sm font-extrabold">
                    {activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect ? '¡Muy bien!' : 'Probemos otra opción'}
                  </h4>
                </div>
                <p className="text-xs font-medium leading-relaxed">
                  {activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.feedback}
                </p>
                {!activitiesData[activeActivity].options.find(o => o.id === step4Selections[activeActivity])?.isCorrect && (
                  <button
                    onClick={handleRetryStep4}
                    className="mt-1 self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-slate-700 text-xs font-bold border border-slate-200 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Intentar otra opción</span>
                  </button>
                )}
              </div>
            )}

            {/* Recuerda Box */}
            <div className="bg-[#EBF7F5] rounded-2xl p-4 border border-[#C8EEEC] flex gap-3 items-start">
              <span className="text-lg">⭐</span>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-black text-[#008980] uppercase tracking-wider">
                  Recuerda
                </span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  {activitiesData[activeActivity].reminder}
                </p>
              </div>
            </div>

            {/* Botón Continuar */}
            <button
              onClick={handleNext}
              className="mt-1 w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 5: 5. PUEDES DECIR O HACER                                           */}
        {/* ========================================================================= */}
        {currentStep === 5 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#008980] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight border border-[#C8EEEC]">
                5. Puedes decir o hacer
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Aquí tienes ideas de frases y acciones que puedes usar en casa según la situación:
            </p>

            {/* 2 Columnas: Puedes decir / Puedes hacer (Fiel a la pantalla 5 de la spec) */}
            <div className="grid grid-cols-2 gap-3">
              {/* Columna Izquierda: Puedes decir */}
              <div className="bg-[#EBF7F5] rounded-3xl p-3.5 border border-[#C8EEEC] flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#008980] text-white flex items-center justify-center text-xs font-black">
                    💬
                  </span>
                  <span className="text-xs font-extrabold text-[#008980]">
                    Puedes decir
                  </span>
                </div>

                <div className="bg-white rounded-2xl p-2.5 border border-[#B2EBF2] shadow-2xs">
                  <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                    “Vamos a hacerlo juntos, paso a paso”.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-2.5 border border-[#B2EBF2] shadow-2xs">
                  <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                    “Puedes intentarlo ahora, yo te acompaño”.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-2.5 border border-[#B2EBF2] shadow-2xs">
                  <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                    “Si te cuesta, podemos hacer la primera parte y luego descansar”.
                  </p>
                </div>
              </div>

              {/* Columna Derecha: Puedes hacer */}
              <div className="bg-[#FFF8E7] rounded-3xl p-3.5 border border-[#FFE082] flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-black">
                    ⚙️
                  </span>
                  <span className="text-xs font-extrabold text-amber-800">
                    Puedes hacer
                  </span>
                </div>

                <div className="bg-white rounded-2xl p-2.5 border border-amber-200 shadow-2xs flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-[#008980] flex-shrink-0" />
                  <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                    Dividir la tarea en pasos pequeños.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-2.5 border border-amber-200 shadow-2xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                    Usar un reloj o recordatorio.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-2.5 border border-amber-200 shadow-2xs flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                    Ofrecerle un ambiente con menos distracciones.
                  </p>
                </div>
              </div>
            </div>

            {/* Banner Ilustrado Inferior */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-white">
              <img 
                src="/motiva/illustration_puedes_banner.png" 
                alt="Madre e hijo sonriendo con pulgar arriba" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* Reminder */}
            <div className="bg-[#EBF7F5] rounded-2xl p-4 border border-[#C8EEEC] flex gap-3 items-start">
              <span className="text-xl">✨</span>
              <p className="text-xs font-semibold text-[#008980] leading-relaxed">
                Ofrecer apoyos concretos y reforzar cada avance mantiene encendida la motivación de tu hijo.
              </p>
            </div>

            {/* Botón Continuar */}
            <button
              onClick={() => {
                recordLearningStep('motiva', 'puedes_decir_hacer', 'revisado');
                handleNext();
              }}
              className="mt-1 w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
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
              <span className="inline-block bg-rose-50 text-rose-900 font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight border border-rose-100">
                6. Evita
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Estas son algunas acciones que es mejor evitar porque pueden aumentar la frustración o dificultar la actividad:
            </p>

            {/* Grid 2x2 de conductas a evitar con ilustraciones */}
            <div className="grid grid-cols-2 gap-3">
              {/* Tarjeta 1: Dar muchas instrucciones */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col">
                <div className="w-full h-28 rounded-2xl overflow-hidden mb-2 bg-rose-50/50 flex items-center justify-center">
                  <img 
                    src="/motiva/card_muchas_instrucciones.png" 
                    alt="Dar muchas instrucciones" 
                    className="w-full h-full object-contain" 
                  />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  <span className="text-xs font-black text-rose-900 leading-snug">
                    Dar muchas instrucciones
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 leading-tight">
                  Pedir varias cosas a la vez confunde al niño y lo paraliza.
                </span>
              </div>

              {/* Tarjeta 2: Presionar o apurar */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col">
                <div className="w-full h-28 rounded-2xl overflow-hidden mb-2 bg-rose-50/50 flex items-center justify-center">
                  <img 
                    src="/motiva/card_presionar_apurar.png" 
                    alt="Presionar o apurar" 
                    className="w-full h-full object-contain" 
                  />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  <span className="text-xs font-black text-rose-900 leading-snug">
                    Presionar o apurar
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 leading-tight">
                  Decir “¡hazlo rápido ya!” eleva la ansiedad y bloquea la iniciativa.
                </span>
              </div>

              {/* Tarjeta 3: Hacerlo por él */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col">
                <div className="w-full h-28 rounded-2xl overflow-hidden mb-2 bg-rose-50/50 flex items-center justify-center">
                  <img 
                    src="/motiva/card_hacerlo_por_el.png" 
                    alt="Hacerlo por él" 
                    className="w-full h-full object-contain" 
                  />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  <span className="text-xs font-black text-rose-900 leading-snug">
                    Hacerlo por él
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 leading-tight">
                  Resolverle la tarea anula su sensación de autoeficacia y aprendizaje.
                </span>
              </div>

              {/* Tarjeta 4: Usar críticas */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col">
                <div className="w-full h-28 rounded-2xl overflow-hidden mb-2 bg-rose-50/50 flex items-center justify-center">
                  <img 
                    src="/motiva/card_criticas.png" 
                    alt="Usar críticas" 
                    className="w-full h-full object-contain" 
                  />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  <span className="text-xs font-black text-rose-900 leading-snug">
                    Usar críticas
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 leading-tight">
                  Reprochar errores o distracciones apaga las ganas de intentarlo.
                </span>
              </div>
            </div>

            {/* Reminder Box */}
            <div className="bg-rose-50 rounded-2xl p-4 border border-rose-100 flex gap-3 items-start">
              <span className="text-xl">⚠️</span>
              <p className="text-xs font-semibold text-rose-900 leading-relaxed">
                Evitar la presión, la crítica y la sobrecarga le ayuda a mantener la motivación y a intentarlo nuevamente.
              </p>
            </div>

            {/* Botón Continuar */}
            <button
              onClick={() => {
                recordLearningStep('motiva', 'evita', 'revisado');
                handleNext();
              }}
              className="mt-1 w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 7: 7. PRUÉBALO HOY                                                   */}
        {/* ========================================================================= */}
        {currentStep === 7 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            {/* Pill Badge */}
            <div className="self-start">
              <span className="inline-block bg-[#EBF7F5] text-[#008980] font-extrabold text-2xl px-5 py-2 rounded-full tracking-tight border border-[#C8EEEC]">
                7. Pruébalo hoy
              </span>
            </div>

            {/* Subtítulo */}
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              Te proponemos una actividad sencilla para que practiques esta habilidad en casa:
            </p>

            {/* Tarjeta de Misión Principal */}
            <div className="bg-gradient-to-br from-[#008980] to-[#01927B] rounded-3xl p-5 text-white flex flex-col gap-3 shadow-md">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-200" />
                <span className="text-xs font-black uppercase tracking-wider text-teal-100">
                  Tu misión de hoy
                </span>
              </div>

              <h3 className="text-xl font-black text-white leading-tight">
                Motiva con un paso pequeño
              </h3>

              <p className="text-xs sm:text-sm text-teal-50 font-medium leading-relaxed">
                Elige una actividad sencilla. Propón un primer paso, acompáñalo sin resolverla por él y reconoce su esfuerzo.
              </p>

              {/* Imagen de la misión (lavando platos juntos con esponja) */}
              <div className="w-full rounded-2xl overflow-hidden mt-1 border border-white/20 shadow-xs">
                <img 
                  src="/motiva/illustration_mision.png" 
                  alt="Madre e hijo lavando platos con alegría" 
                  className="w-full h-auto object-cover" 
                />
              </div>
            </div>

            {/* Selector de Duración */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#008980]" />
                <span className="text-xs font-black text-[#0F2942]">
                  Puedes elegir el tiempo que te funcione
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-1">
                <button
                  onClick={() => setSelectedDuration('2min')}
                  className={`p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                    selectedDuration === '2min'
                      ? 'bg-[#EBF7F5] border-[#008980] shadow-xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#0F2942]">2 minutos</span>
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      selectedDuration === '2min' ? 'bg-[#008980] text-white' : 'border border-slate-300'
                    }`}>
                      {selectedDuration === '2min' && <Check className="w-3 h-3" strokeWidth={3} />}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">Versión breve</span>
                </button>

                <button
                  onClick={() => setSelectedDuration('5min')}
                  className={`p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                    selectedDuration === '5min'
                      ? 'bg-[#EBF7F5] border-[#008980] shadow-xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#0F2942]">5 minutos</span>
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      selectedDuration === '5min' ? 'bg-[#008980] text-white' : 'border border-slate-300'
                    }`}>
                      {selectedDuration === '5min' && <Check className="w-3 h-3" strokeWidth={3} />}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">Tiempo completo</span>
                </button>
              </div>
            </div>

            {/* Selector de Momento del Día */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#008980]" />
                <span className="text-xs font-black text-[#0F2942]">
                  ¿Cuándo podrías hacerlo?
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-1">
                {[
                  { id: 'manana', label: 'Mañana', icon: Sun },
                  { id: 'tarde', label: 'Tarde', icon: Sunset },
                  { id: 'noche', label: 'Noche', icon: Moon },
                  { id: 'despues', label: 'Elegir después', icon: Calendar }
                ].map((item) => {
                  const IconComponent = item.icon;
                  const isSelected = selectedMoment === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedMoment(item.id)}
                      className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#EBF7F5] border-[#008980] shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <IconComponent className={`w-4 h-4 ${isSelected ? 'text-[#008980]' : 'text-slate-400'}`} />
                        <span className="text-xs font-bold text-[#0F2942]">{item.label}</span>
                      </div>
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                        isSelected ? 'bg-[#008980] text-white' : 'border border-slate-300'
                      }`}>
                        {isSelected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reminder */}
            <div className="bg-[#EBF7F5] rounded-2xl p-4 border border-[#C8EEEC] flex gap-3 items-start">
              <span className="text-xl">⭐</span>
              <p className="text-xs font-semibold text-[#008980] leading-relaxed">
                Durante esta práctica, ofrece un paso pequeño, acompaña sin hacerlo por él y reconoce sus avances.
              </p>
            </div>

            {/* Botón Añadir a Mi plan */}
            <button
              onClick={handleSaveMission}
              className="mt-1 w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
              <span>Añadir a Mi plan</span>
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 8: ¡LISTO! (CONFIRMACIÓN)                                            */}
        {/* ========================================================================= */}
        {currentStep === 8 && (
          <div className="flex flex-col gap-5 animate-fadeIn">
            {/* Cabecera de Confirmación */}
            <div className="text-center flex flex-col items-center gap-1.5 mt-2">
              <span className="text-3xl font-black text-[#0F2942] tracking-tight">
                ¡Listo!
              </span>
              <p className="text-base font-extrabold text-[#008980]">
                Tu práctica quedó guardada.
              </p>
              <p className="text-xs text-slate-500 font-medium max-w-xs mt-0.5">
                Cuando la realices, vuelve a Mi plan y cuéntanos cómo te fue.
              </p>
            </div>

            {/* Ilustración de Celebración (Chocar las manos) */}
            <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-white">
              <img 
                src="/motiva/illustration_listo.png" 
                alt="Celebración madre e hijo" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            {/* Resumen de la práctica guardada */}
            <div className="bg-[#F8FAFC] rounded-3xl p-4 border border-slate-200/80 flex flex-col gap-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Tu práctica pendiente
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                  <Clock className="w-3 h-3 text-amber-600" />
                  <span>Pendiente</span>
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#EBF7F5] border border-[#B2EBF2] flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-[#008980]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-extrabold text-[#0F2942]">
                    Motiva con un paso pequeño
                  </span>
                  <span className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
                    Propón un primer paso, acompáñalo y reconoce su esfuerzo.
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Duración: {selectedDuration === '2min' ? '2 minutos' : '5 minutos'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    {selectedMoment === 'manana' ? 'Mañana' 
                    : selectedMoment === 'tarde' ? 'Tarde' 
                    : selectedMoment === 'noche' ? 'Noche' 
                    : 'Elegir después'}
                  </span>
                </div>
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex flex-col gap-2.5 mt-2">
              <button
                onClick={onGoToPlan}
                className="w-full bg-[#008980] hover:bg-[#00746c] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Ir a Mi plan</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </button>

              <button
                onClick={onComplete}
                className="w-full bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-sm py-3.5 px-6 rounded-full border border-slate-200 flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <span>Seguir aprendiendo</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
