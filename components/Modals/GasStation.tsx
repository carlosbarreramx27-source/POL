import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fuel, PlayCircle, X, Zap, Crown } from 'lucide-react';

interface GasStationProps {
  isOpen: boolean;
  onClose: () => void;
  onRefill: (amount: number) => void;
  currentGas: number;
  maxGas: number;
  onOpenSubscription?: () => void;
}

const MotionDiv = motion.div as any;

const GasStation: React.FC<GasStationProps> = ({ isOpen, onClose, onRefill, currentGas, maxGas, onOpenSubscription }) => {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleWatchAd = () => {
    setLoading(true);
    // Simulate Ad
    setTimeout(() => {
      setLoading(false);
      onRefill(1);
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    }, 2000);
  };

  const handleBuyRefill = () => {
    onRefill(maxGas);
    if (navigator.vibrate) navigator.vibrate([50, 50, 200]);
    onClose();
  };

  return (
    <AnimatePresence>
      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
      >
        <MotionDiv
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          className="bg-[#181A20] w-full max-w-sm rounded-3xl border-4 border-[#F0B90B] shadow-[0_0_50px_rgba(240,185,11,0.2)] overflow-hidden relative"
        >
          {/* Header */}
          <div className="bg-[#F0B90B] p-6 text-center relative border-b-4 border-[#b88c00]">
            <button onClick={onClose} className="absolute top-4 right-4 bg-black/20 p-2 rounded-full hover:bg-black/40 transition-colors">
              <X size={20} className="text-[#181A20]" strokeWidth={3} />
            </button>
            <div className="w-20 h-20 bg-[#181A20] rounded-full mx-auto flex items-center justify-center mb-3 border-4 border-[#181A20] shadow-lg">
              <Fuel size={40} className="text-[#F0B90B] fill-current" />
            </div>
            <h2 className="text-[#181A20] font-black text-2xl uppercase tracking-tighter">GAS STATION</h2>
            <div className="flex justify-center gap-1 mt-2">
              {Array.from({ length: maxGas }).map((_, i) => (
                <div 
                  key={i} 
                  className={`h-3 w-8 rounded-sm skew-x-[-12deg] border border-[#181A20]/20 ${i < currentGas ? 'bg-[#181A20]' : 'bg-white/30'}`} 
                />
              ))}
            </div>
          </div>

          <div className="p-6 space-y-4">
            {currentGas === 0 && (
              <div className="text-[#F6465D] text-center font-bold text-sm bg-[#F6465D]/10 p-2 rounded-lg border border-[#F6465D]/30 mb-2 animate-pulse">
                ⚠️ ¡Sin Gas! No puedes continuar.
              </div>
            )}

            {/* Option 0: Get PRO (Best Value) */}
            <button 
              onClick={() => {
                  onClose();
                  if (onOpenSubscription) onOpenSubscription();
              }}
              className="w-full bg-gradient-to-r from-[#0ECB81] to-[#00b894] hover:opacity-90 border-b-4 border-[#0aa365] active:border-b-0 active:translate-y-1 transition-all rounded-2xl p-4 flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="bg-[#181A20]/20 p-3 rounded-xl text-[#181A20]">
                  <Crown size={24} fill="currentColor" />
                </div>
                <div className="text-left text-[#181A20]">
                  <div className="font-black">OBTÉN GAS INFINITO</div>
                  <div className="text-xs font-bold uppercase opacity-80">Suscripción Pro</div>
                </div>
              </div>
            </button>

            {/* Option 1: Ad */}
            <button 
              onClick={handleWatchAd}
              disabled={loading || currentGas >= maxGas}
              className="w-full bg-[#2B3139] hover:bg-[#363c45] border-b-4 border-black active:border-b-0 active:translate-y-1 transition-all rounded-2xl p-4 flex items-center justify-between group disabled:opacity-50"
            >
              <div className="flex items-center gap-4">
                <div className="bg-[#0ECB81]/20 p-3 rounded-xl text-[#0ECB81]">
                  {loading ? <div className="animate-spin w-6 h-6 border-2 border-current border-t-transparent rounded-full" /> : <PlayCircle size={24} />}
                </div>
                <div className="text-left">
                  <div className="text-[#EAECEF] font-bold">Ver Anuncio</div>
                  <div className="text-[#848E9C] text-xs font-bold uppercase">+1 GAS GRATIS</div>
                </div>
              </div>
            </button>

            {/* Option 2: Buy */}
            <button 
              onClick={handleBuyRefill}
              disabled={currentGas >= maxGas}
              className="w-full bg-[#2B3139] hover:bg-[#363c45] border-b-4 border-black active:border-b-0 active:translate-y-1 transition-all rounded-2xl p-4 flex items-center justify-between group disabled:opacity-50"
            >
              <div className="flex items-center gap-4">
                <div className="bg-[#F0B90B]/20 p-3 rounded-xl text-[#F0B90B]">
                  <Zap size={24} className="fill-current" />
                </div>
                <div className="text-left">
                  <div className="text-[#EAECEF] font-bold">Llenar Tanque</div>
                  <div className="text-[#848E9C] text-xs font-bold uppercase">0.5 MATIC</div>
                </div>
              </div>
            </button>
          </div>

        </MotionDiv>
      </MotionDiv>
    </AnimatePresence>
  );
};

export default GasStation;