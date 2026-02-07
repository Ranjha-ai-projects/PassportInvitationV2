
import React from 'react';
import { motion } from 'framer-motion';

interface BookPageProps {
  index: number;
  currentPage: number;
  zIndex: number;
  isFlipped: boolean;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
}

const BookPage: React.FC<BookPageProps> = ({ 
  index, 
  zIndex, 
  isFlipped, 
  frontContent, 
  backContent 
}) => {
  /**
   * Stacking Logic:
   * On the RIGHT (unflipped): Lower index must be on top (index 0 is cover).
   * On the LEFT (flipped): Higher index must be on top (Sheet 1 sits on Sheet 0).
   * 
   * translateZ is the key for WebKit 3D rendering.
   */
  const totalSheets = 4; // Should match totalSheets in PassportBook
  const depth = isFlipped ? (index + 1) : (totalSheets - index);
  const dynamicZIndex = isFlipped ? (10 + index) : (10 + zIndex);

  return (
    <motion.div
      className="absolute inset-0 w-full h-full preserve-3d"
      initial={false}
      animate={{ 
        rotateY: isFlipped ? -180 : 0,
        zIndex: dynamicZIndex,
        // Physically space pages out in 3D to prevent "bleeding"
        translateZ: depth
      }}
      transition={{ 
        type: "spring", 
        stiffness: 45, 
        damping: 18,
        mass: 1.2
      }}
      style={{ 
        transformOrigin: "left center",
        transformStyle: "preserve-3d"
      }}
    >
      {/* Front Face (Right side when closed) */}
      <div 
        className="absolute inset-0 w-full h-full backface-hidden rounded-r-lg overflow-hidden shadow-2xl border-l border-black/5"
        style={{ 
          transform: 'translateZ(0.1px)', // Minimal Z to ensure visibility over the page container
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden'
        }}
      >
        {frontContent}
        
        {/* Subtle Spine Shadow */}
        <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/5 pointer-events-none" />
        
        {/* Flip Shadow Overlay - gets darker as it flips */}
        <motion.div 
          className="absolute inset-0 bg-black/40 pointer-events-none"
          animate={{ opacity: isFlipped ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Back Face (Left side when open) */}
      <div 
        className="absolute inset-0 w-full h-full backface-hidden rounded-l-lg overflow-hidden shadow-2xl"
        style={{ 
          transform: "rotateY(180deg) translateZ(0.1px)", 
          backgroundColor: '#FDFBF7',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden'
        }}
      >
        {backContent}
        
        {/* Subtle Spine Shadow (Left) */}
        <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-black/15 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-[1px] h-full bg-black/10 pointer-events-none" />
        
        {/* Flip Back Shadow Overlay - lightens as it arrives on left */}
        <motion.div 
          className="absolute inset-0 bg-black/40 pointer-events-none"
          animate={{ opacity: isFlipped ? 0 : 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
};

export default BookPage;
