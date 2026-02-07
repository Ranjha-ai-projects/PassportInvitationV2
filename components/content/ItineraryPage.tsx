
import React from 'react';
import { ItineraryEvent } from '../../types';
import Stamp from '../Stamp';
import { MapPin, Clock, Calendar } from 'lucide-react';

interface ItineraryPageProps {
  event: ItineraryEvent;
  index: number;
}

const ItineraryPage: React.FC<ItineraryPageProps> = ({ event, index }) => {
  return (
    <div className="w-full h-full bg-[#FDFBF7] paper-texture p-10 flex flex-col relative border-x border-slate-200">
      {/* Background Watermark Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="text-[12rem] font-['Cinzel'] font-bold -rotate-12 select-none">UNION</div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-slate-800 font-['Cinzel'] text-xl font-bold border-b-2 border-amber-600/30 pb-1">
            ITINERARY
          </h3>
          <span className="text-slate-400 font-['Courier_Prime'] text-xs">VISIT NO. 0{index + 1}</span>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-amber-800 font-['Playfair_Display'] text-3xl font-bold mb-2">
              {event.title}
            </h2>
            <p className="text-slate-600 font-['Playfair_Display'] italic text-base leading-relaxed">
              {event.description}
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3 text-slate-700">
              <Calendar size={18} className="text-amber-700" />
              <div className="font-['Courier_Prime']">
                <p className="text-[10px] text-slate-400 uppercase leading-none">Date</p>
                <p className="text-sm font-bold">{event.date}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-slate-700">
              <Clock size={18} className="text-amber-700" />
              <div className="font-['Courier_Prime']">
                <p className="text-[10px] text-slate-400 uppercase leading-none">Time</p>
                <p className="text-sm font-bold">{event.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-700">
              <MapPin size={18} className="text-amber-700" />
              <div className="font-['Courier_Prime']">
                <p className="text-[10px] text-slate-400 uppercase leading-none">Location</p>
                <p className="text-sm font-bold">{event.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Randomly placed Stamp */}
        <div className="absolute bottom-12 right-4">
          <Stamp label={event.stampLabel} />
        </div>
      </div>

      <div className="mt-auto pt-8 flex justify-center">
        <p className="text-slate-300 font-['Courier_Prime'] text-[10px] uppercase tracking-[0.4em]">
          OFFICIAL WEDDING DOCUMENT
        </p>
      </div>
    </div>
  );
};

export default ItineraryPage;
