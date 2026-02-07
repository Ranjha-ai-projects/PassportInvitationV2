
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PassportCover from './PassportCover';
import BookPage from './BookPage';
import IdentityPage from './content/IdentityPage';
import ItineraryPage from './content/ItineraryPage';
import BoardingPass from './content/BoardingPass';
import { WEDDING_ITINERARY } from '../constants';


interface PassportBookProps {
  currentPage: number;
  onPageChange: (page: number) => void;
}

const PassportBook: React.FC<PassportBookProps> = ({ currentPage, onPageChange }) => {
  const totalSheets = 4;

  const handleNext = () => {
    if (currentPage < totalSheets - 1) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      onPageChange(currentPage - 1);
    }
  };

  const bookXOffset = currentPage > 0 ? 200 : 0;

  const ClickablePage = ({ children, side }: { children?: React.ReactNode, side: 'left' | 'right' }) => (
    <div
      className="w-full h-full relative"
      onClick={(e) => {
        const target = e.target as HTMLElement;
        const isInteractive = target.closest('button, input, label, a, [role="button"]');
        if (!isInteractive) {
          side === 'left' ? handlePrev() : handleNext();
        }
      }}
    >
      {children}
      <div className={`absolute top-0 ${side === 'left' ? 'left-0' : 'right-0'} w-12 h-full opacity-0 hover:opacity-10 bg-black/5 cursor-pointer transition-opacity`} />
    </div>
  );

  return (
    <div className="relative w-[400px] h-[550px] preserve-3d select-none">
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ x: bookXOffset }}
        transition={{ type: "spring", stiffness: 60, damping: 22 }}
      >
        {/* Sheet 0: Cover & Identity Intro */}
        <BookPage
          index={0}
          currentPage={currentPage}
          zIndex={totalSheets}
          isFlipped={currentPage > 0}
          frontContent={
            <div className="w-full h-full" onClick={handleNext}>
              <PassportCover onClick={() => { }} />
            </div>
          }
          backContent={
            <ClickablePage side="left">
              <IdentityPage side="left" />
            </ClickablePage>
          }
        />

        {/* Sheet 1: Identity Details & Itinerary 1 */}
        <BookPage
          index={1}
          currentPage={currentPage}
          zIndex={totalSheets - 1}
          isFlipped={currentPage > 1}
          frontContent={
            <ClickablePage side="right">
              <IdentityPage side="right" />
            </ClickablePage>
          }
          backContent={
            <ClickablePage side="left">
              <ItineraryPage event={WEDDING_ITINERARY[0]} index={0} />
            </ClickablePage>
          }
        />

        {/* Sheet 2: Itinerary 2 & Itinerary 3 */}
        <BookPage
          index={2}
          currentPage={currentPage}
          zIndex={totalSheets - 2}
          isFlipped={currentPage > 2}
          frontContent={
            <ClickablePage side="right">
              <ItineraryPage event={WEDDING_ITINERARY[1]} index={1} />
            </ClickablePage>
          }
          backContent={
            <ClickablePage side="left">
              <ItineraryPage event={WEDDING_ITINERARY[2]} index={2} />
            </ClickablePage>
          }
        />

        {/* Sheet 3: Boarding Pass & Back Cover */}
        <BookPage
          index={3}
          currentPage={currentPage}
          zIndex={totalSheets - 3}
          isFlipped={currentPage > 3}
          frontContent={
            <ClickablePage side="right">
              <BoardingPass />
            </ClickablePage>
          }
          backContent={
            <ClickablePage side="left">
              <div className="w-full h-full bg-[#0A192F] leather-texture rounded-l-lg shadow-2xl flex items-center justify-center p-8 border-r border-amber-600/20">
                <div className="text-center">
                  <div className="w-20 h-20 border-2 border-amber-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-amber-500/50 font-['Cinzel'] text-2xl">RP</span>
                  </div>
                  <p className="text-amber-500/40 font-['Cinzel'] text-[10px] tracking-widest uppercase leading-tight">
                    Union Passport<br />Authority
                  </p>
                </div>
              </div>
            </ClickablePage>
          }
        />
      </motion.div>
    </div>
  );
};

export default PassportBook;
