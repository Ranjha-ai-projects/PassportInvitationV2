
import React from 'react';
import { COUPLE_DATA } from '../../constants';

interface IdentityPageProps {
  side: 'left' | 'right';
}

const IdentityPage: React.FC<IdentityPageProps> = ({ side }) => {
  if (side === 'left') {
    return (
      <div className="w-full h-full bg-[#FDFBF7] paper-texture p-6 sm:p-8 flex flex-col border-r border-slate-200">
        <div className="mb-8 sm:mb-12">
          <h3 className="text-slate-800 font-['Cinzel'] text-base sm:text-lg font-bold border-b border-slate-300 pb-2 uppercase tracking-widest">Visas</h3>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center text-center px-2">
          <p className="text-slate-500 font-['Courier_Prime'] italic mb-4 text-xs sm:text-sm">
            "We travel not to escape life, but for life not to escape us."
          </p>
          <div className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-slate-300 rounded-full flex items-center justify-center mb-4">
            <span className="text-slate-300 font-['Cinzel']">S</span>
          </div>
          <p className="text-slate-700 font-['Playfair_Display'] text-[11px] sm:text-sm leading-relaxed max-w-[200px]">
            You are cordially invited to witness the union of two souls as they embark on their greatest journey yet.
          </p>
        </div>

        <div className="mt-auto pt-4 sm:pt-8 border-t border-slate-200">
          <p className="text-slate-400 font-['Courier_Prime'] text-[8px] sm:text-[10px] uppercase text-center tracking-widest">
            Page 01
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#FDFBF7] paper-texture p-4 sm:p-6 flex flex-col border-l border-slate-200">
      <div className="flex justify-between items-start mb-4 sm:mb-6">
        <div className="text-slate-800 font-['Courier_Prime'] text-[9px] sm:text-xs font-bold leading-tight">
          REPUBLIC OF UNION<br />PASSPORT
        </div>
        <div className="text-amber-600 font-['Cinzel'] font-bold text-base sm:text-lg">RP</div>
      </div>

      <div className="flex gap-3 sm:gap-4 mb-3 sm:mb-4">
        {/* Passport Photo */}
        <div className="w-24 h-32 sm:w-32 sm:h-40 bg-slate-200 rounded border-2 border-slate-300 overflow-hidden relative grayscale sepia-[0.3] flex-shrink-0">
          <img
            src={COUPLE_DATA.photoUrl}
            alt="Couple"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-800/10 pointer-events-none" />
        </div>

        {/* Top Data Fields */}
        <div className="flex-1 space-y-2 sm:space-y-3 min-w-0">
          <div className="truncate">
            <label className="text-slate-400 font-['Courier_Prime'] text-[7px] sm:text-[9px] uppercase block">Type / Code</label>
            <span className="text-slate-800 font-['Courier_Prime'] text-[10px] sm:text-xs font-bold">P / RP</span>
          </div>
          <div className="truncate">
            <label className="text-slate-400 font-['Courier_Prime'] text-[7px] sm:text-[9px] uppercase block">Surname</label>
            <span className="text-slate-800 font-['Courier_Prime'] text-xs sm:text-sm font-bold uppercase">{COUPLE_DATA.surname}</span>
          </div>
          <div>
            <label className="text-slate-400 font-['Courier_Prime'] text-[7px] sm:text-[9px] uppercase block">Given Names</label>
            <span className="text-slate-800 font-['Courier_Prime'] text-[11px] sm:text-sm font-bold uppercase leading-tight">{COUPLE_DATA.groomName} & {COUPLE_DATA.brideName}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-4">
        <div className="truncate">
          <label className="text-slate-400 font-['Courier_Prime'] text-[7px] sm:text-[9px] uppercase block">Nationality</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-[10px] sm:text-xs font-bold uppercase">{COUPLE_DATA.nationality}</span>
        </div>
        <div className="truncate">
          <label className="text-slate-400 font-['Courier_Prime'] text-[7px] sm:text-[9px] uppercase block">Issue Date</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-[10px] sm:text-xs font-bold">{COUPLE_DATA.weddingDate}</span>
        </div>
        <div className="truncate">
          <label className="text-slate-400 font-['Courier_Prime'] text-[7px] sm:text-[9px] uppercase block">Place of Birth</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-[10px] sm:text-xs font-bold uppercase">{COUPLE_DATA.location}</span>
        </div>
        <div className="truncate">
          <label className="text-slate-400 font-['Courier_Prime'] text-[7px] sm:text-[9px] uppercase block">Sex</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-[10px] sm:text-xs font-bold uppercase">U / UNIFIED</span>
        </div>
      </div>

      {/* Machine Readable Zone (MRZ) */}
      <div className="mt-auto p-2 sm:p-3 bg-slate-200/50 rounded-sm font-['Courier_Prime'] text-[7px] sm:text-[9px] leading-tight tracking-[0.1em] sm:tracking-[0.15em] text-slate-600 border-t border-slate-300 break-all sm:break-normal">
        P&lt;RP{COUPLE_DATA.surname}&lt;&lt;{COUPLE_DATA.groomName}&lt;{COUPLE_DATA.brideName}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br />
        WED20251218&lt;RP&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
      </div>
    </div>
  );
};

export default IdentityPage;
