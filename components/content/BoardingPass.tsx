
import React, { useState } from 'react';
import { Plane, QrCode, Send } from 'lucide-react';

const WHATSAPP_PHONE_NUMBER = '919878627770';

const BoardingPass: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState<'Attending' | 'Not Attending'>('Attending');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleWhatsAppRSVP = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Oops! Please grace us with your name before sending your RSVP. ✨');
      return;
    }

    setIsSubmitting(true);

    let whatsappMessage = `💍 *Wedding RSVP*\n\n`;
    whatsappMessage += `*Name:* ${name.trim()}\n`;
    whatsappMessage += `*Attendance:* ${attendance === 'Attending' ? 'Joyfully Attending! ✨' : 'Sadly, Cannot Make It'}\n`;

    if (message.trim()) {
      whatsappMessage += `*Message:* ${message.trim()}\n`;
    }

    whatsappMessage += `\nLooking forward to celebrating! ❤️`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setName('');
      setMessage('');
      setAttendance('Attending');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="w-full h-full bg-[#FDFBF7] paper-texture flex flex-col p-5 sm:p-6 overflow-hidden">
      <div className="border-2 border-dashed border-slate-300 p-4 rounded-lg h-full flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between mb-4 bg-slate-900 text-amber-500 p-3 rounded">
          <div className="flex items-center gap-2">
            <Plane size={18} />
            <span className="font-['Cinzel'] font-bold tracking-widest text-xs">BOARDING PASS</span>
          </div>
          <span className="font-['Courier_Prime'] text-[9px] font-bold">FLIGHT: RP-1218</span>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4 text-left">
            <div>
              <p className="text-[8px] text-slate-400 uppercase font-['Courier_Prime']">Passenger</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200 text-[10px] truncate">VALUED GUEST</p>
            </div>
            <div>
              <p className="text-[8px] text-slate-400 uppercase font-['Courier_Prime']">Gate</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200 text-[10px]">LOVE-01</p>
            </div>
            <div>
              <p className="text-[8px] text-slate-400 uppercase font-['Courier_Prime']">From</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200 text-[10px]">SOLITUDE</p>
            </div>
            <div>
              <p className="text-[8px] text-slate-400 uppercase font-['Courier_Prime']">To</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200 text-[10px]">FOREVER</p>
            </div>
          </div>

          <div className="bg-amber-50/50 p-4 rounded border border-amber-100 mb-4 text-left">
            <h4 className="text-amber-900 font-['Cinzel'] text-[10px] font-bold mb-3 border-b border-amber-200 pb-1">
              SHARE YOUR JOY!
            </h4>

            <form onSubmit={handleWhatsAppRSVP} className="space-y-3 pointer-events-auto">
              <div>
                <label className="text-[8px] text-slate-400 uppercase font-['Courier_Prime'] block mb-1">Your Esteemed Name <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g., John & Jane Doe"
                  className="w-full bg-white/50 border border-slate-200 rounded px-2 py-1.5 text-[10px] font-['Courier_Prime'] focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-[8px] text-slate-400 uppercase font-['Courier_Prime'] block mb-1">Will you grace us with your presence?</label>
                <div className="flex gap-4 py-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      checked={attendance === 'Attending'}
                      onChange={() => setAttendance('Attending')}
                      className="w-3 h-3 accent-rose-500"
                    />
                    <span className="text-[9px] font-['Courier_Prime'] text-slate-700">Joyfully Attending! ✨</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      checked={attendance === 'Not Attending'}
                      onChange={() => setAttendance('Not Attending')}
                      className="w-3 h-3 accent-slate-400"
                    />
                    <span className="text-[9px] font-['Courier_Prime'] text-slate-700">Sadly, Cannot Make It</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-[8px] text-slate-400 uppercase font-['Courier_Prime'] block mb-1">A Special Note (Optional)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your wishes or a lovely memory..."
                  rows={2}
                  className="w-full bg-white/50 border border-slate-200 rounded px-2 py-1.5 text-[10px] font-['Courier_Prime'] focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-2 rounded text-[10px] font-['Cinzel'] font-bold tracking-widest transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 ${isSubmitting ? 'bg-gray-400 text-gray-200 cursor-not-allowed' : 'bg-slate-900 text-amber-500 hover:bg-black'
                  }`}
              >
                {isSubmitting ? 'SENDING JOY...' : (
                  <>
                    SEND 💌 <Send size={10} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer/Stubs */}
        <div className="mt-auto border-t-2 border-dashed border-slate-200 pt-3 flex items-end justify-between">
          <div className="flex gap-3">
            <div className="p-1 border border-slate-200 rounded bg-white">
              <QrCode size={40} className="text-slate-800" />
            </div>
            <div className="font-['Courier_Prime'] text-[8px] text-slate-500 uppercase leading-tight text-left">
              <p>Section: VIP</p>
              <p>Seat: HEART-01</p>
              <p>Ref: RA-PR-121825</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-amber-800 font-['Cinzel'] text-[9px] font-bold tracking-tighter">UNION AIRWAYS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardingPass;
