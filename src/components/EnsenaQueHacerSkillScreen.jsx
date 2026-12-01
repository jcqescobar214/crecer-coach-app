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
  Puzzle,
  Eye,
  MessageCircle,
  Users,
  HeartHandshake,
  Ban,
  Flame,
  UserX,
  VolumeX,
  Car,
  HelpCircle,
  MoveHorizontal,
  PauseCircle
} from 'lucide-react';
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

const TOTAL_DOTS = 9;

export default function EnsenaQueHacerSkillScreen({ onBack, onComplete, onGoToPlan, initialStep = 0 }) {
  // 0 = Inicio, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace,
  // 4 = Practica (4 situaciones), 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(initialStep);

  // --- Paso 2 (Elige · rompecabezas) ---
  const [step2Selection, setStep2Selection] = useState(null);
  const [step2Verified, setStep2Verified] = useState(false);

  // --- Paso 4 (Practica · 4 situaciones internas, secuencia fija B / A / C / B) ---
  const [activeActivity, setActiveActivity] = useState('pedir_juguete');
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
      recordLearningStep('ensena_que_hacer', 'intro_revisada', 'revisado');
    } else if (currentStep === 5) {
      recordLearningStep('ensena_que_hacer', 'puedes_decir_hacer', 'revisado');
    } else if (currentStep === 6) {
      recordLearningStep('ensena_que_hacer', 'evita_conductas', 'revisado');
    }
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  // Paso 2: Elige
  const step2Options = [
    {
      id: 'a',
      label: 'A',
      text: '¡No tires las piezas! Si vuelves a hacerlo, guardamos el juego.',
      isCorrect: false,
      feedback: 'Decirle lo que no debe hacer puede detener una conducta, pero no le enseña cómo resolver la dificultad. Muéstrale qué puede hacer en su lugar.'
    },
    {
      id: 'b',
      label: 'B',
      text: 'Si necesitas ayuda, puedes decir «ayuda, por favor» o mostrármelo. Vamos a intentarlo.',
      isCorrect: true,
      feedback: '¡Muy bien! Le enseñaste una manera concreta de pedir ayuda y le ofreciste la oportunidad de utilizarla. Recuerda reconocer su intento cuando ocurra.'
    },
    {
      id: 'c',
      label: 'C',
      text: 'Déjame, yo termino el rompecabezas.',
      isCorrect: false,
      feedback: 'Resolver la tarea por tu hijo puede terminar la dificultad del momento, pero no le enseña cómo pedir ayuda. Ofrécele una alternativa que pueda utilizar.'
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
    recordQuizAttempt('ensena_que_hacer', 'elige_rompecabezas', step2Selection, isCorrect);
    recordLearningStep('ensena_que_hacer', 'elige_alternativa', isCorrect ? 'identificado' : 'practicando');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2Verified(false);
  };

  // Paso 4: Practica · cuatro situaciones (secuencia fija B / A / C / B)
  const activitiesOrder = ['pedir_juguete', 'pedir_ayuda', 'pedir_espacio', 'pedir_pausa'];

  const practiceActivities = {
    pedir_juguete: {
      name: 'Pedir un juguete',
      tabLabel: 'Juguete',
      icon: Car,
      sceneDescription: 'Dos niños juegan con carros. Uno quiere el carro rojo del otro e intenta quitárselo.',
      question: 'Tu hijo intenta quitarle un carro a otro niño. ¿Qué harías para enseñarle otra manera de pedirlo?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '¡Eso no se hace! Deja de quitar juguetes.',
          isCorrect: false,
          feedback: 'Decirle que no debe quitar juguetes señala la conducta inadecuada, pero no le enseña cómo pedirlos. Muéstrale una manera sencilla de solicitar el objeto.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Cuando quieras un carro, puedes decir «¿me lo prestas?» o pedirlo con un gesto. Vamos a practicar.',
          isCorrect: true,
          feedback: '¡Muy bien! Elegiste una conducta alternativa concreta y le ofreciste una oportunidad para practicarla. Recuerda reconocer el intento de pedir, aunque todavía necesite ayuda.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Dame el carro. Yo se lo pido para que no haya problemas.',
          isCorrect: false,
          feedback: 'Pedir el juguete por tu hijo puede resolver el momento, pero reduce su oportunidad de aprender a solicitarlo. Enséñale cómo hacerlo y acompaña su intento.'
        }
      ]
    },
    pedir_ayuda: {
      name: 'Pedir ayuda',
      tabLabel: 'Ayuda',
      icon: HelpCircle,
      sceneDescription: 'Una niña de cuatro años no logra abrir su caja de colores y grita mirando a su padre.',
      question: 'Tu hija grita cuando no puede abrir su caja de colores. ¿Qué podrías enseñarle?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Si necesitas ayuda, puedes decir «ayuda» o mostrármelo. Vamos a practicar cómo pedirla.',
          isCorrect: true,
          feedback: '¡Muy bien! Le enseñaste una forma sencilla de pedir ayuda que responde a su necesidad. Cuando la utilice, reconoce su petición y ofrécele el apoyo necesario.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'No grites. Cuando dejes de hacerlo, hablamos.',
          isCorrect: false,
          feedback: 'Pedirle que deje de gritar no le enseña cómo solicitar ayuda. Muéstrale una palabra o un gesto que pueda utilizar cuando algo le cueste.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Abro la caja inmediatamente, sin mostrarle otra forma de pedir ayuda.',
          isCorrect: false,
          feedback: 'Ayudarla puede ser necesario, pero también puedes aprovechar un momento tranquilo para enseñarle cómo pedirlo. No necesita hacerlo perfectamente para recibir tu apoyo.'
        }
      ]
    },
    pedir_espacio: {
      name: 'Pedir espacio',
      tabLabel: 'Espacio',
      icon: MoveHorizontal,
      sceneDescription: 'Dos niños dibujan; uno se aproxima demasiado, el otro se incomoda y empuja ligeramente.',
      question: 'Tu hijo empuja a otro niño cuando se acerca demasiado. ¿Qué alternativa podrías enseñarle?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'No empujes. Eso está muy mal.',
          isCorrect: false,
          feedback: 'Señalar que no debe empujar puede ser necesario, pero también necesita aprender cómo pedir distancia. Enséñale una alternativa concreta que pueda utilizar.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Tienes que acostumbrarte a que otros niños estén cerca.',
          isCorrect: false,
          feedback: 'La necesidad de espacio debe tomarse en serio. En lugar de exigirle que tolere siempre la cercanía, enséñale cómo expresar lo que necesita sin empujar.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Si necesitas espacio, puedes decir «un poquito más lejos», mostrarlo con la mano o moverte a un lugar seguro.',
          isCorrect: true,
          feedback: '¡Muy bien! Le enseñaste una alternativa para expresar su necesidad de espacio sin agredir. Practícala en un momento tranquilo y reconoce cuando consiga utilizarla.'
        }
      ]
    },
    pedir_pausa: {
      name: 'Pedir pausa o ayuda',
      tabLabel: 'Pausa',
      icon: PauseCircle,
      sceneDescription: 'Un niño construye una torre, el bloque cae varias veces y lanza uno sobre la mesa por frustración leve.',
      question: 'Tu hijo lanza un bloque cuando no consigue construir su torre. ¿Qué podrías enseñarle para afrontar esa dificultad de otra manera?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Tienes que terminar la torre antes de levantarte.',
          isCorrect: false,
          feedback: 'Exigir que termine la actividad no le enseña cómo afrontar la dificultad. Puedes enseñarle a pedir ayuda o una pausa y acompañarlo para retomar cuando esté preparado.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Cuando algo te cueste, puedes pedirme ayuda o decir que necesitas una pausa. Vamos a practicarlo.',
          isCorrect: true,
          feedback: '¡Muy bien! Elegiste alternativas que permiten expresar la dificultad. Enséñale a pedir ayuda o una pausa cuando esté tranquilo y reconoce sus intentos de utilizarlas.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Guardo todos los bloques y termino el juego inmediatamente.',
          isCorrect: false,
          feedback: 'Retirar los materiales puede ser necesario si hay riesgo, pero no sustituye la enseñanza. Cuando esté tranquilo, muéstrale cómo pedir ayuda o una pausa ante una dificultad.'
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
    recordQuizAttempt('ensena_que_hacer', `practica_${activeActivity}`, sel, isCorrect);
    recordLearningStep('ensena_que_hacer', `practica_${activeActivity}`, isCorrect ? 'identificado' : 'practicando');
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activeActivity]: true }));
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4Verified(prev => ({ ...prev, [activeActivity]: false }));
  };

  const allPracticeCompleted = activitiesOrder.every(id => Boolean(step4Completed[id]));

  // Paso 7: Guardar única misión acumulativa H8
  const handleSaveMission = () => {
    const habitData = {
      id: 'ensena_que_hacer_otra_forma',
      habitKey: 'ensena_que_hacer_otra_forma',
      skillId: 'ensena_que_hacer',
      skillTitle: 'Enseña qué hacer',
      title: 'Enséñale otra forma',
      description: 'Piensa en una situación en la que a tu hijo le cuesta actuar de manera adecuada. Elige qué podría hacer en su lugar y enséñaselo en un momento tranquilo. Muéstrale cómo hacerlo si lo necesita, dale oportunidad de practicar y reconoce sus intentos.',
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
    recordLearningStep('ensena_que_hacer', 'mision_creada', 'guardada');
    setCurrentStep(8);
  };

  const momentLabel = selectedMoment === 'manana' ? 'Mañana'
    : selectedMoment === 'tarde' ? 'Tarde'
    : selectedMoment === 'noche' ? 'Noche'
    : 'Elegir después';

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen w-full relative pb-16">
      {/* Header unificado CRECER */}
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
            Habilidad 8 de 10 · Enseña qué hacer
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
        {/* PASO 0: INICIO · ¿POR QUÉ ES IMPORTANTE? */}
        {/* ========================================================= */}
        {currentStep === 0 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-5 text-center shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-white border border-[#B2EBF2] flex items-center justify-center mx-auto mb-3 shadow-xs">
                  <Puzzle className="w-7 h-7 text-[#00A896]" />
                </div>
                <span className="inline-block bg-[#00A896] text-white text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  ¿Por qué es importante?
                </span>
                <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-3">
                  Enseña qué hacer
                </h1>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Cuando tu hijo hace algo que no es adecuado, necesita aprender qué puede hacer en su lugar. Si le enseñas una alternativa sencilla, le das oportunidades para practicarla y reconoces cuando la utiliza, le ayudas a desarrollar nuevas formas de actuar.
                </p>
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

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3">
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Puzzle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="text-xs font-black text-[#0F2942]">
                      Observa qué pasa cuando solo decimos lo que no debe hacer.
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Un niño de cuatro años no consigue encajar una pieza de rompecabezas, se frustra levemente y la lanza sobre la mesa. Mamá dice: «¡No tires las piezas!». El niño sigue sin saber cómo resolver la dificultad.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-2">
                <h2 className="text-lg font-black text-[#0F2942]">
                  ¿Te ha pasado?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  A veces corregimos una conducta sin enseñar qué puede hacer nuestro hijo en su lugar. Cuando le mostramos una alternativa adecuada, le damos una nueva forma de afrontar la situación.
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
        {/* PASO 2: ELIGE · ROMPECABEZAS */}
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
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tu hijo se frustra porque no consigue encajar una pieza del rompecabezas y la lanza sobre la mesa.
                </p>
                <p className="text-sm font-extrabold text-[#0F2942] leading-snug">
                  ¿Qué podrías hacer para enseñarle otra forma de actuar?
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
        {/* PASO 3: MIRA CÓMO SE HACE (DOS VIÑETAS ESTÁTICAS) */}
        {/* ========================================================= */}
        {currentStep === 3 && (
          <div className="flex-1 flex flex-col justify-between py-2 animate-fadeIn">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00A896] text-white text-xs font-black flex items-center justify-center">
                  3
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#00A896]">
                  Mira cómo se aprende otra forma de actuar
                </span>
              </div>

              {/* Viñeta 1 */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-[#EBF7F5]/70 border-b border-[#B2EBF2]/60 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Viñeta 1 · Enseña la alternativa
                  </h3>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed space-y-2">
                  <p>
                    En momento tranquilo, frente al rompecabezas, la madre dice: <span className="font-bold text-[#0F2942]">«Cuando algo te cueste, puedes decir “ayuda, por favor” o mostrármelo»</span>.
                  </p>
                  <p className="text-slate-600">
                    Demuestra brevemente cómo pedirla y lo invita a probar, sin exigir palabras exactas.
                  </p>
                </div>
              </div>

              {/* Viñeta 2 */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-sky-50/70 border-b border-sky-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-xs font-extrabold text-[#0F2942]">
                      Viñeta 2 · Practica y reconoce
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold text-[#00A896] bg-white border border-[#B2EBF2] px-2 py-0.5 rounded-full shrink-0">
                    Oportunidad posterior
                  </span>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed space-y-2">
                  <p>
                    En una oportunidad posterior, el niño encuentra una pieza difícil y dice «Ayuda» o usa el gesto aprendido.
                  </p>
                  <p className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-xl p-2.5 text-[#0F2942] font-semibold">
                    La madre responde: «¡Muy bien! Me pediste ayuda. Vamos a mirar juntos», y ofrece una ayuda breve.
                  </p>
                </div>
              </div>

              {/* Mensaje del coach */}
              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  Elige una conducta adecuada, enséñale cómo hacerla y dale oportunidades para practicarla. Cuando tu hijo la utilice, reconoce lo que hizo y responde a su necesidad.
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
                    title: 'Observa qué necesita',
                    desc: 'Fíjate qué ocurre antes de la conducta y qué puede estar necesitando tu hijo.',
                    icon: Eye
                  },
                  {
                    title: 'Enséñale otra forma',
                    desc: 'Muéstrale una manera sencilla de pedir, expresar o hacer lo que necesita.',
                    icon: MessageCircle
                  },
                  {
                    title: 'Practiquen juntos',
                    desc: 'Dale oportunidades de intentar la alternativa y ayúdalo cuando lo necesite.',
                    icon: Users
                  },
                  {
                    title: 'Reconoce su intento',
                    desc: 'Cuando utilice la alternativa, reconoce lo que hizo y responde a su necesidad.',
                    icon: HeartHandshake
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
                  Enseña la alternativa cuando tu hijo esté tranquilo. Dale oportunidades de practicarla y reconoce cuando consiga utilizarla.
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
                    title: 'Solo decir «no»',
                    desc: 'Corregir sin enseñarle qué puede hacer en su lugar.',
                    icon: Ban
                  },
                  {
                    title: 'Exigirlo en plena crisis',
                    desc: 'Pedirle que practique cuando está demasiado alterado para aprender.',
                    icon: Flame
                  },
                  {
                    title: 'Hacerlo siempre por él',
                    desc: 'Resolver todas las situaciones sin darle oportunidades de usar la alternativa.',
                    icon: UserX
                  },
                  {
                    title: 'Ignorar la alternativa',
                    desc: 'No reconocer ni responder cuando intenta utilizar lo que aprendió.',
                    icon: VolumeX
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
                  Tu hijo necesita aprender qué puede hacer, practicarlo con apoyo y recibir una respuesta cuando lo consiga. No esperes que lo haga perfectamente desde el comienzo.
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
        {/* PASO 7: PRUÉBALO HOY · MISIÓN ÚNICA ACUMULATIVA */}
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
                  Tu misión: enséñale otra forma
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Piensa en una situación en la que a tu hijo le cuesta actuar de manera adecuada. Elige qué podría hacer en su lugar y enséñaselo en un momento tranquilo. Muéstrale cómo hacerlo si lo necesita, dale oportunidad de practicar y reconoce sus intentos.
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
                  Prepara la situación, habla con claridad y ofrece la ayuda necesaria. Utiliza las herramientas que ya aprendiste cuando sean útiles. No necesitas aplicarlas todas.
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
                  Enséñale otra forma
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
