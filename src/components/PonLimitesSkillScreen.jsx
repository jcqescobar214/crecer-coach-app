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
  Shield,
  MessageSquare,
  Compass,
  Anchor,
  Star,
  AlertOctagon,
  Volume2,
  HeartOff,
  HelpCircle,
  Candy,
  Car,
  Box,
  Users
} from 'lucide-react';
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

const TOTAL_DOTS = 9;

export default function PonLimitesSkillScreen({ onBack, onComplete, onGoToPlan, initialStep = 0 }) {
  // 0 = Inicio, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace,
  // 4 = Practica (4 situaciones), 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(initialStep);

  // --- Paso 2 (Elige · termina el tiempo de pantalla) ---
  const [step2Selection, setStep2Selection] = useState(null);
  const [step2Verified, setStep2Verified] = useState(false);

  // --- Paso 4 (Practica · 4 situaciones internas, secuencia fija B / A / C / B) ---
  const [activeActivity, setActiveActivity] = useState('golosina');
  const [step4Selections, setStep4Selections] = useState({});
  const [step4Verified, setStep4Verified] = useState({});
  const [step4Completed, setStep4Completed] = useState({});

  // --- Paso 7 (Pruébalo hoy: exigir selección de duración y momento) ---
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedMoment, setSelectedMoment] = useState(null);

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      onBack?.();
    }
  };

  const handleNext = () => {
    if (currentStep === 0) {
      recordLearningStep('pon_limites', 'intro_revisada', 'revisado');
    } else if (currentStep === 5) {
      recordLearningStep('pon_limites', 'puedes_decir_hacer', 'revisado');
    } else if (currentStep === 6) {
      recordLearningStep('pon_limites', 'evita_conductas', 'revisado');
    }
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  // Paso 2: Elige · termina el tiempo de pantalla
  const step2Options = [
    {
      id: 'a',
      label: 'A',
      text: '«Está bien, cinco minutos más, pero deja de insistir».',
      isCorrect: false,
      feedback: 'Parece una solución rápida, pero cambiar el acuerdo después de la insistencia puede enseñar que protestar prolonga el tiempo. Acompaña la molestia sin cambiar el límite.'
    },
    {
      id: 'b',
      label: 'B',
      text: '«Se terminó el tiempo. Apagamos ahora. Sé que querías seguir; puedes elegir si guardas la tableta tú o la guardo yo».',
      isCorrect: true,
      feedback: '¡Bien! Dijiste qué ocurre, mantuviste el acuerdo y ofreciste una elección posible dentro del límite. Puedes reconocer cuando empiece a guardar.'
    },
    {
      id: 'c',
      label: 'C',
      text: '«¡Ya dije que no! Si vuelves a pedirlo, nunca más usarás la tableta».',
      isCorrect: false,
      feedback: 'La amenaza desproporcionada puede aumentar el conflicto y no enseña qué hacer ahora. Usa una frase concreta, aplica el cierre acordado y ofrece una alternativa alcanzable.'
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
    recordQuizAttempt('pon_limites', 'elige_pantalla', step2Selection, isCorrect);
    recordLearningStep('pon_limites', 'elige_limite_respetuoso', isCorrect ? 'identificado' : 'practicando');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2Verified(false);
  };

  // Paso 4: Practica · cuatro situaciones (secuencia fija B / A / C / B)
  const activitiesOrder = ['golosina', 'lanza_juguete', 'guardar_juguetes', 'empuja_turno'];

  const practiceActivities = {
    golosina: {
      name: 'Golosina antes de comer',
      tabLabel: 'Golosina',
      icon: Candy,
      sceneDescription: 'Faltan pocos minutos para la comida. Tu hija pide una golosina, insiste y se molesta porque le dices que ahora no.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Bueno, toma una, pero deja de pedir tantas veces».',
          isCorrect: false,
          feedback: 'Ceder después de insistir puede aumentar esa forma de pedir. Mantén una regla razonable y ofrece una alternativa posible sin discutir repetidamente.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Ahora vamos a comer; la golosina no es antes de la comida. Puedes ayudarme a poner estas dos servilletas».',
          isCorrect: true,
          feedback: '¡Bien! Mantienes una regla específica, propones una acción alcanzable y no conviertes la molestia en una falta. Reconoce su colaboración cuando ocurra.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Ya te dije que no. Ve a tu cuarto hasta que aprendas a obedecer».',
          isCorrect: false,
          feedback: 'Alejarla como castigo por sentirse molesta no enseña una forma apropiada de esperar. Expresa la regla con calma y ofrece una actividad breve y posible.'
        }
      ]
    },
    lanza_juguete: {
      name: 'Lanza un juguete',
      tabLabel: 'Juguete',
      icon: Car,
      sceneDescription: 'Tu hijo se enoja durante el juego y lanza un carro cerca de otra persona.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«No voy a dejar que lances carros: pueden lastimar. Lo aparto por ahora. Si quieres, puedes decir “estoy enojado” o pedirme ayuda. Cuando estemos seguros, volvemos a jugar».',
          isCorrect: true,
          feedback: '¡Bien! Proteges a las personas, detienes el objeto peligroso y ofreces una conducta alternativa. El regreso al juego depende de que pueda hacerse con seguridad, no de que deje de sentir enojo.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Le digo varias veces que no debe lanzar los carros e intento tranquilizarlo hablando, pero dejo los juguetes a su alcance mientras sigue lanzándolos».',
          isCorrect: false,
          feedback: 'Explicarle el límite mientras el lanzamiento continúa no protege a las personas. Primero detén con calma la conducta insegura y aparta el objeto si es necesario; después acompaña la emoción y enseña una alternativa.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Le quito todos los juguetes y termino el juego sin explicarle qué puede hacer cuando se enoje».',
          isCorrect: false,
          feedback: 'Retirar temporalmente el objeto inseguro puede ser necesario, pero quitarle todos los juguetes sin enseñarle una alternativa no desarrolla la conducta esperada. Protege, establece un límite concreto y enséñale cómo pedir ayuda o expresar su enojo.'
        }
      ]
    },
    guardar_juguetes: {
      name: 'Guardar juguetes antes de salir',
      tabLabel: 'Guardar',
      icon: Box,
      sceneDescription: 'Es hora de salir. Tu hijo se resiste a guardar sus juguetes; todavía le cuesta organizarse solo y dice que no quiere.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Si no guardas todo tú solo en este momento, no saldremos».',
          isCorrect: false,
          feedback: 'Puede ser una exigencia demasiado amplia para un niño que aún está aprendiendo. Da una instrucción concreta y ajusta la ayuda antes de concluir que no quiere cumplir.'
        },
        {
          id: 'b',
          label: 'B',
          text: '«Está bien, yo siempre los guardaré para evitar peleas».',
          isCorrect: false,
          feedback: 'Resolverlo todo evita oportunidades de aprender. Puedes ayudarlo sin reemplazar permanentemente la tarea; empieza con un paso que sí pueda hacer.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Antes de salir guardamos los juguetes. Pon estos dos carros en la caja; yo sostengo la caja».',
          isCorrect: true,
          feedback: '¡Bien! El límite está claro y el primer paso es realizable. Ofreces ayuda y puedes reconocer cuando coloque los carros, sin esperar que termine toda la tarea solo.'
        }
      ]
    },
    empuja_turno: {
      name: 'Empuja para conseguir un turno',
      tabLabel: 'Turno',
      icon: Users,
      sceneDescription: 'En el parque, tu hijo empuja a otra niña para acercarse al columpio.',
      question: '¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: '«Te entiendo, querías subir. Mejor déjalo pasar porque está muy alterado».',
          isCorrect: false,
          feedback: 'Comprender el enojo no significa permitir empujar. Detén la conducta y protege a la otra niña; luego enseña cómo pedir o esperar el turno.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Me interpongo y digo: «No voy a dejar que empujes. El turno es de ella. Esperamos aquí y puedes decir “quiero mi turno”». Cuando mantiene las manos quietas, lo reconozco.',
          isCorrect: true,
          feedback: '¡Bien! Actúas de inmediato para proteger, nombras el límite, ofreces una alternativa observable y reconoces su intento. No exiges que desaparezca el enojo.'
        },
        {
          id: 'c',
          label: 'C',
          text: '«Discúlpate ahora mismo y luego te dejo subir antes para que no llores».',
          isCorrect: false,
          feedback: 'Exigir una disculpa inmediata no sustituye enseñar la alternativa; darle el turno por protestar también puede reforzar la presión. Primero seguridad, después espera y reparación cuando esté disponible.'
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
    recordQuizAttempt('pon_limites', `practica_${activeActivity}`, sel, isCorrect);
    recordLearningStep('pon_limites', `practica_${activeActivity}`, isCorrect ? 'identificado' : 'practicando');
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activeActivity]: true }));
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4Verified(prev => ({ ...prev, [activeActivity]: false }));
  };

  const allPracticeCompleted = activitiesOrder.every(id => Boolean(step4Completed[id]));

  // Paso 7: Guardar única misión acumulativa H9 (requiere duración y momento)
  const canSaveMission = Boolean(selectedDuration && selectedMoment);

  const handleSaveMission = () => {
    if (!canSaveMission) return;
    const habitData = {
      id: 'pon_limites_claro_respetuoso',
      habitKey: 'pon_limites_claro_respetuoso',
      skillId: 'pon_limites',
      skillTitle: 'Pon límites',
      title: 'Un límite claro y respetuoso',
      description: 'Elige una situación cotidiana en la que necesites establecer o mantener un límite. Acércate, explica con calma qué no se permite y qué puede hacer tu hijo en su lugar. Mantén una regla apropiada, ofrece ayuda cuando la necesite y reconoce sus intentos de actuar adecuadamente. Recupera las habilidades que ya aprendiste solo cuando correspondan.',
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
    recordLearningStep('pon_limites', 'mision_creada', 'guardada');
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
            Habilidad 9 de 10 · Pon límites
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
                  <Shield className="w-7 h-7 text-[#00A896]" />
                </div>
                <span className="inline-block bg-[#00A896] text-white text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  Habilidad 9 de 10
                </span>
                <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-1">
                  Pon límites
                </h1>
                <p className="text-xs font-bold text-[#00A896] mb-3">
                  Una regla clara también puede expresarse con respeto.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Los límites ayudan a tu hijo a saber qué puede hacer y qué no. Cuando se los dices con calma, le enseñas otra forma de actuar y mantienes lo acordado, le das seguridad para aprender. Puede molestarse o llorar, y aun así puedes sostener el límite con respeto.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2.5">
                <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                  ¿Qué aprenderás?
                </h3>
                <ul className="text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Decir un límite claro y posible de cumplir.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Mantenerlo sin gritar, amenazar ni ceder solo para detener la protesta.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Detener conductas que pueden lastimar y enseñar una alternativa.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Reconocer los intentos de cumplirlo.</span>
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
                  <p className="text-xs text-slate-700 leading-relaxed">
                    La mamá avisa que se terminó el tiempo de pantalla. El niño protesta: «¡Cinco minutos más!». Ella responde: «Bueno, pero solo si dejas de llorar». El niño insiste y sigue mirando la pantalla.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-2">
                <h2 className="text-lg font-black text-[#0F2942]">
                  ¿Te ha pasado?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Si cambiamos la regla para terminar una protesta, el niño puede aprender que insistir consigue más tiempo. Podemos acompañar su enojo sin cambiar un límite que era claro y adecuado.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PASO 2: ELIGE · TERMINA EL TIEMPO DE PANTALLA */}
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
                  Termina el tiempo de pantalla
                </span>
                <p className="text-sm font-extrabold text-[#0F2942] leading-snug">
                  Acordaron apagar la pantalla cuando sonara la alarma. Suena; tu hijo pide cinco minutos más y se queja. ¿Qué harías?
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
        {/* PASO 3: MIRA CÓMO SE HACE */}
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

              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-[#EBF7F5]/70 border-b border-[#B2EBF2]/60 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 1
                  </h3>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed">
                  La alarma suena. La madre se acerca, se pone a su altura y dice: «Se terminó el tiempo de pantalla. Ahora la apagamos». El niño protesta: «¡Pero yo quiero más!».
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-sky-50/70 border-b border-sky-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 2
                  </h3>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed">
                  La madre responde: «Veo que te molesta terminar. Hoy no vamos a usar más la tableta. Puedes guardarla tú o la guardo yo». Si el niño necesita ayuda, ella realiza el cierre sin discutir ni retirar su apoyo emocional. Cuando el niño colabora, dice: «Gracias por entregarla cuando terminamos».
                </div>
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-[#00A896]">Recuerda: </span>
                  El límite se expresa con pocas palabras, se mantiene y se acompaña. Primero cuida la seguridad; después enseña y reconoce una respuesta adecuada.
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
        {/* PASO 4: PRACTICA (4 SITUACIONES · B / A / C / B) */}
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
                      <span>Siguiente</span>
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
        {/* PASO 5: PUEDES DECIR O HACER (SIN RECUERDA EXTRA) */}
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

              <p className="text-xs font-semibold text-slate-600">
                Cuatro acciones para poner límites con respeto.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    title: 'Di el límite claro',
                    desc: '«No voy a dejar que tires los carros». Una regla breve y observable.',
                    icon: MessageSquare
                  },
                  {
                    title: 'Indica qué sí puede hacer',
                    desc: '«Puedes dejarlos en el suelo o pedirme ayuda». Enseña una alternativa.',
                    icon: Compass
                  },
                  {
                    title: 'Mantén lo acordado',
                    desc: 'No cambies el límite solo por la protesta. Acompaña su emoción.',
                    icon: Anchor
                  },
                  {
                    title: 'Reconoce los intentos',
                    desc: '«Gracias por esperar tu turno». Elogia un comportamiento específico.',
                    icon: Star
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
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Siguiente</span>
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

              <p className="text-xs font-semibold text-slate-600">
                Estas respuestas pueden dificultar que tu hijo aprenda a respetar los límites.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    title: 'Ceder después de insistir',
                    desc: 'Cambiar una regla para detener una protesta, aunque sigue siendo adecuada.',
                    icon: AlertOctagon
                  },
                  {
                    title: 'Amenazar o gritar',
                    desc: 'Usar castigos desproporcionados o frases que asustan en lugar de enseñar.',
                    icon: Volume2
                  },
                  {
                    title: 'Castigar la emoción',
                    desc: 'Tratar el llanto o la frustración como desobediencia.',
                    icon: HeartOff
                  },
                  {
                    title: 'Exigir sin enseñar',
                    desc: 'Pedir una conducta que todavía no sabe realizar sin apoyos ni pasos claros.',
                    icon: HelpCircle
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
                  una emoción puede acompañarse mientras el límite se mantiene. Detén el daño y enseña qué hacer en su lugar.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleNext}
                className="w-full bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Siguiente</span>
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
                  Tu misión · Un límite claro y respetuoso
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Elige una situación cotidiana en la que necesites establecer o mantener un límite. Acércate, explica con calma qué no se permite y qué puede hacer tu hijo en su lugar. Mantén una regla apropiada, ofrece ayuda cuando la necesite y reconoce sus intentos de actuar adecuadamente. Recupera las habilidades que ya aprendiste solo cuando correspondan.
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
                  No necesitas provocar un conflicto ni poner en práctica todas las habilidades. Si tu hijo se molesta, acompáñalo sin cambiar una regla que sigue siendo adecuada. Si existe riesgo, primero protege y detén la conducta insegura.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                disabled={!canSaveMission}
                onClick={handleSaveMission}
                className={`w-full font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-all ${
                  canSaveMission
                    ? 'bg-[#00A896] hover:bg-[#009282] active:scale-[0.99] text-white shadow-sm cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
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
                  Tu práctica quedó en Mi plan.
                  <br />
                  Cuando llegue el momento que elegiste, podrás poner en práctica lo aprendido y registrar cómo te fue.
                </p>
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-3xl p-4 shadow-xs space-y-2 text-xs">
                <div className="font-black text-[#0F2942] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#00A896]" />
                  <span>Tu práctica pendiente:</span>
                </div>
                <div className="text-slate-800 font-extrabold">
                  Un límite claro y respetuoso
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
