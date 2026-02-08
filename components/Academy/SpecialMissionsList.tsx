import React from 'react';
import { motion } from 'framer-motion';
import { Campaign } from '../../types';
import { ChevronLeft, ExternalLink, Zap, Users, Gift, CheckCircle, Play } from 'lucide-react';

interface SpecialMissionsListProps {
  campaigns: Campaign[];
  onSelectCampaign: (campaign: Campaign) => void;
  onBack: () => void;
}

const MotionDiv = motion.div as any;

const SpecialMissionsList: React.FC<SpecialMissionsListProps> = ({ campaigns, onSelectCampaign, onBack }) => {
  return (
    <div className="min-h-screen bg-[#141619] flex flex-col items-center">
      
      {/* Header */}
      <div className="w-full max-w-xl p-6 pt-8 flex items-center gap-4 sticky top-0 bg-[#141619]/95 backdrop-blur-md z-40 border-b border-[#2B3139]">
         <button onClick={onBack} className="w-10 h-10 rounded-full bg-[#2B3139] flex items-center justify-center text-[#EAECEF]">
             <ChevronLeft size={24} />
         </button>
         <div>
             <h1 className="text-xl font-black text-[#EAECEF] uppercase leading-none">Campañas Especiales</h1>
             <p className="text-[#848E9C] text-xs font-bold uppercase tracking-wider">Bounties & Rewards</p>
         </div>
      </div>

      <div className="flex-1 w-full max-w-xl p-6 flex flex-col gap-6">
         {campaigns.map((campaign, index) => (
             <MotionDiv
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectCampaign(campaign)}
                className="relative w-full rounded-3xl overflow-hidden text-left group shadow-lg cursor-pointer"
                style={{ backgroundColor: campaign.accentColor }}
             >
                {/* Banner Bar */}
                <div className="h-2 w-full" style={{ backgroundColor: campaign.bannerColor }} />
                
                <div className="p-6 relative z-10">
                   {/* Logo & Sponsor */}
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-2xl border border-white/20 shadow-inner">
                            {campaign.logo}
                         </div>
                         <div>
                            <span className="text-white/60 text-[10px] font-black uppercase tracking-widest block mb-0.5">Campaña de</span>
                            <span className="text-white font-bold text-sm flex items-center gap-1">
                               {campaign.sponsorName}
                               <ExternalLink size={12} className="opacity-50" />
                            </span>
                         </div>
                      </div>
                      
                      {/* Reward Badge (Generic) */}
                      <div className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2">
                          <Gift size={14} className="text-white" />
                          <span className="text-white font-black text-xs uppercase">Bounty</span>
                      </div>
                   </div>

                   {/* Title & Desc */}
                   <h2 className="text-2xl font-black text-white mb-2 leading-tight">
                      {campaign.title}
                   </h2>
                   <p className="text-white/70 text-sm font-medium mb-6 line-clamp-2">
                      {campaign.description}
                   </p>

                   {/* Footer Stats (Activities + Bounty Participants) */}
                   <div className="flex items-center gap-4 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-1.5 text-white/80 text-xs font-bold">
                         <CheckCircle size={14} style={{ color: campaign.bannerColor }} fill="currentColor" className="text-black" />
                         <span>{campaign.totalBountyActivities} Actividades</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/80 text-xs font-bold">
                         <Users size={14} style={{ color: campaign.bannerColor }} />
                         <span>{campaign.totalBountyParticipants.toLocaleString()}</span>
                      </div>
                      
                      <div className="ml-auto bg-white text-black text-[10px] font-black px-4 py-2 rounded-xl uppercase tracking-wider flex items-center gap-1 shadow-lg transform group-hover:scale-105 transition-transform">
                         <Play size={10} fill="currentColor" /> Iniciar Campaña
                      </div>
                   </div>
                </div>

                {/* Background Decoration */}
                <div 
                  className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full blur-[60px] opacity-30 pointer-events-none"
                  style={{ backgroundColor: campaign.bannerColor }} 
                />
             </MotionDiv>
         ))}
      </div>

    </div>
  );
};

export default SpecialMissionsList;