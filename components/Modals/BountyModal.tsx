import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Campaign } from '../../types';
import { X, Users, Trophy, Target, Clock, CheckCircle, Play } from 'lucide-react';

interface BountyModalProps {
  campaign: Campaign | null;
  onClose: () => void;
  showStartButton?: boolean;
  onStart?: () => void;
}

const MotionDiv = motion.div as any;

const BountyModal: React.FC<BountyModalProps> = ({ campaign, onClose, showStartButton = false, onStart }) => {
  if (!campaign) return null;

  return (
    <AnimatePresence>
      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
        onClick={onClose}
      >
        <MotionDiv
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
          onClick={(e: any) => e.stopPropagation()}
          className="bg-[#181A20] w-full max-w-sm rounded-3xl border-4 shadow-[0_0_50px_rgba(240,185,11,0.2)] overflow-hidden relative"
          style={{ borderColor: campaign.bannerColor }}
        >
          {/* Header */}
          <div className="p-6 text-center relative border-b-4 border-black/20" style={{ backgroundColor: campaign.bannerColor }}>
            <button 
              type="button"
              onClick={(e) => { e.stopPropagation(); onClose(); }} 
              className="absolute top-4 right-4 bg-black/20 p-2 rounded-full hover:bg-black/40 transition-colors z-50 cursor-pointer"
            >
              <X size={20} className="text-[#181A20]" strokeWidth={3} />
            </button>
            <div className="w-24 h-24 bg-[#181A20] rounded-full mx-auto flex items-center justify-center mb-3 border-4 border-[#181A20] shadow-xl text-5xl">
              🏆
            </div>
            <h2 className="text-[#181A20] font-black text-2xl uppercase tracking-tighter">BOUNTY POOL</h2>
            <div className="text-[#181A20] font-bold opacity-80 text-sm">Campaña Oficial {campaign.sponsorName}</div>
          </div>

          <div className="p-6 space-y-6">
            
            {/* Prize Pool */}
            <div className="text-center">
               <div className="text-[#848E9C] text-xs font-bold uppercase tracking-widest mb-1">Total Prize Pool</div>
               <div className="text-3xl font-black text-[#EAECEF]">{campaign.bountyPrizePool}</div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
               <div className="bg-[#2B3139] p-3 rounded-xl flex flex-col items-center justify-center border border-[#2B3139]">
                  <Users size={20} className="text-[#F0B90B] mb-1" />
                  <span className="text-white font-bold text-lg leading-none">{campaign.totalBountyParticipants.toLocaleString()}</span>
                  <span className="text-[#848E9C] text-[10px] font-bold uppercase">Participantes</span>
               </div>
               <div className="bg-[#2B3139] p-3 rounded-xl flex flex-col items-center justify-center border border-[#2B3139]">
                  <Clock size={20} className="text-[#0ECB81] mb-1" />
                  <span className="text-white font-bold text-lg leading-none">48h</span>
                  <span className="text-[#848E9C] text-[10px] font-bold uppercase">Restantes</span>
               </div>
            </div>

            {/* Steps / Criteria */}
            <div className="bg-[#2B3139]/50 rounded-xl p-4 border border-[#2B3139]">
               <h3 className="text-[#EAECEF] font-bold text-xs uppercase mb-3 flex items-center gap-2">
                  <Target size={14} /> Requisitos para Calificar
               </h3>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-[#848E9C]">
                     <CheckCircle size={14} className="text-[#0ECB81]" />
                     <span>Completar todas las lecciones (3/3)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#848E9C]">
                     <CheckCircle size={14} className="text-[#0ECB81]" />
                     <span>Seguir en Twitter (Verificado)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#848E9C]">
                     <div className="w-3.5 h-3.5 rounded-full border border-[#848E9C]" />
                     <span>Holdear min 10 POL en Wallet</span>
                  </div>
               </div>
            </div>

            {/* START BUTTON (ONLY IF INTRO MODE) */}
            {showStartButton && (
               <button 
                  type="button"
                  onClick={(e) => { e.stopPropagation(); if(onStart) onStart(); }}
                  className="w-full bg-[#F0B90B] hover:bg-[#D9A505] text-[#181A20] font-black text-lg py-4 rounded-2xl shadow-[0_0_20px_rgba(240,185,11,0.3)] transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer z-50"
               >
                  <Play size={20} fill="currentColor" /> INICIAR CAMPAÑA
               </button>
            )}

            {/* Info Message if no button */}
            {!showStartButton && (
               <div className="bg-[#2B3139] p-3 rounded-xl text-center border border-[#2B3139]">
                  <p className="text-[10px] text-[#848E9C] font-medium leading-relaxed">
                     <span className="text-[#F0B90B] font-bold">INFO:</span> Participación automática al completar.
                  </p>
               </div>
            )}

          </div>

        </MotionDiv>
      </MotionDiv>
    </AnimatePresence>
  );
};

export default BountyModal;