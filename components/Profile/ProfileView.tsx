import React from 'react';
import { User as UserType, Module } from '../../types';
import { Zap, Trophy, Map, Ticket, Award, CalendarClock, Users, Construction, Crown, RefreshCw, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProfileViewProps {
  user: UserType;
  modules: Module[];
  onTogglePro?: () => void;
  onOpenSubscription?: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, modules, onTogglePro, onOpenSubscription }) => {
  // Calculate Story Progress
  const totalNodes = modules.flatMap(m => m.nodes).length;
  const completedNodes = modules.flatMap(m => m.nodes).filter(n => n.status === 'completed').length;
  const progressPercentage = totalNodes > 0 ? Math.round((completedNodes / totalNodes) * 100) : 0;

  // Level Logic (Based on Lifetime XP)
  // Each Level is 1000 XP.
  // Level 1: 0 - 999
  // Level 2: 1000 - 1999
  const currentLevelXP = user.lifetimeXP % 1000;
  const nextLevelXP = 1000;
  const levelProgress = (currentLevelXP / nextLevelXP) * 100;
  const xpNeeded = nextLevelXP - currentLevelXP;

  // Mock Attended Events (POAPs)
  const attendedEvents = [
    { id: 1, name: "Genesis Block Party", date: "2023", icon: "🧱" },
    { id: 2, name: "DeFi Summit Bogota", date: "2024", icon: "🦄" },
    { id: 3, name: "Bitcoin Halving Watch", date: "2024", icon: "⛏️" },
  ];

  return (
    <div className="pb-32 pt-10 px-6 max-w-xl mx-auto">
      
      {/* --- AVATAR & LEVEL --- */}
      <div className="flex flex-col items-center mb-10 relative">
        <div className={`w-28 h-28 rounded-full p-1 mb-4 shadow-[0_0_30px_rgba(240,185,11,0.3)] ${user.isPro ? 'bg-gradient-to-tr from-[#0ECB81] to-[#00b894] shadow-[0_0_30px_rgba(14,203,129,0.5)]' : 'bg-gradient-to-tr from-[#F0B90B] to-[#F6465D]'}`}>
           <div className="w-full h-full rounded-full bg-[#181A20] flex items-center justify-center overflow-hidden border-4 border-[#181A20]">
             <span className="text-5xl">🧑‍🚀</span>
           </div>
        </div>
        
        {/* Status Badge */}
        <div className={`absolute top-24 text-xs font-black px-3 py-1 rounded-full border shadow-sm flex items-center gap-1
           ${user.isPro ? 'bg-[#0ECB81] text-[#181A20] border-[#0ECB81]' : 'bg-[#181A20] text-[#F0B90B] border-[#F0B90B]'}
        `}>
           {user.isPro ? <><Crown size={12} fill="currentColor"/> PRO MEMBER</> : `NIVEL ${user.level}`}
        </div>
        
        {/* Lifetime XP Bar */}
        <div className="w-full max-w-[200px] mt-2">
            <div className="flex justify-between text-[9px] text-[#848E9C] font-bold mb-1 uppercase">
                <span>{currentLevelXP} XP</span>
                <span>Faltan {xpNeeded}</span>
            </div>
            <div className="h-2 bg-[#2B3139] rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${levelProgress}%` }}
                    className="h-full bg-[#F0B90B]"
                />
            </div>
        </div>

        <div className="text-[#848E9C] font-mono text-xs bg-[#2B3139] px-2 py-0.5 rounded mt-3">0x3f...829a</div>
        
        {/* DEV TOGGLE */}
        {onTogglePro && (
            <button 
                onClick={onTogglePro}
                className="mt-4 bg-[#2B3139] border border-[#848E9C]/30 text-[#EAECEF] text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-2 hover:bg-[#363c45]"
            >
                <RefreshCw size={12} />
                Dev: {user.isPro ? "Desactivar Pro" : "Activar Pro"}
            </button>
        )}
      </div>

      {/* --- ACQUIRE PRO (Upsell for Free Users) --- */}
      {!user.isPro && (
         <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-8 p-0.5 rounded-3xl bg-gradient-to-r from-[#F0B90B] to-[#b88c00] shadow-[0_0_30px_rgba(240,185,11,0.2)]"
         >
            <div className="bg-[#1E2329] rounded-[22px] p-5 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F0B90B] blur-[50px] opacity-20 rounded-full" />
                
                <div className="flex items-start justify-between mb-4 relative z-10">
                   <div>
                      <h3 className="text-[#EAECEF] font-black text-xl italic uppercase">HAZTE PRO</h3>
                      <p className="text-[#848E9C] text-xs font-medium">Desbloquea el potencial completo.</p>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-[#F0B90B] flex items-center justify-center text-[#181A20] shadow-lg">
                      <Crown size={20} fill="currentColor" />
                   </div>
                </div>

                <div className="space-y-2 mb-5 relative z-10">
                   <div className="flex items-center gap-2 text-xs font-bold text-[#EAECEF]">
                      <CheckCircle size={14} className="text-[#0ECB81]" /> Gas Infinito (Sin esperas)
                   </div>
                   <div className="flex items-center gap-2 text-xs font-bold text-[#EAECEF]">
                      <CheckCircle size={14} className="text-[#0ECB81]" /> Masterclasses Exclusivas
                   </div>
                   <div className="flex items-center gap-2 text-xs font-bold text-[#EAECEF]">
                      <CheckCircle size={14} className="text-[#0ECB81]" /> Sin Anuncios
                   </div>
                </div>

                <button 
                   onClick={onOpenSubscription}
                   className="w-full bg-[#F0B90B] hover:bg-[#D9A505] text-[#181A20] font-black text-sm py-3 rounded-xl uppercase tracking-wide transition-colors shadow-lg flex items-center justify-center gap-2 relative z-10"
                >
                   Obtener Pro - $5 USD
                </button>
            </div>
         </motion.div>
      )}

      {/* --- STATS GRID --- */}
      <div className="grid grid-cols-2 gap-4 mb-8">
         <div className="bg-[#2B3139] p-4 rounded-2xl flex flex-col items-center border border-[#2B3139] shadow-lg">
            <Zap size={24} className="text-[#F0B90B] mb-2 fill-current" />
            <span className="text-3xl font-black text-[#EAECEF]">{user.streak}</span>
            <span className="text-[10px] text-[#848E9C] font-bold uppercase tracking-widest">Racha Días</span>
         </div>
         <div className="bg-[#2B3139] p-4 rounded-2xl flex flex-col items-center border border-[#2B3139] shadow-lg">
            <Trophy size={24} className="text-[#0ECB81] mb-2 fill-current" />
            <span className="text-3xl font-black text-[#EAECEF]">{user.lifetimeXP}</span>
            <span className="text-[10px] text-[#848E9C] font-bold uppercase tracking-widest">Total XP</span>
         </div>
      </div>

      {/* --- STORY PROGRESS --- */}
      <div className="bg-[#1E2329] rounded-3xl p-6 mb-8 border border-[#2B3139] relative overflow-hidden">
        {/* Background Graphic */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-[#F0B90B] blur-[80px] opacity-5 pointer-events-none" />

        <div className="flex items-center justify-between mb-4">
           <div className="flex items-center gap-3">
              <div className="bg-[#F0B90B]/20 p-2 rounded-lg text-[#F0B90B]">
                 <Map size={20} />
              </div>
              <div>
                 <h3 className="text-[#EAECEF] font-bold text-sm uppercase">Modo Historia</h3>
                 <p className="text-[#848E9C] text-xs">Progreso de aprendizaje</p>
              </div>
           </div>
           <div className="text-xl font-black text-[#EAECEF]">{progressPercentage}%</div>
        </div>

        {/* Progress Bar */}
        <div className="h-4 w-full bg-[#181A20] rounded-full overflow-hidden border border-[#2B3139]">
           <motion.div 
             initial={{ width: 0 }}
             animate={{ width: `${progressPercentage}%` }}
             transition={{ duration: 1, ease: "easeOut" }}
             className="h-full bg-gradient-to-r from-[#F0B90B] to-[#F6465D]"
           />
        </div>
        <div className="mt-2 text-right text-[10px] text-[#848E9C] font-mono">
           {completedNodes} / {totalNodes} Misiones Completadas
        </div>
      </div>
      
      {/* --- EVENT BADGES (POAPs) --- */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
           <Award size={18} className="text-[#F0B90B]" />
           <h3 className="text-[#EAECEF] font-bold text-sm uppercase tracking-wider">Eventos Asistidos</h3>
           <span className="bg-[#2B3139] text-[#EAECEF] text-[10px] font-bold px-1.5 py-0.5 rounded-full">{attendedEvents.length}</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
           {attendedEvents.map((badge) => (
              <div key={badge.id} className="aspect-square bg-[#2B3139] rounded-2xl p-3 flex flex-col items-center justify-center border border-[#2B3139] hover:border-[#F0B90B] transition-colors group cursor-pointer relative overflow-hidden">
                 {/* Shine Effect */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 
                 <div className="text-4xl mb-2 filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {badge.icon}
                 </div>
                 <span className="text-[9px] text-center text-[#EAECEF] font-bold leading-tight line-clamp-2">
                    {badge.name}
                 </span>
                 <span className="text-[8px] text-[#848E9C] font-mono mt-1">{badge.date}</span>
              </div>
           ))}

           {/* Placeholder for Empty Slot */}
           <div className="aspect-square bg-[#181A20] rounded-2xl border border-dashed border-[#2B3139] flex flex-col items-center justify-center text-[#2B3139]">
              <CalendarClock size={24} />
              <span className="text-[9px] font-bold mt-2 uppercase">Próximamente</span>
           </div>
        </div>
      </div>

      {/* --- REFERRALS SECTION (UNDER CONSTRUCTION) --- */}
      <div className="relative group overflow-hidden rounded-3xl">
          {/* Construction Overlay */}
          <div className="absolute inset-0 z-20 bg-[#181A20]/60 backdrop-blur-[2px] flex flex-col items-center justify-center border-2 border-dashed border-[#848E9C]/30 rounded-3xl">
              <div className="bg-[#F0B90B] text-[#181A20] px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg mb-2">
                 <Construction size={20} />
                 <span className="font-black text-xs uppercase tracking-widest">En Construcción</span>
              </div>
              <p className="text-[#EAECEF] text-xs font-bold">¡Invita amigos, gana POL pronto!</p>
          </div>

          {/* Dimmed Content */}
          <div className="bg-[#1E2329] p-6 border border-[#2B3139] rounded-3xl opacity-30 grayscale filter pointer-events-none">
              <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-3">
                    <div className="bg-[#0ECB81]/20 p-2 rounded-lg text-[#0ECB81]">
                       <Users size={20} />
                    </div>
                    <div>
                       <h3 className="text-[#EAECEF] font-bold text-sm uppercase">Sistema de Referidos</h3>
                       <p className="text-[#848E9C] text-xs">Gana 50 POL por amigo</p>
                    </div>
                 </div>
              </div>

              <div className="bg-[#181A20] rounded-xl p-4 flex items-center justify-between mb-4 border border-[#2B3139]">
                  <span className="text-[#848E9C] font-mono text-xs">ref.proofoflearn.io/u/satoshi</span>
                  <div className="bg-[#2B3139] px-2 py-1 rounded text-[10px] text-[#EAECEF]">COPY</div>
              </div>

              <div className="flex justify-between text-xs font-bold text-[#EAECEF]">
                  <span>Total Invitados: 0</span>
                  <span>Ganancias: 0 POL</span>
              </div>
          </div>
      </div>

    </div>
  );
};

export default ProfileView;