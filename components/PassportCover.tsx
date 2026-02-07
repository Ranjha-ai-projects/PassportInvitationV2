
import React from 'react';

interface PassportCoverProps {
  onClick: () => void;
}

const PassportCover: React.FC<PassportCoverProps> = ({ onClick }) => {
  return (
    <div 
      className="w-full h-full bg-[#0A192F] leather-texture p-10 flex flex-col items-center justify-between cursor-pointer border-l-2 border-amber-600/20 group relative"
      onClick={onClick}
    >
      {/* Gold Foil Border */}
      <div className="absolute inset-4 border border-amber-500/20 rounded-lg pointer-events-none" />
      
      <div className="text-center mt-8">
        <h2 className="text-amber-500 font-['Cinzel'] text-sm tracking-[0.4em] uppercase mb-1">
          Republic of Union
        </h2>
        <div className="h-[1px] w-24 bg-amber-500/30 mx-auto" />
      </div>

      <div className="flex flex-col items-center">
        {/* Emblem - Static now */}
        <div className="w-32 h-32 border-2 border-amber-500/40 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-shadow duration-500">
          <div className="w-24 h-24 border border-amber-500/20 rounded-full flex flex-col items-center justify-center">
            <span className="text-amber-500 font-['Cinzel'] text-4xl leading-none">RP</span>
            <div className="w-8 h-[1px] bg-amber-500/50 mt-1" />
          </div>
        </div>
        
        <h1 className="text-amber-400 font-['Cinzel'] text-3xl tracking-[0.2em] font-bold text-center">
          UNION<br/>PASSPORT
        </h1>
      </div>

      <div className="mb-8 text-center">
        <p className="text-amber-500/60 font-['Courier_Prime'] text-xs uppercase tracking-widest">
          Rahul & Priya
        </p>
        <p className="text-amber-500/40 font-['Courier_Prime'] text-[10px] uppercase mt-2">
          Personal Invitation Document
        </p>
      </div>

      {/* Gold Edge Highlight */}
      <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-amber-600/0 via-amber-500/20 to-amber-600/0" />
    </div>
  );
};

export default PassportCover;
