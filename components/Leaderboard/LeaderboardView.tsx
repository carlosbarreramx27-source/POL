import React, { useMemo } from 'react';
import { User } from '../../types';
import { Trophy, Crown, Coins, TrendingUp, Shield, ChevronUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface LeaderboardViewProps {
  currentUser: User;
}

const MotionDiv = motion.div as any;

const LeaderboardView: React.FC<LeaderboardViewProps> = ({ currentUser }) => {
  // --- BACKEND SIMULATION ---
  // Generate a list of users competing in the "Weekly Tournament".
  // We sort them by `weeklyScore` to determine the tournament winner.
  
  const competitors = useMemo(() => {
    // Top players (Mocked)
    const tops = [
      { id: 1, name: "Satoshi_V", weeklyScore: 2450, lifetimeXP: 15400, avatar: "🦁", reward: "500 POL", usdt: "5 USDT", isMe: false },
      { id: 2, name: "CryptoQueen", weeklyScore: 2100, lifetimeXP: 12800, avatar: "🦊", reward: "300 POL", usdt: "3 USDT", isMe: false },
      { id: 3, name: "HODLer_99", weeklyScore: 1950, lifetimeXP: 9800, avatar: "🐸", reward: "200 POL", usdt: "2 USDT", isMe: false },
    ];

    // Generate others
    const others = Array.from({ length: 17 }).map((_, i) => {
      const rank = i + 4;
      const baseScore = 1800 - (i * 100);
      return {
        id: rank,
        name: `Trader_${rank}`,
        weeklyScore: Math.max(0, baseScore + Math.floor(Math.random() * 50)), // Variation
        lifetimeXP: Math.floor(Math.random() * 5000) + 1000, // Career XP is independent!
        avatar: ["🐶", "🚀", "💀", "💎", "⚡", "🤖", "👽", "👻"][i % 8],
        reward: rank <= 10 ? "50 POL" : null,
        usdt: rank <= 10 ? "0.5 USDT" : null,
        isMe: false
      };
    });

    // Merge current user into the list to calculate their real rank
    // Note: In a real app, we would fetch the list and find where currentUser fits.
    // For this mock, we will check if currentUser.weeklyScore beats anyone in the generated list.
    
    const allUsers = [...tops, ...others, {
       id: 999,
       name: "TÚ",
       weeklyScore: currentUser.weeklyScore,
       lifetimeXP: currentUser.lifetimeXP,
       avatar: "🧑‍🚀",
       reward: null,
       usdt: null,
       isMe: true
    }];

    // SORT BY WEEKLY SCORE (Tournament Logic)
    return allUsers.sort((a, b) => b.weeklyScore - a.weeklyScore).map((u, index) => ({
       ...u,
       rank: index + 1
    }));
  }, [currentUser.weeklyScore]);

  const top3 = competitors.slice(0, 3);
  const rest = competitors.slice(3, 20); // Top 20 display
  const myData = competitors.find(u => u.isMe);

  return (
    <div className="pb-32 pt-6 px-4 max-w-xl mx-auto flex flex-col">
      
      {/* --- TOURNAMENT HEADER --- */}
      <div className="bg-gradient-to-r from-[#2B3139] to-[#181A20] p-4 rounded-2xl border border-[#F0B90B]/30 shadow-lg mb-8 relative overflow-hidden">
         {/* Bg Effect */}
         <div className="absolute right-0 top-0 w-32 h-full bg-[#F0B90B] blur-[60px] opacity-10" />
         
         <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
               <Trophy className="text-[#F0B90B]" size={20} fill="currentColor" />
               <h1 className="text-lg font-black text-[#EAECEF] uppercase tracking-tighter">Torneo Semanal</h1>
            </div>
            <div className="bg-[#181A20] px-2 py-1 rounded text-[10px] text-[#F0B90B] font-mono border border-[#F0B90B]/30 flex items-center gap-1">
               <Clock size={10} /> 2d 14h 30m
            </div>
         </div>
         
         <p className="text-[#848E9C] text-xs font-medium leading-tight max-w-[80%]">
            Compite por <span className="text-[#EAECEF] font-bold">1,500 POL</span>. El ranking se reinicia cada lunes. ¡Todos tienen oportunidad!
         </p>
      </div>

      {/* --- PODIUM (TOP 3 BY WEEKLY SCORE) --- */}
      <div className="flex items-end justify-center gap-2 mb-8 h-52">
        {/* 2nd Place */}
        {top3[1] && (
           <MotionDiv 
             initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
             className="flex flex-col items-center w-1/3 z-10"
           >
              <div className="relative mb-2">
                 <div className="w-14 h-14 rounded-full bg-[#2B3139] border-4 border-[#EAECEF] flex items-center justify-center text-2xl shadow-lg relative z-10">
                    {top3[1].avatar}
                 </div>
                 <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#EAECEF] text-[#181A20] text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">#2</div>
              </div>
              <div className="bg-gradient-to-b from-[#EAECEF]/20 to-[#2B3139]/50 w-full h-28 rounded-t-xl border-t border-[#EAECEF]/50 flex flex-col items-center justify-start pt-4 backdrop-blur-sm relative">
                 <span className="font-bold text-[#EAECEF] text-xs truncate w-20 text-center">{top3[1].name}</span>
                 <span className="text-[#F0B90B] font-black text-sm mt-1">{top3[1].weeklyScore} pts</span>
              </div>
           </MotionDiv>
        )}

        {/* 1st Place */}
        {top3[0] && (
           <MotionDiv 
             initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
             className="flex flex-col items-center w-1/3 z-20 -mx-3 mb-2"
           >
              <div className="relative mb-2">
                 <Crown className="absolute -top-7 left-1/2 -translate-x-1/2 text-[#F0B90B] animate-bounce filter drop-shadow-[0_0_5px_rgba(240,185,11,0.8)]" size={28} fill="currentColor" />
                 <div className="w-20 h-20 rounded-full bg-[#2B3139] border-4 border-[#F0B90B] flex items-center justify-center text-4xl shadow-[0_0_40px_rgba(240,185,11,0.5)] relative z-10">
                    {top3[0].avatar}
                 </div>
                 <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#F0B90B] text-[#181A20] text-xs font-black px-3 py-0.5 rounded-full shadow-lg border border-[#181A20]">#1</div>
              </div>
              <div className="bg-gradient-to-b from-[#F0B90B]/30 to-[#2B3139]/50 w-full h-36 rounded-t-xl border-t-2 border-[#F0B90B] flex flex-col items-center justify-start pt-8 backdrop-blur-sm shadow-[0_0_30px_rgba(240,185,11,0.15)] relative">
                 <span className="font-black text-white text-sm truncate w-24 text-center">{top3[0].name}</span>
                 <span className="text-[#F0B90B] font-black text-lg mt-1">{top3[0].weeklyScore} pts</span>
              </div>
           </MotionDiv>
        )}

        {/* 3rd Place */}
        {top3[2] && (
           <MotionDiv 
             initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
             className="flex flex-col items-center w-1/3 z-10"
           >
              <div className="relative mb-2">
                 <div className="w-14 h-14 rounded-full bg-[#2B3139] border-4 border-[#CD7F32] flex items-center justify-center text-2xl shadow-lg relative z-10">
                    {top3[2].avatar}
                 </div>
                 <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#CD7F32] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">#3</div>
              </div>
              <div className="bg-gradient-to-b from-[#CD7F32]/20 to-[#2B3139]/50 w-full h-24 rounded-t-xl border-t border-[#CD7F32]/50 flex flex-col items-center justify-start pt-4 backdrop-blur-sm relative">
                 <span className="font-bold text-[#EAECEF] text-xs truncate w-20 text-center">{top3[2].name}</span>
                 <span className="text-[#F0B90B] font-black text-sm mt-1">{top3[2].weeklyScore} pts</span>
              </div>
           </MotionDiv>
        )}
      </div>

      {/* --- MY POSITION CARD --- */}
      {myData && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-8 relative z-30"
          >
            <div className="absolute inset-0 bg-[#F0B90B] blur-[20px] opacity-10 rounded-2xl" />
            <div className="bg-[#181A20] border-2 border-[#F0B90B] rounded-2xl p-4 flex items-center justify-between shadow-[0_0_30px_rgba(240,185,11,0.15)] relative overflow-hidden">
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                       <ChevronUp size={16} className="text-[#0ECB81] animate-bounce" />
                       <span className="text-[#F0B90B] font-black text-2xl italic leading-none">#{myData.rank}</span>
                    </div>
                    
                    <div className="w-10 h-10 rounded-full bg-[#2B3139] flex items-center justify-center text-xl border-2 border-[#F0B90B]">
                        {myData.avatar}
                    </div>
                    
                    <div>
                        <div className="flex items-center gap-2">
                           <span className="text-[#EAECEF] font-black text-base uppercase">TÚ</span>
                           <span className="bg-[#2B3139] text-[#848E9C] text-[9px] px-1.5 rounded font-bold">NVL {Math.floor(myData.lifetimeXP / 1000) + 1}</span>
                        </div>
                        <div className="text-[#848E9C] text-xs font-bold">
                           Puntos Semanales
                        </div>
                    </div>
                </div>

                 <div className="text-right z-10">
                    <div className="text-[#F0B90B] font-black font-mono text-xl">{myData.weeklyScore}</div>
                    <div className="text-[#848E9C] text-[9px] font-bold uppercase">
                       Total Carrera: {myData.lifetimeXP} XP
                    </div>
                </div>
            </div>
          </motion.div>
      )}

      {/* --- TOP 20 LIST --- */}
      <div className="flex items-center gap-2 mb-3 px-2">
         <TrendingUp size={16} className="text-[#0ECB81]" />
         <span className="text-xs font-bold text-[#EAECEF] uppercase tracking-wider">Ranking Top 20</span>
         <div className="h-px bg-[#2B3139] flex-1" />
      </div>

      <div className="bg-[#2B3139] rounded-2xl border border-[#2B3139] overflow-hidden shadow-lg">
         <div className="divide-y divide-[#181A20]">
           {rest.map((user) => (
             <motion.div 
               initial={{ opacity: 0, x: -10 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               key={user.id} 
               className={`flex items-center gap-3 p-3.5 hover:bg-[#363c45] transition-colors group ${user.isMe ? 'bg-[#F0B90B]/10' : ''}`}
             >
                <span className="w-8 text-center text-[#848E9C] font-mono font-bold text-sm bg-[#181A20]/50 rounded py-1">#{user.rank}</span>
                
                <div className="w-9 h-9 rounded-full bg-[#181A20] flex items-center justify-center text-sm border border-[#2B3139] group-hover:border-[#F0B90B] transition-colors">
                   {user.avatar}
                </div>
                
                <div className="flex-1 flex flex-col">
                   <span className="text-[#EAECEF] text-sm font-bold group-hover:text-[#F0B90B] transition-colors">
                       {user.name} {user.isMe && '(Tú)'}
                   </span>
                   {/* Progress bar visual relative to winner */}
                   <div className="w-full bg-[#181A20] h-1.5 rounded-full mt-1 overflow-hidden opacity-50">
                      <div className="bg-[#2B3139] h-full" style={{ width: `${(user.weeklyScore / (top3[0]?.weeklyScore || 1)) * 100}%` }} />
                   </div>
                </div>
                
                <div className="text-right flex flex-col items-end">
                   <span className="text-[#F0B90B] font-mono font-bold text-sm block">{user.weeklyScore} pts</span>
                   <span className="text-[#848E9C] text-[9px] font-bold">Semanal</span>
                </div>
             </motion.div>
           ))}
         </div>
      </div>
    </div>
  );
};

export default LeaderboardView;