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

// Total de pasos del recorrido
const TOTAL_DOTS = 9;

export default function PractiquenJuntosSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('lonchera'); // 'lonchera' | 'rompecabezas' | 'planta' | 'libro'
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
      recordLearningStep('practiquen_juntos', 'elige_apoyo_gradual', 'identificado');
    } else {
      recordLearningStep('practiquen_juntos', 'elige_apoyo_gradual', 'practicando');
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
    recordLearningStep('practiquen_juntos', `practica_${activityId}`, optionId);
  };

  const handleRetryStep4 = (activityId) => {
    setStep4Selections(prev => ({ ...prev, [activityId]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activityId]: false }));
  };

  // Step 7 save mission
  const handleSaveMission = () => {
    const habitData = {
      skillId: 'practiquen_juntos',
      title: 'Intentémoslo juntos',
      description: 'Elige una acción sencilla que tu hijo esté aprendiendo. Prepara lo necesario, acércate y dale una instrucción clara y concreta. Muéstrale cómo empezar solo si lo necesita; déjalo intentar, ayúdalo en lo necesario y reconoce su esfuerzo o sus avances. Cuando pueda, prueba a darle un poco menos de ayuda.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' : selectedMoment === 'tarde' ? 'Tarde' : selectedMoment === 'noche' ? 'Noche' : 'Elegir después',
      category: 'limits',
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    savePlanHabit(habitData);
    recordLearningStep('practiquen_juntos', 'mision_creada', 'guardada');
    setCurrentStep(8);
  };

  // 4 situations for Step 4
  const practiceActivities = {
    lonchera: {
      name: 'Abrir una lonchera',
      icon: '/practiquen_juntos/tab_lonchera.png',
      image: '/practiquen_juntos/practica_lonchera.png',
      sceneDescription: 'El niño tiene una lonchera con broche sencillo que aún no sabe abrir. Quiere intentarlo y se queda mirando el cierre.',
      question: '¿Cómo lo ayudarías a aprender a abrirla?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Yo la abro por ti para que puedas comer».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Abrirla por él resuelve el momento, pero no le permite practicar. Muéstrale cómo se mueve el broche.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Mira: presiono aquí y levanto la tapa. Ahora intenta tú; estoy cerca si necesitas ayuda».',
          isCorrect: true,
          feedback: '¡Muy bien! Mostraste el movimiento y le diste oportunidad de practicarlo.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Inténtalo hasta que puedas, sin que te ayude».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Si aún no comprende el movimiento, una demostración breve puede facilitar el primer intento.'
        }
      ]
    },
    rompecabezas: {
      name: 'Armar un rompecabezas',
      icon: '/practiquen_juntos/tab_rompecabezas.png',
      image: '/practiquen_juntos/practica_rompecabezas.png',
      sceneDescription: 'El niño busca dónde encaja una pieza grande; ya la está girando y probando posiciones. La madre quiere ayudar.',
      question: '¿Qué harías mientras busca dónde poner la pieza?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Tómate un momento para probar. Si necesitas ayuda, miramos juntos la forma».',
          isCorrect: true,
          feedback: '¡Muy bien! Respetaste su intento y ofreciste una pista solo si la necesita.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Dame la pieza, yo sé dónde va».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Si colocas tú la pieza, reduces su oportunidad de ensayar. Espera y observa antes de intervenir.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«No, así no; ponla aquí».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Corregir inmediatamente puede interrumpir la exploración. Permite que pruebe y da una pista cuando haga falta.'
        }
      ]
    },
    planta: {
      name: 'Regar una planta',
      icon: '/practiquen_juntos/tab_planta.png',
      image: '/practiquen_juntos/practica_planta.png',
      sceneDescription: 'El niño puede sostener una jarrita liviana pero se le dificulta dirigir el agua hacia la tierra. El adulto supervisa una cantidad pequeña de agua.',
      question: '¿Qué ayuda sería más adecuada?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Yo riego la planta porque tú derramas».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Hacerlo por él elimina la oportunidad de practicar. Prueba una ayuda que le permita participar.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Hazlo completamente solo, aunque se derrame todo».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Retirar toda la ayuda antes de tiempo puede dificultar el aprendizaje. Ofrece el apoyo necesario y redúcelo poco a poco.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Sostén la jarrita; yo te ayudo a dirigirla hacia la tierra y luego lo intentas con menos ayuda».',
          isCorrect: true,
          feedback: '¡Muy bien! Ajustaste el apoyo al movimiento que necesita y planeaste reducirlo progresivamente.'
        }
      ]
    },
    libro: {
      name: 'Guardar un libro',
      icon: '/practiquen_juntos/tab_libro.png',
      image: '/practiquen_juntos/practica_libro.png',
      sceneDescription: 'El niño ha guardado un libro varias veces cuando mamá señala el estante. Ahora puede reconocer dónde va y tiene el libro en las manos.',
      question: '¿Qué harías para favorecer que lo haga con menos ayuda?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Señalo el estante y le indico cada movimiento, como siempre».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Si ya sabe dónde va, puedes esperar antes de repetir la misma ayuda y observar si lo hace por sí mismo.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Espero unos segundos para que lo guarde solo; si lo necesita, vuelvo a señalar el lugar».',
          isCorrect: true,
          feedback: '¡Muy bien! Le diste oportunidad de responder con menos ayuda, sin retirarla de forma rígida.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Como ya lo hizo otras veces, no lo ayudaré aunque me lo pida».',
          isCorrect: false,
          feedback: 'Probemos otra forma. Reducir la ayuda no significa negarla. Si vuelve a necesitar una pista, puedes ofrecérsela.'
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
            Habilidad 6 de 9 · Practiquemos juntos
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
                  Practiquemos juntos
                </h1>
                <p className="text-xs font-bold text-[#00A896] mb-3">
                  ¡Con tu ayuda, cada vez puede hacer más por sí mismo!
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Cuando tu hijo aprende algo nuevo, a veces necesita que le muestres cómo hacerlo o que lo acompañes mientras practica. Si le das la ayuda necesaria y la reduces poco a poco, le das oportunidades para hacerlo cada vez más por sí mismo.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <img 
                  src="/practiquen_juntos/illustration_intro.png" 
                  alt="Madre e hijo practicando juntos" 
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
                    <span>Mostrarle cómo hacerlo cuando lo necesite.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Darle tiempo y oportunidad de intentarlo.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Ayudarlo solo en lo que todavía le cuesta.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Reducir poco a poco la ayuda cuando pueda avanzar.</span>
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
                  src="/practiquen_juntos/illustration_mira.png" 
                  alt="Madre colocando la pieza antes de que el niño intente" 
                  className="w-full h-auto object-cover max-h-72 mx-auto"
                />
              </div>

              <div className="bg-amber-50/70 border border-amber-200/60 rounded-3xl p-4 shadow-xs">
                <p className="text-sm font-semibold text-amber-950 italic text-center">
                  «Mira qué pasa cuando ayudamos tanto que el niño no alcanza a intentarlo».
                </p>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#00A896]">
                  <Lightbulb className="w-4 h-4" />
                  <span>¿Te ha pasado?</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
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
                  src="/practiquen_juntos/illustration_elige.png" 
                  alt="Niño queriendo aprender a doblar un pañito" 
                  className="w-full h-auto object-cover max-h-60 mx-auto"
                />
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5">
                <p className="text-xs sm:text-sm font-bold text-[#0F2942] leading-snug">
                  Tu hijo quiere doblar un pañito, pero todavía no sabe cómo empezar. ¿Qué harías?
                </p>
              </div>

              {/* Opciones A, B, C */}
              <div className="space-y-2.5">
                {[
                  {
                    id: 'a',
                    label: 'A',
                    text: '«Déjame, yo lo doblo para terminar rápido».',
                    isCorrect: false,
                    feedback: 'Probemos otra forma. Si lo haces por él, pierde la oportunidad de intentarlo. Muéstrale un movimiento y deja que participe.'
                  },
                  {
                    id: 'b',
                    label: 'B',
                    text: '«Mira cómo uno estas dos puntas. Ahora inténtalo tú; te ayudo si lo necesitas».',
                    isCorrect: true,
                    feedback: '¡Muy bien! Mostraste un paso sencillo, le diste oportunidad de intentarlo y ofreciste ayuda solo si la necesita.'
                  },
                  {
                    id: 'c',
                    label: 'C',
                    text: '«Dóblalo tú solo; ya estás grande para hacerlo».',
                    isCorrect: false,
                    feedback: 'Probemos otra forma. Si aún no sabe cómo empezar, exigir que lo haga solo puede ser demasiado. Demuéstrale el primer movimiento y acompáñalo.'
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
                      ? '¡Muy bien! Mostraste un paso sencillo, le diste oportunidad de intentarlo y ofreciste ayuda solo si la necesita.'
                      : step2Selection === 'a'
                        ? 'Probemos otra forma. Si lo haces por él, pierde la oportunidad de intentarlo. Muéstrale un movimiento y deja que participe.'
                        : 'Probemos otra forma. Si aún no sabe cómo empezar, exigir que lo haga solo puede ser demasiado. Demuéstrale el primer movimiento y acompáñalo.'}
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
                  Mira cómo se aprende practicando juntos
                </h2>
              </div>

              {/* Viñeta 1: Mostrar y dejar intentar */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs space-y-2">
                <span className="text-[11px] font-black uppercase text-[#00A896] tracking-wider block px-1">
                  Paso 1: Mostrar y dejar intentar
                </span>
                <div className="rounded-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="/practiquen_juntos/demo_panel_1.png" 
                    alt="Mamá dobla una punta del pañito y se lo entrega para que lo intente" 
                    className="w-full h-auto object-cover max-h-48 mx-auto"
                  />
                </div>
                <p className="text-xs text-slate-700 leading-relaxed px-1">
                  Mamá dobla una punta del pañito: «Mira, junto estas dos puntas». Después se lo entrega: «Ahora inténtalo tú». El niño participa; la madre observa.
                </p>
              </div>

              {/* Viñeta 2: Ayuda que se retira */}
              <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs space-y-2">
                <span className="text-[11px] font-black uppercase text-[#00A896] tracking-wider block px-1">
                  Paso 2: Ayuda que se retira
                </span>
                <div className="rounded-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="/practiquen_juntos/demo_panel_2.png" 
                    alt="Mamá retira poco a poco la ayuda mientras el niño dobla" 
                    className="w-full h-auto object-cover max-h-48 mx-auto"
                  />
                </div>
                <p className="text-xs text-slate-700 leading-relaxed px-1">
                  Al comienzo mamá sostiene una punta mientras el niño dobla la otra. Tras varios intentos, deja de sostenerla y espera. Si el niño necesita ayuda, vuelve a ofrecer una pista sencilla.
                </p>
              </div>

              {/* Mensaje del coach */}
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3.5 shadow-xs flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-950 font-medium leading-relaxed">
                  «Muéstrale cómo empezar si lo necesita. Dale tiempo para intentar, ayúdalo solo en lo necesario y reduce poco a poco esa ayuda».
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
                Selecciona una situación para practicar cómo acompañar el aprendizaje:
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
                Estrategias clave para acompañar y retirar la ayuda:
              </p>

              {/* Cuadrícula 2x2 */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: 'muestra_falta',
                    title: 'Muestra cuando haga falta',
                    desc: '«Enséñale un movimiento sencillo si todavía no sabe cómo comenzar».',
                    image: '/practiquen_juntos/card_muestra_falta.png'
                  },
                  {
                    id: 'dale_tiempo',
                    title: 'Dale tiempo',
                    desc: '«Espera y deja que lo intente antes de intervenir».',
                    image: '/practiquen_juntos/card_dale_tiempo.png'
                  },
                  {
                    id: 'ajusta_ayuda',
                    title: 'Ajusta la ayuda',
                    desc: '«Ayúdalo solo en la parte que todavía le cuesta».',
                    image: '/practiquen_juntos/card_ajusta_ayuda.png'
                  },
                  {
                    id: 'retira_poco_a_poco',
                    title: 'Retira poco a poco',
                    desc: '«Cuando avance, prueba darle menos ayuda; ofrécela de nuevo si la necesita».',
                    image: '/practiquen_juntos/card_retira_poco_a_poco.png'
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
                    «No necesitas demostrar o ayudar siempre. Observa primero qué puede intentar tu hijo».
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
                Errores comunes al acompañar el aprendizaje:
              </p>

              {/* Cuadrícula 2x2 */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: 'hacerlo_por_el',
                    title: 'Hacerlo por él',
                    desc: '«Terminar una tarea que tu hijo podría intentar».',
                    image: '/practiquen_juntos/card_hacerlo_por_el.png'
                  },
                  {
                    id: 'demasiado_pronto',
                    title: 'Ayudar demasiado pronto',
                    desc: '«Intervenir antes de darle tiempo para probar».',
                    image: '/practiquen_juntos/card_demasiado_pronto.png'
                  },
                  {
                    id: 'quitar_toda_ayuda',
                    title: 'Quitar toda la ayuda',
                    desc: '«Exigir que lo haga solo cuando todavía necesita apoyo».',
                    image: '/practiquen_juntos/card_quitar_toda_ayuda.png'
                  },
                  {
                    id: 'mantener_misma_ayuda',
                    title: 'Mantener la misma ayuda',
                    desc: '«Seguir guiándolo igual cuando ya puede hacerlo con menos apoyo».',
                    image: '/practiquen_juntos/card_mantener_misma_ayuda.png'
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
                    «La ayuda sirve para que participe: ajústala, dale tiempo y disminúyela cuando pueda».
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
                    src="/practiquen_juntos/illustration_mision.png" 
                    alt="Misión: Intentémoslo juntos" 
                    className="w-full h-auto object-cover max-h-48 mx-auto"
                  />
                </div>

                <h3 className="text-lg font-black text-[#0F2942]">
                  Intentémoslo juntos
                </h3>

                <p className="text-xs text-slate-700 leading-relaxed">
                  Elige una acción sencilla que tu hijo esté aprendiendo. Prepara lo necesario, acércate y dale una instrucción clara y concreta. Muéstrale cómo empezar solo si lo necesita; déjalo intentar, ayúdalo en lo necesario y reconoce su esfuerzo o sus avances. Cuando pueda, prueba a darle un poco menos de ayuda.
                </p>

                <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3 shadow-xs">
                  <p className="text-[11px] text-amber-950 font-medium leading-relaxed">
                    «Es una sola práctica. Si la actividad permite jugar, comparte ese momento y sigue su iniciativa. No necesitas usar todas las estrategias cada vez».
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
                    src="/practiquen_juntos/illustration_listo.png" 
                    alt="Celebración práctica guardada" 
                    className="w-full h-auto object-cover max-h-56 mx-auto"
                  />
                </div>

                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>¡Listo! Práctica guardada</span>
                </div>

                <h2 className="text-xl font-black text-[#0F2942]">
                  ¡Listo! Tu práctica quedó guardada en Mi plan
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Cuando la realices, vuelve para contarnos cómo te fue.
                </p>
              </div>

              {/* Resumen de la práctica guardada */}
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-3xl p-4 shadow-xs space-y-2">
                <span className="text-[11px] font-black uppercase text-amber-900 tracking-wider block">
                  Tu práctica pendiente
                </span>
                <h3 className="text-sm font-black text-[#0F2942]">
                  Intentémoslo juntos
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
