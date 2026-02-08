import React, { useState } from 'react';
import { Event } from '../../types';
import { MapPin, Calendar, Ticket, QrCode, ArrowLeft, Clock, Users, BadgeCheck, Gamepad2, Share2, Lock, Construction } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HubViewProps {
  events: Event[];
}

const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

const HubView: React.FC<HubViewProps> = ({ events }) => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showTicket, setShowTicket] = useState(false);

  const handleOpenEvent = (event: Event) => {
    // Disabled interaction due to "Soon" lock
    // setSelectedEvent(event);
  };

  const handleCloseEvent = () => {
    setSelectedEvent(null);
    setShowTicket(false);
  };

  return (
    <div className="pb-32 pt-6 px-6 max-w-xl mx-auto min-h-screen flex flex-col relative overflow-hidden">
      
      {/* --- COMING SOON OVERLAY --- */}
      <div className="absolute inset-0 z-40 bg-[#181A20]/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
         <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#181A20] border-2 border-[#F0B90B] p-6 rounded-3xl shadow-[0_0_50px_rgba(240,185,11,0.2)] max-w-xs relative overflow-hidden"
         >
             {/* Background Pattern */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
             
             <div className="relative z-10 flex flex-col items-center">
                 <div className="w-16 h-16 bg-[#2B3139] rounded-full flex items-center justify-center mb-4 border border-[#F0B90B]/30">
                     <Construction size={32} className="text-[#F0B90B]" />
                 </div>
                 <h2 className="text-2xl font-black text-[#EAECEF] uppercase mb-2">Hub en Construcción</h2>
                 <p className="text-[#848E9C] text-sm font-medium mb-4">
                     Estamos preparando eventos exclusivos, tickets NFT y experiencias en vivo.
                 </p>
                 <div className="bg-[#F0B90B]/20 text-[#F0B90B] text-xs font-black px-3 py-1.5 rounded-lg border border-[#F0B90B]/30 animate-pulse">
                     PRÓXIMAMENTE
                 </div>
             </div>
         </motion.div>
      </div>

      {/* Content (Visual only, blurred by overlay) */}
      <div className="opacity-50 pointer-events-none filter blur-[2px]">
          <h1 className="text-3xl font-black text-[#EAECEF] mb-6 uppercase tracking-tighter">Eventos Hub</h1>
          
          <div className="flex flex-col gap-6">
            {events.map((evt) => (
              <div 
                key={evt.id} 
                className="bg-[#2B3139] rounded-3xl overflow-hidden shadow-lg border border-[#2B3139]"
              >
                <div className="relative h-48 overflow-hidden">
                   <img src={evt.image} alt={evt.title} className="w-full h-full object-cover opacity-80" />
                   <div className="absolute top-4 right-4 bg-[#F6465D] text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm flex flex-col items-center leading-tight">
                     <span className="text-[10px] opacity-80 uppercase">MAY</span>
                     <span className="text-lg">22</span>
                   </div>
                </div>
                
                <div className="p-5">
                  <h3 className="text-xl font-bold text-[#EAECEF] mb-1 leading-tight">{evt.title}</h3>
                  <div className="flex items-center gap-4 text-[#848E9C] text-xs font-medium mt-2">
                     <div className="flex items-center gap-1">
                        <MapPin size={14} /> {evt.location}
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>

    </div>
  );
};

export default HubView;