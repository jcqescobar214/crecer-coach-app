import React from 'react';

const EmergencyButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      type="button"
      aria-label="Botón SOS de intervención inmediata"
      title="SOS - Intervención inmediata ante situaciones difíciles"
      className="absolute bottom-24 right-5 z-40 flex flex-col items-center justify-center w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 active:bg-red-800 active:scale-95 text-white shadow-lg shadow-red-600/40 border-2 border-white transition-all duration-200 group focus:outline-none focus:ring-4 focus:ring-red-300 cursor-pointer"
    >
      {/* Halo de pulsación visual para indicar emergencia */}
      <span className="absolute -inset-1 rounded-full bg-red-500/30 animate-ping pointer-events-none" />

      {/* Tooltip flotante en hover para escritorio */}
      <span className="absolute bottom-full mb-2 right-0 hidden group-hover:flex items-center px-2.5 py-1 rounded-lg bg-[#0F2942] text-white text-[11px] font-semibold whitespace-nowrap shadow-md pointer-events-none z-50">
        SOS · Intervención inmediata
      </span>

      {/* Ícono salvavidas minimalista */}
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-white transition-transform group-hover:scale-110 relative z-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="3" x2="12" y2="8" />
        <line x1="12" y1="16" x2="12" y2="21" />
        <line x1="3" y1="12" x2="8" y2="12" />
        <line x1="16" y1="12" x2="21" y2="12" />
      </svg>

      {/* Etiqueta SOS */}
      <span className="text-[9.5px] font-black uppercase tracking-wider text-white mt-0.5 leading-none relative z-10">
        SOS
      </span>
    </button>
  );
};

export default EmergencyButton;
