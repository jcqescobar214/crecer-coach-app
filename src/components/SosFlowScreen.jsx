import React, { useState, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Info,
  ClipboardList,
  Trash2,
  X,
  Check,
  Search,
  Stethoscope,
  ArrowLeft,
  Target,
  MessageCircle,
  Users,
  HeartPulse,
  MessageSquareOff,
  UserMinus,
  Volume2,
  Compass,
  CloudLightning,
  MapPin,
  Siren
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

// Ícono salvavidas fiel al encabezado de Pantalla SOS.jpeg y SOS 1 Pataleta.docx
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

// Indicador de 3 pasos en la esquina superior derecha (fiel a image3.png e image4.png)
const SosProgressDots = ({ completedCount = 2 }) => (
  <div className="flex items-center" aria-label={`Paso ${Math.min(completedCount + 1, 3)} de 3`}>
    {[0, 1, 2].map((idx) => {
      const done = idx < completedCount;
      return (
        <React.Fragment key={idx}>
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition-colors ${
              done
                ? 'bg-[#00A896] border-[#00A896] text-white'
                : 'bg-white border-[#00A896]'
            }`}
          >
            {done && <Check className="w-3 h-3" strokeWidth={3.2} />}
          </span>
          {idx < 2 && <span className="w-3 h-[2.5px] bg-[#00A896]" />}
        </React.Fragment>
      );
    })}
  </div>
);

// Badge ilustrado pastel cohesivo para escenas sin fotografía directa en SOS-02 a SOS-06
const SCENE_BADGE_STYLES = {
  conflict_toy: { Icon: Users, bg: '#FFEDD5', ring: '#FDBA74', color: '#C2410C' },
  health_rest: { Icon: HeartPulse, bg: '#FCE7F3', ring: '#F9A8D4', color: '#BE185D' },
  communication: { Icon: MessageSquareOff, bg: '#DBEAFE', ring: '#93C5FD', color: '#1D4ED8' },
  separation: { Icon: UserMinus, bg: '#FCE7F3', ring: '#F9A8D4', color: '#9D174D' },
  scary_stimulus: { Icon: Volume2, bg: '#FFEDD5', ring: '#FDBA74', color: '#C2410C' },
  new_activity: { Icon: Compass, bg: '#DBEAFE', ring: '#93C5FD', color: '#1D4ED8' },
  worry: { Icon: CloudLightning, bg: '#EDE9FE', ring: '#C4B5FD', color: '#6D28D9' },
  medical_urgency: { Icon: Siren, bg: '#FEE2E2', ring: '#FCA5A5', color: '#B91C1C' },
  missing_search: { Icon: Search, bg: '#FEE2E2', ring: '#FCA5A5', color: '#B91C1C' },
  reach_place: { Icon: MapPin, bg: '#FEF3C7', ring: '#FCD34D', color: '#B45309' }
};

const SosSceneBadge = ({ badgeType, compact = false }) => {
  const cfg = SCENE_BADGE_STYLES[badgeType] || SCENE_BADGE_STYLES.health_rest;
  const Icon = cfg.Icon;
  return (
    <div
      className={`${
        compact ? 'w-[96px] h-[64px]' : 'w-[96px] h-[68px]'
      } rounded-2xl flex items-center justify-center shrink-0`}
    >
      <div
        style={{ backgroundColor: cfg.bg, borderColor: cfg.ring }}
        className="w-14 h-14 rounded-full border-2 flex items-center justify-center shadow-sm"
      >
        <Icon className="w-7 h-7" style={{ color: cfg.color }} strokeWidth={2.2} />
      </div>
    </div>
  );
};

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
  const [showTeachSkillDetail, setShowTeachSkillDetail] = useState(false);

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
    setShowTeachSkillDetail(false);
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
    setShowTeachSkillDetail(false);
    resetAbcDraft();
    setStage('P1');
    scrollToTop();
  };

  const handleReopenP1 = (notice = null) => {
    setRedirectNotice(notice);
    setP1Selection(null);
    setP3Selection(null);
    setP3Result(null);
    setShowTeachSkillDetail(false);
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

  // --- Transición P1 (soporta toque directo en tarjetas ilustradas o botón Continuar) ---
  const executeP1Choice = (code) => {
    if (!activeSosId || !code) return;
    setP1Selection(code);
    const outcome = resolveSosP1(activeSosId, code);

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

  // --- Transición P2 (soporta toque directo en tarjetas ilustradas o botón Ver orientación) ---
  const executeP2Choice = (code) => {
    if (!activeSosId || !code) return;
    setP2Selection(code);
    const outcome = resolveSosP2(activeSosId, code);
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
    setShowTeachSkillDetail(false);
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
  // ENCABEZADO VISUAL CON ONDA CELESTE (Fiel a Pantalla SOS.jpeg e image1..4.png)
  // =========================================================================
  const renderWaveHeader = ({ pillText, stepperDone = null, showExit = false }) => (
    <div className="relative pt-3.5 pb-4 px-4 bg-gradient-to-b from-[#DFEFFD] via-[#ECF6FE] to-[#F7FBFF]">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleHeaderBack}
          aria-label="Volver"
          className="w-9 h-9 rounded-full bg-white/85 hover:bg-white flex items-center justify-center text-[#0F2942] shadow-sm border border-sky-100 transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.6} />
        </button>

        <div className="flex items-center gap-2">
          <LifebuoySvg className="w-8 h-8 drop-shadow-sm shrink-0" />
          <span className="text-[28px] font-black tracking-tight text-[#0F2942] leading-none">
            SOS
          </span>
        </div>

        <div className="min-w-[76px] flex justify-end items-center gap-1.5">
          {stepperDone !== null ? (
            <SosProgressDots completedCount={stepperDone} />
          ) : showExit ? (
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1 text-[11.5px] font-bold px-2.5 py-1.5 rounded-full bg-white/85 hover:bg-white text-[#0F2942] border border-sky-100 shadow-sm cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Salir</span>
            </button>
          ) : (
            <div className="w-9 h-9" />
          )}
        </div>
      </div>

      {pillText && (
        <div className="mt-2 flex justify-center">
          <div className="px-4 py-1 rounded-full bg-white/95 border border-sky-100 shadow-sm text-[13px] font-extrabold text-[#0F2942] text-center">
            {pillText}
          </div>
        </div>
      )}
    </div>
  );

  // Franja inferior violeta «Recuerda» (fiel a Pantalla SOS.jpeg, image1.png e image2.png)
  const renderRememberFooter = (text) => (
    <div className="mt-4 rounded-[18px] bg-[#EFEAFE] border border-[#DDD4FB] px-3.5 py-3 flex items-center gap-3">
      <div className="flex items-center gap-2 shrink-0 pr-2.5 border-r border-[#C9B9F8]">
        <span className="w-6 h-6 rounded-full bg-[#8B6CE8] text-white flex items-center justify-center">
          <Info className="w-3.5 h-3.5" strokeWidth={2.8} />
        </span>
      </div>
      <p className="text-[12px] text-[#0F2942]/95 leading-snug">
        <strong className="font-extrabold">Recuerda:</strong> {text}
      </p>
    </div>
  );

  // Encabezado compacto rojo para pantallas de urgencia/protección/extravío
  const renderDangerTopBar = (subtitleOverride) => (
    <div className="sticky top-0 z-20 px-4 py-3 flex items-center justify-between border-b bg-red-700 text-white border-red-800">
      <button
        type="button"
        onClick={handleHeaderBack}
        className="flex items-center gap-1 text-sm font-bold text-white/95 hover:text-white cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
        <span>Volver</span>
      </button>

      <div className="text-center px-2 min-w-0">
        <div className="text-[11px] font-black uppercase tracking-wider text-red-100">
          {activeSos ? `SOS · ${activeSos.code}` : 'SOS · Seguridad'}
        </div>
        <div className="text-[13px] font-extrabold truncate">
          {subtitleOverride || activeSos?.title || 'Intervención inmediata'}
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
        <span>Salir</span>
      </button>
    </div>
  );

  // Franja compacta de escape rápido a seguridad (siempre accesible en P2/Orientación/P3)
  const renderSafetyEscapeBar = () => (
    <div className="rounded-2xl bg-red-50/90 border border-red-200/80 px-3 py-2 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
        <span className="text-[11.5px] font-bold text-red-900 leading-tight">
          ¿Cambió la seguridad?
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
  );

  // =========================================================================
  // RENDER · PANTALLA 1: MENÚ SOS (Fiel a Pantalla SOS.jpeg)
  // =========================================================================
  if (stage === 'MENU') {
    return (
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#E5F2FE] via-[#F7FBFF] to-white pb-8"
      >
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

          {renderRememberFooter(SOS_MENU_COPY.rememberText)}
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
        {renderWaveHeader({ pillText: 'Mis observaciones ABC', showExit: true })}

        <div className="flex-1 bg-white rounded-t-[26px] p-4 space-y-3">
          <div className="rounded-2xl bg-sky-50 border border-sky-100 p-3.5 text-xs text-[#0F2942] leading-relaxed">
            Estas observaciones son únicamente descriptivas y te ayudan a reconocer patrones si se
            repiten. <strong>No diagnostican ni modifican tu progreso en las 10 habilidades.</strong>
          </div>

          {savedObservations.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 text-center text-sm text-slate-500">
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
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFEAFE] text-[#0F2942] text-[11px] font-extrabold">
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
  // RENDER · P1: COMPROBACIÓN DE SEGURIDAD OBLIGATORIA
  // =========================================================================
  if (stage === 'P1' && activeSos) {
    const isIllustratedP1 = Boolean(activeSos.p1.directTapCards);

    if (isIllustratedP1) {
      return (
        <div
          ref={scrollRef}
          className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
        >
          {renderWaveHeader({ pillText: activeSos.title, showExit: true })}

          <div className="flex-1 bg-white rounded-t-[28px] px-4 pt-5 pb-6 shadow-[0_-4px_20px_rgba(15,41,66,0.04)] space-y-3.5">
            {redirectNotice && (
              <div className="rounded-2xl bg-amber-50 border border-amber-300 p-3.5 flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[13px] font-semibold text-amber-950 leading-snug">
                  {redirectNotice}
                </p>
              </div>
            )}

            <div className="text-center px-1">
              <h1 className="text-[22px] font-extrabold text-[#0F2942] leading-tight">
                {activeSos.p1.question}
              </h1>
              {activeSos.p1.hint && (
                <p className="text-[13px] text-slate-600 mt-1 leading-snug">
                  {activeSos.p1.hint}
                </p>
              )}
            </div>

            {/* 4 tarjetas pastel ilustradas de toque directo (fiel a image1.png) */}
            <div className="space-y-2.5 pt-1">
              {activeSos.p1.options.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => executeP1Choice(opt.code)}
                  style={{
                    backgroundColor: opt.cardBg || '#F8FAFC',
                    borderColor: opt.cardBorder || '#E2E8F0'
                  }}
                  className="group w-full flex items-center gap-3 p-3 rounded-[22px] border text-left transition-all duration-150 hover:shadow-md active:scale-[0.985] cursor-pointer"
                >
                  {opt.image ? (
                    <div className="w-[96px] h-[68px] rounded-2xl overflow-hidden flex items-center justify-center shrink-0">
                      <img
                        src={opt.image}
                        alt={opt.shortTitle || opt.label}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                  ) : opt.iconBadge ? (
                    <SosSceneBadge badgeType={opt.iconBadge} />
                  ) : null}

                  <div className="flex-1 min-w-0">
                    {opt.shortTitle && (
                      <div className="text-[16px] font-extrabold text-[#0F2942] leading-tight">
                        {opt.shortTitle}
                      </div>
                    )}
                    <div className="text-[12.5px] text-slate-700 leading-snug mt-0.5">
                      {opt.label}
                    </div>
                  </div>

                  <ChevronRight
                    className="w-5 h-5 text-[#0F2942]/70 group-hover:translate-x-0.5 transition-transform shrink-0"
                    strokeWidth={2.6}
                  />
                </button>
              ))}
            </div>

            {activeSos.p1.rememberText && renderRememberFooter(activeSos.p1.rememberText)}
          </div>
        </div>
      );
    }

    // Flujo P1 estándar para SOS-02 a SOS-06 (con encabezado wave coherente)
    return (
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-[#F8FAFC] pb-8"
      >
        {renderWaveHeader({ pillText: activeSos.title, showExit: true })}

        <div className="flex-1 bg-[#F8FAFC] rounded-t-[28px] p-4 space-y-4">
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
              onClick={() => executeP1Choice(p1Selection)}
              className={`mt-5 w-full py-3.5 rounded-full font-extrabold text-[15px] transition-all cursor-pointer ${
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
        {renderWaveHeader({ pillText: activeSos.title, showExit: true })}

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
        {renderDangerTopBar('Protección inmediata')}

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

            <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-emerald-800">
                Haz esto ahora
              </div>
              <ol className="space-y-2">
                {card.doNow.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[13.5px] text-[#0F2942] leading-snug"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
              <div className="text-xs font-black uppercase tracking-wider text-sky-800 mb-1">
                Puedes decir
              </div>
              <p className="text-[14.5px] font-bold text-[#0F2942] leading-snug">
                «{card.canSay}»
              </p>
            </div>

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

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleProtectionAction('SAFE')}
                className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] shadow-md cursor-pointer"
              >
                {card.safeButtonLabel}
              </button>

              {card.missingButtonLabel && (
                <button
                  type="button"
                  onClick={() => handleProtectionAction('MISSING')}
                  className="w-full py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-[15px] cursor-pointer"
                >
                  {card.missingButtonLabel}
                </button>
              )}

              <button
                type="button"
                onClick={() => handleProtectionAction('DANGER')}
                className="w-full py-3 rounded-full bg-red-50 hover:bg-red-100 border-2 border-red-300 text-red-800 font-extrabold text-[14px] cursor-pointer"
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
        {renderDangerTopBar('Urgencia')}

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
                <li>
                  No continúes respondiendo preguntas de la aplicación mientras exista peligro.
                </li>
                <li>
                  Pide ayuda presencial a un adulto cercano y contacta los servicios locales de
                  emergencia.
                </li>
                <li>
                  Si sospechas lesión importante, evita moverlo innecesariamente salvo para
                  apartarlo de un peligro inmediato.
                </li>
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
                  className="w-full py-3.5 rounded-full bg-[#0F2942] hover:bg-[#173B5E] text-white font-extrabold text-[14.5px] cursor-pointer"
                >
                  Volver a comprobar seguridad (P1)
                </button>
              )}
              <button
                type="button"
                onClick={onBack}
                className="w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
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
        {renderDangerTopBar('Extravío · Búsqueda inmediata')}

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
                className="w-full py-3.5 rounded-full bg-[#0F2942] hover:bg-[#173B5E] text-white font-extrabold text-[14.5px] cursor-pointer"
              >
                Volver solo cuando esté a salvo
              </button>
              <button
                type="button"
                onClick={onBack}
                className="w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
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
    const isIllustratedP2 = Boolean(activeSos.p2.directTapCards);

    if (isIllustratedP2) {
      return (
        <div
          ref={scrollRef}
          className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
        >
          {renderWaveHeader({ pillText: activeSos.title, stepperDone: 1 })}

          <div className="flex-1 bg-white rounded-t-[28px] px-4 pt-5 pb-6 shadow-[0_-4px_20px_rgba(15,41,66,0.04)] space-y-3">
            {p1SafetyNote && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-[12.5px] font-semibold text-amber-950 leading-snug">
                {p1SafetyNote}
              </div>
            )}

            {activeSosId === 'SOS-05' && p1Banner && (
              <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3 text-[12.5px] font-semibold text-teal-950 leading-snug">
                {p1Banner}
              </div>
            )}

            <div className="text-center px-1">
              <h1 className="text-[22px] font-extrabold text-[#0F2942] leading-tight">
                {activeSos.p2.question}
              </h1>
              {activeSos.p2.hint && (
                <p className="text-[13px] text-slate-600 mt-1 leading-snug">
                  {activeSos.p2.hint}
                </p>
              )}
            </div>

            {/* 5 tarjetas pastel ilustradas de toque directo (fiel a image2.png) */}
            <div className="space-y-2.5 pt-1">
              {activeSos.p2.options.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => executeP2Choice(opt.code)}
                  style={{
                    backgroundColor: opt.cardBg || '#F8FAFC',
                    borderColor: opt.cardBorder || '#E2E8F0'
                  }}
                  className="group w-full flex items-center gap-3 p-2.5 pr-3 rounded-[20px] border text-left transition-all duration-150 hover:shadow-md active:scale-[0.985] cursor-pointer"
                >
                  {opt.image ? (
                    <div className="w-[100px] h-[64px] rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                      <img
                        src={opt.image}
                        alt={opt.shortTitle || opt.label}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                  ) : opt.iconBadge ? (
                    <SosSceneBadge badgeType={opt.iconBadge} compact />
                  ) : null}

                  <div className="flex-1 min-w-0">
                    {opt.shortTitle && (
                      <div className="text-[15.5px] font-extrabold text-[#0F2942] leading-tight">
                        {opt.shortTitle}
                      </div>
                    )}
                    <div className="text-[12px] text-slate-700 leading-snug mt-0.5">
                      {opt.label}
                    </div>
                  </div>

                  <ChevronRight
                    className="w-5 h-5 text-[#0F2942]/70 group-hover:translate-x-0.5 transition-transform shrink-0"
                    strokeWidth={2.6}
                  />
                </button>
              ))}
            </div>

            {activeSos.p2.rememberText && renderRememberFooter(activeSos.p2.rememberText)}

            <div className="pt-1">{renderSafetyEscapeBar()}</div>
          </div>
        </div>
      );
    }

    // P2 estándar para SOS-02..06
    return (
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-[#F8FAFC] pb-8"
      >
        {renderWaveHeader({ pillText: activeSos.title, stepperDone: 1 })}

        <div className="flex-1 bg-[#F8FAFC] rounded-t-[28px] p-4 space-y-3.5">
          {renderSafetyEscapeBar()}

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
              onClick={() => executeP2Choice(p2Selection)}
              className={`mt-5 w-full py-3.5 rounded-full font-extrabold text-[15px] transition-all cursor-pointer ${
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
  // RENDER · TARJETA DE ORIENTACIÓN VISUAL (Fiel a image3.png para SOS-01 y adaptable)
  // =========================================================================
  if (stage === 'ORIENTATION' && activeSos && activeRoute) {
    const hasVisualRoute = Boolean(activeRoute.doNowStructured);

    if (hasVisualRoute) {
      return (
        <div
          ref={scrollRef}
          className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
        >
          {renderWaveHeader({ pillText: activeSos.title, stepperDone: 2 })}

          <div className="flex-1 bg-white rounded-t-[28px] px-3.5 pt-4 pb-6 shadow-[0_-4px_20px_rgba(15,41,66,0.04)] space-y-3.5">
            {/* Tarjeta superior en tono pastel del SOS: Situación identificada (fiel a image3.png) */}
            <div
              style={{
                backgroundColor: activeSos.theme.cardBg,
                borderColor: activeSos.theme.cardBorder
              }}
              className="rounded-[22px] border p-3 flex items-center gap-3"
            >
              <div className="w-[92px] h-[64px] rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={activeRoute.heroImage || activeSos.image}
                  alt={activeSos.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div
                style={{ borderColor: activeSos.theme.cardBorder }}
                className="border-l pl-3 min-w-0"
              >
                <div className="text-[11.5px] font-semibold text-[#0F2942]/80">
                  Situación identificada:
                </div>
                <div className="text-[16px] font-extrabold text-[#0F2942] leading-tight mt-0.5">
                  {activeRoute.situationHeadline || activeRoute.title}
                </div>
              </div>
            </div>

            {/* Bloque central en 2 columnas fiel a image3.png (se apila limpio en pantallas muy angostas) */}
            <div className="grid grid-cols-1 min-[375px]:grid-cols-[1.12fr_0.88fr] gap-3 items-stretch">
              {/* Columna izquierda: ¿Qué hacer ahora? con línea vertical numerada 1-2-3 */}
              <div className="rounded-[22px] bg-[#EEF8F2] border border-[#D4EEDF] p-3.5 flex flex-col">
                <div className="inline-flex self-start px-3.5 py-1 rounded-full bg-[#00A896] text-white text-[13px] font-extrabold shadow-sm mb-3">
                  ¿Qué hacer ahora?
                </div>

                <div className="relative space-y-3 flex-1">
                  {/* Línea conectora vertical */}
                  <div
                    className="absolute left-[13px] top-3 bottom-3 w-[2px] bg-[#00A896]/40"
                    aria-hidden="true"
                  />
                  {activeRoute.doNowStructured.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-2.5">
                      <span className="relative z-10 w-7 h-7 rounded-full bg-[#00A896] text-white text-[13px] font-black flex items-center justify-center shrink-0 shadow-sm">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-extrabold text-[#0F2942] leading-snug">
                          {step.heading}
                        </div>
                        <p className="text-[12px] text-slate-700 leading-snug mt-0.5">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Columna derecha: Puedes decir + Evita */}
              <div className="flex flex-col gap-3">
                {/* Puedes decir */}
                <div className="rounded-[22px] bg-[#E6F4FE] border border-[#C7E4FC] p-3 flex flex-col">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-6 h-6 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.6} />
                    </span>
                    <span className="text-[14px] font-extrabold text-[#0F2942]">
                      Puedes decir
                    </span>
                  </div>
                  <div className="rounded-2xl bg-white p-3 shadow-sm border border-sky-100">
                    <p className="text-[12.5px] italic font-bold text-[#0F2942] leading-snug">
                      “{activeRoute.canSay}”
                    </p>
                  </div>
                </div>

                {/* Evita */}
                <div className="rounded-[22px] bg-[#FFF8E6] border border-[#FBE6B7] p-3 flex-1">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-6 h-6 rounded-full bg-[#E53935] text-white flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[14px] font-extrabold text-[#0F2942]">Evita</span>
                  </div>
                  <ul className="space-y-1.5 pl-3.5 list-disc text-[12px] font-medium text-[#0F2942]/90 leading-snug">
                    {(activeRoute.avoidItems || [activeRoute.avoid]).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Tarjeta inferior lavanda: ¿Qué habilidad le enseñas? (fiel a image3.png) */}
            <div className="rounded-[22px] bg-[#EFEAFE] border border-[#DBD0FA] p-3.5 flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/75 flex items-center justify-center shrink-0 text-[#7C3AED]">
                <Target className="w-7 h-7" strokeWidth={2.2} />
              </div>
              <div className="border-l border-[#CBB9F6] pl-3 min-w-0">
                <div className="text-[14.5px] font-extrabold text-[#0F2942]">
                  ¿Qué habilidad le enseñas?
                </div>
                <p className="text-[12.5px] text-[#0F2942]/90 leading-snug mt-0.5">
                  {activeRoute.skillToTeach}
                </p>
                {activeRoute.clinicalAdvice && (
                  <p className="text-[11.5px] text-[#5B21B6] leading-snug mt-1.5 pt-1.5 border-t border-[#D7C8F8]">
                    <strong>Atención clínica:</strong> {activeRoute.clinicalAdvice}
                  </p>
                )}
              </div>
            </div>

            {/* Botón principal pill verde-agua «Continuar >» (fiel a image3.png) */}
            <div className="pt-1 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setP3Selection(null);
                  setStage('P3');
                  scrollToTop();
                }}
                className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[16px] shadow-md shadow-teal-600/20 flex items-center justify-center gap-1.5 transition-all active:scale-[0.99] cursor-pointer"
              >
                <span>Continuar</span>
                <ChevronRight className="w-5 h-5" strokeWidth={2.8} />
              </button>

              {renderSafetyEscapeBar()}
            </div>
          </div>
        </div>
      );
    }
    return null;
  }

  // =========================================================================
  // RENDER · P3: SEGUIMIENTO OPCIONAL (Fiel a image4.png con avatares circulares)
  // =========================================================================
  if (stage === 'P3' && activeSos) {
    const hasVisualP3 = activeSos.p3.options.some((o) => Boolean(o.avatarImage));

    if (hasVisualP3) {
      return (
        <div
          ref={scrollRef}
          className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
        >
          {renderWaveHeader({ pillText: activeSos.title, stepperDone: 2 })}

          <div className="flex-1 bg-white rounded-t-[28px] px-4 pt-4 pb-6 shadow-[0_-4px_20px_rgba(15,41,66,0.04)] space-y-4">
            {/* Banner superior Situación */}
            {activeRoute && (
              <div
                style={{
                  backgroundColor: activeSos.theme.cardBg,
                  borderColor: activeSos.theme.cardBorder
                }}
                className="rounded-[22px] border p-3 flex items-center gap-3"
              >
                <div className="w-[86px] h-[60px] rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                  <img
                    src={activeRoute.heroImage || activeSos.image}
                    alt={activeSos.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div
                  style={{ borderColor: activeSos.theme.cardBorder }}
                  className="border-l pl-3 min-w-0"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#CFF4EE] text-[#0F2942] text-[11px] font-extrabold mb-1">
                    Situación:
                  </span>
                  <div className="text-[15.5px] font-extrabold text-[#0F2942] leading-tight">
                    {activeRoute.situationHeadline || activeRoute.title}
                  </div>
                </div>
              </div>
            )}

            <div className="text-center px-1">
              <h1 className="text-[22px] font-extrabold text-[#0F2942] leading-tight">
                {activeSos.p3.question}
              </h1>
              {activeSos.p3.subtitle && (
                <p className="text-[13px] text-slate-600 mt-1">{activeSos.p3.subtitle}</p>
              )}
            </div>

            {/* 4 tarjetas pastel horizontales con avatar circular (fiel a image4.png) */}
            <div className="space-y-2.5">
              {activeSos.p3.options.map((opt) => {
                const isSelected = p3Selection === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setP3Selection(opt.code)}
                    style={{
                      backgroundColor: opt.cardBg || '#F8FAFC',
                      borderColor: isSelected ? '#00A896' : opt.cardBorder || '#E2E8F0'
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-[20px] border-2 text-left transition-all cursor-pointer ${
                      isSelected ? 'shadow-md ring-2 ring-[#00A896]/20' : 'hover:shadow-sm'
                    }`}
                  >
                    {/* Radio circular */}
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#00A896] border-[#00A896] text-white'
                          : 'bg-white border-[#1E4E79]'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3.2} />}
                    </span>

                    {/* Avatar circular ilustrado o alerta de extravío */}
                    {opt.avatarImage ? (
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                        <img
                          src={opt.avatarImage}
                          alt={opt.label}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : opt.avatarBadge === 'missing' ? (
                      <div className="w-12 h-12 rounded-full bg-red-600 text-white shrink-0 flex items-center justify-center shadow-sm">
                        <Search className="w-6 h-6" strokeWidth={2.5} />
                      </div>
                    ) : null}

                    <span className="text-[15.5px] font-extrabold text-[#0F2942] leading-snug">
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
              className={`w-full py-3.5 rounded-full font-extrabold text-[16px] flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                p3Selection
                  ? 'bg-[#00A896] hover:bg-[#008F80] text-white shadow-md shadow-teal-600/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Continuar</span>
              <ChevronRight className="w-5 h-5" strokeWidth={2.8} />
            </button>

            {renderSafetyEscapeBar()}
          </div>
        </div>
      );
    }

    // P3 estándar para SOS-02..06
    return (
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-[#F8FAFC] pb-8"
      >
        {renderWaveHeader({ pillText: activeSos.title, stepperDone: 2 })}

        <div className="flex-1 bg-[#F8FAFC] rounded-t-[28px] p-4 space-y-4">
          {renderSafetyEscapeBar()}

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
              className={`mt-5 w-full py-3.5 rounded-full font-extrabold text-[15px] transition-all cursor-pointer ${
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
  // RENDER · P3_RESULT: PANTALLAS DE SALIDA (Fiel a image5.png – image8.png)
  // =========================================================================
  if (stage === 'P3_RESULT' && activeSos && p3Result) {
    const isEscalate = p3Result.action === 'P3_RECHECK_P1';
    const isProtect = p3Result.action === 'P3_RETURN_PROTECTION';
    const isTeach = p3Result.action === 'P3_TEACH';
    const isStay = p3Result.action === 'P3_STAY';
    const isClose = p3Result.action === 'P3_CLOSE_OPTIONAL_ABC';
    const opt = p3Result.option;

    const mainCardBg =
      opt?.cardBg ||
      (isTeach
        ? '#EDF8F5'
        : isStay
          ? '#FEF7EA'
          : isEscalate || isProtect
            ? '#FBEAF0'
            : '#EEE9FD');

    const rememberText =
      (isTeach && activeRoute?.p3ARemember) || opt?.rememberAfter || null;

    return (
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
      >
        {renderWaveHeader({ pillText: activeSos.title, stepperDone: 3 })}

        <div className="flex-1 bg-white rounded-t-[28px] px-4 pt-4 pb-6 shadow-[0_-4px_20px_rgba(15,41,66,0.04)] space-y-4">
          {/* Pill de situación identificada */}
          {activeRoute && (
            <div
              style={{
                backgroundColor: activeSos.theme.cardBg,
                borderColor: activeSos.theme.cardBorder
              }}
              className="rounded-2xl border px-4 py-2.5 text-[13px] font-bold text-[#0F2942]"
            >
              Situación: {activeRoute.situationHeadline || activeRoute.title}
            </div>
          )}

          {/* Etiqueta de respuesta y titular (fiel a image5..8.png) */}
          <div className="px-1">
            <div className="text-[12.5px] font-black uppercase tracking-wider text-[#00A896]">
              {opt?.stepTag || `${opt?.code || 'P3'} · SEGUIMIENTO`}
            </div>
            <h2 className="text-[23px] font-extrabold text-[#0F2942] leading-tight mt-1">
              {opt?.title}
            </h2>
          </div>

          {/* Tarjeta 1: QUÉ HACER AHORA (pastel según opción) */}
          <div
            style={{ backgroundColor: mainCardBg }}
            className="rounded-[22px] p-4.5 border border-black/5 space-y-1.5"
          >
            <div className="text-[12px] font-black uppercase tracking-wider text-[#0F2942]">
              Qué hacer ahora
            </div>
            <p className="text-[14.5px] font-medium text-[#0F2942] leading-relaxed">
              {p3Result.message}
            </p>
            {p3Result.extraGuidance && (
              <p className="text-[13.5px] text-[#0F2942]/90 pt-1 leading-snug">
                {p3Result.extraGuidance}
              </p>
            )}
          </div>

          {/* Tarjeta 2: DESPUÉS / RECUERDA (celeste pastel fiel a image5..8.png) */}
          {rememberText && (
            <div className="rounded-[22px] bg-[#EBF5FF] border border-[#D4E9FD] p-4 space-y-1.5">
              <div className="text-[12px] font-black uppercase tracking-wider text-[#0F2942]">
                Después / Recuerda
              </div>
              <p className="text-[13.5px] text-[#0F2942]/90 leading-relaxed">{rememberText}</p>
            </div>
          )}

          {/* Tarjeta interactiva revelable de habilidad en P3-A */}
          {isTeach && p3Result.skillToTeach && (showTeachSkillDetail || !opt?.primaryCtaLabel) && (
            <div className="rounded-[22px] bg-[#EFEAFE] border-2 border-[#CBB9F6] p-4 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 text-[#7C3AED]">
                <Target className="w-6 h-6" strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-black uppercase tracking-wider text-[#5B21B6]">
                  Habilidad para enseñar después ({activeRoute?.title})
                </div>
                <p className="text-[13.5px] font-semibold text-[#0F2942] leading-snug mt-1">
                  {p3Result.skillToTeach}
                </p>
              </div>
            </div>
          )}

          {/* Acciones según destino determinista */}
          <div className="space-y-2.5 pt-1">
            {isEscalate && (
              <button
                type="button"
                onClick={() =>
                  handleReopenP1(
                    'Comprueba primero su seguridad antes de retomar cualquier orientación.'
                  )
                }
                className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15.5px] shadow-md cursor-pointer"
              >
                {opt?.primaryCtaLabel || 'Comprobar seguridad'}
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
                  className="w-full py-3.5 rounded-full bg-[#0F2942] hover:bg-[#173B5E] text-white font-extrabold text-[15px] cursor-pointer"
                >
                  Volver a protección inmediata
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenImmediateUrgency('medical')}
                  className="w-full py-3 rounded-full bg-red-50 border-2 border-red-300 text-red-800 font-extrabold text-[14px] cursor-pointer"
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
                  className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15.5px] shadow-md cursor-pointer"
                >
                  {opt?.primaryCtaLabel || 'Volver a la orientación'}
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleReopenP1()}
                    className="py-3 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-bold text-[13px] cursor-pointer"
                  >
                    Revisar seguridad
                  </button>
                  <button
                    type="button"
                    onClick={onBack}
                    className="py-3 rounded-full bg-slate-100 text-slate-700 font-bold text-[13px] cursor-pointer"
                  >
                    Salir
                  </button>
                </div>
              </>
            )}

            {isTeach && (
              <>
                {!showTeachSkillDetail && p3Result.skillToTeach && opt?.primaryCtaLabel ? (
                  <button
                    type="button"
                    onClick={() => setShowTeachSkillDetail(true)}
                    className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15.5px] shadow-md cursor-pointer"
                  >
                    {opt.primaryCtaLabel}
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={onBack}
                  className={`w-full py-3.5 rounded-full font-extrabold text-[15px] cursor-pointer ${
                    !showTeachSkillDetail && p3Result.skillToTeach && opt?.primaryCtaLabel
                      ? 'bg-slate-100 hover:bg-slate-200 text-[#0F2942]'
                      : 'bg-[#00A896] hover:bg-[#008F80] text-white shadow-md'
                  }`}
                >
                  Cerrar SOS
                </button>

                {p3Result.allowPostCloseAbc && (
                  <button
                    type="button"
                    onClick={handleStartAbc}
                    className="w-full py-3 rounded-full bg-white border-2 border-slate-200 hover:border-[#00A896] text-[#0F2942] font-bold text-[13.5px] cursor-pointer"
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
                  className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15.5px] shadow-md cursor-pointer"
                >
                  {opt?.primaryCtaLabel || 'Entender qué pasó · opcional'}
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
                >
                  Salir sin registrar
                </button>
              </>
            )}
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

    const stepPills =
      totalAbcSteps === 4
        ? ['Antes', 'Durante', 'Después', 'Lesiones']
        : ['Antes', 'Durante', 'Después'];

    return (
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
      >
        {renderWaveHeader({ pillText: 'Entender qué pasó (opcional)', showExit: true })}

        <div className="flex-1 bg-white rounded-t-[28px] px-4 pt-4 pb-6 space-y-4">
          {/* Indicador visual por etapa ABC */}
          <div className="flex items-center justify-between gap-1.5">
            {stepPills.map((label, idx) => {
              const stepNum = idx + 1;
              const isCurrent = stepNum === abcStepIndex;
              const isDone = stepNum < abcStepIndex;
              return (
                <div
                  key={label}
                  className={`flex-1 py-1.5 px-2 rounded-full text-center text-[11.5px] font-extrabold transition-colors ${
                    isCurrent
                      ? 'bg-[#00A896] text-white'
                      : isDone
                        ? 'bg-[#DCF5EF] text-[#0F2942]'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {stepNum}. {label}
                </div>
              );
            })}
          </div>

          <div className="bg-[#F8FAFC] rounded-[24px] border border-slate-200/80 p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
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
              </div>
              <button
                type="button"
                onClick={onBack}
                className="text-xs font-bold text-slate-500 hover:text-[#0F2942] underline shrink-0 cursor-pointer"
              >
                Ahora no
              </button>
            </div>

            <div className="space-y-2.5">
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
              <div>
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F2942] focus:outline-none focus:border-[#00A896]"
                />
              </div>
            )}

            <button
              type="button"
              disabled={!hasSelection}
              onClick={handleNextAbcStep}
              className={`w-full py-3.5 rounded-full font-extrabold text-[15px] transition-all cursor-pointer ${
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
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
      >
        {renderWaveHeader({ pillText: 'Resumen descriptivo', showExit: true })}

        <div className="flex-1 bg-white rounded-t-[28px] px-4 pt-5 pb-6 space-y-4">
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

          <div className="text-center">
            <h2 className="text-[21px] font-extrabold text-[#0F2942]">Esto fue lo que observaste</h2>
          </div>

          <div className="space-y-2.5">
            <div className="rounded-2xl bg-[#FDECF6] border border-[#F7D2E8] p-3.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-[#9D174D]">
                Antes
              </div>
              <div className="text-[14.5px] font-bold text-[#0F2942] mt-0.5">
                {abcSummary.before}
              </div>
            </div>

            <div className="rounded-2xl bg-[#FEF7EA] border border-[#FAE2B8] p-3.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-[#B45309]">
                Durante (tu hijo)
              </div>
              <div className="text-[14.5px] font-bold text-[#0F2942] mt-0.5">
                {abcSummary.during}
              </div>
            </div>

            <div className="rounded-2xl bg-[#EBF5FF] border border-[#CCE5FC] p-3.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-[#1D4ED8]">
                Después
              </div>
              <div className="text-[14.5px] font-bold text-[#0F2942] mt-0.5">
                {abcSummary.after}
              </div>
            </div>

            {abcSummary.injury && (
              <div className="rounded-2xl bg-[#EEF8F2] border border-[#CDECD9] p-3.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-[#047857]">
                  Lesiones
                </div>
                <div className="text-[14.5px] font-bold text-[#0F2942] mt-0.5">
                  {abcSummary.injury}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#EFEAFE] border border-[#DDD4FB] p-3.5 text-[13px] text-[#0F2942] leading-relaxed">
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
              className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15.5px] shadow-md shadow-teal-600/20 cursor-pointer"
            >
              Guardar observación
            </button>
            <button
              type="button"
              onClick={onBack}
              className="w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[14px] cursor-pointer"
            >
              Terminar sin guardar
            </button>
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
      <div
        ref={scrollRef}
        className="flex flex-col min-h-full bg-gradient-to-b from-[#DFEFFD] to-white pb-8"
      >
        {renderWaveHeader({ pillText: 'Observación guardada', showExit: true })}

        <div className="flex-1 bg-white rounded-t-[28px] p-5 flex flex-col justify-center">
          <div className="bg-[#EEF8F2] rounded-[24px] border border-[#CDECD9] p-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-white text-[#00A896] flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-[20px] font-extrabold text-[#0F2942]">
              Tu observación quedó registrada
            </h2>
            <p className="text-[14px] text-slate-700 leading-relaxed">
              Puedes consultarla después desde el menú SOS. Esta nota es independiente y no modifica
              tu avance en las diez habilidades.
            </p>
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={onBack}
                className="w-full py-3.5 rounded-full bg-[#00A896] hover:bg-[#008F80] text-white font-extrabold text-[15px] shadow-md cursor-pointer"
              >
                Cerrar SOS
              </button>
              <button
                type="button"
                onClick={() => {
                  setStage('HISTORY');
                  scrollToTop();
                }}
                className="w-full py-3 rounded-full bg-white border border-slate-200 text-[#0F2942] font-bold text-[13.5px] cursor-pointer"
              >
                Ver mis observaciones
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 text-center">
      <button
        type="button"
        onClick={resetToMenu}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F2942] text-white font-bold text-sm cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al menú SOS
      </button>
    </div>
  );
};

export default SosFlowScreen;
