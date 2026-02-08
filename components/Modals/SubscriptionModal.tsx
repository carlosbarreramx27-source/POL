import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, Check, Zap, Infinity, Ban } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const MotionDiv = motion.div as any;

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
      >
        <MotionDiv
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
          className="bg-[#181A20] w-full max-w-sm rounded-3xl border-2 border-[#F0B90B] shadow-[0_0_50px_rgba(240,185,11,0.3)] overflow-hidden relative"
        >
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 bg-black/20 p-2 rounded-full hover:bg-black/40 text-[#EAECEF] z-10"
          >
            <X size={20} />
          </button>

          {/* Header */}
          <div className="bg-gradient-to-br from-[#F0B90B] to-[#b88c00] p-8 text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
             <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-[#181A20] rounded-full flex items-center justify-center mb-3 shadow-xl border-4 border-[#181A20]">
                    <Crown size={32} className="text-[#F0B90B] fill-current" />
                </div>
                <h2 className="text-[#181A20] font-black text-3xl uppercase italic tracking-tighter">PLAN PRO</h2>
                <p className="text-[#181A20] font-bold text-sm opacity-90">Desbloquea todo el potencial</p>
             </div>
          </div>

          {/* Benefits */}
          <div className="p-6 space-y-4">
             <div className="space-y-3">
                <div className="flex items-center gap-3 text-[#EAECEF]">
                   <div className="bg-[#0ECB81]/20 p-1.5 rounded-full text-[#0ECB81]">
                      <Infinity size={18} />
                   </div>
                   <span className="font-bold text-sm">Gas Infinito (Vidas Ilimitadas)</span>
                </div>
                <div className="flex items-center gap-3 text-[#EAECEF]">
                   <div className="bg-[#0ECB81]/20 p-1.5 rounded-full text-[#0ECB81]">
                      <Zap size={18} />
                   </div>
                   <span className="font-bold text-sm">Acceso a Masterclasses Premium</span>
                </div>
                <div className="flex items-center gap-3 text-[#EAECEF]">
                   <div className="bg-[#0ECB81]/20 p-1.5 rounded-full text-[#0ECB81]">
                      <Ban size={18} />
                   </div>
                   <span className="font-bold text-sm">Sin Anuncios (Ad-Free)</span>
                </div>
             </div>

             <div className="bg-[#2B3139] p-4 rounded-xl text-center border border-[#2B3139]">
                <span className="text-[#848E9C] text-xs font-bold uppercase line-through mr-2">$10.00</span>
                <span className="text-[#F0B90B] text-2xl font-black">$5.00</span>
                <span className="text-[#848E9C] text-xs font-bold uppercase ml-1">/ mes</span>
             </div>

             <button 
                onClick={onConfirm}
                className="w-full bg-[#F0B90B] hover:bg-[#D9A505] text-[#181A20] font-black text-lg py-4 rounded-2xl shadow-[0_0_20px_rgba(240,185,11,0.4)] active:scale-95 transition-transform flex items-center justify-center gap-2"
             >
                <Crown size={20} fill="currentColor" /> ACTIVAR PRO AHORA
             </button>
             
             <p className="text-center text-[#848E9C] text-[10px]">
                Pago seguro con POL o Tarjeta. Cancelas cuando quieras.
             </p>
          </div>

        </MotionDiv>
      </MotionDiv>
    </AnimatePresence>
  );
};

export default SubscriptionModal;