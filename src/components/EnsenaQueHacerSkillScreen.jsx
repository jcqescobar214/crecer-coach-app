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

// Dots pagination count for Enseña qué hacer (9 steps: 0 through 8)
const TOTAL_DOTS = 9;

export default function EnsenaQueHacerSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 3 (Mira cómo se hace) audio / demo state ---
  const [activeAudioPanel, setActiveAudioPanel] = useState(null);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('correr'); // 'correr' | 'gritar' | 'tirar' | 'hablar'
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
      recordLearningStep('ensena_que_hacer', 'elige_alternativa', 'identificado');
    } else {
      recordLearningStep('ensena_que_hacer', 'elige_alternativa', 'practicando');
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
      recordLearningStep('ensena_que_hacer', `practica_${activeActivity}`, 'identificado');
    } else {
      recordLearningStep('ensena_que_hacer', `practica_${activeActivity}`, 'practicando');
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  // Step 7 confirmation handler
  const handleSaveMission = () => {
    const habitData = {
      id: 'ensena_conducta_alternativa',
      habitKey: 'ensena_conducta_alternativa',
      skillId: 'ensena_que_hacer',
      title: `${selectedDuration === '2min' ? '2' : '5'} min: Cambia un "NO" por una acción positiva`,
      skillTitle: 'Enseña qué hacer',
      description: 'Cada vez que estés por decir "¡No hagas eso!", transfórmalo en la acción concreta que sí esperas ver en ese momento.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' 
                : selectedMoment === 'tarde' ? 'Tarde' 
                : selectedMoment === 'noche' ? 'Noche' 
                : 'Elegir después',
      status: 'Pendiente',
      icon: '/ensena_que_hacer/demo_panel_1.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('ensena_que_hacer', 'mision_programada', 'completado');
    setCurrentStep(8); // Ir a pantalla ¡Listo!
  };

  // Practice activities definitions for Step 4
  const activitiesData = {
    correr: {
      name: 'Pasillo',
      fullName: 'Correr a toda velocidad en pasillo',
      icon: '/ensena_que_hacer/tab_correr.png',
      image: '/ensena_que_hacer/practica_correr.png',
      sceneDescription: 'Tu hijo corre a toda prisa en un piso liso y resbaloso.',
      question: '3. ¿Cuál es la alternativa positiva?',
      options: [
        { 
          id: 'a', 
          text: 'A. “Camina despacito y toma mi mano para cruzar este pasillo con cuidado.”', 
          isCorrect: true, 
          feedback: '¡Exacto! Sustituyes el correr por caminar despacio y tomar la mano con seguridad.' 
        },
        { 
          id: 'b', 
          text: 'B. “¡Que no corras te dije!”', 
          isCorrect: false, 
          feedback: 'El niño solo escucha la palabra “corras” y suele acelerar en automático.' 
        },
        { 
          id: 'c', 
          text: 'C. Hacerle una zancadilla o jalarlo para detenerlo.', 
          isCorrect: false, 
          feedback: 'Peligroso, hostil e inadecuado para la confianza en el hogar.' 
        }
      ],
      reminder: 'Decir a sus pies qué hacer (\"camina despacio\") activa la corteza motriz correcta.'
    },
    gritar: {
      name: 'Gritos',
      fullName: 'Gritos agudos en el auto o la sala',
      icon: '/ensena_que_hacer/tab_gritar.png',
      image: '/ensena_que_hacer/practica_gritar.png',
      sceneDescription: 'Grita fuertemente en el auto mientras intentas concentrarte.',
      question: '3. ¿Cómo redirigir su voz?',
      options: [
        { 
          id: 'a', 
          text: 'A. “Dímelo en un susurro como si fuera un secreto para que pueda escucharte bien.”', 
          isCorrect: true, 
          feedback: '¡Brillante! El susurro es una conducta incompatible con el grito y le resulta lúdico.' 
        },
        { 
          id: 'b', 
          text: 'B. “¡Cállate ya que me vas a hacer chocar!”', 
          isCorrect: false, 
          feedback: 'Aumenta los decibeles de tensión y pánico en el vehículo.' 
        },
        { 
          id: 'c', 
          text: 'C. Subir el volumen de la radio al máximo para tapar su voz.', 
          isCorrect: false, 
          feedback: 'Sobrecarga sensorial que empeora la desregulación de todos.' 
        }
      ],
      reminder: 'El susurro o \"voz de ratoncito\" sustituye el volumen alto mediante el juego.'
    },
    tirar: {
      name: 'Lanzar',
      fullName: 'Tirar bloques o juguetes pesados',
      icon: '/ensena_que_hacer/tab_tirar.png',
      image: '/ensena_que_hacer/practica_tirar.png',
      sceneDescription: 'Lanza cojines o bloques de madera hacia las personas.',
      question: '3. ¿Qué conducta alternativa le ofreces?',
      options: [
        { 
          id: 'a', 
          text: 'A. “Si quieres lanzar, lanza esta pelota blanda adentro de la cesta de ropa.”', 
          isCorrect: true, 
          feedback: '¡Excelente! Canalizas la necesidad motora de lanzar hacia un objetivo seguro y divertido.' 
        },
        { 
          id: 'b', 
          text: 'B. “¡Deja de ser tan agresivo!”', 
          isCorrect: false, 
          feedback: 'Etiqueta al niño negativamente en vez de orientar su energía motriz.' 
        },
        { 
          id: 'c', 
          text: 'C. Quitarle todo y encerrarlo en su habitación.', 
          isCorrect: false, 
          feedback: 'Aislamiento punitivo que no enseña el uso constructivo de los objetos.' 
        }
      ],
      reminder: 'Ofrecer una diana segura (\"lanza a la cesta\") permite descargar la energía sin peligro.'
    },
    hablar: {
      name: 'Interrumpir',
      fullName: 'Interrumpir jalando de la ropa al hablar',
      icon: '/ensena_que_hacer/tab_hablar.png',
      image: '/ensena_que_hacer/practica_hablar.png',
      sceneDescription: 'Jala de tu ropa insistentemente mientras estás conversando con otra persona.',
      question: '3. ¿Cómo enseñarle a pedir la palabra con respeto?',
      options: [
        { 
          id: 'a', 
          text: 'A. “Pon tu mano en mi hombro para saber que quieres hablar y en cuanto termine la frase te atiendo.”', 
          isCorrect: true, 
          feedback: '¡Fantástico! Crea un código corporal de espera respetuoso, visible y muy eficaz.' 
        },
        { 
          id: 'b', 
          text: 'B. “¡No interrumpas a los adultos cuando hablan!”', 
          isCorrect: false, 
          feedback: 'Le hace sentir invisible y aumentará los tirones para llamar la atención.' 
        },
        { 
          id: 'c', 
          text: 'C. Ignorarlo por completo hasta que se canse de jalar.', 
          isCorrect: false, 
          feedback: 'El niño escalará al llanto o al grito para forzar la respuesta del adulto.' 
        }
      ],
      reminder: 'Un gesto físico acordado (mano en el hombro) entrena la paciencia de forma tangible.'
    }
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4] flex flex-col max-w-md mx-auto w-full relative pb-8 select-none font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-emerald-100 px-4 py-3 flex items-center justify-between">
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
          <span className="text-[11px] font-semibold text-emerald-600">
            Habilidad 9 de 10
          </span>
        </div>
        <div className="w-10 h-10" />
      </header>

      {/* Pagination Dots (Only visible from step 1 to 7) */}
      {currentStep > 0 && currentStep < 8 && (
        <div className="flex items-center justify-center gap-1.5 py-2.5 bg-white border-b border-emerald-50">
          {Array.from({ length: TOTAL_DOTS - 1 }).map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i + 1 === currentStep 
                  ? 'w-6 bg-[#10B981]' 
                  : i + 1 < currentStep 
                  ? 'w-2 bg-emerald-300' 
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
          <div className="bg-gradient-to-b from-[#ECFDF5] to-white rounded-3xl p-5 border border-[#A7F3D0] shadow-sm flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-emerald-700 text-xs font-bold border border-emerald-200 shadow-xs mb-3">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Habilidad 9 de 10</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-[#0F2942] tracking-tight">
              Enseña qué hacer
            </h1>
            <p className="text-sm font-semibold text-emerald-700 mt-0.5">
              Conductas alternativas positivas
            </p>

            {/* Illustration */}
            <div className="w-48 h-48 my-3 relative">
              <img 
                src="/ensena_que_hacer/illustration_intro.png" 
                alt="Enseña qué hacer" 
                className="w-full h-full object-contain drop-shadow-sm"
                onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_mira.png'; }}
              />
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              El cerebro infantil no puede procesar un vacío de conducta. Decir "¡no corras!" o "¡no grites!" solo resalta la palabra negativa. Tu hijo necesita saber con qué movimiento exacto reemplazar esa energía.
            </p>
          </div>

          {/* Start Action Button */}
          <button
            onClick={() => setCurrentStep(1)}
            className="w-full py-4 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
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
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
              1. Mira qué pasa
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 1 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            El bombardeo de prohibiciones
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Observa esta situación cotidiana. Fíjate en cómo las órdenes en negativo saturan al niño sin ofrecerle una salida motriz constructiva.
          </p>

          {/* Comic Scene with Illustration */}
          <div className="bg-white rounded-3xl p-4 border border-emerald-100 shadow-sm flex flex-col items-center">
            <div className="w-full h-52 relative rounded-2xl overflow-hidden bg-emerald-50/50 flex items-center justify-center">
              <img 
                src="/ensena_que_hacer/illustration_mira.png" 
                alt="Bombardeo de órdenes negativas" 
                className="w-full h-full object-contain"
              />
            </div>

            {/* Dialogue Bubble */}
            <div className="mt-3 w-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-3 flex items-start gap-2.5">
              <button
                onClick={() => playAudioPhrase("¡NO CORRAS! ¡NO TOQUES ESO! ¡NO GRITES EN LA CASA!")}
                className="w-8 h-8 rounded-full bg-white text-emerald-600 shadow-xs flex items-center justify-center flex-shrink-0 hover:bg-emerald-50 transition-all cursor-pointer"
                title="Escuchar frase"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
                  Prohibiciones continuas:
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 italic mt-0.5">
                  “¡NO CORRAS! ¡NO TOQUES ESO! ¡NO GRITES EN LA CASA!”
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
                Cuando reemplazas una orden negativa por una conducta alternativa positiva, la tasa de cooperación infantil aumenta más de un 70% a la primera indicación.
              </p>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(2)}
            className="w-full py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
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
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
              2. Elige
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 2 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Tu hijo tira bloques por los aires. ¿Qué indicación enseña la alternativa?
          </h2>

          {/* Context Illustration */}
          <div className="w-full h-36 bg-gradient-to-b from-[#ECFDF5] to-white rounded-2xl border border-emerald-100 flex items-center justify-center overflow-hidden p-2">
            <img 
              src="/ensena_que_hacer/illustration_elige.png" 
              alt="Opciones de conducta alternativa" 
              className="h-full object-contain drop-shadow-xs"
              onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_mira.png'; }}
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
                  : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                <img 
                  src="/ensena_que_hacer/thumb_opt_a.png" 
                  alt="Opción A" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_mira.png'; }}
                />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-xs font-black text-[#0F2942]">Opción A</span>
                <p className="text-xs text-slate-700 leading-snug">
                  “¡Deja de tirar todo al piso ahora mismo!”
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
                  : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                <img 
                  src="/ensena_que_hacer/thumb_opt_b.png" 
                  alt="Opción B" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_elige.png'; }}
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
                  “Los bloques ruedan por la alfombra o los guardamos en la caja, por favor.”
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
                  : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                <img 
                  src="/ensena_que_hacer/thumb_opt_c.png" 
                  alt="Opción C" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_intro.png'; }}
                />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-xs font-black text-[#0F2942]">Opción C</span>
                <p className="text-xs text-slate-700 leading-snug">
                  “Si vuelves a tirar eso te quito todos los juguetes.”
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
                      ? '¡Brillante! Le dices exactamente cómo sí se usa el objeto y cuál es la alternativa segura para jugar.'
                      : step2Selection === 'a'
                      ? 'Le recuerda el acto negativo sin darle un cauce constructivo a su energía motriz.'
                      : 'Es una amenaza reactiva que aumenta el conflicto y no le enseña la conducta motriz adecuada.'}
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
                  ? 'bg-[#10B981] hover:bg-[#059669] text-white cursor-pointer shadow-emerald-200'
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
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
              3. Mira cómo se hace
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 3 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Transformar un "NO" en una indicación de acción
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Escucha estos tres momentos de cómo convertir prohibiciones en indicaciones motoras positivas y amables.
          </p>

          {/* 3 Comic Panels */}
          <div className="flex flex-col gap-3">
            {/* Panel 1: Pies que caminan despacio */}
            <div className="bg-white rounded-2xl p-3 border border-emerald-100 shadow-2xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-700">
                  Paso 1: Indicar la acción a los pies
                </span>
                <button
                  onClick={() => playAudioPhrase("En la casa usamos pies que caminan despacio a mi lado.", 1)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    activeAudioPanel === 1
                      ? 'bg-emerald-600 text-white animate-pulse'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{activeAudioPanel === 1 ? 'Reproduciendo...' : 'Escuchar'}</span>
                </button>
              </div>

              <div className="w-full h-36 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/ensena_que_hacer/demo_panel_1.png" 
                  alt="Pies despacio" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_intro.png'; }}
                />
              </div>

              <p className="text-xs text-slate-800 font-medium italic bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/60">
                “En la casa usamos pies que caminan despacio a mi lado.”
              </p>
            </div>

            {/* Panel 2: Voz suave y bajita */}
            <div className="bg-white rounded-2xl p-3 border border-emerald-100 shadow-2xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-700">
                  Paso 2: Indicar la acción a la voz
                </span>
                <button
                  onClick={() => playAudioPhrase("Háblame con voz suave y bajita para poder entender lo que necesitas.", 2)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    activeAudioPanel === 2
                      ? 'bg-emerald-600 text-white animate-pulse'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{activeAudioPanel === 2 ? 'Reproduciendo...' : 'Escuchar'}</span>
                </button>
              </div>

              <div className="w-full h-36 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/ensena_que_hacer/demo_panel_2.png" 
                  alt="Voz bajita" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_elige.png'; }}
                />
              </div>

              <p className="text-xs text-slate-800 font-medium italic bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/60">
                “Háblame con voz suave y bajita para poder entender lo que necesitas.”
              </p>
            </div>

            {/* Panel 3: Elogiar el cambio inmediato */}
            <div className="bg-white rounded-2xl p-3 border border-emerald-100 shadow-2xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-700">
                  Paso 3: Elogiar el cambio de conducta de inmediato
                </span>
                <button
                  onClick={() => playAudioPhrase("¡Qué bien caminas despacio y me hablas bajito! Me encanta cuando colaboramos así.", 3)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    activeAudioPanel === 3
                      ? 'bg-emerald-600 text-white animate-pulse'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{activeAudioPanel === 3 ? 'Reproduciendo...' : 'Escuchar'}</span>
                </button>
              </div>

              <div className="w-full h-36 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/ensena_que_hacer/demo_panel_3.png" 
                  alt="Elogio al cambio" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_listo.png'; }}
                />
              </div>

              <p className="text-xs text-slate-800 font-medium italic bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/60">
                “¡Qué bien caminas despacio y me hablas bajito! Me encanta cuando colaboramos así.”
              </p>
            </div>
          </div>

          {/* Coach Key Rule */}
          <div className="bg-gradient-to-r from-emerald-600 to-[#10B981] rounded-2xl p-3.5 text-white shadow-xs flex items-center gap-3">
            <Award className="w-7 h-7 flex-shrink-0 text-emerald-100" />
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-100">
                Regla de oro de la conducta positiva:
              </span>
              <p className="text-xs font-medium leading-snug mt-0.5 text-white/95">
                Convierte cada prohibición en una acción física que sus manos o pies sí puedan realizar de inmediato.
              </p>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(4)}
            className="w-full py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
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
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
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
                      ? 'bg-white text-emerald-700 font-black shadow-xs border border-emerald-200'
                      : 'text-slate-600 hover:text-slate-900 font-semibold'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg overflow-hidden bg-emerald-50 border border-emerald-100">
                    <img 
                      src={act.icon} 
                      alt={act.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = '/ensena_que_hacer/thumb_opt_a.png'; }}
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
              <div className="bg-white rounded-3xl p-4 border border-emerald-100 shadow-sm flex flex-col gap-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-800 uppercase tracking-wide">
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
                    onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_elige.png'; }}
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
                            : 'bg-white border-slate-200 hover:border-emerald-300'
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
                <div className="bg-emerald-50/60 rounded-xl p-2.5 border border-emerald-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <p className="text-[11px] text-emerald-900 font-medium">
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
            className="w-full py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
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
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
              5. Puedes decir o hacer
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 5 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Pautas para enseñar conductas positivas
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Aplica estas cuatro pautas prácticas para guiar el movimiento y la energía de tu hijo con claridad y afecto.
          </p>

          {/* Banner Illustration */}
          <div className="w-full h-32 bg-gradient-to-r from-emerald-100 to-emerald-50 rounded-2xl overflow-hidden border border-emerald-200 flex items-center justify-center">
            <img 
              src="/ensena_que_hacer/illustration_puedes_banner.png" 
              alt="Pautas de conducta alternativa" 
              className="h-full object-contain"
              onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_elige.png'; }}
            />
          </div>

          {/* 4 Cards in 2 Columns */}
          <div className="grid grid-cols-2 gap-3">
            {/* Card 1: Sustituye el No */}
            <div className="bg-white rounded-2xl p-3 border border-emerald-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/ensena_que_hacer/card_sustituye_no.png" 
                  alt="Sustituye el No" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_intro.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Sustituye el “No”</span>
                <button
                  onClick={() => playAudioPhrase("Camina despacio a mi lado por el pasillo.")}
                  className="p-1 rounded-full text-emerald-600 hover:bg-emerald-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Cambia "no corras" por "camina despacio a mi lado".
              </p>
            </div>

            {/* Card 2: Nombra el cuerpo */}
            <div className="bg-white rounded-2xl p-3 border border-emerald-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/ensena_que_hacer/card_nombra_cuerpo.png" 
                  alt="Nombra el cuerpo" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_elige.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Nombra el cuerpo</span>
                <button
                  onClick={() => playAudioPhrase("Las manos van en los bolsillos o en la baranda.")}
                  className="p-1 rounded-full text-emerald-600 hover:bg-emerald-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Indica con claridad qué hacer con las manos, los pies o la voz.
              </p>
            </div>

            {/* Card 3: Canal seguro */}
            <div className="bg-white rounded-2xl p-3 border border-emerald-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/ensena_que_hacer/card_salida_segura.png" 
                  alt="Canal seguro" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/demo_panel_1.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Canal seguro</span>
                <button
                  onClick={() => playAudioPhrase("Si quieres saltar, salta en este cojín de la alfombra.")}
                  className="p-1 rounded-full text-emerald-600 hover:bg-emerald-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Da una opción compatible con la energía física que está sintiendo.
              </p>
            </div>

            {/* Card 4: Elogia el cambio */}
            <div className="bg-white rounded-2xl p-3 border border-emerald-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <img 
                  src="/ensena_que_hacer/card_reconoce_cambio.png" 
                  alt="Elogia el cambio" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_listo.png'; }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">Elogia el cambio</span>
                <button
                  onClick={() => playAudioPhrase("¡Eso es! Qué bien caminaste despacio, muchas gracias.")}
                  className="p-1 rounded-full text-emerald-600 hover:bg-emerald-50 transition-all cursor-pointer"
                  title="Escuchar ejemplo"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Apenas adopte la conducta positiva, reconóceselo con una sonrisa cálida.
              </p>
            </div>
          </div>

          {/* Reminder Box */}
          <div className="bg-emerald-50 rounded-2xl p-3.5 border border-emerald-200 flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <p className="text-xs font-medium text-emerald-900 leading-snug">
              Guiar es mostrar el camino que sí se debe pisar, no solo poner carteles de prohibido pasar.
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(6)}
            className="w-full py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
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
            Costumbres que bloquean la conducta alternativa
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 -mt-2 leading-relaxed">
            Identifica estas reacciones habituales que generan frustración y aumentan las conductas problemáticas.
          </p>

          {/* 2x2 Grid of Avoid Cards */}
          <div className="grid grid-cols-2 gap-3">
            {/* Card 1: Bombardeo de No */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/ensena_que_hacer/card_bombardeo_no.png" 
                  alt="Bombardeo de No" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_mira.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Muchos “No”</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Evita pasar el día diciendo no toques, no saltes, no grites.
              </p>
            </div>

            {/* Card 2: Asumir que ya sabe */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/ensena_que_hacer/card_asumir_sabe.png" 
                  alt="Asumir que ya sabe" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/thumb_opt_a.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Asumir que sabe</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                No des por sentado que el niño sabe cómo actuar en vez de.
              </p>
            </div>

            {/* Card 3: Discursos abstractos */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/ensena_que_hacer/card_discursos_largos.png" 
                  alt="Discursos abstractos" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/thumb_opt_c.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Discurso vago</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Decir "sé educado" no le dice a sus músculos qué hacer.
              </p>
            </div>

            {/* Card 4: Prohibir sin opción */}
            <div className="bg-white rounded-2xl p-3 border border-rose-100 shadow-2xs flex flex-col gap-2">
              <div className="w-full h-24 bg-rose-50/50 rounded-xl overflow-hidden border border-rose-100">
                <img 
                  src="/ensena_que_hacer/card_prohibir_sin_canal.png" 
                  alt="Prohibir sin opción" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_intro.png'; }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                <span className="text-xs font-black text-[#0F2942]">Sin alternativa</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                No bloquees una conducta sin ofrecer un juego o salida segura.
              </p>
            </div>
          </div>

          {/* Key Principle Box */}
          <div className="bg-emerald-50 rounded-2xl p-3.5 border border-emerald-200 flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <p className="text-xs font-medium text-emerald-950 leading-snug">
              Un niño ocupado en una conducta positiva no tiene tiempo de incurrir en la negativa.
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentStep(7)}
            className="w-full py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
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
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
              7. Pruébalo hoy
            </span>
            <span className="text-xs font-semibold text-slate-400">Paso 7 de 7</span>
          </div>

          <h2 className="text-xl font-black text-[#0F2942] tracking-tight">
            Tu misión de hoy: Cambia 1 "NO" por una acción positiva
          </h2>

          {/* Mission Card */}
          <div className="bg-gradient-to-b from-[#ECFDF5] to-white rounded-3xl p-5 border border-emerald-200 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white shadow-2xs border border-emerald-100 flex-shrink-0">
                <img 
                  src="/ensena_que_hacer/illustration_mision.png" 
                  alt="Misión Enseña qué hacer" 
                  className="w-full h-full object-contain p-1"
                  onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_intro.png'; }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-emerald-700 uppercase tracking-wide">
                  Misión en casa
                </span>
                <h3 className="text-base font-extrabold text-[#0F2942]">
                  Cambia 1 "NO" por Acción Positiva
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                  Cada vez que estés por decir "¡No hagas eso!", transfórmalo en la acción concreta que sí esperas ver en ese momento.
                </p>
              </div>
            </div>

            {/* Duration Selector */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-emerald-100">
              <span className="text-xs font-black text-[#0F2942] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>¿Cuánto tiempo dedicarás?</span>
              </span>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <button
                  onClick={() => setSelectedDuration('2min')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedDuration === '2min'
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200 shadow-2xs'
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
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs font-black text-[#0F2942] block">5 minutos</span>
                  <span className="text-[10px] text-slate-500">Tiempo completo</span>
                </button>
              </div>
            </div>

            {/* Moment of Day Selector */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-emerald-100">
              <span className="text-xs font-black text-[#0F2942] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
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
                          ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200 shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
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
            className="w-full py-4 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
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
          <div className="w-full bg-gradient-to-b from-[#ECFDF5] to-white rounded-3xl p-6 border border-emerald-200 shadow-sm flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-3 shadow-inner">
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
              Has dominado la Habilidad 9: Enseña qué hacer. Al orientar sus movimientos con indicaciones positivas, la armonía en casa florece.
            </p>

            {/* Illustration */}
            <div className="w-44 h-44 my-4">
              <img 
                src="/ensena_que_hacer/illustration_listo.png" 
                alt="Listo" 
                className="w-full h-full object-contain"
                onError={(e) => { e.target.src = '/ensena_que_hacer/illustration_mision.png'; }}
              />
            </div>

            <div className="bg-white rounded-2xl p-3.5 border border-emerald-100 w-full text-left flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Target className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-[#0F2942]">Próximo paso:</span>
                <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                  Reemplaza hoy al menos una orden negativa por una indicación de acción motriz concreta y luego registra tu experiencia en Mi Plan.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5 w-full">
            <button
              onClick={() => onGoToPlan ? onGoToPlan() : onComplete?.()}
              className="w-full py-4 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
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
