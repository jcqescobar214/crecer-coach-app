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

export default function HablaClaroSkillScreen({ onBack, onComplete, onGoToPlan }) {
  // Step index: 0 = Intro, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace, 
  // 4 = Practica, 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(0);

  // --- Step 2 (Elige) state ---
  const [step2Selection, setStep2Selection] = useState(null); // 'a' | 'b' | 'c'
  const [step2FeedbackVisible, setStep2FeedbackVisible] = useState(false);

  // --- Step 4 (Practica) state ---
  const [activeActivity, setActiveActivity] = useState('guardar_carro');
  const [step4Selections, setStep4Selections] = useState({});
  const [step4FeedbackVisible, setStep4FeedbackVisible] = useState({});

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

  // Step 2 selection handler
  const handleSelectStep2 = (optionId) => {
    setStep2Selection(optionId);
    setStep2FeedbackVisible(true);
    if (optionId === 'b') {
      recordLearningStep('habla_claro', 'elige_instruccion', 'identificado');
    } else {
      recordLearningStep('habla_claro', 'elige_instruccion', 'practicando');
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
    const isCorrect = (activeActivity === 'guardar_carro' && optionId === 'a') ||
                      (activeActivity === 'correr_casa' && optionId === 'c') ||
                      (activeActivity === 'guardar_zapatos' && optionId === 'a') ||
                      (activeActivity === 'cepillarse' && optionId === 'b');
    if (isCorrect) {
      recordLearningStep('habla_claro', `practica_${activeActivity}`, 'identificado');
    } else {
      recordLearningStep('habla_claro', `practica_${activeActivity}`, 'practicando');
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4FeedbackVisible(prev => ({ ...prev, [activeActivity]: false }));
  };

  // Step 7 confirmation handler
  const handleSaveMission = () => {
    const habitData = {
      id: 'habla_claro_mision_instruccion',
      habitKey: 'habla_claro_mision_instruccion',
      skillId: 'habla_claro',
      title: 'Da una instrucción clara',
      skillTitle: 'Habla claro',
      description: 'Busca un momento cotidiano en el que necesites pedirle algo a tu hijo. Acércate, habla con calma y pide una sola acción concreta. Dale tiempo para responder y reconoce lo que haga bien.',
      duration: selectedDuration === '2min' ? '2 minutos' : '5 minutos',
      durationMinutes: selectedDuration === '2min' ? 2 : 5,
      timeOfDay: selectedMoment === 'manana' ? 'Mañana' 
                : selectedMoment === 'tarde' ? 'Tarde' 
                : selectedMoment === 'noche' ? 'Noche' 
                : 'Elegir después',
      status: 'Pendiente',
      icon: '/habla_claro/card_acercate.png'
    };
    savePlanHabit(habitData);
    recordLearningStep('habla_claro', 'mision_programada', 'completado');
    setCurrentStep(8); // Ir a pantalla ¡Listo!
  };

  // Practice activities definitions for Step 4
  const activitiesData = {
    guardar_carro: {
      name: 'Guardar un carro',
      icon: '/habla_claro/tab_carro.png',
      image: '/habla_claro/practica_carro.png',
      sceneDescription: 'El niño juega con un carro rojo. La mamá está cerca.',
      question: '¿Qué podrías decir?',
      options: [
        { id: 'a', text: 'A. Pon el carro rojo en la caja, por favor.', isCorrect: true, feedback: '¡Muy bien! Pediste una sola acción concreta; recuerda acercarte, hablar con calma y esperar.' },
        { id: 'b', text: 'B. ¡Guarda todo de inmediato!', isCorrect: false, feedback: 'Pedir que guarde todo puede resultar demasiado amplio. Elige una acción concreta y posible.' },
        { id: 'c', text: 'C. No dejes el carro ahí.', isCorrect: false, feedback: 'Decir lo que no debe hacer no indica qué hacer. Formula la petición en positivo.' }
      ]
    },
    correr_casa: {
      name: 'Correr dentro de la casa',
      icon: '/habla_claro/tab_correr.png',
      image: '/habla_claro/practica_correr.png',
      sceneDescription: 'El niño corre dentro de la casa. La mamá se acerca para hablarle.',
      question: '¿Qué podrías decir?',
      options: [
        { id: 'a', text: 'A. No corras por la casa.', isCorrect: false, feedback: 'La prohibición sola no explica la alternativa. Pide la conducta que quieres ver.' },
        { id: 'b', text: 'B. ¡Pórtate bien ahora!', isCorrect: false, feedback: '«Pórtate bien» es impreciso; di exactamente qué debe hacer.' },
        { id: 'c', text: 'C. Camina despacio a mi lado, por favor.', isCorrect: true, feedback: '¡Muy bien! Describiste la acción esperada de forma concreta y positiva.' }
      ]
    },
    guardar_zapatos: {
      name: 'Guardar zapatos',
      icon: '/habla_claro/tab_zapatos.png',
      image: '/habla_claro/practica_zapatos.png',
      sceneDescription: 'El niño acaba de quitarse los zapatos.',
      question: '¿Qué podrías decir?',
      options: [
        { id: 'a', text: 'A. Pon tus zapatos en el estante, por favor.', isCorrect: true, feedback: '¡Eso es! Una acción concreta, con palabras que puede comprender.' },
        { id: 'b', text: 'B. Guarda los zapatos, acomoda la ropa y recoge tu cuarto.', isCorrect: false, feedback: 'Dar varias instrucciones juntas dificulta saber por dónde empezar. Pide una a la vez.' },
        { id: 'c', text: 'C. Deja todo organizado.', isCorrect: false, feedback: '«Todo organizado» no señala una acción observable. Especifica qué debe hacer.' }
      ]
    },
    cepillarse: {
      name: 'Cepillarse',
      icon: '/habla_claro/tab_cepillarse.png',
      image: '/habla_claro/practica_cepillarse.png',
      sceneDescription: 'El niño está en el baño, con el cepillo al alcance.',
      question: '¿Qué podrías decir?',
      options: [
        { id: 'a', text: 'A. ¡Apúrate, lávate, péinate y vístete!', isCorrect: false, feedback: 'Son demasiadas demandas en un solo momento. Selecciona el primer paso.' },
        { id: 'b', text: 'B. Toma tu cepillo, por favor.', isCorrect: true, feedback: '¡Muy bien! Pediste un paso sencillo y concreto. Ahora dale tiempo para responder.' },
        { id: 'c', text: 'C. No te demores más.', isCorrect: false, feedback: 'La frase comunica presión, pero no la acción concreta esperada.' }
      ]
    }
  };

  const currentActivityData = activitiesData[activeActivity];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Header Fijo */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer"
          aria-label="Volver"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
        </button>

        <div className="flex flex-col items-center">
          <span className="text-xs font-black tracking-wider text-teal-800 uppercase">
            Habilidad 3 de 9
          </span>
          <div className="flex items-center gap-1.5 mt-1">
            {Array.from({ length: TOTAL_DOTS }).map((_, idx) => (
              <div 
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentStep 
                    ? 'w-5 bg-[#00A896]' 
                    : idx < currentStep 
                    ? 'w-1.5 bg-[#00A896]/50' 
                    : 'w-1.5 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Contenido Principal con Contenedor Responsivo Móvil */}
      <main className="flex-1 max-w-md mx-auto w-full p-4 flex flex-col justify-between">
        
        {/* PASO 0: INTRO - ¿POR QUÉ ES IMPORTANTE? */}
        {currentStep === 0 && (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <div className="text-center pt-2">
              <span className="text-xs font-black tracking-wider text-teal-800 uppercase bg-[#EBF7F5] px-3 py-1 rounded-full border border-[#B2EBF2]">
                Habilidad 3 de 9
              </span>
              <h1 className="text-2xl font-black text-[#0F2942] mt-2">
                Habla claro
              </h1>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">
                Instrucciones concretas y comprensibles
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm">
              <img 
                src="/habla_claro/illustration_intro.png" 
                alt="Habla claro con tu hijo" 
                className="w-full h-auto object-cover max-h-64"
              />
            </div>

            <div className="bg-[#EBF7F5] rounded-3xl p-5 border border-[#B2EBF2] shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">💡</span>
                <h2 className="text-sm font-black text-teal-950 uppercase tracking-wide">
                  ¿Por qué es importante?
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                Cuando te acercas a tu hijo y le dices con calma qué necesitas que haga, le ayudas a comprender mejor tu petición. Usa palabras sencillas, pide una sola acción y dale tiempo para responder.
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-[#00A896] hover:bg-[#008f80] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-2"
            >
              <span>¡Vamos a empezar!</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* PASO 1: MIRA QUÉ PASA */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div>
              <span className="text-xs font-black tracking-wider text-teal-800 uppercase">
                1. Mira qué pasa
              </span>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Observa cómo la mamá le da instrucciones a su hijo mientras juega.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm relative">
              <img 
                src="/habla_claro/illustration_mira.png" 
                alt="Mamá dando instrucciones desde lejos" 
                className="w-full h-auto object-cover max-h-64"
              />
            </div>

            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
              <div className="flex items-center gap-2 text-amber-900 font-extrabold text-xs mb-1">
                <span>⚠️</span>
                <span>¿Qué ocurre en esta situación?</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                A veces damos varias instrucciones desde lejos mientras nuestro hijo está ocupado. Esto puede dificultar que nos preste atención y comprenda qué le estamos pidiendo.
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-[#00A896] hover:bg-[#008f80] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-2"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* PASO 2: ELIGE LA MEJOR RESPUESTA */}
        {currentStep === 2 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div>
              <span className="text-xs font-black tracking-wider text-teal-800 uppercase">
                2. Elige
              </span>
              <h2 className="text-sm font-black text-[#0F2942] mt-0.5">
                Tu hijo está jugando con carros. Quieres que guarde uno. ¿Qué harías?
              </h2>
            </div>

            <div className="rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm">
              <img 
                src="/habla_claro/illustration_elige.png" 
                alt="Niño jugando con carros" 
                className="w-full h-auto object-cover max-h-48"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              {[
                { id: 'a', text: 'A. ¡Guarda todo, ponte los zapatos y ven ya!' },
                { id: 'b', text: 'B. Pon el carro rojo en la caja, por favor.' },
                { id: 'c', text: 'C. No dejes esos juguetes tirados.' }
              ].map(opt => {
                const isSelected = step2Selection === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectStep2(opt.id)}
                    className={`w-full p-4 rounded-2xl border text-left font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? opt.id === 'b'
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-xs'
                          : 'bg-rose-50 border-rose-300 text-rose-950'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300'
                    }`}
                  >
                    <span>{opt.text}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      isSelected
                        ? opt.id === 'b'
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-rose-500 bg-rose-500 text-white'
                        : 'border-slate-300'
                    }`}>
                      {isSelected && (opt.id === 'b' ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : <X className="w-3.5 h-3.5" strokeWidth={3} />)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Retroalimentación Paso 2 */}
            {step2FeedbackVisible && (
              <div className={`p-4 rounded-2xl border animate-fadeIn ${
                step2Selection === 'b'
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/90 border-amber-200 text-amber-950'
              }`}>
                <div className="flex items-center gap-2 font-extrabold text-xs mb-1">
                  {step2Selection === 'b' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>¡Muy bien!</span>
                    </>
                  ) : (
                    <>
                      <Lightbulb className="w-4 h-4 text-amber-600" />
                      <span>Una oportunidad para aprender</span>
                    </>
                  )}
                </div>
                <p className="text-xs font-medium leading-relaxed">
                  {step2Selection === 'a' && 'Pedir varias acciones a la vez puede confundirlo. Acércate, habla con calma y pide una sola acción concreta.'}
                  {step2Selection === 'b' && '¡Muy bien! Nombraste una sola acción concreta y fácil de comprender. Acércate, utiliza un tono amable y dale tiempo para responder.'}
                  {step2Selection === 'c' && 'Decir lo que no debe hacer no le indica claramente qué conducta esperas. Pídele una acción específica y afirmativa.'}
                </p>

                <div className="mt-3 flex gap-2">
                  {step2Selection !== 'b' && (
                    <button
                      onClick={handleRetryStep2}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Intentar otra vez</span>
                    </button>
                  )}
                  {step2Selection === 'b' && (
                    <button
                      onClick={handleNext}
                      className="w-full py-3 px-4 rounded-xl bg-[#00A896] text-white font-extrabold text-xs hover:bg-[#008f80] flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PASO 3: MIRA CÓMO SE HACE (DEMOSTRACIÓN ESTÁTICA) */}
        {currentStep === 3 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div>
              <span className="text-xs font-black tracking-wider text-teal-800 uppercase">
                3. Mira cómo se hace
              </span>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Observa cómo dar una instrucción clara y esperar la respuesta.
              </p>
            </div>

            {/* Panel 1 */}
            <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-2">
              <span className="text-xs font-black text-[#0F2942]">
                Escena 1. Acércate y pide
              </span>
              <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                <img 
                  src="/habla_claro/demo_panel_1.png" 
                  alt="Escena 1. Acércate y pide" 
                  className="w-full h-auto object-cover max-h-44"
                />
              </div>
              <p className="text-xs text-slate-700 font-medium">
                La mamá se acerca al niño y le dice con voz tranquila: «Pon el carro rojo en la caja, por favor».
              </p>
            </div>

            {/* Panel 2 */}
            <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-2">
              <span className="text-xs font-black text-[#0F2942]">
                Escena 2. Espera y reconoce
              </span>
              <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                <img 
                  src="/habla_claro/demo_panel_2.png" 
                  alt="Escena 2. Espera y reconoce" 
                  className="w-full h-auto object-cover max-h-44"
                />
              </div>
              <p className="text-xs text-slate-700 font-medium">
                La mamá espera sin repetir la instrucción. Cuando el niño guarda el carro, sonríe y le dice: «¡Muy bien! Guardaste el carro en la caja».
              </p>
            </div>

            {/* Recuerda */}
            <div className="bg-[#EBF7F5] rounded-2xl p-3.5 border border-[#B2EBF2] flex items-start gap-2.5">
              <span className="text-base mt-0.5">💡</span>
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-teal-950">Recuerda</span>
                <p className="text-[11px] sm:text-xs text-slate-700 font-medium leading-relaxed">
                  Acércate, habla con calma y pide una sola acción concreta. Dale tiempo para responder y reconoce lo que haga bien.
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-[#00A896] hover:bg-[#008f80] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-1"
            >
              <span>Ahora practico</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* PASO 4: PRACTICA CON ESTOS CASOS */}
        {currentStep === 4 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div>
              <span className="text-xs font-black tracking-wider text-teal-800 uppercase">
                4. Practica
              </span>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Selecciona una situación para practicar cómo formular una instrucción clara:
              </p>
            </div>

            {/* Selector de Pestañas (4 actividades) */}
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-200/60 rounded-2xl">
              {Object.entries(activitiesData).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setActiveActivity(key)}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold transition-all flex flex-col items-center gap-1 cursor-pointer ${
                    activeActivity === key 
                      ? 'bg-white text-slate-800 shadow-xs' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <img src={data.icon} alt={data.name} className="w-5 h-5 object-contain" />
                  <span className="truncate w-full text-center text-[10px]">{data.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Escena Ilustrada de la Actividad Activa */}
            <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">
                  {currentActivityData.name}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {currentActivityData.sceneDescription}
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                <img 
                  src={currentActivityData.image} 
                  alt={currentActivityData.name} 
                  className="w-full h-auto object-cover max-h-44"
                />
              </div>
              <span className="text-xs font-extrabold text-teal-900 mt-1">
                {currentActivityData.question}
              </span>
            </div>

            {/* Opciones de la Actividad Activa */}
            <div className="flex flex-col gap-2">
              {currentActivityData.options.map(opt => {
                const isSelected = step4Selections[activeActivity] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectStep4(opt.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left font-bold text-xs transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                      isSelected
                        ? opt.isCorrect
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-xs'
                          : 'bg-rose-50 border-rose-300 text-rose-950'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300'
                    }`}
                  >
                    <span>{opt.text}</span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      isSelected
                        ? opt.isCorrect
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-rose-500 bg-rose-500 text-white'
                        : 'border-slate-300'
                    }`}>
                      {isSelected && (opt.isCorrect ? <Check className="w-3 h-3" strokeWidth={3} /> : <X className="w-3 h-3" strokeWidth={3} />)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Retroalimentación Actividad Activa */}
            {step4FeedbackVisible[activeActivity] && (
              <div className={`p-4 rounded-2xl border animate-fadeIn ${
                currentActivityData.options.find(o => o.id === step4Selections[activeActivity])?.isCorrect
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/90 border-amber-200 text-amber-950'
              }`}>
                <p className="text-xs font-medium leading-relaxed">
                  {currentActivityData.options.find(o => o.id === step4Selections[activeActivity])?.feedback}
                </p>

                <div className="mt-3 flex gap-2">
                  {!currentActivityData.options.find(o => o.id === step4Selections[activeActivity])?.isCorrect && (
                    <button
                      onClick={handleRetryStep4}
                      className="flex-1 py-2 px-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Intentar otra vez</span>
                    </button>
                  )}
                  {currentActivityData.options.find(o => o.id === step4Selections[activeActivity])?.isCorrect && (
                    <button
                      onClick={handleNext}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#00A896] text-white font-extrabold text-xs hover:bg-[#008f80] flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PASO 5: PUEDES DECIR O HACER */}
        {currentStep === 5 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div>
              <span className="text-xs font-black tracking-wider text-teal-800 uppercase">
                5. Puedes decir o hacer
              </span>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Estas cuatro acciones te ayudarán a dar instrucciones más claras:
              </p>
            </div>

            {/* Grilla 2x2 de Tarjetas Educativas */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'acercate', title: 'Acércate', desc: 'Busca su atención y habla de cerca, con calma.', img: '/habla_claro/card_acercate.png' },
                { id: 'se_claro', title: 'Sé claro', desc: 'Dile exactamente qué quieres que haga.', img: '/habla_claro/card_se_claro.png' },
                { id: 'una_a_la_vez', title: 'Una a la vez', desc: 'Pide una sola acción antes de dar otra.', img: '/habla_claro/card_una_a_la_vez.png' },
                { id: 'espera', title: 'Espera', desc: 'Dale tiempo para responder y reconoce cuando lo haga.', img: '/habla_claro/card_espera.png' }
              ].map(card => (
                <div key={card.id} className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-2">
                  <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 aspect-video">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs font-black text-[#0F2942]">{card.title}</span>
                  <p className="text-[11px] text-slate-600 font-medium leading-snug">{card.desc}</p>
                </div>
              ))}
            </div>

            {/* Recuadro Recuerda */}
            <div className="bg-[#EBF7F5] rounded-2xl p-3.5 border border-[#B2EBF2] flex items-start gap-2.5">
              <span className="text-base mt-0.5">💡</span>
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-teal-950">Recuerda</span>
                <p className="text-[11px] sm:text-xs text-slate-700 font-medium leading-relaxed">
                  Acércate, habla con calma y pide una sola acción concreta. Espera su respuesta y reconoce la conducta cuando ocurra.
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-[#00A896] hover:bg-[#008f80] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-1"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* PASO 6: EVITA */}
        {currentStep === 6 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div>
              <span className="text-xs font-black tracking-wider text-rose-800 uppercase">
                6. Evita
              </span>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Al dar una instrucción, procura evitar estas situaciones:
              </p>
            </div>

            {/* Grilla 2x2 de Tarjetas "Evita" */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'gritar_lejos', title: 'Gritar desde lejos', desc: 'Puede ser más difícil que te preste atención.', mejor: 'Acércate y habla con calma.', img: '/habla_claro/card_gritar_lejos.png' },
                { id: 'muchas_ordenes', title: 'Dar muchas órdenes', desc: 'Pedir varias cosas a la vez puede confundirlo.', mejor: 'Pide una sola acción.', img: '/habla_claro/card_muchas_ordenes.png' },
                { id: 'forma_vaga', title: 'Hablar de forma vaga', desc: 'No explica con claridad qué esperas.', mejor: 'Di exactamente qué quieres que haga.', img: '/habla_claro/card_forma_vaga.png' },
                { id: 'repetir_sin_esperar', title: 'Repetir sin esperar', desc: 'No le da tiempo para comprender y responder.', mejor: 'Espera antes de repetir.', img: '/habla_claro/card_repetir_sin_esperar.png' }
              ].map(card => (
                <div key={card.id} className="bg-white rounded-3xl p-3 border border-slate-100 shadow-xs flex flex-col gap-2">
                  <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 aspect-video">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs font-black text-rose-950">{card.title}</span>
                  <p className="text-[10px] text-slate-600 font-medium leading-snug">{card.desc}</p>
                  <div className="bg-emerald-50 rounded-xl px-2 py-1 border border-emerald-100 text-[10px] font-bold text-emerald-800">
                    <span className="font-black">Mejor: </span>{card.mejor}
                  </div>
                </div>
              ))}
            </div>

            {/* Recuadro Recuerda */}
            <div className="bg-emerald-50 rounded-2xl p-3.5 border border-emerald-200 flex items-start gap-2.5">
              <span className="text-base mt-0.5">🌿</span>
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-emerald-950">Recuerda</span>
                <p className="text-[11px] sm:text-xs text-slate-700 font-medium leading-relaxed">
                  Acércate, da una sola instrucción clara y espera. Reconoce cuando tu hijo responda.
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-[#00A896] hover:bg-[#008f80] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-1"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* PASO 7: PRUÉBALO HOY */}
        {currentStep === 7 && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div>
              <span className="text-xs font-black tracking-wider text-teal-800 uppercase">
                7. Pruébalo hoy
              </span>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Te proponemos una actividad sencilla para que practiques en casa:
              </p>
            </div>

            {/* Tarjeta de la Misión */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-700 flex-shrink-0">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-black tracking-wider text-teal-800 uppercase">Tu misión:</span>
                  <h3 className="text-sm font-black text-[#0F2942]">Da una instrucción clara</h3>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                <img 
                  src="/habla_claro/banner_mision.png" 
                  alt="Misión Habla claro" 
                  className="w-full h-auto object-cover max-h-36"
                />
              </div>

              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Busca un momento cotidiano en el que necesites pedirle algo a tu hijo. Acércate, habla con calma y pide una sola acción concreta. Dale tiempo para responder y reconoce lo que haga bien.
              </p>
            </div>

            {/* Duración */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-black text-[#0F2942]">¿Cuánto tiempo quieres practicar?</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: '2min', label: '2 minutos', sub: 'Versión breve' },
                  { id: '5min', label: '5 minutos', sub: 'Tiempo completo' }
                ].map(dur => (
                  <button
                    key={dur.id}
                    onClick={() => setSelectedDuration(dur.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col ${
                      selectedDuration === dur.id
                        ? 'bg-teal-50 border-teal-500 text-teal-950 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xs font-black">{dur.label}</span>
                    <span className="text-[10px] text-slate-500 font-medium">{dur.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Momento del Día */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-black text-[#0F2942]">¿En qué momento del día lo harás?</span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'manana', label: 'Mañana', icon: Sun },
                  { id: 'tarde', label: 'Tarde', icon: Sunset },
                  { id: 'noche', label: 'Noche', icon: Moon },
                  { id: 'despues', label: 'Después', icon: Calendar }
                ].map(m => {
                  const Icon = m.icon;
                  const isSel = selectedMoment === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMoment(m.id)}
                      className={`py-3 px-1.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                        isSel 
                          ? 'bg-teal-50 border-teal-500 text-teal-950 shadow-xs' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[10px] font-bold">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Integración con habilidades anteriores */}
            <div className="bg-[#EBF7F5] rounded-2xl p-3.5 border border-[#B2EBF2] flex items-start gap-2.5">
              <span className="text-base mt-0.5">💡</span>
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-teal-950">Recuerda</span>
                <p className="text-[11px] sm:text-xs text-slate-700 font-medium leading-relaxed">
                  Si estás jugando con tu hijo, sigue su iniciativa. Cuando necesites pedirle algo, hazlo con claridad y reconoce su esfuerzo.
                </p>
              </div>
            </div>

            <button
              onClick={handleSaveMission}
              className="w-full bg-[#00A896] hover:bg-[#008f80] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-1"
            >
              <span>Añadir a Mi plan</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* PASO 8: ¡LISTO! CONFIRMACIÓN */}
        {currentStep === 8 && (
          <div className="flex flex-col gap-5 animate-fadeIn text-center pt-3">
            <div className="w-16 h-16 rounded-3xl bg-teal-50 text-[#00A896] flex items-center justify-center mx-auto shadow-xs border border-teal-100">
              <CheckCircle2 className="w-8 h-8" strokeWidth={2.5} />
            </div>

            <div>
              <h2 className="text-2xl font-black text-[#0F2942]">¡Listo!</h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                Tu práctica quedó guardada en Mi plan.
              </p>
            </div>

            {/* Tarjeta de Resumen */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs text-left flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F2942]">
                  Tu práctica pendiente: Da una instrucción clara
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800">
                  Pendiente
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-teal-600" />
                  <span>{selectedDuration === '2min' ? '2 minutos' : '5 minutos'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  <span>
                    {selectedMoment === 'manana' ? 'Mañana' 
                    : selectedMoment === 'tarde' ? 'Tarde' 
                    : selectedMoment === 'noche' ? 'Noche' 
                    : 'Por definir'}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 font-medium leading-relaxed border-t border-slate-100 pt-3">
                Acércate, habla con calma y pide una sola acción concreta. Dale tiempo para responder y reconoce cuando lo haga.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 mt-2">
              <button
                onClick={onGoToPlan}
                className="w-full bg-[#00A896] hover:bg-[#008f80] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Ir a Mi plan</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </button>

              <button
                onClick={onComplete}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm py-3.5 px-6 rounded-full transition-all cursor-pointer"
              >
                Seguir aprendiendo
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
