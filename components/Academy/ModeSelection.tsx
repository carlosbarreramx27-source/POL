import React from 'react';
import { motion } from 'framer-motion';
import { Map, Rocket, Star, Shield, Zap, TrendingUp, Lock, Crown, PlayCircle, ArrowRight } from 'lucide-react';
import { Masterclass } from '../../types';

interface ModeSelectionProps {
  onSelect: (mode: 'SAGA' | 'SPECIAL') => void;
  masterclasses: Masterclass[];
  onSelectMasterclass: (mc: Masterclass) => void;
  onViewAllMasterclasses: () => void;
  isPro: boolean;
}

const MotionButton = motion.button as any;

const ModeSelection: React.FC<ModeSelectionProps> = ({ onSelect, masterclasses, onSelectMasterclass, onViewAllMasterclasses, isPro }) => {
  return (
    <div className="min-h-screen bg-[#141619] px-6 py-8 pb-32 max-w-xl mx-auto flex flex-col">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-black text-[#EAECEF] uppercase tracking-tighter mb-2">
          Elige tu Camino
        </h1>
        <p className="text-[#848E9C] text-sm font-medium">
          Aprende los fundamentos o descubre proyectos emergentes.
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-6 justify-center">
        
        {/* --- STORY MODE CARD --- */}
        <MotionButton
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('SAGA')}
          className="relative w-full bg-[#1E2329] border-2 border-[#F0B90B] rounded-3xl p-1 text-left shadow-[0_0_30px_rgba(240,185,11,0.15)] group overflow-hidden"
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#F0B90B]/10 to-transparent opacity-50" />
          
          <div className="bg-[#181A20] rounded-[20px] p-6 relative z-10 h-full flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#F0B90B] flex items-center justify-center text-[#181A20] shadow-lg">
                <Map size={24} strokeWidth={2.5} />
              </div>
              <span className="bg-[#2B3139] text-[#F0B90B] text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider border border-[#F0B90B]/20">
                Oficial
              </span>
            </div>
            
            <h2 className="text-2xl font-black text-[#EAECEF] mb-1 group-hover:text-[#F0B90B] transition-colors">
              MODO HISTORIA
            </h2>
            <p className="text-[#848E9C] text-xs font-medium mb-6 leading-relaxed">
              Domina la Blockchain desde cero. Completa módulos, gana XP y sube de nivel en el ranking global.
            </p>

            <div className="mt-auto flex items-center gap-3">
               <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-[#2B3139] border border-[#181A20]" />
                  <div className="w-6 h-6 rounded-full bg-[#F0B90B] border border-[#181A20] flex items-center justify-center text-[8px] text-[#181A20] font-bold">+4</div>
               </div>
               <span className="text-[#848E9C] text-[10px] font-bold">Módulos Disponibles</span>
            </div>
          </div>
        </MotionButton>

        {/* --- MASTERCLASSES (NEW SECTION) --- */}
        <div>
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Crown size={16} className="text-[#0ECB81]" />
                    <span className="text-xs font-bold text-[#EAECEF] uppercase tracking-wider">Masterclasses (Pro)</span>
                </div>
                {isPro && (
                   <button 
                     onClick={onViewAllMasterclasses}
                     className="text-[10px] font-bold text-[#F0B90B] hover:text-white transition-colors flex items-center gap-1"
                   >
                     VER TODOS LOS CURSOS <ArrowRight size={10} />
                   </button>
                )}
            </div>
            
            <div className="grid gap-4">
                {masterclasses.slice(0, 2).map((mc) => (
                    <MotionButton
                        key={mc.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelectMasterclass(mc)}
                        className={`relative w-full rounded-2xl p-4 flex items-center gap-4 text-left border overflow-hidden
                            ${isPro ? 'bg-[#1E2329] border-[#2B3139] hover:border-[#0ECB81]' : 'bg-[#181A20] border-[#2B3139] opacity-80'}
                        `}
                    >
                        {/* Instructor Avatar */}
                        <div className="w-12 h-12 rounded-full bg-[#2B3139] flex items-center justify-center text-xl shrink-0 border border-[#848E9C]/30 relative z-10">
                            {mc.instructor.avatar}
                            {!isPro && (
                                <div className="absolute -bottom-1 -right-1 bg-[#181A20] rounded-full p-1 border border-[#2B3139]">
                                    <Lock size={10} className="text-[#848E9C]" />
                                </div>
                            )}
                        </div>

                        <div className="flex-1 relative z-10">
                            <h3 className="text-[#EAECEF] font-bold text-sm leading-tight mb-0.5">{mc.title}</h3>
                            <p className="text-[#848E9C] text-[10px]">por {mc.instructor.name}</p>
                        </div>

                        {/* Play Icon */}
                        <div className="text-[#848E9C] relative z-10">
                             {isPro ? <PlayCircle size={20} /> : <Lock size={16} />}
                        </div>
                    </MotionButton>
                ))}
            </div>
        </div>


        {/* --- SPECIAL MISSIONS CARD (SPONSORED) --- */}
        <MotionButton
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('SPECIAL')} 
          className="relative w-full bg-[#1E2329] border-2 border-[#8B5CF6] rounded-3xl p-1 text-left shadow-[0_0_30px_rgba(139,92,246,0.15)] group overflow-hidden mt-4"
        >
          {/* Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 to-transparent opacity-50" />

          <div className="bg-[#181A20] rounded-[20px] p-6 relative z-10 h-full flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] flex items-center justify-center text-white shadow-lg">
                <Rocket size={24} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col items-end">
                <span className="bg-[#6D28D9] text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider mb-1 animate-pulse">
                  Airdrop Alert
                </span>
                <span className="text-[9px] text-[#848E9C] uppercase font-bold tracking-widest">Sponsored</span>
              </div>
            </div>
            
            <h2 className="text-2xl font-black text-[#EAECEF] mb-1 group-hover:text-[#8B5CF6] transition-colors">
              MISIONES ESPECIALES
            </h2>
            <p className="text-[#848E9C] text-xs font-medium mb-6 leading-relaxed">
              Campañas temporales. Aprende sobre DeFi y gana tokens reales.
            </p>
          </div>
        </MotionButton>

      </div>
    </div>
  );
};

export default ModeSelection;