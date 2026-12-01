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
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

// Total de pasos del recorrido (0 a 8)
const TOTAL_DOTS = 9;

export default function DaEjemploSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('pedir_objeto'); // 'pedir_objeto' | 'esperar_turno' | 'corregir_error' | 'lavarse_manos'
  const [step4Selections, setStep4Selections] = useState({});
  const [step4FeedbackVisible, setStep4FeedbackVisible] = useState({});
  const [step4Completed, setStep4Completed] = useState({});

  // --- Step 7 (Pruébalo hoy) state (sin preselección obligatoria) ---
  const [selectedDuration, setSelectedDuration] = useState(null); // null | '2min' | '5min'
  const [selectedMoment, setSelectedMoment] = useState(null); // null | 'manana' | 'tarde' | 'noche' | 'despues'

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
    recordQuizAttempt('da_ejemplo', 'elige_guardar_bloques', step2Selection, step2Selection === 'b');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2FeedbackVisible(false);
  };

  // Step 4 selection handlers (neutral hasta pulsar "Ver mi respuesta")
  const handleSelectStep4 = (activityId, optionId) => {
    setStep4Selections(prev => ({ ...prev, [activityId]: optionId }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activityId]: false }));
  };

  const handleVerifyStep4 = (activityId) => {
    const chosen = step4Selections[activityId];
    if (!chosen) return;
    const isCorrect = Boolean(practiceActivities[activityId]?.options?.find(o => o.id === chosen)?.isCorrect);
    setStep4FeedbackVisible(prev => ({ ...prev, [activityId]: true }));
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activityId]: true }));
    }
    recordQuizAttempt('da_ejemplo', `practica_${activityId}`, chosen, isCorrect);
  };

  const handleRetryStep4 = (activityId) => {
    setStep4Selections(prev => ({ ...prev, [activityId]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activityId]: false }));
  };

  // Step 7 save mission (idempotente con id/habitKey/skillTitle y status 'Pendiente')
  const handleSaveMission = () => {
    if (!selectedDuration || !selectedMoment) return;
    const habitData = {
      id: 'da_ejemplo_muestra_como_se_hace',
      habitKey: 'da_ejemplo_muestra_como_se_hace',
      skillId: 'da_ejemplo',
      skillTitle: 'Da ejemplo',
      title: 'Tu misión: muestra cómo se hace',
      description: 'Elige una situación cotidiana en la que quieras enseñar una conducta a tu hijo. Muéstrale un paso sencillo, invítalo a intentarlo y reconoce lo que haga. Puedes aprovechar lo que ya aprendiste: conectar y jugar, elogiar, hablar claro y anticipar. No tienes que usar todas las habilidades; aplica las que resulten útiles en ese momento.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' : selectedMoment === 'tarde' ? 'Tarde' : selectedMoment === 'noche' ? 'Noche' : 'Elegir después',
      category: 'communication',
      status: 'Pendiente',
      icon: '/conecta/sprout_logo.png',
      createdAt: new Date().toISOString()
    };
    savePlanHabit(habitData);
    recordLearningStep('da_ejemplo', 'mision_creada', 'revisado');
    setCurrentStep(8);
  };

  // 4 situations for Step 4
  const practiceActivities = {
    pedir_objeto: {
      name: 'Pedir sin arrebatar',
      icon: '/da_ejemplo/tab_prisa.png',
      image: '/da_ejemplo/practica_prisa.png',
      sceneDescription: 'Tu hijo de cuatro años quiere un lápiz que tienes en la mano y tira de él. Deseas mostrar cómo pedirlo.',
      question: '¿Qué demostración le ayudaría a aprender a pedirlo?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Decirle que está siendo maleducado y pedir que se disculpe.',
          isCorrect: false,
          feedback: 'La corrección sola no demuestra qué conducta puede utilizar. Muéstrale una petición breve y alcanzable.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Ofrecerle otro lápiz para que lo sostenga y, cuando lo tenga, mostrar cómo pedirlo: «¿Me prestas ese lápiz, por favor?». Si el niño decide prestarlo, agradecer; después invitarlo a pedir el lápiz que tienes, aceptando palabras o gestos comprensibles sin exigir una fórmula exacta.',
          isCorrect: true,
          feedback: '¡Bien! El niño tiene el segundo lápiz cuando el adulto muestra cómo pedirlo. Después se le ofrece la oportunidad de solicitar el que desea. Reconoce el intento de pedirlo, aunque use otras palabras o gestos.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Entregarle el lápiz inmediatamente para que deje de tirar.',
          isCorrect: false,
          feedback: 'Entregar el objeto puede resolver el momento, pero no modela la petición que quieres enseñar.'
        }
      ]
    },
    esperar_turno: {
      name: 'Esperar turno breve',
      icon: '/da_ejemplo/tab_pantallas.png',
      image: '/da_ejemplo/practica_pantallas.png',
      sceneDescription: 'Durante un juego sencillo, tu hija de cinco años quiere lanzar siempre primero. Quieres mostrar cómo esperar un turno corto.',
      question: '¿Qué harías para modelar la espera?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Decir: «Ahora es tu turno. Mira cómo espero mientras terminas»; mostrar manos quietas durante unos segundos y luego invitar a hacer lo mismo.',
          isCorrect: true,
          feedback: '¡Correcto! El adulto espera mientras juega la niña y hace visible una acción de espera breve. Después puede invitarla a intentarlo durante su propio turno y reconocer el esfuerzo.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Decirle: «Aprende a tener paciencia; los niños grandes esperan».',
          isCorrect: false,
          feedback: 'La palabra «paciencia» es poco concreta. Muestra qué hacer durante una espera breve.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Quitarle el juego hasta que acepte esperar sin protestar.',
          isCorrect: false,
          feedback: 'Retirar el juego no sustituye mostrar una conducta de espera que pueda practicar.'
        }
      ]
    },
    corregir_error: {
      name: 'Manejar un error',
      icon: '/da_ejemplo/tab_derrame.png',
      image: '/da_ejemplo/practica_derrame.png',
      sceneDescription: 'Armando una figura, al adulto se le cae una pieza y siente frustración. El niño observa lo que hace.',
      question: '¿Qué respuesta permite modelar cómo manejar un pequeño error?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Ocultar el error y continuar como si nada hubiera ocurrido.',
          isCorrect: false,
          feedback: 'Es comprensible querer continuar, pero perderías la oportunidad de mostrar una respuesta tranquila y visible.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Decir: «No puedo hacer nada bien», tirar la pieza y empezar de nuevo.',
          isCorrect: false,
          feedback: 'Esa respuesta muestra frustración, pero no la alternativa que deseas enseñar. Puedes modelar una pausa y otro intento.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Decir: «Se cayó; voy a intentarlo otra vez», recoger la pieza con calma y continuar.',
          isCorrect: true,
          feedback: '¡Muy bien! Mostraste una manera observable de responder a un error sin exigir que el niño copie exactamente tu reacción.'
        }
      ]
    },
    lavarse_manos: {
      name: 'Lavarse las manos',
      icon: '/da_ejemplo/tab_disculpa.png',
      image: '/da_ejemplo/practica_disculpa.png',
      sceneDescription: 'Un niño de tres años se acerca al lavabo, pero no sabe cómo empezar. El adulto quiere enseñarle el primer paso.',
      question: '¿Qué ejemplo conviene ofrecer?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Explicar de una vez todos los pasos con varios detalles y exigir que los recuerde.',
          isCorrect: false,
          feedback: 'Para comenzar, una demostración larga puede ser difícil de seguir. Muestra un paso breve y claro.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Abrir el agua, mojarse las manos diciendo «Mira, primero las mojo» e invitar al niño a intentarlo con supervisión.',
          isCorrect: true,
          feedback: '¡Bien! Mostraste el primer paso de manera visible y diste una oportunidad segura para probarlo.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Lavarle las manos completamente sin darle ocasión de participar.',
          isCorrect: false,
          feedback: 'En algunos momentos necesitará ayuda, pero si puede participar de forma segura conviene mostrar un paso y permitir que lo intente.'
        }
      ]
    }
  };

  const activityKeys = ['pedir_objeto', 'esperar_turno', 'corregir_error', 'lavarse_manos'];
  const allActivitiesCorrect = activityKeys.every(k => Boolean(step4Completed[k]));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto w-full relative pb-10 animate-fadeIn">
      {/* Header unificado Crecer */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button 
          onClick={handlePrev}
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
            Habilidad 5 de 10 · Da ejemplo
          </span>
        </div>

        <div className="w-10 h-10 flex items-center justify-center">
          <img src="/conecta/sprout_logo.png" alt="Crecer" className="w-7 h-7 object-contain" />
        </div>
      </header>

      {/* Progress Dots */}
      <div className="px-6 pt-3 pb-1 flex justify-center items-center gap-1.5">
        {Array.from({ length: TOTAL_DOTS }).map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentStep 
                ? 'w-6 bg-[#00A896]' 
                : idx < currentStep 
                ? 'w-2 bg-[#00A896]/50' 
                : 'w-2 bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* Contenido principal por pasos */}
      <div className="p-4 flex-1 flex flex-col">
        {/* ========================================================================= */}
        {/* PASO 0: INTRODUCCIÓN */}
        {/* ========================================================================= */}
        {currentStep === 0 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col items-center text-center">
              <span className="text-xs font-bold text-[#00A896] uppercase tracking-wider bg-[#EBF7F5] px-3 py-1 rounded-full mb-3">
                Habilidad 5 de 10 · Da ejemplo
              </span>
              <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-2">
                Da ejemplo
              </h1>
              <p className="text-sm font-semibold text-[#00A896] mb-4">
                Tu hijo también aprende mirando lo que haces.
              </p>

              <div className="w-full max-w-[280px] aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow-inner">
                <img 
                  src="/da_ejemplo/illustration_intro.png" 
                  alt="Da ejemplo" 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-left bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-2">
                <h3 className="text-xs font-extrabold text-[#0F2942] mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-[#00A896]" />
                  ¿Por qué es importante?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tu hijo también aprende mirando lo que haces. Cuando quieras enseñarle una conducta, muéstrale un paso sencillo, invítalo a probarlo y reconoce su intento. No necesita hacerlo perfecto para comenzar a aprender.
                </p>
              </div>

              <div className="w-full text-left bg-[#EBF7F5] rounded-2xl p-4 border border-teal-100 mt-2">
                <h3 className="text-xs font-extrabold text-[#00A896] mb-2 uppercase tracking-wider">
                  ¿Qué aprenderás?
                </h3>
                <ul className="text-xs text-slate-700 space-y-1.5 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-[#00A896] font-bold">•</span>
                    <span>Mostrar una acción concreta y visible en un paso sencillo.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#00A896] font-bold">•</span>
                    <span>Invitar a intentar sin forzar ni exigir perfección.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#00A896] font-bold">•</span>
                    <span>Reconocer el intento o esfuerzo de tu hijo de forma inmediata.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#00A896] font-bold">•</span>
                    <span>Ajustar la demostración o simplificarla cuando sea necesario.</span>
                  </li>
                </ul>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3.5 px-4 bg-[#00A896] hover:bg-[#008980] text-white font-extrabold rounded-2xl transition-all shadow-md shadow-teal-700/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Comenzar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 1: MIRA QUÉ PASA */}
        {/* ========================================================================= */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col">
              <span className="text-xs font-bold text-[#00A896] uppercase tracking-wider bg-[#EBF7F5] px-3 py-1 rounded-full self-start mb-2">
                1. Mira qué pasa
              </span>
              <h2 className="text-xl font-black text-[#0F2942] tracking-tight mb-3">
                Cuando solo repetimos la orden
              </h2>

              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow-inner">
                <img 
                  src="/da_ejemplo/illustration_mira.png" 
                  alt="Mira qué pasa" 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 mb-3">
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  Es hora de guardar los juguetes. Una niña mira los bloques en el piso y no empieza.
                </p>
                <div className="mt-2.5 space-y-1.5 border-t border-slate-200/60 pt-2.5">
                  <p className="text-xs text-slate-800">
                    <span className="font-extrabold text-[#0F2942]">Adulto:</span> «Guarda los bloques. Ya te lo dije».
                  </p>
                  <p className="text-xs text-slate-600">
                    <span className="font-extrabold text-slate-700">Niña:</span> Se queda mirando.
                  </p>
                  <p className="text-xs text-slate-800">
                    <span className="font-extrabold text-[#0F2942]">Adulto:</span> «¡Siempre tengo que repetírtelo!».
                  </p>
                </div>
              </div>

              <div className="bg-[#EBF7F5] border border-teal-100 rounded-2xl p-4">
                <h4 className="text-xs font-extrabold text-[#00A896] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-[#00A896]" />
                  ¿Te ha pasado?
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  El adulto indicó qué debía hacer, pero no mostró cómo empezar. Una demostración breve puede convertir la instrucción en una acción más fácil de comprender.
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3.5 px-4 bg-[#00A896] hover:bg-[#008980] text-white font-extrabold rounded-2xl transition-all shadow-md shadow-teal-700/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 2: ELIGE */}
        {/* ========================================================================= */}
        {currentStep === 2 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col">
              <span className="text-xs font-bold text-[#00A896] uppercase tracking-wider bg-[#EBF7F5] px-3 py-1 rounded-full self-start mb-2">
                2. Elige
              </span>
              <h2 className="text-lg font-black text-[#0F2942] tracking-tight mb-2">
                ¿Qué podría hacer el cuidador para mostrarle cómo guardar los bloques?
              </h2>

              <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow-inner">
                <img 
                  src="/da_ejemplo/illustration_elige.png" 
                  alt="Elige" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Opciones A, B, C */}
              <div className="space-y-2.5">
                {[
                  {
                    id: 'a',
                    label: 'A',
                    text: 'Repetir «guarda los bloques» hasta que comience.',
                    isCorrect: false
                  },
                  {
                    id: 'b',
                    label: 'B',
                    text: 'Poner un bloque en la caja y decir: «Mira cómo guardo este. Ahora prueba con uno».',
                    isCorrect: true
                  },
                  {
                    id: 'c',
                    label: 'C',
                    text: 'Recoger todos los bloques mientras la niña observa, para terminar rápido.',
                    isCorrect: false
                  }
                ].map((opt) => {
                  const isSelected = step2Selection === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectStep2(opt.id)}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                        isSelected ? (step2FeedbackVisible ? (opt.isCorrect ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs' : 'bg-rose-50 border-rose-300 shadow-xs') : 'bg-[#EBF7F5]/60 border-[#00A896] shadow-xs')
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${
                        isSelected ? (step2FeedbackVisible ? (opt.isCorrect ? 'bg-[#00A896] text-white' : 'bg-rose-500 text-white') : 'bg-[#00A896] text-white') 
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {opt.label}
                      </span>
                      <span className="text-xs font-bold text-slate-700 leading-snug">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {!step2FeedbackVisible && (
                <button
                  onClick={handleVerifyStep2}
                  disabled={!step2Selection}
                  className={`mt-3 w-full py-3.5 px-4 font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 ${step2Selection ? 'bg-[#00A896] hover:bg-[#008980] text-white shadow-sm cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                >
                  <span>Ver mi respuesta</span>
                </button>
              )}

              {/* Retroalimentación inmediata */}
              {step2FeedbackVisible && step2Selection && (
                <div className={`mt-4 p-4 rounded-2xl border animate-fadeIn ${
                  step2Selection === 'b' 
                    ? 'bg-[#EBF7F5] border-teal-200' 
                    : 'bg-rose-50 border-rose-200'
                }`}>
                  <div className="flex items-center gap-2 mb-1.5">
                    {step2Selection === 'b' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#00A896]" />
                        <span className="text-xs font-extrabold text-[#00A896]">¡Muy bien!</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-4 h-4 text-rose-500" />
                        <span className="text-xs font-extrabold text-rose-700">Por ajustar</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {step2Selection === 'b' 
                      ? '¡Muy bien! Mostraste una acción concreta y ofreciste una oportunidad para intentar. Recuerda reconocer el esfuerzo cuando ocurra.'
                      : step2Selection === 'a'
                      ? 'Repetir una orden no muestra cómo empezar. Puedes demostrar una acción sencilla y luego invitarla a intentarlo.'
                      : 'Hacer toda la tarea puede resolver el momento, pero deja poca oportunidad para que la niña participe. Muestra un paso y dale un turno para intentarlo.'}
                  </p>
                  {step2Selection !== 'b' && (
                    <button
                      onClick={handleRetryStep2}
                      className="mt-3 text-xs font-extrabold text-rose-700 hover:text-rose-800 underline flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Intentar otra opción</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={handleNext}
              disabled={!step2FeedbackVisible || step2Selection !== 'b'}
              className={`w-full py-3.5 px-4 font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 ${
                step2FeedbackVisible && step2Selection === 'b'
                  ? 'bg-[#00A896] hover:bg-[#008980] text-white shadow-md shadow-teal-700/10 cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              } mt-2`}
            >
              <span>Siguiente</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 3: MIRA CÓMO SE HACE */}
        {/* ========================================================================= */}
        {currentStep === 3 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col">
              <span className="text-xs font-bold text-[#00A896] uppercase tracking-wider bg-[#EBF7F5] px-3 py-1 rounded-full self-start mb-2">
                3. Mira cómo se hace
              </span>
              <h2 className="text-xl font-black text-[#0F2942] tracking-tight mb-1">
                Muestra, invita y reconoce
              </h2>
              <p className="text-xs text-slate-500 mb-4 font-medium">
                Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender:
              </p>

              {/* 3 Paneles secuenciales */}
              <div className="space-y-4">
                {/* Panel 1: Muestra */}
                <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50/50">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                      1
                    </span>
                    <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                      Muestra
                    </h3>
                  </div>
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 mb-2.5">
                    <img 
                      src="/da_ejemplo/demo_panel_1.png" 
                      alt="1. Muestra" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    «Mira, pongo este bloque en la caja». Hazlo lentamente y con una sola acción visible.
                  </p>
                </div>

                {/* Panel 2: Invita */}
                <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50/50">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                      Invita
                    </h3>
                  </div>
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 mb-2.5">
                    <img 
                      src="/da_ejemplo/demo_panel_2.png" 
                      alt="2. Invita" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    «Ahora puedes poner este». Ofrece una oportunidad concreta sin forzar ni exigir perfección.
                  </p>
                </div>

                {/* Panel 3: Reconoce */}
                <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50/50">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                      Reconoce
                    </h3>
                  </div>
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 mb-2.5">
                    <img 
                      src="/da_ejemplo/demo_panel_3.png" 
                      alt="3. Reconoce" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    Si lo intenta: «¡Pusiste el bloque en la caja!». Si todavía no lo intenta, simplifica el modelo o retómalo en otro momento.
                  </p>
                </div>
              </div>

              {/* Mensaje de cierre */}
              <div className="mt-4 bg-[#EBF7F5] border border-teal-100 rounded-2xl p-3.5">
                <p className="text-xs text-[#00A896] font-extrabold leading-relaxed text-center">
                  «Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender. No necesitas repetir una explicación larga».
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3.5 px-4 bg-[#00A896] hover:bg-[#008980] text-white font-extrabold rounded-2xl transition-all shadow-md shadow-teal-700/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Continuar a Práctica</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 4: PRACTICA (4 SITUACIONES SIMULADAS) */}
        {/* ========================================================================= */}
        {currentStep === 4 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#00A896] uppercase tracking-wider bg-[#EBF7F5] px-3 py-1 rounded-full">
                  4. Practica
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  {activityKeys.indexOf(activeActivity) + 1} de 4
                </span>
              </div>
              <h2 className="text-base font-black text-[#0F2942] tracking-tight mb-3">
                Practica con estas 4 situaciones
              </h2>

              {/* Tabs de las 4 actividades */}
              <div className="grid grid-cols-4 gap-1.5 mb-4 p-1 bg-slate-100 rounded-2xl">
                {activityKeys.map((key) => {
                  const act = practiceActivities[key];
                  const isCurrent = activeActivity === key;
                  const isDone = Boolean(step4Completed[key]);
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveActivity(key)}
                      className={`py-2 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isCurrent 
                          ? 'bg-white shadow-xs text-[#00A896]' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-200 flex items-center justify-center">
                        <img src={act.icon} alt={act.name} className="w-full h-full object-contain" />
                      </div>
                      <span className="text-[10px] font-extrabold truncate max-w-full">
                        {act.name.split(' ')[0]}
                      </span>
                      {isDone && (
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00A896]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Detalle de la situación activa */}
              {(() => {
                const currentAct = practiceActivities[activeActivity];
                const currentSel = step4Selections[activeActivity];
                const feedbackVis = step4FeedbackVisible[activeActivity];
                const selectedOpt = currentAct.options.find(o => o.id === currentSel);

                return (
                  <div className="flex flex-col animate-fadeIn">
                    <div className="bg-[#EBF7F5] rounded-2xl p-4 border border-[#B2EBF2] mb-3">
                      <span className="text-[10px] font-black uppercase text-[#00A896] tracking-wider block mb-1">
                        Situación
                      </span>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">
                        {currentAct.sceneDescription}
                      </p>
                    </div>

                    <h3 className="text-xs font-black text-[#0F2942] uppercase tracking-wider mb-2.5">
                      {currentAct.question}
                    </h3>

                    {/* Opciones */}
                    <div className="space-y-2">
                      {currentAct.options.map((opt) => {
                        const isSelected = currentSel === opt.id;
                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleSelectStep4(activeActivity, opt.id)}
                            className={`w-full p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                              isSelected ? (feedbackVis ? (opt.isCorrect ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs' : 'bg-rose-50 border-rose-300 shadow-xs') : 'bg-[#EBF7F5]/60 border-[#00A896] shadow-xs')
                                : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5 ${
                              isSelected ? (feedbackVis ? (opt.isCorrect ? 'bg-[#00A896] text-white' : 'bg-rose-500 text-white') : 'bg-[#00A896] text-white') 
                                : 'bg-slate-100 text-slate-700'
                            }`}>
                              {opt.label}
                            </span>
                            <span className="text-xs font-bold text-slate-700 leading-snug">
                              {opt.text}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {!feedbackVis && (
                      <button
                        onClick={() => handleVerifyStep4(activeActivity)}
                        disabled={!currentSel}
                        className={`mt-3 w-full py-3.5 px-4 font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 ${currentSel ? 'bg-[#00A896] hover:bg-[#008980] text-white shadow-sm cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                      >
                        <span>Ver mi respuesta</span>
                      </button>
                    )}

                    {/* Retroalimentación */}
                    {feedbackVis && selectedOpt && (
                      <div className={`mt-3.5 p-3.5 rounded-2xl border animate-fadeIn ${
                        selectedOpt.isCorrect 
                          ? 'bg-[#EBF7F5] border-teal-200' 
                          : 'bg-rose-50 border-rose-200'
                      }`}>
                        <div className="flex items-center gap-1.5 mb-1">
                          {selectedOpt.isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-[#00A896]" />
                              <span className="text-xs font-extrabold text-[#00A896]">¡Muy bien!</span>
                            </>
                          ) : (
                            <>
                              <RotateCcw className="w-4 h-4 text-rose-500" />
                              <span className="text-xs font-extrabold text-rose-700">Por ajustar</span>
                            </>
                          )}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">
                          {selectedOpt.feedback}
                        </p>
                        {!selectedOpt.isCorrect && (
                          <button
                            onClick={() => handleRetryStep4(activeActivity)}
                            className="mt-2.5 text-xs font-extrabold text-rose-700 hover:text-rose-800 underline flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Intentar otra opción</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Botón de avance según estado */}
            {(() => {
              const currentIdx = activityKeys.indexOf(activeActivity);
              const isCurrentDone = Boolean(step4Completed[activeActivity]);
              const isLastActivity = currentIdx === activityKeys.length - 1;

              if (!isLastActivity) {
                return (
                  <button
                    onClick={() => setActiveActivity(activityKeys[currentIdx + 1])}
                    disabled={!isCurrentDone}
                    className={`w-full py-3.5 px-4 font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 ${
                      isCurrentDone 
                        ? 'bg-[#00A896] hover:bg-[#008980] text-white shadow-md shadow-teal-700/10 cursor-pointer' 
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    } mt-2`}
                  >
                    <span>Siguiente situación</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                );
              }

              return (
                <button
                  onClick={handleNext}
                  disabled={!allActivitiesCorrect}
                  className={`w-full py-3.5 px-4 font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 ${
                    allActivitiesCorrect 
                      ? 'bg-[#00A896] hover:bg-[#008980] text-white shadow-md shadow-teal-700/10 cursor-pointer' 
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  } mt-2`}
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              );
            })()}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 5: PUEDES DECIR O HACER */}
        {/* ========================================================================= */}
        {currentStep === 5 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col">
              <span className="text-xs font-bold text-[#00A896] uppercase tracking-wider bg-[#EBF7F5] px-3 py-1 rounded-full self-start mb-2">
                5. Puedes decir o hacer
              </span>
              <h2 className="text-xl font-black text-[#0F2942] tracking-tight mb-1">
                Estrategias clave
              </h2>
              <p className="text-xs text-slate-500 mb-4 font-medium">
                Pautas para mostrar conductas cotidianas paso a paso:
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  {
                    icon: '👀',
                    title: 'Muestra una acción',
                    desc: '«Mira, pongo este carro aquí». Elige un paso que el niño pueda ver y comprender.'
                  },
                  {
                    icon: '💬',
                    title: 'Usa pocas palabras',
                    desc: '«Primero me mojo las manos». Nombra la acción mientras la realizas.'
                  },
                  {
                    icon: '🤝',
                    title: 'Dale una oportunidad',
                    desc: '«Ahora puedes probar». Espera un momento y permite un intento, aunque sea parcial.'
                  },
                  {
                    icon: '⭐',
                    title: 'Reconoce lo que hizo',
                    desc: '«Intentaste ponerlo en la caja». Describe la conducta que observaste.'
                  }
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#EBF7F5]/60 border border-teal-100 rounded-2xl p-3.5 flex flex-col gap-1.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-teal-100 flex items-center justify-center text-xl shadow-xs">
                      {card.icon}
                    </div>
                    <h3 className="text-xs font-extrabold text-[#0F2942]">
                      {card.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-snug font-medium">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#EBF7F5] border border-teal-100 rounded-2xl p-3.5">
                <p className="text-xs text-[#00A896] font-extrabold leading-relaxed text-center">
                  «Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender. No necesitas repetir una explicación larga».
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                recordLearningStep('da_ejemplo', 'puedes_decir_hacer', 'revisado');
                handleNext();
              }}
              className="w-full py-3.5 px-4 bg-[#00A896] hover:bg-[#008980] text-white font-extrabold rounded-2xl transition-all shadow-md shadow-teal-700/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 6: EVITA */}
        {/* ========================================================================= */}
        {currentStep === 6 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col">
              <span className="text-xs font-bold text-rose-600 uppercase tracking-wider bg-rose-50 px-3 py-1 rounded-full self-start mb-2">
                6. Evita
              </span>
              <h2 className="text-xl font-black text-[#0F2942] tracking-tight mb-1">
                Dificultades frecuentes
              </h2>
              <p className="text-xs text-slate-500 mb-4 font-medium">
                Puntos a tener en cuenta al modelar una conducta:
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  {
                    icon: '🔁',
                    title: 'Solo repetir órdenes',
                    desc: 'Evita decir muchas veces lo mismo sin mostrar qué hacer. Puedes modelar un primer paso.'
                  },
                  {
                    icon: '✋',
                    title: 'Hacer todo por él',
                    desc: 'Evita sustituir su participación cuando puede intentar una parte de forma segura.'
                  },
                  {
                    icon: '📜',
                    title: 'Explicaciones demasiado largas',
                    desc: 'Evita enseñar muchos pasos al mismo tiempo. Elige una acción concreta.'
                  },
                  {
                    icon: '🎯',
                    title: 'Exigir imitación perfecta',
                    desc: 'Evita corregir cada detalle o insistir si está sobrecargado. Reconoce el intento y ajusta la oportunidad.'
                  }
                ].map((card, idx) => (
                  <div key={idx} className="bg-rose-50/40 border border-rose-100 rounded-2xl p-3.5 flex flex-col gap-1.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-rose-100 flex items-center justify-center text-xl shadow-xs">
                      {card.icon}
                    </div>
                    <h3 className="text-xs font-extrabold text-rose-800">
                      {card.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-snug font-medium">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-rose-50 border border-rose-100 rounded-2xl p-3.5">
                <p className="text-xs text-rose-800 font-extrabold leading-relaxed text-center">
                  «Recuerda: mostrar cómo se hace no significa hacer toda la tarea por él ni exigir que lo haga perfecto al primer intento».
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                recordLearningStep('da_ejemplo', 'evita_conductas', 'revisado');
                handleNext();
              }}
              className="w-full py-3.5 px-4 bg-[#00A896] hover:bg-[#008980] text-white font-extrabold rounded-2xl transition-all shadow-md shadow-teal-700/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 7: PRUÉBALO HOY (MISIÓN) */}
        {/* ========================================================================= */}
        {currentStep === 7 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col">
              <span className="text-xs font-bold text-[#00A896] uppercase tracking-wider bg-[#EBF7F5] px-3 py-1 rounded-full self-start mb-2">
                7. Pruébalo hoy
              </span>
              <h2 className="text-xl font-black text-[#0F2942] tracking-tight mb-2">
                Tu misión: muestra cómo se hace
              </h2>

              <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow-inner">
                <img 
                  src="/da_ejemplo/illustration_mision.png" 
                  alt="Tu misión" 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-[#EBF7F5] border border-teal-100 rounded-2xl p-4 mb-4">
                <h3 className="text-xs font-black text-[#00A896] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Instrucción
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  Elige una situación cotidiana en la que quieras enseñar una conducta a tu hijo. Muéstrale un paso sencillo, invítalo a intentarlo y reconoce lo que haga. Puedes aprovechar lo que ya aprendiste: conectar y jugar, elogiar, hablar claro y anticipar. No tienes que usar todas las habilidades; aplica las que resulten útiles en ese momento.
                </p>
              </div>

              {/* Selector de duración */}
              <div className="mb-4">
                <label className="text-xs font-black text-[#0F2942] uppercase tracking-wider block mb-2">
                  ¿Cuánto tiempo dedicarás?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: '2min', label: '2 minutos', sub: 'Versión breve' },
                    { id: '5min', label: '5 minutos', sub: 'Tiempo completo' }
                  ].map((dur) => (
                    <button
                      key={dur.id}
                      onClick={() => setSelectedDuration(dur.id)}
                      className={`p-3 rounded-2xl border text-left flex flex-col transition-all cursor-pointer ${
                        selectedDuration === dur.id
                          ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-xs font-black text-[#0F2942]">{dur.label}</span>
                      <span className="text-[10px] text-slate-500 font-medium">{dur.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector de momento del día */}
              <div className="mb-2">
                <label className="text-xs font-black text-[#0F2942] uppercase tracking-wider block mb-2">
                  ¿En qué momento lo harás?
                </label>
                <div className="grid grid-cols-2 gap-2">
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
                        className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                          selectedMoment === mom.id
                            ? 'bg-[#EBF7F5] border-[#00A896] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${selectedMoment === mom.id ? 'text-[#00A896]' : 'text-slate-400'}`} />
                        <span className="text-xs font-bold text-slate-700">{mom.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveMission}
              disabled={!selectedDuration || !selectedMoment}
              className={`w-full py-3.5 px-4 font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 mt-2 ${
                selectedDuration && selectedMoment
                  ? 'bg-[#00A896] hover:bg-[#008980] text-white shadow-md shadow-teal-700/10 cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Añadir a mi plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PASO 8: ¡LISTO! */}
        {/* ========================================================================= */}
        {currentStep === 8 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#EBF7F5] text-[#00A896] flex items-center justify-center mb-3">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-2">
                ¡Listo!
              </h1>
              <p className="text-xs font-semibold text-[#00A896] mb-4">
                Tu práctica quedó guardada en Mi plan
              </p>

              <div className="w-full max-w-[260px] aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow-inner">
                <img 
                  src="/da_ejemplo/illustration_listo.png" 
                  alt="¡Listo!" 
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-medium mb-2">
                Tu misión quedó en Mi plan. Cuando llegue el momento, muestra una acción sencilla, ofrece una oportunidad y reconoce el intento. Si hoy no puedes practicar, podrás reprogramarla sin perder tu avance.
              </p>
            </div>

            <div className="space-y-2 mt-2">
              <button
                onClick={onGoToPlan}
                className="w-full py-3.5 px-4 bg-[#00A896] hover:bg-[#008980] text-white font-extrabold rounded-2xl transition-all shadow-md shadow-teal-700/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Ir a Mi plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onComplete}
                className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
              >
                <span>Volver a Aprender</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
