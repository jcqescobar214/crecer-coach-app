import React, { useState, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  MessageSquareQuote,
  Ban,
  Sparkles,
  Info,
  ClipboardList,
  Trash2,
  X,
  Check,
  HeartHandshake,
  Search,
  Stethoscope,
  ArrowLeft
} from 'lucide-react';
import {
  SOS_SITUATIONS,
  SOS_MENU_COPY,
  SOS_EMERGENCY_CONFIG,
  getSosById,
  resolveSosP1,
  resolveSosProtectionAction,
  resolveSosP2,
  resolveSosP3,
  isAbcAllowedInStage,
  toggleAbcMultiSelection,
  buildSosAbcSummary
} from '../data/sosBank';
import { sosObservationsRepository } from '../data/sync/dataRepository';

// Ícono salvavidas fiel al encabezado de Pantalla SOS.jpeg
const LifebuoySvg = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="27" fill="#FFFFFF" stroke="#E53935" strokeWidth="6" />
    <path d="M32 5 A27 27 0 0 1 51.1 12.9 L41.5 22.5 A13.5 13.5 0 0 0 32 18.5 Z" fill="#E53935" />
    <path d="M59 32 A27 27 0 0 1 51.1 51.1 L41.5 41.5 A13.5 13.5 0 0 0 45.5 32 Z" fill="#E53935" />
    <path d="M32 59 A27 27 0 0 1 12.9 51.1 L22.5 41.5 A13.5 13.5 0 0 0 32 45.5 Z" fill="#E53935" />
    <path d="M5 32 A27 27 0 0 1 12.9 12.9 L22.5 22.5 A13.5 13.5 0 0 0 18.5 32 Z" fill="#E53935" />
    <circle cx="32" cy="32" r="13" fill="#FFFFFF" stroke="#E53935" strokeWidth="3" />
  </svg>
);

const SosFlowScreen = ({ onBack }) => {
  const scrollRef = useRef(null);

  // Estado determinista de la máquina de estados SOS
  const [stage, setStage] = useState('MENU');
  // MENU | HISTORY | P1 | MEDICAL_TRIAGE | PROTECTION | URGENCY | MISSING_CHILD | P2 | ORIENTATION | P3 | P3_RESULT | ABC_STEP | ABC_SUMMARY | ABC_SAVED

  const [activeSosId, setActiveSosId] = useState(null);
  const [redirectNotice, setRedirectNotice] = useState(null);
  const [p1Selection, setP1Selection] = useState(null);
  const [p1Banner, setP1Banner] = useState(null);
  const [p1SafetyNote, setP1SafetyNote] = useState(null);
  const [urgencyVariant, setUrgencyVariant] = useState('general');
  const [urgencyMessage, setUrgencyMessage] = useState('');

  const [p2Selection, setP2Selection] = useState(null);
  const [activeRouteCode, setActiveRouteCode] = useState(null);

  const [p3Selection, setP3Selection] = useState(null);
  const [p3Result, setP3Result] = useState(null);

  // Estado del registro ABC posterior (opcional y descriptivo)
  const [abcStepIndex, setAbcStepIndex] = useState(1); // 1, 2, 3, (4 en SOS-05)
  const [abcAnswers, setAbcAnswers] = useState({
    abc1: '',
    abc2: [],
    abc2Other: '',
    abc3: [],
    abc4: ''
  });
  const [abcSummary, setAbcSummary] = useState(null);

  // Observaciones guardadas (aisladas en crecer_sos_abc_observations)
  const [savedObservations, setSavedObservations] = useState(() =>
    sosObservationsRepository.getAll()
  );

  const activeSos = activeSosId ? getSosById(activeSosId) : null;
  const activeRoute =
    activeSos && activeRouteCode ? activeSos.routes[activeRouteCode] || null : null;

  const scrollToTop = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const resetAbcDraft = () => {
    setAbcStepIndex(1);
    setAbcAnswers({ abc1: '', abc2: [], abc2Other: '', abc3: [], abc4: '' });
    setAbcSummary(null);
  };

  const resetToMenu = () => {
    setStage('MENU');
    setActiveSosId(null);
    setRedirectNotice(null);
    setP1Selection(null);
    setP1Banner(null);
    setP1SafetyNote(null);
    setP2Selection(null);
    setActiveRouteCode(null);
    setP3Selection(null);
    setP3Result(null);
    resetAbcDraft();
    scrollToTop();
  };

  const handleSelectSituation = (sosId, notice = null) => {
    setActiveSosId(sosId);
    setRedirectNotice(notice);
    setP1Selection(null);
    setP1Banner(null);
    setP1SafetyNote(null);
    setP2Selection(null);
    setActiveRouteCode(null);
    setP3Selection(null);
    setP3Result(null);
    resetAbcDraft();
    setStage('P1');
    scrollToTop();
  };

  const handleReopenP1 = (notice = null) => {
    setRedirectNotice(notice);
    setP1Selection(null);
    setP3Selection(null);
    setP3Result(null);
    resetAbcDraft();
    setStage('P1');
    scrollToTop();
  };

  const handleOpenImmediateUrgency = (variant = 'general', customMsg = null) => {
    setUrgencyVariant(variant);
    setUrgencyMessage(
      customMsg ||
        (variant === 'injury'
          ? SOS_EMERGENCY_CONFIG.injuryUrgencyMessage
          : variant === 'medical'
            ? SOS_EMERGENCY_CONFIG.medicalUrgencyMessage
            : SOS_EMERGENCY_CONFIG.genericUrgencyMessage)
    );
    resetAbcDraft();
    setStage('URGENCY');
    scrollToTop();
  };

  // --- Transición P1 ---
  const handleConfirmP1 = () => {
    if (!activeSosId || !p1Selection) return;
    const outcome = resolveSosP1(activeSosId, p1Selection);

    if (outcome.action === 'REDIRECT_SOS') {
      handleSelectSituation(outcome.targetSosId, outcome.message);
      return;
    }
    if (outcome.action === 'SHOW_URGENCY') {
      handleOpenImmediateUrgency(outcome.urgencyVariant || 'general', outcome.message);
      return;
    }
    if (outcome.action === 'SHOW_MISSING_CHILD') {
      setUrgencyMessage(outcome.message || SOS_EMERGENCY_CONFIG.missingChildMessage);
      resetAbcDraft();
      setStage('MISSING_CHILD');
      scrollToTop();
      return;
    }
    if (outcome.action === 'SHOW_PROTECTION') {
      setP1Banner(outcome.message);
      setStage('PROTECTION');
      scrollToTop();
      return;
    }
    if (outcome.action === 'SHOW_MEDICAL_TRIAGE') {
      setP1Banner(outcome.message);
      setStage('MEDICAL_TRIAGE');
      scrollToTop();
      return;
    }
    // GO_P2
    setP1Banner(outcome.clinicalBanner || outcome.message || null);
    setP1SafetyNote(outcome.safetyNote || null);
    setP2Selection(null);
    setStage('P2');
    scrollToTop();
  };

  // --- Transición SOS-05 P1=D triage ---
  const handleSelectMedicalTriage = (triageCode) => {
    const outcome = resolveSosP1('SOS-05', 'D', { triageCode });
    if (outcome.action === 'SHOW_URGENCY') {
      handleOpenImmediateUrgency('medical', outcome.message);
      return;
    }
    if (outcome.action === 'SHOW_PROTECTION') {
      setP1Banner(outcome.message);
      setStage('PROTECTION');
      scrollToTop();
      return;
    }
    setP1Banner(outcome.clinicalBanner || outcome.message || null);
    setP2Selection(null);
    setStage('P2');
    scrollToTop();
  };

  // --- Transición Protección inmediata (SOS-05 / SOS-06) ---
  const handleProtectionAction = (controlAction) => {
    const outcome = resolveSosProtectionAction(activeSosId, controlAction);
    if (outcome.action === 'GO_P2') {
      setP2Selection(null);
      setStage('P2');
      scrollToTop();
      return;
    }
    if (outcome.action === 'SHOW_MISSING_CHILD') {
      setUrgencyMessage(outcome.message);
      setStage('MISSING_CHILD');
      scrollToTop();
      return;
    }
    handleOpenImmediateUrgency(outcome.urgencyVariant || 'medical', outcome.message);
  };

  // --- Transición P2 ---
  const handleConfirmP2 = () => {
    if (!activeSosId || !p2Selection) return;
    const outcome = resolveSosP2(activeSosId, p2Selection);
    if (outcome.action === 'SHOW_ORIENTATION') {
      setActiveRouteCode(outcome.routeCode);
      setStage('ORIENTATION');
      scrollToTop();
    }
  };

  // --- Transición P3 ---
  const handleConfirmP3 = () => {
    if (!activeSosId || !p3Selection) return;
    const outcome = resolveSosP3(activeSosId, p3Selection, activeRouteCode);

    if (outcome.action === 'SHOW_MISSING_CHILD') {
      setUrgencyMessage(outcome.message);
      setStage('MISSING_CHILD');
      scrollToTop();
      return;
    }
    if (outcome.action === 'SHOW_URGENCY') {
      handleOpenImmediateUrgency(outcome.urgencyVariant || 'medical', outcome.message);
      return;
    }
    setP3Result(outcome);
    setStage('P3_RESULT');
    scrollToTop();
  };

  // --- Transición ABC (solo tras cierre / episodio terminado) ---
  const handleStartAbc = () => {
    if (!p3Result) return;
    const allowed = isAbcAllowedInStage(p3Result.action, activeSosId, p3Selection);
    if (!allowed) return;
    resetAbcDraft();
    setStage('ABC_STEP');
    scrollToTop();
  };

  const totalAbcSteps = activeSos?.abc?.q4 ? 4 : 3;

  const handleNextAbcStep = () => {
    if (abcStepIndex < totalAbcSteps) {
      setAbcStepIndex((prev) => prev + 1);
      scrollToTop();
      return;
    }
    const summary = buildSosAbcSummary(activeSosId, abcAnswers);
    setAbcSummary(summary);
    setStage('ABC_SUMMARY');
    scrollToTop();
  };

  const handleSaveAbcObservation = () => {
    if (!abcSummary) return;
    const updated = sosObservationsRepository.save(abcSummary);
    setSavedObservations(updated);
    setStage('ABC_SAVED');
    scrollToTop();
  };

  const handleDeleteObservation = (id) => {
    const updated = sosObservationsRepository.remove(id);
    setSavedObservations(updated);
  };

  // --- Navegación Atrás ---
  const handleHeaderBack = () => {
    if (stage === 'MENU') {
      onBack?.();
      return;
    }
    if (stage === 'HISTORY' || stage === 'P1') {
      resetToMenu();
      return;
    }
    if (stage === 'MEDICAL_TRIAGE' || stage === 'PROTECTION' || stage === 'P2') {
      setStage('P1');
      scrollToTop();
      return;
    }
    if (stage === 'ORIENTATION') {
      setStage('P2');
      scrollToTop();
      return;
    }
    if (stage === 'P3') {
      setStage('ORIENTATION');
      scrollToTop();
      return;
    }
    if (stage === 'P3_RESULT') {
      setStage('P3');
      scrollToTop();
      return;
    }
    if (stage === 'ABC_STEP') {
      if (abcStepIndex > 1) {
        setAbcStepIndex((prev) => prev - 1);
      } else {
        setStage('P3_RESULT');
      }
      scrollToTop();
      return;
    }
    if (stage === 'ABC_SUMMARY') {
      setStage('ABC_STEP');
      setAbcStepIndex(totalAbcSteps);
      scrollToTop();
      return;
    }
    if (stage === 'URGENCY' || stage === 'MISSING_CHILD') {
      if (activeSosId) {
        setStage('P1');
      } else {
        resetToMenu();
      }
      scrollToTop();
      return;
    }
    resetToMenu();
  };

  // =========================================================================
  // RENDER · PANTALLA 1: MENÚ SOS (Fiel a Pantalla SOS.jpeg)
  // =========================================================================
  if (stage === 'MENU') {
    return (
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#E5F2FE] via-[#F7FBFF] to-white pb-8"
      >
        {/* Encabezado SOS con salvavidas */}
        <div className="relative pt-4 pb-5 px-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label="Volver"
              className="w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-[#0F2942] shadow-sm border border-sky-100 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
            </button>

            <div className="flex items-center gap-2.5">
              <LifebuoySvg className="w-9 h-9 drop-shadow-sm" />
              <span className="text-[30px] font-black tracking-tight text-[#0F2942] leading-none">
                {SOS_MENU_COPY.badge}
              </span>
            </div>

            {savedObservations.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setStage('HISTORY');
                  scrollToTop();
                }}
                title="Observaciones ABC guardadas"
                className="h-10 px-2.5 rounded-full bg-white/90 hover:bg-white flex items-center gap-1 text-[#0F2942] text-xs font-bold shadow-sm border border-sky-100 transition-colors cursor-pointer"
              >
                <ClipboardList className="w-4 h-4 text-[#00A896]" />
                <span>{savedObservations.length}</span>
              </button>
            ) : (
              <div className="w-10 h-10" />
            )}
          </div>

          <div className="mt-2.5 flex justify-center">
            <div className="px-4 py-1.5 rounded-full bg-white/95 border border-sky-100 shadow-sm text-[13px] font-semibold text-[#0F2942] text-center">
              {SOS_MENU_COPY.subtitle}
            </div>
          </div>
        </div>

        {/* Contenido principal en tarjeta blanca suave */}
        <div className="flex-1 bg-white rounded-t-[28px] px-4 pt-5 pb-6 shadow-[0_-4px_20px_rgba(15,41,66,0.04)]">
          <div className="text-center mb-4">
            <h1 className="text-[22px] font-extrabold text-[#0F2942] leading-tight">
              {SOS_MENU_COPY.title}
            </h1>
            <p className="text-[13.5px] text-slate-600 mt-1 leading-snug">
              {SOS_MENU_COPY.instruction}
            </p>
          </div>

          {/* Cuadrícula 2×3 pastel fiel a Pantalla SOS.jpeg */}
          <div className="grid grid-cols-2 gap-3">
            {SOS_SITUATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSituation(item.id)}
                style={{
                  backgroundColor: item.theme.cardBg,
                  borderColor: item.theme.cardBorder
                }}
                className="group relative flex flex-col items-start text-left p-3 rounded-[20px] border transition-all duration-150 hover:shadow-md active:scale-[0.98] cursor-pointer"
              >
                <div className="w-full flex items-start justify-between mb-1.5">
                  <div className="w-[74px] h-[74px] rounded-2xl overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <ChevronRight
                    className="w-4 h-4 text-[#0F2942]/60 group-hover:text-[#0F2942] mt-1 shrink-0"
                    strokeWidth={2.5}
                  />
                </div>

                <h2 className="text-[14.5px] font-extrabold text-[#0F2942] leading-tight mb-1">
                  {item.title}
                </h2>
                <p className="text-[11.5px] text-slate-600 leading-snug">
                  {item.description}
                </p>
              </button>
            ))}
          </div>

          {/* Franja inferior Recuerda */}
          <div className="mt-5 rounded-[18px] bg-[#EFEAFE] border border-[#DDD4FB] px-3.5 py-3 flex items-center gap-3">
            <div className="flex items-center gap-2 shrink-0 pr-2.5 border-r border-[#C9B9F8]">
              <span className="w-6 h-6 rounded-full bg-[#8B6CE8] text-white flex items-center justify-center">
                <Info className="w-3.5 h-3.5" strokeWidth={2.8} />
              </span>
              <span className="text-[13.5px] font-extrabold text-[#0F2942]">
                {SOS_MENU_COPY.rememberLabel}
              </span>
            </div>
            <p className="text-[12px] text-[#0F2942]/90 leading-snug font-medium">
              {SOS_MENU_COPY.rememberText}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · HISTORIAL AISLADO DE OBSERVACIONES ABC
  // =========================================================================
  if (stage === 'HISTORY') {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        <div className="sticky top-0 z-20 bg-white border-b border-slate-100 px-4 py-3.5 flex items-center justify-between">
          <button
            type="button"
            onClick={resetToMenu}
            className="flex items-center gap-1 text-[#0F2942] font-bold text-sm cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Menú SOS</span>
          </button>
          <span className="text-sm font-extrabold text-[#0F2942]">Mis observaciones</span>
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Salir
          </button>
        </div>

        <div className="p-4 space-y-3">
          <div className="rounded-2xl bg-sky-50 border border-sky-100 p-3.5 text-xs text-[#0F2942] leading-relaxed">
            Estas observaciones son únicamente descriptivas y te ayudan a reconocer patrones si se
            repiten. <strong>No diagnostican ni modifican tu progreso en las 10 habilidades.</strong>
          </div>

          {savedObservations.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center text-sm text-slate-500">
              Aún no tienes observaciones guardadas.
            </div>
          ) : (
            savedObservations.map((obs) => (
              <div
                key={obs.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-[#0F2942] text-[11px] font-extrabold">
                      {obs.sosId} · {obs.sosTitle}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {new Date(obs.createdAt).toLocaleString('es-CO', {
                        dateStyle: 'medium',
                        timeStyle: 'short'
                      })}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteObservation(obs.id)}
                    aria-label="Eliminar observación"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {obs.hasPriorityMedicalWarning && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-2.5 text-xs font-semibold text-red-800">
                    Se reportó lesión importante o gravedad incierta: recuerda buscar valoración
                    médica oportuna.
                  </div>
                )}

                <div className="text-xs text-slate-700 space-y-1">
                  <p>
                    <strong className="text-[#0F2942]">ANTES:</strong> {obs.before}
                  </p>
                  <p>
                    <strong className="text-[#0F2942]">DURANTE:</strong> {obs.during}
                  </p>
                  <p>
                    <strong className="text-[#0F2942]">DESPUÉS:</strong> {obs.after}
                  </p>
                  {obs.injury && (
                    <p>
                      <strong className="text-[#0F2942]">LESIONES:</strong> {obs.injury}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // ENCABEZADO COMPARTIDO DE FLUJO ACTIVO
  // =========================================================================
  const showSafetyEscapeBar = [
    'P2',
    'ORIENTATION',
    'P3',
    'P3_RESULT'
  ].includes(stage);

  const renderTopBar = (subtitleOverride = null, isDanger = false) => (
    <div
      className={`sticky top-0 z-20 px-4 py-3 flex items-center justify-between border-b ${
        isDanger
          ? 'bg-red-700 text-white border-red-800'
          : 'bg-white text-[#0F2942] border-slate-100'
      }`}
    >
      <button
        type="button"
        onClick={handleHeaderBack}
        className={`flex items-center gap-1 text-sm font-bold cursor-pointer ${
          isDanger ? 'text-white/95 hover:text-white' : 'text-[#0F2942]'
        }`}
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
        <span>Volver</span>
      </button>

      <div className="text-center px-2 min-w-0">
        <div
          className={`text-[11px] font-black uppercase tracking-wider ${
            isDanger ? 'text-red-100' : 'text-red-600'
          }`}
        >
          {activeSos ? `SOS · ${activeSos.code}` : 'SOS · Seguridad'}
        </div>
        <div className="text-[13px] font-extrabold truncate">
          {subtitleOverride || activeSos?.title || 'Intervención inmediata'}
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-full cursor-pointer ${
          isDanger
            ? 'bg-white/15 hover:bg-white/25 text-white'
            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
        }`}
      >
        <X className="w-3.5 h-3.5" />
        <span>Salir</span>
      </button>
    </div>
  );

  const renderSafetyEscapeBar = () => {
    if (!showSafetyEscapeBar) return null;
    return (
      <div className="px-4 pt-3">
        <div className="rounded-2xl bg-red-50/90 border border-red-200/80 px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
            <span className="text-[11.5px] font-bold text-red-900 leading-tight">
              ¿Cambió la seguridad o hay peligro?
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleReopenP1('Volviste a comprobar la seguridad primero.')}
              className="px-2.5 py-1 rounded-full bg-white border border-red-200 text-[11px] font-extrabold text-red-700 hover:bg-red-100 cursor-pointer"
            >
              Revisar P1
            </button>
            <button
              type="button"
              onClick={() => handleOpenImmediateUrgency('general')}
              className="px-2.5 py-1 rounded-full bg-red-600 text-[11px] font-extrabold text-white hover:bg-red-700 cursor-pointer"
            >
              Urgencia
            </button>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // RENDER · P1: COMPROBACIÓN DE SEGURIDAD OBLIGATORIA
  // =========================================================================
  if (stage === 'P1' && activeSos) {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar()}

        <div className="p-4 space-y-4">
          {redirectNotice && (
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-3.5 flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[13px] font-semibold text-amber-950 leading-snug">
                {redirectNotice}
              </p>
            </div>
          )}

          <div className="bg-white rounded-[24px] border border-slate-200/80 p-5 shadow-sm">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-red-700 text-[11px] font-extrabold uppercase tracking-wide mb-2.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              Paso 1 · Seguridad primero
            </span>
            <h2 className="text-[20px] font-extrabold text-[#0F2942] leading-snug">
              {activeSos.p1.question}
            </h2>
            {activeSos.p1.hint && (
              <p className="text-[13px] text-slate-500 mt-1">{activeSos.p1.hint}</p>
            )}

            <div className="mt-4 space-y-2.5">
              {activeSos.p1.options.map((opt) => {
                const isSelected = p1Selection === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setP1Selection(opt.code)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-[#00A896] bg-[#E8F8F5]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#00A896] text-white'
                          : 'bg-slate-100 text-[#0F2942]'
                      }`}
                    >
                      {opt.code}
                    </span>
                    <span className="text-[14px] font-semibold text-[#0F2942] leading-snug">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!p1Selection}
              onClick={handleConfirmP1}
              className={`mt-5 w-full py-3.5 rounded-2xl font-extrabold text-[15px] transition-all cursor-pointer ${
                p1Selection
                  ? 'bg-[#00A896] hover:bg-[#008F80] text-white shadow-md shadow-teal-600/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · SOS-05 P1=D DESAMBIGUACIÓN MÉDICA (1 TOQUE)
  // =========================================================================
  if (stage === 'MEDICAL_TRIAGE' && activeSos?.medicalTriage) {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar('Comprobación de síntomas')}

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-[24px] border border-amber-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 text-amber-700">
              <Stethoscope className="w-6 h-6 shrink-0" />
              <h2 className="text-[19px] font-extrabold text-[#0F2942] leading-tight">
                {activeSos.medicalTriage.title}
              </h2>
            </div>

            <p className="text-[13.5px] text-slate-700 leading-relaxed">
              {activeSos.medicalTriage.description}
            </p>

            <div className="space-y-2.5">
              {activeSos.medicalTriage.options.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleSelectMedicalTriage(opt.code)}
                  className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-[14px] leading-snug transition-all cursor-pointer ${
                    opt.code === 'SEVERE'
                      ? 'border-red-300 bg-red-50 text-red-900 hover:bg-red-100'
                      : 'border-slate-200 bg-white text-[#0F2942] hover:border-[#00A896] hover:bg-teal-50/40'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · PROTECCIÓN INMEDIATA (SOS-05 P1=B / SOS-06 P1=B)
  // =========================================================================
  if (stage === 'PROTECTION' && activeSos?.protectionCard) {
    const card = activeSos.protectionCard;
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#FFF8F6] pb-8">
        {renderTopBar('Protección inmediata', true)}

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-[24px] border-2 border-red-200 p-5 shadow-sm space-y-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-100 text-red-800 text-[11px] font-black uppercase">
                <ShieldAlert className="w-3.5 h-3.5" />
                Protección antes de analizar
              </span>
              <h2 className="text-[21px] font-extrabold text-[#0F2942] mt-2 leading-tight">
                {card.title}
              </h2>
            </div>

            {/* HAZ ESTO AHORA */}
            <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-emerald-800">
                Haz esto ahora
              </div>
              <ol className="space-y-2">
                {card.doNow.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[13.5px] text-[#0F2942] leading-snug">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* PUEDES DECIR */}
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
              <div className="text-xs font-black uppercase tracking-wider text-sky-800 mb-1">
                Puedes decir
              </div>
              <p className="text-[14.5px] font-bold text-[#0F2942] leading-snug">
                «{card.canSay}»
              </p>
            </div>

            {/* EVITA */}
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <div className="text-xs font-black uppercase tracking-wider text-amber-800 mb-1">
                Evita
              </div>
              <p className="text-[13.5px] text-amber-950 leading-snug">{card.avoid}</p>
            </div>

            {card.afterNote && (
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-xl p-3 border border-slate-200">
                <strong className="text-[#0F2942]">Después:</strong> {card.afterNote}
              </p>
            )}

            {/* Controles obligatorios */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleProtectionAction('SAFE')}
                className="w-full py-3.5 rounded-2xl bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] shadow-md cursor-pointer"
              >
                {card.safeButtonLabel}
              </button>

              {card.missingButtonLabel && (
                <button
                  type="button"
                  onClick={() => handleProtectionAction('MISSING')}
                  className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-[15px] cursor-pointer"
                >
                  {card.missingButtonLabel}
                </button>
              )}

              <button
                type="button"
                onClick={() => handleProtectionAction('DANGER')}
                className="w-full py-3 rounded-2xl bg-red-50 hover:bg-red-100 border-2 border-red-300 text-red-800 font-extrabold text-[14px] cursor-pointer"
              >
                {card.dangerButtonLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · URGENCIA (BLOQUEA P2 / P3 / ABC · SIN TELÉFONOS INVENTADOS)
  // =========================================================================
  if (stage === 'URGENCY') {
    const title =
      urgencyVariant === 'injury'
        ? 'Está herido · Atención médica urgente'
        : SOS_EMERGENCY_CONFIG.genericTitle;

    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-red-50 pb-8">
        {renderTopBar('Urgencia', true)}

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-[24px] border-2 border-red-300 p-5 shadow-md space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8" strokeWidth={2.4} />
            </div>

            <h2 className="text-[22px] font-black text-red-900 leading-tight">{title}</h2>

            <p className="text-[15px] font-semibold text-[#0F2942] leading-relaxed">
              {urgencyMessage || SOS_EMERGENCY_CONFIG.genericUrgencyMessage}
            </p>

            <div className="rounded-2xl bg-red-50 border border-red-200 p-4 space-y-2 text-[13.5px] text-red-950">
              <p className="font-bold">Indicaciones inmediatas:</p>
              <ul className="list-disc pl-5 space-y-1.5 leading-snug">
                <li>No continúes respondiendo preguntas de la aplicación mientras exista peligro.</li>
                <li>Pide ayuda presencial a un adulto cercano y contacta los servicios locales de emergencia.</li>
                <li>Si sospechas lesión importante, evita moverlo innecesariamente salvo para apartarlo de un peligro inmediato.</li>
              </ul>
            </div>

            <p className="text-xs text-slate-500 leading-snug">
              Salir de esta pantalla no registra la situación como resuelta ni modifica tus
              habilidades parentales.
            </p>

            <div className="space-y-2.5 pt-2">
              {activeSosId && (
                <button
                  type="button"
                  onClick={() => handleReopenP1()}
                  className="w-full py-3.5 rounded-2xl bg-[#0F2942] hover:bg-[#173B5E] text-white font-extrabold text-[14.5px] cursor-pointer"
                >
                  Volver a comprobar seguridad (P1)
                </button>
              )}
              <button
                type="button"
                onClick={onBack}
                className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
              >
                Salir de SOS
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · EXTRAVÍO (SOS-06 P1=C / P3=D / PROTECCIÓN->EXTRAVÍO)
  // =========================================================================
  if (stage === 'MISSING_CHILD') {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-red-50 pb-8">
        {renderTopBar('Extravío · Búsqueda inmediata', true)}

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-[24px] border-2 border-red-400 p-5 shadow-md space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center">
              <Search className="w-7 h-7" strokeWidth={2.5} />
            </div>

            <h2 className="text-[22px] font-black text-red-900 leading-tight">
              {SOS_EMERGENCY_CONFIG.missingChildTitle}
            </h2>

            <p className="text-[14.5px] font-semibold text-[#0F2942] leading-relaxed">
              {urgencyMessage || SOS_EMERGENCY_CONFIG.missingChildMessage}
            </p>

            <div className="rounded-2xl bg-red-50 border border-red-200 p-4 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-red-800">
                Actúa ahora sin esperar
              </div>
              <ol className="space-y-2">
                {SOS_EMERGENCY_CONFIG.missingChildChecklist.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13.5px] font-medium text-red-950 leading-snug"
                  >
                    <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  handleReopenP1(
                    'Continúa únicamente cuando tu hijo haya sido localizado y esté a salvo.'
                  )
                }
                className="w-full py-3.5 rounded-2xl bg-[#0F2942] hover:bg-[#173B5E] text-white font-extrabold text-[14.5px] cursor-pointer"
              >
                Volver solo cuando esté a salvo
              </button>
              <button
                type="button"
                onClick={onBack}
                className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
              >
                Salir de SOS
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · P2: ANTECEDENTE OBSERVABLE (5 OPCIONES A–E)
  // =========================================================================
  if (stage === 'P2' && activeSos) {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar()}
        {renderSafetyEscapeBar()}

        <div className="p-4 space-y-3.5">
          {p1Banner && (
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3.5 text-[13px] font-semibold text-teal-950 leading-snug">
              {p1Banner}
            </div>
          )}

          {p1SafetyNote && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-[12.5px] font-semibold text-amber-950 leading-snug">
              {p1SafetyNote}
            </div>
          )}

          <div className="bg-white rounded-[24px] border border-slate-200/80 p-5 shadow-sm">
            <span className="inline-block px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 text-[11px] font-extrabold uppercase tracking-wide mb-2.5">
              Paso 2 · ¿Qué pasó antes?
            </span>
            <h2 className="text-[20px] font-extrabold text-[#0F2942] leading-snug">
              {activeSos.p2.question}
            </h2>
            {activeSos.p2.hint && (
              <p className="text-[13px] text-slate-500 mt-1">{activeSos.p2.hint}</p>
            )}

            <div className="mt-4 space-y-2.5">
              {activeSos.p2.options.map((opt) => {
                const isSelected = p2Selection === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setP2Selection(opt.code)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-[#00A896] bg-[#E8F8F5]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#00A896] text-white'
                          : 'bg-slate-100 text-[#0F2942]'
                      }`}
                    >
                      {opt.code}
                    </span>
                    <span className="text-[14px] font-semibold text-[#0F2942] leading-snug">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!p2Selection}
              onClick={handleConfirmP2}
              className={`mt-5 w-full py-3.5 rounded-2xl font-extrabold text-[15px] transition-all cursor-pointer ${
                p2Selection
                  ? 'bg-[#00A896] hover:bg-[#008F80] text-white shadow-md shadow-teal-600/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Ver orientación
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · TARJETA DE ORIENTACIÓN (30 RUTAS · 4 BLOQUES LITERALES)
  // =========================================================================
  if (stage === 'ORIENTATION' && activeSos && activeRoute) {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar(`Ruta ${activeRoute.code} · Orientación`)}
        {renderSafetyEscapeBar()}

        <div className="p-4 space-y-3.5">
          {/* Título de ruta */}
          <div className="px-1">
            <span
              style={{
                backgroundColor: activeSos.theme.badgeBg,
                color: activeSos.theme.accentText
              }}
              className="inline-block px-3 py-1 rounded-full text-[11.5px] font-extrabold"
            >
              {activeSos.title} · Ruta {activeRoute.code}
            </span>
            <h2 className="text-[20px] font-extrabold text-[#0F2942] mt-1.5 leading-tight">
              {activeRoute.title}
            </h2>
          </div>

          {/* Bloque 1: HAZ ESTO AHORA */}
          <div className="bg-white rounded-[22px] border border-emerald-200 p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <h3 className="text-xs font-black uppercase tracking-wider">Haz esto ahora</h3>
            </div>
            <ol className="space-y-2.5">
              {activeRoute.doNow.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[14px] text-[#0F2942] leading-snug"
                >
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="font-medium">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Bloque 2: PUEDES DECIR */}
          <div className="rounded-[22px] bg-[#EEF6FF] border border-sky-200 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sky-800">
              <MessageSquareQuote className="w-5 h-5 shrink-0" />
              <h3 className="text-xs font-black uppercase tracking-wider">Puedes decir</h3>
            </div>
            <p className="text-[15px] font-bold text-[#0F2942] leading-snug">
              «{activeRoute.canSay}»
            </p>
          </div>

          {/* Bloque 3: EVITA */}
          <div className="rounded-[22px] bg-amber-50/90 border border-amber-200 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-800">
              <Ban className="w-5 h-5 shrink-0" />
              <h3 className="text-xs font-black uppercase tracking-wider">Evita</h3>
            </div>
            <p className="text-[13.5px] font-medium text-amber-950 leading-snug">
              {activeRoute.avoid}
            </p>
          </div>

          {/* Bloque 4: ¿QUÉ HABILIDAD LE ENSEÑAS? */}
          <div className="rounded-[22px] bg-[#F5F3FF] border border-violet-200 p-4 space-y-2">
            <div className="flex items-center gap-2 text-violet-800">
              <Sparkles className="w-5 h-5 shrink-0" />
              <h3 className="text-xs font-black uppercase tracking-wider">
                ¿Qué habilidad le enseñas? (después)
              </h3>
            </div>
            <p className="text-[13.5px] font-medium text-[#0F2942] leading-snug">
              {activeRoute.skillToTeach}
            </p>
            {activeRoute.clinicalAdvice && (
              <p className="text-[12px] text-violet-900/90 pt-1 border-t border-violet-200/70 leading-snug">
                <strong>Atención clínica:</strong> {activeRoute.clinicalAdvice}
              </p>
            )}
          </div>

          {/* Acciones */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setP3Selection(null);
                setStage('P3');
                scrollToTop();
              }}
              className="w-full py-3.5 rounded-2xl bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] shadow-md shadow-teal-600/20 cursor-pointer"
            >
              ¿Cómo está tu hijo ahora?
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setStage('P2');
                  scrollToTop();
                }}
                className="py-3 rounded-2xl bg-white border border-slate-200 text-[#0F2942] font-bold text-[13px] hover:bg-slate-50 cursor-pointer"
              >
                Cambiar qué pasó
              </button>
              <button
                type="button"
                onClick={onBack}
                className="py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-[13px] hover:bg-slate-200 cursor-pointer"
              >
                Cerrar SOS
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · P3: SEGUIMIENTO OPCIONAL (4 OPCIONES A–D)
  // =========================================================================
  if (stage === 'P3' && activeSos) {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar('Seguimiento')}
        {renderSafetyEscapeBar()}

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-[24px] border border-slate-200/80 p-5 shadow-sm">
            <span className="inline-block px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 text-[11px] font-extrabold uppercase tracking-wide mb-2.5">
              Seguimiento opcional
            </span>
            <h2 className="text-[20px] font-extrabold text-[#0F2942] leading-snug">
              {activeSos.p3.question}
            </h2>

            <div className="mt-4 space-y-2.5">
              {activeSos.p3.options.map((opt) => {
                const isSelected = p3Selection === opt.code;
                const isCritical =
                  opt.action === 'SHOW_MISSING_CHILD' || opt.action === 'P3_URGENCY';
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setP3Selection(opt.code)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? isCritical
                          ? 'border-red-500 bg-red-50'
                          : 'border-[#00A896] bg-[#E8F8F5]'
                        : isCritical
                          ? 'border-red-200 bg-red-50/40 hover:border-red-300'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${
                        isSelected
                          ? isCritical
                            ? 'bg-red-600 text-white'
                            : 'bg-[#00A896] text-white'
                          : isCritical
                            ? 'bg-red-100 text-red-700'
                            : 'bg-slate-100 text-[#0F2942]'
                      }`}
                    >
                      {opt.code}
                    </span>
                    <span className="text-[14px] font-semibold text-[#0F2942] leading-snug">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!p3Selection}
              onClick={handleConfirmP3}
              className={`mt-5 w-full py-3.5 rounded-2xl font-extrabold text-[15px] transition-all cursor-pointer ${
                p3Selection
                  ? 'bg-[#00A896] hover:bg-[#008F80] text-white shadow-md shadow-teal-600/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · P3_RESULT: PANTALLAS DE SALIDA (A / B / C / D)
  // =========================================================================
  if (stage === 'P3_RESULT' && activeSos && p3Result) {
    const isEscalate = p3Result.action === 'P3_RECHECK_P1';
    const isProtect = p3Result.action === 'P3_RETURN_PROTECTION';
    const isTeach = p3Result.action === 'P3_TEACH';
    const isStay = p3Result.action === 'P3_STAY';
    const isClose = p3Result.action === 'P3_CLOSE_OPTIONAL_ABC';

    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar(p3Result.option?.title || 'Seguimiento')}

        <div className="p-4 space-y-4">
          <div
            className={`bg-white rounded-[24px] border-2 p-5 shadow-sm space-y-4 ${
              isEscalate || isProtect
                ? 'border-amber-300'
                : isTeach || isClose
                  ? 'border-teal-200'
                  : 'border-sky-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isEscalate || isProtect
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-teal-50 text-[#00A896]'
                }`}
              >
                {isEscalate || isProtect ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <HeartHandshake className="w-5 h-5" />
                )}
              </div>
              <h2 className="text-[19px] font-extrabold text-[#0F2942] leading-tight">
                {p3Result.option?.title}
              </h2>
            </div>

            <p className="text-[14.5px] font-medium text-[#0F2942] leading-relaxed">
              {p3Result.message}
            </p>

            {p3Result.extraGuidance && (
              <p className="text-[13.5px] text-slate-700 leading-snug bg-slate-50 rounded-xl p-3 border border-slate-100">
                {p3Result.extraGuidance}
              </p>
            )}

            {/* Habilidad posterior vinculada a la ruta elegida (P3=A) */}
            {isTeach && p3Result.skillToTeach && (
              <div className="rounded-2xl bg-[#F5F3FF] border border-violet-200 p-4 space-y-1.5">
                <div className="text-xs font-black uppercase tracking-wider text-violet-800 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Habilidad para practicar después ({activeRoute?.title})
                </div>
                <p className="text-[13.5px] font-semibold text-[#0F2942] leading-snug">
                  {p3Result.skillToTeach}
                </p>
              </div>
            )}

            {/* Nota de aislamiento en cierre */}
            {(isClose || (isTeach && p3Result.allowPostCloseAbc)) && (
              <p className="text-xs text-slate-500 leading-snug">
                El registro «Entender qué pasó» es completamente opcional y no afecta el progreso de
                las diez habilidades.
              </p>
            )}

            {/* Botones según destino determinista */}
            <div className="space-y-2.5 pt-1">
              {isEscalate && (
                <button
                  type="button"
                  onClick={() =>
                    handleReopenP1(
                      'Comprueba primero su seguridad antes de retomar cualquier orientación.'
                    )
                  }
                  className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-[15px] cursor-pointer"
                >
                  Volver a comprobar seguridad (P1)
                </button>
              )}

              {isProtect && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setStage('PROTECTION');
                      scrollToTop();
                    }}
                    className="w-full py-3.5 rounded-2xl bg-[#0F2942] hover:bg-[#173B5E] text-white font-extrabold text-[15px] cursor-pointer"
                  >
                    Volver a protección inmediata
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenImmediateUrgency('medical')}
                    className="w-full py-3 rounded-2xl bg-red-50 border-2 border-red-300 text-red-800 font-extrabold text-[14px] cursor-pointer"
                  >
                    Necesito ayuda urgente
                  </button>
                </>
              )}

              {isStay && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setStage('ORIENTATION');
                      scrollToTop();
                    }}
                    className="w-full py-3.5 rounded-2xl bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] cursor-pointer"
                  >
                    Volver a la orientación
                  </button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleReopenP1()}
                      className="py-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-[13px] cursor-pointer"
                    >
                      Revisar seguridad
                    </button>
                    <button
                      type="button"
                      onClick={onBack}
                      className="py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-[13px] cursor-pointer"
                    >
                      Salir
                    </button>
                  </div>
                </>
              )}

              {isTeach && (
                <>
                  <button
                    type="button"
                    onClick={onBack}
                    className="w-full py-3.5 rounded-2xl bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] cursor-pointer"
                  >
                    Cerrar SOS
                  </button>
                  {p3Result.allowPostCloseAbc && (
                    <button
                      type="button"
                      onClick={handleStartAbc}
                      className="w-full py-3 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#00A896] text-[#0F2942] font-bold text-[13.5px] cursor-pointer"
                    >
                      Ya terminó la situación · Entender qué pasó (opcional)
                    </button>
                  )}
                </>
              )}

              {isClose && (
                <>
                  <button
                    type="button"
                    onClick={handleStartAbc}
                    className="w-full py-3.5 rounded-2xl bg-[#0F2942] hover:bg-[#173B5E] text-white font-extrabold text-[15px] cursor-pointer"
                  >
                    Entender qué pasó (opcional)
                  </button>
                  <button
                    type="button"
                    onClick={onBack}
                    className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
                  >
                    Terminar sin registrar
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · ABC_STEP: «ENTENDER QUÉ PASÓ» (3 PASOS, O 4 EN SOS-05)
  // =========================================================================
  if (stage === 'ABC_STEP' && activeSos) {
    const abc = activeSos.abc;
    const currentQ =
      abcStepIndex === 1
        ? abc.q1
        : abcStepIndex === 2
          ? abc.q2
          : abcStepIndex === 3
            ? abc.q3
            : abc.q4;

    const currentValue = abcAnswers[currentQ.id];
    const hasSelection = currentQ.multiple
      ? Array.isArray(currentValue) && currentValue.length > 0
      : Boolean(currentValue);

    const handleToggleOption = (opt) => {
      if (currentQ.multiple) {
        const nextArr = toggleAbcMultiSelection(
          abcAnswers[currentQ.id],
          opt,
          currentQ.exclusiveOption || null
        );
        setAbcAnswers((prev) => ({ ...prev, [currentQ.id]: nextArr }));
      } else {
        setAbcAnswers((prev) => ({ ...prev, [currentQ.id]: opt }));
      }
    };

    const showOtherInput =
      currentQ.id === 'abc2' &&
      currentQ.otherOption &&
      Array.isArray(abcAnswers.abc2) &&
      abcAnswers.abc2.includes(currentQ.otherOption);

    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar('Entender qué pasó (opcional)')}

        <div className="p-4 space-y-4">
          {/* Progreso ABC */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
            <span>
              Pregunta {abcStepIndex} de {totalAbcSteps}
            </span>
            <button
              type="button"
              onClick={onBack}
              className="text-slate-500 hover:text-[#0F2942] underline cursor-pointer"
            >
              Ahora no
            </button>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00A896] transition-all duration-300"
              style={{ width: `${(abcStepIndex / totalAbcSteps) * 100}%` }}
            />
          </div>

          <div className="bg-white rounded-[24px] border border-slate-200/80 p-5 shadow-sm">
            <span className="inline-block px-2.5 py-1 rounded-full bg-slate-100 text-[#0F2942] text-[11px] font-extrabold uppercase tracking-wide mb-2">
              {abcStepIndex === 1
                ? 'Antes'
                : abcStepIndex === 2
                  ? 'Durante'
                  : abcStepIndex === 3
                    ? 'Después'
                    : 'Revisión de lesiones'}
            </span>
            <h2 className="text-[19px] font-extrabold text-[#0F2942] leading-snug">
              {currentQ.title}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {currentQ.multiple
                ? currentQ.exclusiveOption
                  ? `Puedes elegir varias opciones («${currentQ.exclusiveOption}» es excluyente).`
                  : 'Puedes elegir una o varias opciones.'
                : 'Elige una sola opción.'}
            </p>

            <div className="mt-4 space-y-2.5">
              {currentQ.options.map((opt) => {
                const isSelected = currentQ.multiple
                  ? Array.isArray(currentValue) && currentValue.includes(opt)
                  : currentValue === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleToggleOption(opt)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-center gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-[#00A896] bg-[#E8F8F5]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 ${
                        currentQ.multiple ? 'rounded-md' : 'rounded-full'
                      } border-2 flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#00A896] border-[#00A896] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <span className="text-[14px] font-semibold text-[#0F2942] leading-snug">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            {showOtherInput && (
              <div className="mt-3">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Descripción breve (opcional):
                </label>
                <input
                  type="text"
                  maxLength={140}
                  value={abcAnswers.abc2Other}
                  onChange={(e) =>
                    setAbcAnswers((prev) => ({ ...prev, abc2Other: e.target.value }))
                  }
                  placeholder="Describe brevemente lo que observaste"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:border-[#00A896]"
                />
              </div>
            )}

            <button
              type="button"
              disabled={!hasSelection}
              onClick={handleNextAbcStep}
              className={`mt-5 w-full py-3.5 rounded-2xl font-extrabold text-[15px] transition-all cursor-pointer ${
                hasSelection
                  ? 'bg-[#00A896] hover:bg-[#008F80] text-white shadow-md shadow-teal-600/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {abcStepIndex === totalAbcSteps ? 'Ver mi observación' : 'Continuar'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · ABC_SUMMARY: RESUMEN DESCRIPTIVO NEUTRAL
  // =========================================================================
  if (stage === 'ABC_SUMMARY' && abcSummary) {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar('Resumen descriptivo')}

        <div className="p-4 space-y-4">
          {/* Aviso médico prioritario en SOS-05 si ABC-4 = lesión importante / no estoy seguro */}
          {abcSummary.hasPriorityMedicalWarning && (
            <div className="rounded-[22px] bg-red-50 border-2 border-red-400 p-4 space-y-2">
              <div className="flex items-center gap-2 text-red-800 font-black text-xs uppercase tracking-wider">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                Aviso médico prioritario
              </div>
              <p className="text-[14px] font-bold text-red-950 leading-snug">
                {abcSummary.priorityMedicalWarning}
              </p>
            </div>
          )}

          <div className="bg-white rounded-[24px] border border-slate-200/80 p-5 shadow-sm space-y-4">
            <h2 className="text-[20px] font-extrabold text-[#0F2942]">Esto fue lo que observaste</h2>

            <div className="space-y-2.5">
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Antes
                </div>
                <div className="text-[14px] font-bold text-[#0F2942] mt-0.5">
                  {abcSummary.before}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Durante (tu hijo)
                </div>
                <div className="text-[14px] font-bold text-[#0F2942] mt-0.5">
                  {abcSummary.during}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Después
                </div>
                <div className="text-[14px] font-bold text-[#0F2942] mt-0.5">
                  {abcSummary.after}
                </div>
              </div>

              {abcSummary.injury && (
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                  <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    Lesiones
                  </div>
                  <div className="text-[14px] font-bold text-[#0F2942] mt-0.5">
                    {abcSummary.injury}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5 text-[13px] text-[#0F2942] leading-relaxed">
              {abcSummary.disclaimer}
            </div>

            {abcSummary.repeatedEpisodeNote && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 space-y-1.5 text-[12.5px] text-amber-950 leading-snug">
                <p>
                  <strong>Si se repite:</strong> {abcSummary.repeatedEpisodeNote}
                </p>
                {abcSummary.preventionNote && (
                  <p>
                    <strong>Prevención:</strong> {abcSummary.preventionNote}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleSaveAbcObservation}
                className="w-full py-3.5 rounded-2xl bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] shadow-md shadow-teal-600/20 cursor-pointer"
              >
                Guardar observación
              </button>
              <button
                type="button"
                onClick={onBack}
                className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
              >
                Terminar sin guardar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER · ABC_SAVED: CONFIRMACIÓN DE GUARDADO AISLADO
  // =========================================================================
  if (stage === 'ABC_SAVED') {
    return (
      <div ref={scrollRef} className="flex flex-col min-h-full bg-[#F8FAFC] pb-8">
        {renderTopBar('Observación guardada')}
        <div className="p-4 flex-1 flex flex-col justify-center">
          <div className="bg-white rounded-[24px] border border-teal-200 p-6 text-center shadow-sm space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-teal-50 text-[#00A896] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-[20px] font-extrabold text-[#0F2942]">
              Tu observación quedó registrada
            </h2>
            <p className="text-[14px] text-slate-600 leading-relaxed">
              Puedes consultarla después desde el menú SOS. Esta nota es independiente y no modifica
              tu avance en las diez habilidades.
            </p>
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={onBack}
                className="w-full py-3.5 rounded-2xl bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] cursor-pointer"
              >
                Cerrar SOS
              </button>
              <button
                type="button"
                onClick={() => {
                  setStage('HISTORY');
                  scrollToTop();
                }}
                className="w-full py-3 rounded-2xl bg-white border border-slate-200 text-[#0F2942] font-bold text-[13.5px] cursor-pointer"
              >
                Ver mis observaciones
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Respaldo seguro
  return (
    <div className="p-6 text-center">
      <button
        type="button"
        onClick={resetToMenu}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F2942] text-white font-bold text-sm cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al menú SOS
      </button>
    </div>
  );
};

export default SosFlowScreen;
