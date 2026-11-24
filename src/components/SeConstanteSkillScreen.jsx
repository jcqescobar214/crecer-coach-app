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

// Dots pagination count for Sé constante (9 steps: 0 through 8)
const TOTAL_DOTS = 9;

export default function SeConstanteSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 3 (Mira cómo se hace) audio / demo state ---
  const [activeAudioPanel, setActiveAudioPanel] = useState(null);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('dormir'); // 'dormir' | 'orden' | 'comida' | 'cansancio'
  const [step4Selections, setStep4Selections] = useState({}); // { [activityId]: optionId }
  const [step4FeedbackVisible, setStep4FeedbackVisible] = useState({}); // { [activityId]: boolean }

  // --- Step 7 (Pruébalo hoy) state ---
  const [selectedDuration, setSelectedDuration] = useState('2min'); // '2min' | '5min'
  const [selectedMoment, setSelectedMoment] = useState('tarde'); // 'manana' | 'tarde' | 'noche' | 'despues'

  // SpeechSynthesis audio player helper
  const playAudioPhrase = (text, panelId = null) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      if (panelId !== null) {
        setActiveAudioPanel(panelId);
        utterance.onend = () => setActiveAudioPanel(null);
        utterance.onerror = () => setActiveAudioPanel(null);
      }
      window.speechSynthesis.speak(utterance);
    }
  };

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
      recordLearningStep('se_constante', 'elige_constancia', 'identificado');
    } else {
      recordLearningStep('se_constante', 'elige_constancia', 'practicando');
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
      recordLearningStep('se_constante', `practica_${activeActivity}`, 'identificado');
    } else {
      recordLearningStep('se_constante', `practica_${activeActivity}`, 'practicando');
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  // Step 7 confirmation handler
  const handleSaveMission = () => {
    const habitData = {
      id: 'se_constante_una_regla',
      habitKey: 'se_constante_una_regla',
      skillId: 'se_constante',
      title: `${selectedDuration === '2min' ? '2' : '5'} min: Una regla de oro blindada`,
      skillTitle: 'Sé constante',
      description: 'Elige UNA sola regla sencilla hoy (ej. lavarse dientes o apagar tele a la hora acordada) y mantén la misma respuesta todo el día.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' 
                : selectedMoment === 'tarde' ? 'Tarde' 
                : selectedMoment === 'noche' ? 'Noche' 
                : 'Elegir después',
      status: 'Pendiente',
      icon: '/se_constante/demo_panel_1.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('se_constante', 'mision_programada', 'completado');
    setCurrentStep(8); // Ir a pantalla ¡Listo!
  };

  // Practice activities definitions for Step 4
  const activitiesData = {
    dormir: {
      name: 'Dormir',
      fullName: 'Hora de dormir fija e innegociable',
      icon: '/se_constante/tab_dormir.png',
      image: '/se_constante/practica_dormir.png',
      sceneDescription: 'Insiste en quedarse despierto 30 minutos más jugando con bloques.',
      question: '3. ¿Cómo responder con consistencia serena?',
      options: [
        { 
          id: 'a', 
          text: 'A. “La hora de dormir es la misma de siempre. Te acompaño a tu cama y leemos el cuento juntos.”', 
          isCorrect: true, 
          feedback: '¡Eso es! No negocias el límite del descanso y ofreces presencia afectuosa y segura.' 
        },
        { 
          id: 'b', 
          text: 'B. “Bueno, pero mañana te duermes temprano sin chistar.”', 
          isCorrect: false, 
          feedback: 'Rompe la regla y garantiza que mañana insista el doble para volver a salirse con la suya.' 
        },
        { 
          id: 'c', 
          text: 'C. Gritarle que es un desconsiderado con el descanso de la casa.', 
          isCorrect: false, 
          feedback: 'Pierde el control emocional y no modela la consistencia pacífica.' 
        }
      ],
      reminder: 'La misma hora y la misma rutina cada noche apagan la resistencia biológica.'
    },
    orden: {
      name: 'Guardar',
      fullName: 'Guardar antes de sacar nuevos juegos',
      icon: '/se_constante/tab_orden.png',
      image: '/se_constante/practica_orden.png',
      sceneDescription: 'Quiere sacar las pinturas teniendo todos los bloques tirados en el suelo.',
      question: '3. ¿Cómo mantener el acuerdo básico?',
      options: [
        { 
          id: 'a', 
          text: 'A. “En cuanto los bloques estén en su caja, bajamos las pinturas. Te ayudo con los primeros tres.”', 
          isCorrect: true, 
          feedback: '¡Excelente! Mantienes la regla con colaboración activa, afecto y sin enfado.' 
        },
        { 
          id: 'b', 
          text: 'B. Dejar que saque todo y luego quejarte a gritos del desorden.', 
          isCorrect: false, 
          feedback: 'Inconsistencia que genera caos, sobrecarga y quejas continuas en el hogar.' 
        },
        { 
          id: 'c', 
          text: 'C. Recoger tú todo con molestia y cara seria mientras él pinta.', 
          isCorrect: false, 
          feedback: 'Fomenta la falta de responsabilidad en el niño y acumula resentimiento en el adulto.' 
        }
      ],
      reminder: 'La fórmula \"primero X, luego Y\" funciona siempre si se sostiene sin excepciones.'
    },
    comida: {
      name: 'Pantallas',
      fullName: 'Cero pantallas durante la comida familiar',
      icon: '/se_constante/tab_comida.png',
      image: '/se_constante/practica_comida.png',
      sceneDescription: 'Pide el teléfono móvil para comer durante el almuerzo.',
      question: '3. ¿Cómo sostener la regla de la mesa?',
      options: [
        { 
          id: 'a', 
          text: 'A. “En la mesa los celulares descansan. Ahora disfrutamos la comida y conversamos de nuestro día.”', 
          isCorrect: true, 
          feedback: '¡Brillante! Mensaje predecible y claro que protege la conexión y la salud familiar.' 
        },
        { 
          id: 'b', 
          text: 'B. Dárselo hoy porque estás cansado y no tienes paciencia.', 
          isCorrect: false, 
          feedback: 'Enseña que las normas dependen de tu nivel de cansancio y no del acuerdo mutuo.' 
        },
        { 
          id: 'c', 
          text: 'C. Burlarte de su apego al teléfono frente a los demás.', 
          isCorrect: false, 
          feedback: 'Ofensivo, humillante e ineficaz para crear hábitos saludables de desconexión.' 
        }
      ],
      reminder: 'Un acuerdo de desconexión que se cumple a diario crea rituales de amor familiar.'
    },
    cansancio: {
      name: 'Cansancio',
      fullName: 'Sostenerte firme ante el propio agotamiento',
      icon: '/se_constante/tab_cansancio.png',
      image: '/se_constante/practica_cansancio.png',
      sceneDescription: 'Llegas exhausto a casa y tu hijo llora para romper una regla acordada.',
      question: '3. ¿Cómo sostenerte sin pelear ni ceder?',
      options: [
        { 
          id: 'a', 
          text: 'A. Respiras hondo y repites con voz baja: “Sé que estás cansado y yo también. El acuerdo se mantiene igual”.', 
          isCorrect: true, 
          feedback: '¡Impresionante! Validas el cansancio de ambos sin quebrar la estructura protectora.' 
        },
        { 
          id: 'b', 
          text: 'B. Ceder gritando que te arruinó el día con sus quejas.', 
          isCorrect: false, 
          feedback: 'Doble mensaje dañino: rompes la regla y además culpas al niño por tu fatiga.' 
        },
        { 
          id: 'c', 
          text: 'C. Imponer un castigo nuevo y severo de forma impulsiva.', 
          isCorrect: false, 
          feedback: 'La severidad inconsistente genera resentimiento y no enseña autodisciplina interna.' 
        }
      ],
      reminder: 'En días difíciles, menos palabras y más presencia afectuosa sostienen la estructura.'
    }
  };

  return (
    <div className="min-h-screen bg-[#F0FDFA] flex flex-col max-w-md mx-auto w-full relative pb-8 select-none font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-teal-100 px-4 py-3 flex items-center justify-between">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer"
          aria-label="Volver"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
        </button>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <span className="text-base font-black tracking-wider text-[#0F2942]">
              Crecer
            </span>
            <img 
              src="/conecta/sprout_logo.png" 
              alt="Logo" 
              className="w-4 h-4 object-contain inline-block"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
          <span className="text-[11px] font-semibold text-teal-700">
            Habilidad 10 de 10
          </span>
        </div>
        <div className="w-10 h-10" />
      </header>

      {/* Pagination Dots (Only visible from step 1 to 7) */}
      {currentStep > 0 && currentStep < 8 && (
        <div className="flex items-center justify-center gap-1.5 py-2.5 bg-white border-b border-teal-50">
          {Array.from({ length: TOTAL_DOTS - 1 }).map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i + 1 === currentStep 
                  ? 'w-6 bg-[#0D9488]' 
                  : i + 1 < currentStep 
                  ? 'w-2 bg-teal-300' 
                  : 'w-1.5 bg-slate-200'
              }`}
            />
          ))}
        </div>
      )}

      {/* STEP 0: INTRO SCREEN */}
      {currentStep === 0 && (
        <div className="p-4 flex flex-col gap-4 animate-fadeIn">
          {/* Main Card with Illustration */}
          <div className="bg-gradient-to-b from-[#F0FDFA] to-white rounded-3xl p-5 border border-[#99F6E4] shadow-sm flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-teal-800 text-xs font-bold border border-teal-200 shadow-xs mb-3">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Habilidad 10 de 10</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-[#0F2942] tracking-tight">
              Sé constante
            </h1>
            <p className="text-sm font-semibold text-teal-700 mt-0.5">
              Previsibilidad y consistencia
            </p>

            {/* Illustration */}
            <div className="w-48 h-48 my-3 relative">
              <img 
                src="/se_constante/illustration_intro.png" 
                alt="Sé constante" 
                className="w-full h-full object-contain drop-shadow-sm"
                onError={(e) => { e.target.src = '/se_constante/illustration_mira.png'; }}
              />
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              La inconsistencia es el mayor combustible de los berrinches persistentes. Si un niño sabe que 1 de cada 4 veces sus quejas hacen que cedas, insistirá siempre. La consistencia crea un hogar predecible, tranquilo y seguro.
            </p>
          </div>

          {/* Start Action Button */}
          <button
            onClick={() => setCurrentStep(1)}
            className="w-full py-4 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Comenzar aprendizaje</span>
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* STEP 1: MIRA QUÉ PASA */}
      {currentStep === 1 && (
        <div className="p-4 flex flex-col gap-4 animate-fadeIn">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700">
              1. Mira qué pasa
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 1 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            La trampa de las reglas cambiantes
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Observa esta situación cotidiana. Fíjate en cómo cambiar las reglas según el humor o cansancio del adulto genera incertidumbre y quejas continuas.
          </p>

          {/* Comic Scene with Illustration */}
          <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-sm flex flex-col items-center">
            <div className="w-full h-52 relative rounded-2xl overflow-hidden bg-teal-50/50 flex items-center justify-center">
              <img 
                src="/se_constante/illustration_mira.png" 
                alt="Reglas cambiantes" 
                className="w-full h-full object-contain"
              />
            </div>

            {/* Dialogue Bubble */}
            <div className="mt-3 w-full bg-[#F0FDFA] border border-[#99F6E4] rounded-2xl p-3 flex items-start gap-2.5">
              <button
                onClick={() => playAudioPhrase("Lunes: Cero celular en la mesa. Martes: Bueno, unos minutos porque estoy cansado. Miércoles: ¡¿Por qué nunca me haces caso?!")}
                className="w-8 h-8 rounded-full bg-white text-teal-700 shadow-xs flex items-center justify-center flex-shrink-0 hover:bg-teal-50 transition-all cursor-pointer"
                title="Escuchar frase"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-teal-800 uppercase tracking-wide">
                  Mensajes contradictorios:
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 italic mt-0.5">
                  Lunes: “Cero celular en la mesa”.<br />
                  Martes: “Bueno, unos minutos porque estoy cansado”.<br />
                  Miércoles: “¡¿Por qué nunca me haces caso?!”
                </p>
              </div>
            </div>
          </div>

          {/* Did you know box */}
          <div className="bg-white rounded-2xl p-3.5 border border-amber-200/80 bg-amber-50/30 flex items-start gap-2.5 shadow-2xs">
            <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-black text-[#0F2942]">¿Sabías qué?</span>
              <p className="text-xs text-slate-600 leading-snug mt-0.5">
                El cerebro infantil busca patrones. Cuando las reglas cambian con el humor del adulto, el niño vive en incertidumbre y prueba los límites cada día.
              </p>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(2)}
            className="w-full py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
          >
            <span>Continuar a Elige</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* STEP 2: ELIGE */}
      {currentStep === 2 && (
        <div className="p-4 flex flex-col gap-4 animate-fadeIn">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700">
              2. Elige
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 2 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Cuando tu hijo insiste para romper un acuerdo, ¿qué promueve mayor paz?
          </h2>

          {/* Context Illustration */}
          <div className="w-full h-36 bg-gradient-to-b from-[#F0FDFA] to-white rounded-2xl border border-teal-100 flex items-center justify-center overflow-hidden p-2">
            <img 
              src="/se_constante/illustration_elige.png" 
              alt="Opciones de constancia" 
              className="h-full object-contain drop-shadow-xs"
              onError={(e) => { e.target.src = '/se_constante/illustration_mira.png'; }}
            />
          </div>

          {/* 3 Options with Visual Thumbnails */}
          <div className="flex flex-col gap-2.5">
            {/* Option A */}
            <button
              onClick={() => handleSelectStep2('a')}
              className={`w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                step2Selection === 'a'
                  ? 'bg-red-50 border-red-300 ring-2 ring-red-200'
                  : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                <img 
                  src="/se_constante/thumb_opt_a.png" 
                  alt="Opción A" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_mira.png'; }}
                />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-xs font-black text-[#0F2942]">Opción A</span>
                <p className="text-xs text-slate-700 leading-snug">
                  Ceder solo los días que estés de buen humor para que no sufra.
                </p>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                step2Selection === 'a' ? 'border-red-500 bg-red-500 text-white' : 'border-slate-300'
              }`}>
                {step2Selection === 'a' && <XCircle className="w-3.5 h-3.5" />}
              </div>
            </button>

            {/* Option B (Correct) */}
            <button
              onClick={() => handleSelectStep2('b')}
              className={`w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                step2Selection === 'b'
                  ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200'
                  : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                <img 
                  src="/se_constante/thumb_opt_b.png" 
                  alt="Opción B" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_elige.png'; }}
                />
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-black text-[#0F2942]">Opción B</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800">
                    Recomendada
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-snug">
                  Mantener la misma respuesta tranquila tanto el lunes como el domingo.
                </p>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                step2Selection === 'b' ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300'
              }`}>
                {step2Selection === 'b' && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
              </div>
            </button>

            {/* Option C */}
            <button
              onClick={() => handleSelectStep2('c')}
              className={`w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                step2Selection === 'c'
                  ? 'bg-red-50 border-red-300 ring-2 ring-red-200'
                  : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                <img 
                  src="/se_constante/thumb_opt_c.png" 
                  alt="Opción C" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_intro.png'; }}
                />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-xs font-black text-[#0F2942]">Opción C</span>
                <p className="text-xs text-slate-700 leading-snug">
                  Cambiar la regla sobre la marcha según cuánto llore.
                </p>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                step2Selection === 'c' ? 'border-red-500 bg-red-500 text-white' : 'border-slate-300'
              }`}>
                {step2Selection === 'c' && <XCircle className="w-3.5 h-3.5" />}
              </div>
            </button>
          </div>

          {/* Feedback banner */}
          {step2FeedbackVisible && (
            <div className={`rounded-2xl p-4 border animate-fadeIn ${
              step2Selection === 'b'
                ? 'bg-emerald-50/90 border-emerald-300 text-emerald-900'
                : 'bg-amber-50/90 border-amber-300 text-amber-900'
            }`}>
              <div className="flex items-start gap-2.5">
                {step2Selection === 'b' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <RotateCcw className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex flex-col">
                  <span className="text-xs font-black">
                    {step2Selection === 'b' ? '¡Exacto!' : '¡Probemos otra forma!'}
                  </span>
                  <p className="text-xs leading-snug mt-0.5">
                    {step2Selection === 'b'
                      ? '¡Perfecto! La previsibilidad reduce la ansiedad infantil y elimina la necesidad de probar los límites a diario.'
                      : step2Selection === 'a'
                      ? 'Crea confusión e inseguridad sobre cuándo la regla es real y cuándo no, disparando la insistencia.'
                      : 'Le enseña que el volumen o duración del llanto determina las reglas de la casa.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-2 mt-1">
            {step2FeedbackVisible && step2Selection !== 'b' && (
              <button
                onClick={handleRetryStep2}
                className="py-3 px-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reintentar</span>
              </button>
            )}

            <button
              onClick={() => setCurrentStep(3)}
              disabled={step2Selection !== 'b'}
              className={`flex-1 py-3.5 rounded-2xl font-black text-sm shadow-sm transition-all flex items-center justify-center gap-2 ${
                step2Selection === 'b'
                  ? 'bg-[#0D9488] hover:bg-[#0F766E] text-white cursor-pointer shadow-teal-200'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Continuar a Demostración</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: MIRA CÓMO SE HACE (COMIC PANELS) */}
      {currentStep === 3 && (
        <div className="p-4 flex flex-col gap-4 animate-fadeIn">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700">
              3. Mira cómo se hace
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 3 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Responder con la misma serenidad predecible
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Escucha estos tres momentos de cómo mantener la consistencia con tono afectuoso y pocas reglas de oro.
          </p>

          {/* 3 Comic Panels */}
          <div className="flex flex-col gap-3">
            {/* Panel 1: La regla de hoy es la misma de ayer */}
            <div className="bg-white rounded-2xl p-3 border border-teal-100 shadow-2xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-teal-800">
                  Paso 1: Mismo mensaje sin vacilar
                </span>
                <button
                  onClick={() => playAudioPhrase("Sé que tienes ganas de seguir, pero la regla de hoy es la misma de ayer. La hora de dormir no cambia.", 1)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    activeAudioPanel === 1
                      ? 'bg-teal-700 text-white animate-pulse'
                      : 'bg-teal-50 text-teal-800 hover:bg-teal-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{activeAudioPanel === 1 ? 'Reproduciendo...' : 'Escuchar'}</span>
                </button>
              </div>

              <div className="w-full h-36 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/se_constante/demo_panel_1.png" 
                  alt="Misma regla" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_intro.png'; }}
                />
              </div>

              <p className="text-xs text-slate-800 font-medium italic bg-teal-50/50 p-2.5 rounded-xl border border-teal-100/60">
                “Sé que tienes ganas de seguir, pero la regla de hoy es la misma de ayer. La hora de dormir no cambia.”
              </p>
            </div>

            {/* Panel 2: Contención empática */}
            <div className="bg-white rounded-2xl p-3 border border-teal-100 shadow-2xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-teal-800">
                  Paso 2: Contención empática sin romper el acuerdo
                </span>
                <button
                  onClick={() => playAudioPhrase("Entiendo tu molestia. Mañana volveremos a tener tiempo para jugar; ahora corresponde cenar juntos.", 2)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    activeAudioPanel === 2
                      ? 'bg-teal-700 text-white animate-pulse'
                      : 'bg-teal-50 text-teal-800 hover:bg-teal-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{activeAudioPanel === 2 ? 'Reproduciendo...' : 'Escuchar'}</span>
                </button>
              </div>

              <div className="w-full h-36 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/se_constante/demo_panel_2.png" 
                  alt="Contención empática" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_elige.png'; }}
                />
              </div>

              <p className="text-xs text-slate-800 font-medium italic bg-teal-50/50 p-2.5 rounded-xl border border-teal-100/60">
                “Entiendo tu molestia. Mañana volveremos a tener tiempo para jugar; ahora corresponde cenar juntos.”
              </p>
            </div>

            {/* Panel 3: Paz y previsibilidad */}
            <div className="bg-white rounded-2xl p-3 border border-teal-100 shadow-2xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-teal-800">
                  Paso 3: Paz y satisfacción en familia
                </span>
                <button
                  onClick={() => playAudioPhrase("¡Qué tranquilidad sentimos todos cuando los acuerdos se cumplen! Gracias por colaborar con alegría.", 3)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    activeAudioPanel === 3
                      ? 'bg-teal-700 text-white animate-pulse'
                      : 'bg-teal-50 text-teal-800 hover:bg-teal-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{activeAudioPanel === 3 ? 'Reproduciendo...' : 'Escuchar'}</span>
                </button>
              </div>

              <div className="w-full h-36 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/se_constante/demo_panel_3.png" 
                  alt="Paz y tranquilidad" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_listo.png'; }}
                />
              </div>

              <p className="text-xs text-slate-800 font-medium italic bg-teal-50/50 p-2.5 rounded-xl border border-teal-100/60">
                “¡Qué tranquilidad sentimos todos cuando los acuerdos se cumplen! Gracias por colaborar con alegría.”
              </p>
            </div>
          </div>

          {/* Coach Key Rule */}
          <div className="bg-gradient-to-r from-teal-700 to-[#0D9488] rounded-2xl p-3.5 text-white shadow-xs flex items-center gap-3">
            <Award className="w-7 h-7 flex-shrink-0 text-teal-100" />
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-wider text-teal-100">
                Regla de oro de la consistencia:
              </span>
              <p className="text-xs font-medium leading-snug mt-0.5 text-white/95">
                Es mejor tener 3 reglas que puedas sostener con serenidad todos los días, que 20 reglas que rompas por agotamiento a mitad de semana.
              </p>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(4)}
            className="w-full py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
          >
            <span>Continuar a Práctica</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* STEP 4: PRACTICA (4 TABS) */}
      {currentStep === 4 && (
        <div className="p-4 flex flex-col gap-3.5 animate-fadeIn">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700">
              4. Practica
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 4 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Selecciona una situación típica:
          </h2>

          {/* 4 Tabs Selector */}
          <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200">
            {Object.keys(activitiesData).map((key) => {
              const act = activitiesData[key];
              const isSelected = activeActivity === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveActivity(key)}
                  className={`py-2 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white text-teal-800 font-black shadow-xs border border-teal-200'
                      : 'text-slate-600 hover:text-slate-900 font-semibold'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg overflow-hidden bg-teal-50 border border-teal-100">
                    <img 
                      src={act.icon} 
                      alt={act.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = '/se_constante/thumb_opt_a.png'; }}
                    />
                  </div>
                  <span className="text-[11px] leading-tight truncate w-full text-center">
                    {act.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Activity Card */}
          {(() => {
            const currentAct = activitiesData[activeActivity];
            const currentSelection = step4Selections[activeActivity];
            const currentFeedbackVisible = step4FeedbackVisible[activeActivity];
            const selectedOpt = currentAct.options.find(o => o.id === currentSelection);

            return (
              <div className="bg-white rounded-3xl p-4 border border-teal-100 shadow-sm flex flex-col gap-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-teal-900 uppercase tracking-wide">
                    {currentAct.fullName}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">
                    Situación 1 de 4
                  </span>
                </div>

                {/* Scene illustration */}
                <div className="w-full h-40 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 relative">
                  <img 
                    src={currentAct.image} 
                    alt={currentAct.fullName} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = '/se_constante/illustration_elige.png'; }}
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs text-white p-2 rounded-xl text-xs font-medium">
                    {currentAct.sceneDescription}
                  </div>
                </div>

                <h3 className="text-sm font-extrabold text-[#0F2942] mt-0.5">
                  {currentAct.question}
                </h3>

                {/* Options List */}
                <div className="flex flex-col gap-2">
                  {currentAct.options.map((opt) => {
                    const isSelected = currentSelection === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectStep4(opt.id)}
                        className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                          isSelected
                            ? opt.isCorrect
                              ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200'
                              : 'bg-red-50 border-red-300 ring-2 ring-red-200'
                            : 'bg-white border-slate-200 hover:border-teal-300'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isSelected
                            ? opt.isCorrect ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-red-500 border-red-500 text-white'
                            : 'border-slate-300'
                        }`}>
                          {isSelected ? (
                            opt.isCorrect ? <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} /> : <XCircle className="w-3.5 h-3.5" />
                          ) : (
                            <span className="text-[10px] font-bold text-slate-400 uppercase">{opt.id}</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-800 leading-snug font-medium flex-1">
                          {opt.text}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Feedback */}
                {currentFeedbackVisible && selectedOpt && (
                  <div className={`rounded-2xl p-3.5 border animate-fadeIn ${
                    selectedOpt.isCorrect
                      ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                      : 'bg-amber-50/90 border-amber-300 text-amber-950'
                  }`}>
                    <div className="flex items-start gap-2">
                      {selectedOpt.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <RotateCcw className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex flex-col">
                        <span className="text-xs font-black">
                          {selectedOpt.isCorrect ? '¡Excelente elección!' : '¡Probemos otra alternativa!'}
                        </span>
                        <p className="text-xs leading-snug mt-0.5">
                          {selectedOpt.feedback}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Practice Reminder */}
                <div className="bg-teal-50/60 rounded-xl p-2.5 border border-teal-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-700 flex-shrink-0" />
                  <p className="text-[11px] text-teal-950 font-medium">
                    {currentAct.reminder}
                  </p>
                </div>

                {/* Retry action if incorrect */}
                {currentFeedbackVisible && !selectedOpt.isCorrect && (
                  <button
                    onClick={handleRetryStep4}
                    className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer self-start"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Intentar otra opción</span>
                  </button>
                )}
              </div>
            );
          })()}

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(5)}
            className="w-full py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
          >
            <span>Continuar a Pautas</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* STEP 5: PUEDES DECIR O HACER (2 COLUMNS) */}
      {currentStep === 5 && (
        <div className="p-4 flex flex-col gap-4 animate-fadeIn">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700">
              5. Puedes decir o hacer
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 5 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Claves para mantener la constancia en casa
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Aplica estas cuatro pautas prácticas para crear un entorno predecible y seguro sin agotarte.
          </p>

          {/* Banner Illustration */}
          <div className="w-full h-32 bg-gradient-to-r from-teal-100 to-teal-50 rounded-2xl overflow-hidden border border-teal-200 flex items-center justify-center">
            <img 
              src="/se_constante/illustration_puedes_banner.png" 
              alt="Pautas de constancia" 
              className="h-full object-contain"
              onError={(e) => { e.target.src = '/se_constante/illustration_elige.png'; }}
            />
          </div>

          {/* 4 Cards in 2 Columns */}
          <div className="grid grid-cols-2 gap-3">
            {/* Card 1: Pocas reglas */}
            <div className="bg-white rounded-2xl p-3 border border-teal-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/se_constante/card_pocas_reglas.png" 
                  alt="Pocas reglas" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_intro.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Pocas reglas</span>
                <button
                  onClick={() => playAudioPhrase("Elegimos 3 reglas de oro en casa y las cuidamos todos los días.")}
                  className="p-1 rounded-full text-teal-700 hover:bg-teal-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Elige solo 2 o 3 acuerdos que tengas la energía de cuidar siempre.
              </p>
            </div>

            {/* Card 2: Mismo mensaje */}
            <div className="bg-white rounded-2xl p-3 border border-teal-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/se_constante/card_mismo_mensaje.png" 
                  alt="Mismo mensaje" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_elige.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Mismo mensaje</span>
                <button
                  onClick={() => playAudioPhrase("La regla de hoy es exactamente la misma de ayer.")}
                  className="p-1 rounded-full text-teal-700 hover:bg-teal-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Usa las mismas palabras y tono sereno tanto el lunes como el domingo.
              </p>
            </div>

            {/* Card 3: Resiste cansancio */}
            <div className="bg-white rounded-2xl p-3 border border-teal-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/se_constante/card_resiste_cansancio.png" 
                  alt="Anticipa cansancio" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/demo_panel_1.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Anticipa fatiga</span>
                <button
                  onClick={() => playAudioPhrase("Aunque estoy cansado, mantengo el acuerdo para evitar el conflicto de mañana.")}
                  className="p-1 rounded-full text-teal-700 hover:bg-teal-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Recuerda que ceder por apuro hoy multiplica el conflicto de mañana.
              </p>
            </div>

            {/* Card 4: Firmeza con amor */}
            <div className="bg-white rounded-2xl p-3 border border-teal-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/se_constante/card_afecto_siempre.png" 
                  alt="Firmeza con amor" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_listo.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Firmeza y amor</span>
                <button
                  onClick={() => playAudioPhrase("La regla se mantiene firme, y mi abrazo siempre te acompaña.")}
                  className="p-1 rounded-full text-teal-700 hover:bg-teal-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                La regla no se rompe, pero el abrazo y la contención siempre están.
              </p>
            </div>
          </div>

          {/* Reminder Box */}
          <div className="bg-teal-50 rounded-2xl p-3.5 border border-teal-200 flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-teal-700 flex-shrink-0" />
            <p className="text-xs font-medium text-teal-950 leading-snug">
              Lo que haces de forma constante es lo que tu hijo recordará e integrará en su vida.
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(6)}
            className="w-full py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
          >
            <span>Continuar a Evita</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* STEP 6: EVITA (2x2 GRID) */}
      {currentStep === 6 && (
        <div className="p-4 flex flex-col gap-4 animate-fadeIn">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-rose-600">
              6. Evita
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 6 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Inconsistencias que alimentan la queja
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Identifica estas trampas cotidianas que confunden al niño e invitan a probar los límites.
          </p>

          {/* 2x2 Grid of Avoid Cards */}
          <div className="grid grid-cols-2 gap-3">
            {/* Card 1: Reglas según humor */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/se_constante/card_reglas_humor.png" 
                  alt="Reglas según humor" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_mira.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Reglas por humor</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                No seas permisivo un día y estricto y punitivo al siguiente.
              </p>
            </div>

            {/* Card 2: Ceder por cansancio */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/se_constante/card_ceder_agotamiento.png" 
                  alt="Ceder por cansancio" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/thumb_opt_a.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Ceder por fatiga</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Ceder enseña que el berrinche largo y ruidoso da resultados.
              </p>
            </div>

            {/* Card 3: Amenazas en el aire */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/se_constante/card_amenazas_sin_cumplir.png" 
                  alt="Amenazas en el aire" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/thumb_opt_c.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Amenazas al aire</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                No digas cosas que sabes que no vas a llevar a cabo.
              </p>
            </div>

            {/* Card 4: Culpa por la regla */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/se_constante/card_culpa_regla.png" 
                  alt="Culpa por la regla" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/se_constante/illustration_intro.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Culpa por regla</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                La previsibilidad no daña al niño; le da contención y calma.
              </p>
            </div>
          </div>

          {/* Key Principle Box */}
          <div className="bg-teal-50 rounded-2xl p-3.5 border border-teal-200 flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-teal-700 flex-shrink-0" />
            <p className="text-xs font-medium text-teal-950 leading-snug">
              Un padre predecible es un refugio seguro donde el niño no necesita pelear por el control.
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(7)}
            className="w-full py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
          >
            <span>Continuar a Pruébalo hoy</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* STEP 7: PRUÉBALO HOY */}
      {currentStep === 7 && (
        <div className="p-4 flex flex-col gap-4 animate-fadeIn">
          {/* Header Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-teal-700">
              7. Pruébalo hoy
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 7 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Tu misión de hoy: Una regla de oro blindada
          </h2>

          {/* Mission Card */}
          <div className="bg-gradient-to-b from-[#F0FDFA] to-white rounded-3xl p-5 border border-teal-200 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white shadow-2xs border border-teal-100 flex-shrink-0">
                <img 
                  src="/se_constante/illustration_mision.png" 
                  alt="Misión Sé constante" 
                  className="w-full h-full object-contain p-1"
                  onError={(e) => { e.target.src = '/se_constante/illustration_intro.png'; }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-teal-700 uppercase tracking-wide">
                  Misión en casa
                </span>
                <h3 className="text-base font-extrabold text-[#0F2942]">
                  Una Regla de Oro Blindada
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                  Elige UNA sola regla sencilla hoy (ej. lavarse dientes o apagar tele a la hora acordada) y mantén la misma respuesta todo el día.
                </p>
              </div>
            </div>

            {/* Duration Selector */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-teal-100">
              <span className="text-xs font-black text-[#0F2942] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-teal-700" />
                <span>¿Cuánto tiempo dedicarás?</span>
              </span>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <button
                  onClick={() => setSelectedDuration('2min')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedDuration === '2min'
                      ? 'bg-teal-50 border-teal-600 ring-2 ring-teal-200 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs font-black text-[#0F2942] block">2 minutos</span>
                  <span className="text-[10px] text-slate-500">Versión breve</span>
                </button>

                <button
                  onClick={() => setSelectedDuration('5min')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedDuration === '5min'
                      ? 'bg-teal-50 border-teal-600 ring-2 ring-teal-200 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs font-black text-[#0F2942] block">5 minutos</span>
                  <span className="text-[10px] text-slate-500">Tiempo completo</span>
                </button>
              </div>
            </div>

            {/* Moment of Day Selector */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-teal-100">
              <span className="text-xs font-black text-[#0F2942] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-teal-700" />
                <span>¿En qué momento del día lo harás?</span>
              </span>
              <div className="grid grid-cols-4 gap-1.5 mt-1">
                {[
                  { id: 'manana', label: 'Mañana', icon: Sun },
                  { id: 'tarde', label: 'Tarde', icon: Sunset },
                  { id: 'noche', label: 'Noche', icon: Moon },
                  { id: 'despues', label: 'Después', icon: Calendar }
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedMoment === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedMoment(item.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-teal-50 border-teal-600 ring-2 ring-teal-200 shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-teal-700' : 'text-slate-400'}`} />
                      <span className="text-[10px] font-bold text-[#0F2942]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Save to Plan Button */}
          <button
            onClick={handleSaveMission}
            className="w-full py-4 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
          >
            <CheckSquare className="w-5 h-5" strokeWidth={2.5} />
            <span>Añadir a Mi Plan</span>
          </button>
        </div>
      )}

      {/* STEP 8: ¡LISTO! (CELEBRATION) */}
      {currentStep === 8 && (
        <div className="p-4 flex flex-col gap-5 animate-fadeIn items-center text-center">
          {/* Main Celebration Card */}
          <div className="w-full bg-gradient-to-b from-[#F0FDFA] to-white rounded-3xl p-6 border border-teal-200 shadow-sm flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 mb-3 shadow-inner">
              <Award className="w-10 h-10" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold mb-2">
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
              <span>¡Misión guardada en Mi Plan!</span>
            </div>

            <h1 className="text-2xl font-black text-[#0F2942] tracking-tight">
              ¡Habilidad completada!
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xs leading-relaxed">
              Has completado la Habilidad 10: Sé constante. ¡Felicitaciones por completar las 10 habilidades de Crecer! Tu hogar ahora cuenta con una base sólida de previsibilidad y amor.
            </p>

            {/* Illustration */}
            <div className="w-44 h-44 my-4">
              <img 
                src="/se_constante/illustration_listo.png" 
                alt="Listo" 
                className="w-full h-full object-contain"
                onError={(e) => { e.target.src = '/se_constante/illustration_mision.png'; }}
              />
            </div>

            <div className="bg-white rounded-2xl p-3.5 border border-teal-100 w-full text-left flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Target className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-[#0F2942]">Próximo paso:</span>
                <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                  Mantén firme tu regla de oro seleccionada durante el día de hoy con calma y cariño, y luego registra tu experiencia en Mi Plan.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5 w-full">
            <button
              onClick={() => onGoToPlan ? onGoToPlan() : onComplete?.()}
              className="w-full py-4 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-black text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Ir a Mi Plan</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>

            <button
              onClick={() => onComplete?.()}
              className="w-full py-3.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition-all cursor-pointer"
            >
              <span>Volver a Quiero aprender</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
