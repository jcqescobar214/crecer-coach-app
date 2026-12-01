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
  Repeat,
  Eye,
  Layers,
  Compass,
  RefreshCw,
  AlertTriangle,
  Lock,
  Undo2,
  Target,
  Footprints,
  HelpCircle,
  HeartHandshake,
  Users
} from 'lucide-react';
import { savePlanHabit, recordLearningStep, recordQuizAttempt } from '../data/planStorage';

const TOTAL_DOTS = 9;

export default function SeConstanteSkillScreen({ onBack, onComplete, onGoToPlan, initialStep = 0 }) {
  // 0 = Inicio, 1 = Mira qué pasa, 2 = Elige, 3 = Mira cómo se hace,
  // 4 = Practica (4 situaciones), 5 = Puedes decir o hacer, 6 = Evita, 7 = Pruébalo hoy, 8 = ¡Listo!
  const [currentStep, setCurrentStep] = useState(initialStep);

  // --- Paso 2 (Elige · primer ejemplo integrado) ---
  const [step2Selection, setStep2Selection] = useState(null);
  const [step2Verified, setStep2Verified] = useState(false);

  // --- Paso 4 (Practica · 4 situaciones integradoras, secuencia fija B / A / C / B) ---
  const [activeActivity, setActiveActivity] = useState('rutina_condiciones');
  const [step4Selections, setStep4Selections] = useState({});
  const [step4Verified, setStep4Verified] = useState({});
  const [step4Completed, setStep4Completed] = useState({});

  // --- Paso 7 (Pruébalo hoy · última misión integradora) ---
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
      recordLearningStep('se_constante', 'intro_revisada', 'revisado');
    } else if (currentStep === 5) {
      recordLearningStep('se_constante', 'puedes_decir_hacer', 'revisado');
    } else if (currentStep === 6) {
      recordLearningStep('se_constante', 'evita_conductas', 'revisado');
    }
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  // Paso 2: Elige · primer ejemplo integrado
  const step2Options = [
    {
      id: 'a',
      label: 'A',
      text: 'Como hoy no quiso, mejor guardo todo yo y dejamos de practicar.',
      isCorrect: false,
      feedback: 'Resolver la tarea puede ser necesario en algunas ocasiones, pero abandonar siempre la práctica ante una dificultad reduce las oportunidades de aprendizaje. Puedes mantener la rutina y ajustar lo que le pides según sus posibilidades.'
    },
    {
      id: 'b',
      label: 'B',
      text: 'Mantengo la rutina, le pido guardar dos juguetes, lo ayudo a comenzar si lo necesita y reconozco su intento.',
      isCorrect: true,
      feedback: '¡Muy bien! Elegiste mantener una expectativa apropiada, proponer un paso alcanzable y ofrecer ayuda según las necesidades del niño. Ser constante también implica reconocer cuándo es necesario ajustar el momento o la exigencia.'
    },
    {
      id: 'c',
      label: 'C',
      text: 'Ya sabe hacerlo. Le repito la orden hasta que guarde todo sin ayuda.',
      isCorrect: false,
      feedback: 'Repetir la misma exigencia no siempre ayuda cuando las condiciones cambiaron. Mantén una expectativa apropiada, pero observa si tu hijo necesita un paso más sencillo, una ayuda o un momento diferente para practicar.'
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
    recordQuizAttempt('se_constante', 'elige_constancia', step2Selection, isCorrect);
    recordLearningStep('se_constante', 'elige_constancia', isCorrect ? 'identificado' : 'practicando');
  };

  const handleRetryStep2 = () => {
    setStep2Selection(null);
    setStep2Verified(false);
  };

  // Paso 4: Practica · cuatro situaciones integradoras (secuencia fija B / A / C / B)
  const activitiesOrder = ['rutina_condiciones', 'otro_contexto', 'retomar_dificil', 'cuidadores'];

  const practiceActivities = {
    rutina_condiciones: {
      name: 'Mantener la rutina cuando cambian las condiciones',
      tabLabel: 'Rutina',
      icon: Footprints,
      sceneDescription: 'Una niña de cuatro años se prepara para salir. Normalmente se pone los zapatos con poca ayuda; hoy se levantó tarde, le cuesta ajustar uno y se frustra.',
      question: 'Tu hija suele ponerse los zapatos casi sola, pero hoy tiene dificultades y queda poco tiempo para salir. ¿Qué harías?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Le recuerdo cómo ponerse los zapatos y espero a que complete todos los pasos por sí misma, como ya ha aprendido.',
          isCorrect: false,
          feedback: 'Recordarle lo aprendido puede ayudar, pero hoy las condiciones son diferentes. La constancia también requiere ajustar el tiempo y las ayudas disponibles, sin exigir la misma independencia en todas las ocasiones.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Mantengo la rutina, le doy tiempo para hacer lo que pueda y la ayudo en la parte que hoy le cuesta. Reconozco su participación.',
          isCorrect: true,
          feedback: '¡Muy bien! Mantuviste una expectativa conocida, reconociste lo que tu hija podía hacer y ajustaste la ayuda a la situación. Así favoreces la continuidad de la práctica sin convertir la autonomía en una exigencia rígida.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Como estamos retrasados, le pongo los zapatos sin permitirle participar. Mañana volvemos a practicar.',
          isCorrect: false,
          feedback: 'Ayudar más cuando hay poco tiempo puede ser razonable. Sin embargo, si puede participar en alguna parte, procura ofrecerle esa oportunidad. La constancia permite ajustar la ayuda sin abandonar el aprendizaje.'
        }
      ]
    },
    otro_contexto: {
      name: 'Utilizar una habilidad aprendida en otro contexto',
      tabLabel: 'Contexto',
      icon: HelpCircle,
      sceneDescription: 'Una niña de cinco años aprendió a pedir ayuda para abrir recipientes en casa; durante una actividad con otros niños y materiales nuevos tiene dificultad con una caja y mira al cuidador sin solicitar ayuda.',
      question: 'Tu hija aprendió a pedir ayuda en casa, pero durante otra actividad no lo hace. ¿Qué sería más adecuado?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Le recuerdo brevemente cómo pedir ayuda, le doy oportunidad de intentarlo y reconozco su petición cuando aparezca.',
          isCorrect: true,
          feedback: '¡Muy bien! Elegiste recuperar una estrategia aprendida y ofrecer una oportunidad para utilizarla en otro contexto, con ayuda cuando sea necesaria. Recuerda reconocer la petición cuando ocurra.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Le muestro nuevamente todos los pasos y le pido repetir varias veces la petición antes de ayudarla.',
          isCorrect: false,
          feedback: 'Demostrar y practicar son herramientas útiles, pero no siempre necesitas repetir todo el entrenamiento. Observa qué recuerda tu hija y ofrece solamente las ayudas necesarias para utilizar la conducta en este contexto.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Como ya aprendió a pedir ayuda en casa, espero que lo haga sola durante toda la actividad, aunque continúe teniendo dificultades.',
          isCorrect: false,
          feedback: 'Dar tiempo para responder es importante, pero si observas que tu hija continúa necesitando apoyo, puedes ofrecer una pista breve y darle una nueva oportunidad para intentarlo.'
        }
      ]
    },
    retomar_dificil: {
      name: 'Retomar las estrategias después de un momento difícil',
      tabLabel: 'Retomar',
      icon: HeartHandshake,
      sceneDescription: 'Un padre tenía prisa; su hijo de cuatro años se demoró con los zapatos y el adulto terminó levantando la voz. Luego, cuando ambos están tranquilos, considera cómo mejorar la siguiente salida.',
      question: 'Hoy perdiste la paciencia y le gritaste a tu hijo porque no se ponía los zapatos. ¿Qué harías para retomar lo aprendido?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Mañana le aviso con más tiempo y utilizo instrucciones claras, pero prefiero no volver a mencionar lo ocurrido.',
          isCorrect: false,
          feedback: 'Preparar mejor la situación y utilizar instrucciones claras son buenas decisiones. También es importante reconocer la respuesta inadecuada del adulto y reparar la interacción cuando corresponda. Después, retoma las herramientas aprendidas.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Le pido disculpas por haber gritado y mañana espero que se ponga los zapatos solo, porque ya sabe hacerlo.',
          isCorrect: false,
          feedback: 'Reconocer tu error es importante, pero para cambiar la situación necesitas ajustar también lo que harás después. Preparar la rutina y ofrecer ayudas apropiadas favorece que puedas utilizar las estrategias de manera más consistente.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Reconozco que grité y reparo la interacción. Para la próxima salida preparo los zapatos, aviso con tiempo, doy una instrucción concreta y ajusto la ayuda si la necesita.',
          isCorrect: true,
          feedback: '¡Muy bien! Reconociste lo ocurrido, propusiste reparar la interacción y preparaste una respuesta diferente para la próxima oportunidad. La constancia también implica recuperar las estrategias después de una dificultad y modificar lo que sea necesario.'
        }
      ]
    },
    cuidadores: {
      name: 'Mantener expectativas coherentes entre cuidadores',
      tabLabel: 'Acuerdos',
      icon: Users,
      sceneDescription: 'Una niña de cuatro años aprende a guardar juguetes. Un cuidador anticipa y pide participación; otro ofrece mucha ayuda por falta de tiempo. Ambos desean favorecer el aprendizaje.',
      question: 'Dos cuidadores utilizan estrategias distintas durante la rutina de guardar juguetes. ¿Qué sería más útil para favorecer la continuidad del aprendizaje?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Acordamos utilizar exactamente las mismas instrucciones y ayudas para que la niña reciba siempre una respuesta igual.',
          isCorrect: false,
          feedback: 'Compartir acuerdos favorece la consistencia, pero no es necesario repetir exactamente las mismas palabras o ayudas. Lo importante es mantener expectativas coherentes y responder de forma apropiada a las necesidades de la niña.'
        },
        {
          id: 'b',
          label: 'B',
          text: 'Acordamos qué conducta queremos favorecer y mantenemos expectativas coherentes, ajustando las instrucciones y ayudas según lo que la niña necesite.',
          isCorrect: true,
          feedback: '¡Muy bien! Propusiste una expectativa compartida y permitiste ajustar las estrategias según la situación. La consistencia significa mantener principios y respuestas previsibles, no actuar de forma idéntica en todas las ocasiones.'
        },
        {
          id: 'c',
          label: 'C',
          text: 'Cada cuidador puede utilizar las estrategias que prefiera sin necesidad de acordar expectativas, porque ambos conocen a la niña.',
          isCorrect: false,
          feedback: 'Cada cuidador puede tener su propio estilo, pero las expectativas muy diferentes pueden dificultar que la niña comprenda lo esperado. Cuando sea posible, conviene acordar algunas reglas y estrategias básicas.'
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
    recordQuizAttempt('se_constante', `practica_${activeActivity}`, sel, isCorrect);
    recordLearningStep('se_constante', `practica_${activeActivity}`, isCorrect ? 'identificado' : 'practicando');
    if (isCorrect) {
      setStep4Completed(prev => ({ ...prev, [activeActivity]: true }));
    }
  };

  const handleRetryStep4 = () => {
    setStep4Selections(prev => ({ ...prev, [activeActivity]: null }));
    setStep4Verified(prev => ({ ...prev, [activeActivity]: false }));
  };

  const allPracticeCompleted = activitiesOrder.every(id => Boolean(step4Completed[id]));

  // Paso 7: Guardar última misión integradora (Pendiente; NO activa graduación aquí)
  const handleSaveMission = () => {
    const habitData = {
      id: 'se_constante_mi_crianza',
      habitKey: 'se_constante_mi_crianza',
      skillId: 'se_constante',
      skillTitle: 'Sé constante',
      title: 'Mi crianza, cada día',
      description: 'Elige una situación cotidiana con tu hijo. Observa qué necesita y utiliza las estrategias que puedan ayudarte. Puedes combinar varias, ajustar tu respuesta y reconocer sus intentos.',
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
    recordLearningStep('se_constante', 'mision_creada', 'guardada');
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
            Habilidad 10 de 10 · Sé constante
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
                  <Repeat className="w-7 h-7 text-[#00A896]" />
                </div>
                <span className="inline-block bg-[#00A896] text-white text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  Habilidad 10 de 10
                </span>
                <h1 className="text-2xl font-black text-[#0F2942] tracking-tight mb-1">
                  Sé constante
                </h1>
                <p className="text-xs font-bold text-[#00A896] mb-3">
                  ¡Todo lo que aprendiste puede acompañarte cada día!
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Durante este recorrido aprendiste diferentes maneras de acompañar y enseñar a tu hijo. Ahora el reto es utilizarlas en la vida cotidiana, combinando las que necesites y retomándolas cuando algo no salga como esperabas.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-2.5">
                <h3 className="text-xs font-extrabold text-[#0F2942] uppercase tracking-wider">
                  ¿Qué aprenderás?
                </h3>
                <ul className="text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Elegir las estrategias adecuadas para cada situación.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Combinarlas de manera natural.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Mantenerlas y ajustarlas cuando sea necesario.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A896] shrink-0 mt-1.5" />
                    <span>Continuar practicando después de terminar CRECER.</span>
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
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Una madre anticipa la rutina de guardar juguetes. Un día el niño coopera; al siguiente está cansado y no comienza. Ella piensa: «Ayer funcionó y hoy no. Mejor vuelvo a hacerlo todo yo».
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-2">
                <h2 className="text-lg font-black text-[#0F2942]">
                  ¿Te ha pasado?
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  A veces una estrategia funciona en una situación y en otra necesitamos ajustarla. Aprender a criar no significa que todo salga bien siempre. Lo importante es observar qué necesita tu hijo, utilizar las herramientas que aprendiste y volver a intentarlo.
                </p>
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed font-medium">
                  Ser constante no significa hacer siempre lo mismo. Significa mantener lo que es importante y ajustar la manera de ayudar.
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
        {/* PASO 2: ELIGE · PRIMER EJEMPLO INTEGRADO */}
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
                  Tu hijo suele ayudarte a guardar juguetes. Hoy está cansado, protesta y no comienza, aunque ya le avisaste que pronto terminarían de jugar.
                </p>
                <p className="text-sm font-extrabold text-[#0F2942] leading-snug">
                  ¿Qué harías para mantener lo aprendido y ayudarlo en esta situación?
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
        {/* PASO 3: MIRA CÓMO SE HACE (COMBINA / AJUSTA Y CONTINÚA) */}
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
                    Escena 1 · Combina
                  </h3>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed">
                  Al terminar el juego el cuidador prepara la caja, avisa, dice «Vamos a guardar los bloques. Empieza con estos dos», demuestra si es necesario y reconoce «¡Guardaste los bloques en la caja!».
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="p-3.5 bg-sky-50/70 border-b border-sky-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00A896] text-white text-[11px] font-black flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-xs font-extrabold text-[#0F2942]">
                    Escena 2 · Ajusta y continúa
                  </h3>
                </div>
                <div className="p-4 text-xs text-slate-700 leading-relaxed">
                  Otro día el niño está cansado. El cuidador observa, mantiene una expectativa apropiada y ajusta el paso o la ayuda. Si el momento no es propicio para ensayar, reorganiza la oportunidad sin abandonar la enseñanza.
                </div>
              </div>

              <div className="bg-[#EBF7F5] border border-[#B2EBF2] rounded-2xl p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#00A896] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-800 leading-relaxed">
                  No necesitas utilizar todas las estrategias cada vez. Observa qué ocurre, elige las que pueden ayudar y mantenlas en tu vida cotidiana. Cuando algo no funcione como esperabas, ajusta y vuelve a intentarlo.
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
        {/* PASO 4: PRACTICA (4 SITUACIONES INTEGRADORAS · B / A / C / B) */}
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
                    desc: 'Mira qué está pasando y qué puede ayudar a tu hijo antes de decidir cómo actuar.',
                    icon: Eye
                  },
                  {
                    title: 'Combina lo aprendido',
                    desc: 'Elige las estrategias que necesitas. No tienes que utilizarlas todas.',
                    icon: Layers
                  },
                  {
                    title: 'Practica en otros momentos',
                    desc: 'Aprovecha nuevas oportunidades para enseñar y reconocer las conductas adecuadas.',
                    icon: Compass
                  },
                  {
                    title: 'Ajusta y continúa',
                    desc: 'Si algo no funciona, revisa qué puedes cambiar y vuelve a intentarlo.',
                    icon: RefreshCw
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
                    title: 'Intentar hacerlo todo',
                    desc: 'No necesitas utilizar todas las herramientas en cada situación.',
                    icon: AlertTriangle
                  },
                  {
                    title: 'Actuar con rigidez',
                    desc: 'Mantener una estrategia no significa ignorar el cansancio, las necesidades o las dificultades de tu hijo.',
                    icon: Lock
                  },
                  {
                    title: 'Abandonar después de un error',
                    desc: 'Si un momento fue difícil, puedes revisar lo ocurrido, ajustar y volver a practicar.',
                    icon: Undo2
                  },
                  {
                    title: 'Esperar resultados perfectos',
                    desc: 'Tu hijo puede necesitar tiempo y nuevas oportunidades para aprender. Reconoce los avances pequeños.',
                    icon: Target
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
        {/* PASO 7: PRUÉBALO HOY · ÚLTIMA MISIÓN INTEGRADORA */}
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
                    Tu última misión
                  </span>
                </div>
                <h2 className="text-lg font-black text-[#0F2942] leading-snug">
                  Mi crianza, cada día
                </h2>
                <p className="text-xs font-bold text-[#00A896]">
                  ¡Llegaste a tu última misión! Hoy vas a utilizar lo que aprendiste durante tu recorrido en CRECER.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Elige una situación cotidiana con tu hijo. Observa qué necesita y utiliza las estrategias que puedan ayudarte. Puedes combinar varias, ajustar tu respuesta y reconocer sus intentos.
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
                  No necesitas utilizar todas las habilidades ni hacerlo perfectamente. Lo importante es elegir lo que puede ayudar y seguir practicando.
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
        {/* PASO 8: ¡LISTO! (SOLO CONFIRMACIÓN DE MISIÓN PENDIENTE; NO GRADUACIÓN) */}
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
                  Mi crianza, cada día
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
