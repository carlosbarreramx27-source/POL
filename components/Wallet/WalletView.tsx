import React, { useState } from 'react';
import { User } from '../../types';
import { Wallet, ArrowUpRight, ArrowDownLeft, History, Coins, Lock, ShoppingBag, X, Tag, Crown, Shirt, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface WalletViewProps {
  user: User;
}

const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

const WalletView: React.FC<WalletViewProps> = ({ user }) => {
  const [isMarketOpen, setIsMarketOpen] = useState(false);
  const polBalance = 1500;
  const usdtValue = (polBalance / 100).toFixed(2); // Parity 100 POL = 1 USDT

  return (
    <div className="pb-40 pt-8 px-6 max-w-xl mx-auto flex flex-col min-h-screen">
      <h1 className="text-3xl font-black text-[#EAECEF] mb-6 uppercase tracking-tighter">Mi Billetera</h1>

      {/* Main Balance Card (POL FOCUSED) */}
      <div className="bg-gradient-to-br from-[#1E2329] to-[#0B0C0E] p-6 rounded-3xl border border-[#2B3139] shadow-2xl relative overflow-hidden mb-8 group">
         {/* Background Decoration */}
         <div className="absolute top-0 right-0 w-32 h-32 bg-[#F0B90B] blur-[60px] opacity-10 rounded-full group-hover:opacity-20 transition-opacity" />
         
         <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 text-[#848E9C]">
               <div className="w-6 h-6 rounded-full bg-[#F0B90B] flex items-center justify-center text-[#181A20] font-black text-[10px] border border-[#EAECEF]">
                 P
               </div>
               <span className="text-xs font-bold uppercase tracking-widest">Balance POL</span>
            </div>
            <div className="bg-[#2B3139] px-2 py-1 rounded text-[10px] text-[#848E9C] font-mono border border-[#2B3139]">
               100 POL ≈ 1 USDT
            </div>
         </div>
         
         <div className="mb-8">
            <h2 className="text-5xl font-black text-[#F0B90B] tracking-tight flex items-baseline gap-2">
               {polBalance.toLocaleString()} <span className="text-lg text-[#848E9C] font-bold">POL</span>
            </h2>
            <p className="text-[#EAECEF] text-sm font-bold flex items-center gap-1 mt-1 opacity-60">
               ≈ ${usdtValue} USD
            </p>
         </div>

         <div className="flex gap-3 relative z-20">
            <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMarketOpen(true)}
                className="w-full bg-[#F0B90B] hover:bg-[#D9A505] text-[#181A20] py-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(240,185,11,0.2)] animate-pulse-glow"
            >
               <ShoppingBag size={20} strokeWidth={2.5} /> CANJEAR PREMIOS
            </motion.button>
         </div>
      </div>

      {/* Pending Rewards Section */}
      <div className="mb-8">
         <h3 className="text-[#EAECEF] font-bold mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
            <Coins size={14} className="text-[#F0B90B]" /> Recompensas Pendientes
         </h3>
         <div className="bg-[#2B3139]/50 border border-[#F0B90B]/30 rounded-2xl p-4 flex items-center justify-between relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-1 bg-[#F0B90B]" />
            <div>
                <div className="text-[#EAECEF] font-bold text-sm">Torneo Semanal</div>
                <div className="text-[#848E9C] text-xs">Termina en 2d 14h</div>
            </div>
            <div className="text-right">
               <div className="text-[#F0B90B] font-black text-lg">+50 POL</div>
               <div className="text-[#848E9C] text-[10px] font-bold uppercase">Estimado</div>
            </div>
         </div>
      </div>

      {/* Assets List (Simplified) */}
      <div className="flex-1">
         <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#EAECEF] font-bold text-sm uppercase tracking-wider">Mis Activos</h3>
            <History size={16} className="text-[#848E9C]" />
         </div>
         
         <div className="space-y-3">
            
            {/* POL Token (Main) */}
            <div className="bg-[#1E2329] p-4 rounded-2xl border border-[#2B3139] flex items-center justify-between relative overflow-hidden group hover:border-[#F0B90B]/50 transition-colors">
               <div className="flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-[#F0B90B] flex items-center justify-center text-[#181A20] font-black text-lg border-2 border-[#181A20] shadow-lg">
                     P
                  </div>
                  <div>
                     <div className="text-[#EAECEF] font-bold group-hover:text-[#F0B90B] transition-colors">Proof of Learn</div>
                     <div className="text-[#848E9C] text-xs font-mono">POL</div>
                  </div>
               </div>
               <div className="text-right relative z-10">
                  <div className="text-[#EAECEF] font-bold">{polBalance.toLocaleString()}</div>
                  <div className="text-[#848E9C] text-xs">${usdtValue} USD</div>
               </div>
            </div>

            {/* Bitcoin (Locked/Special) */}
            <div className="bg-[#181A20] p-4 rounded-2xl border border-[#2B3139] flex items-center justify-between relative opacity-60">
               {/* Pattern overlay for locked feel */}
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10" />
               
               <div className="flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-[#2B3139] flex items-center justify-center border border-[#848E9C]/30">
                     <Lock size={16} className="text-[#848E9C]" />
                  </div>
                  <div>
                     <div className="text-[#848E9C] font-bold flex items-center gap-2">
                        Bitcoin <span className="bg-[#F6465D]/20 text-[#F6465D] text-[9px] px-1.5 rounded uppercase">Misión Especial</span>
                     </div>
                     <div className="text-[#848E9C] text-xs font-mono">BTC</div>
                  </div>
               </div>
               <div className="text-right relative z-10">
                  <div className="text-[#848E9C] font-bold">0.0000</div>
                  <div className="text-[#848E9C] text-xs flex items-center justify-end gap-1">
                     <Lock size={10} /> Bloqueado
                  </div>
               </div>
            </div>

         </div>
      </div>

      {/* --- MARKETPLACE MODAL --- */}
      <AnimatePresence>
        {isMarketOpen && (
            <MotionDiv
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex flex-col"
            >
                <div className="p-6 flex items-center justify-between border-b border-[#2B3139]">
                    <h2 className="text-2xl font-black text-[#EAECEF] uppercase tracking-tighter flex items-center gap-2">
                        <ShoppingBag className="text-[#F0B90B]" /> MARKETPLACE
                    </h2>
                    <button onClick={() => setIsMarketOpen(false)} className="bg-[#2B3139] p-2 rounded-full text-[#EAECEF]">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    <div className="mb-6 bg-[#2B3139]/30 rounded-xl p-4 border border-[#F0B90B]/20 flex items-center gap-3">
                        <div className="bg-[#F0B90B]/10 p-2 rounded-lg text-[#F0B90B]">
                            <Tag size={20} />
                        </div>
                        <p className="text-xs text-[#848E9C]">
                            Tus POL son dinero. Úsalos para adquirir beneficios reales.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 pb-20">
                        
                        {/* ITEM 1: PRO MEMBERSHIP */}
                        <div className="bg-[#1E2329] rounded-2xl overflow-hidden border border-[#F0B90B] relative group hover:scale-[1.01] transition-transform shadow-[0_0_30px_rgba(240,185,11,0.1)]">
                             <div className="h-36 bg-gradient-to-br from-[#F0B90B] to-[#b88c00] flex items-center justify-center p-6 relative">
                                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
                                 <div className="relative z-10 flex flex-col items-center">
                                    <Crown size={48} className="text-[#181A20] mb-2 drop-shadow-lg" strokeWidth={2.5} />
                                    <span className="text-[#181A20] font-black text-2xl uppercase italic tracking-tighter">PLAN PRO</span>
                                 </div>
                                 <div className="absolute top-3 right-3 bg-[#181A20] text-[#F0B90B] text-[10px] font-black px-2 py-1 rounded shadow-lg">
                                     MEJOR VALOR
                                 </div>
                             </div>
                             <div className="p-5">
                                 <div className="flex justify-between items-end mb-2">
                                     <h3 className="text-lg font-black text-[#EAECEF] uppercase italic">1 Mes PRO</h3>
                                     <span className="text-[#F0B90B] font-black text-xl">500 POL</span>
                                 </div>
                                 <ul className="text-[#848E9C] text-xs space-y-1 mb-4">
                                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0ECB81] rounded-full"/> Gas Infinito (Vidas ilimitadas)</li>
                                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0ECB81] rounded-full"/> Acceso a todas las Masterclasses</li>
                                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#0ECB81] rounded-full"/> Sin anuncios</li>
                                 </ul>
                                 <button className="w-full bg-[#F0B90B] hover:bg-[#D9A505] text-[#181A20] font-black text-sm py-3 rounded-xl uppercase tracking-wide transition-colors shadow-lg active:scale-95">
                                     Canjear Ahora
                                 </button>
                             </div>
                        </div>

                        {/* ITEM 2: USDT VOUCHER */}
                        <div className="bg-[#1E2329] rounded-2xl overflow-hidden border border-[#2B3139] relative group hover:border-[#0ECB81] transition-colors">
                             <div className="h-32 bg-[#2B3139] flex items-center justify-center p-6 relative">
                                 <div className="text-[#0ECB81] font-black text-5xl flex items-center gap-1 drop-shadow-[0_0_15px_rgba(14,203,129,0.5)]">
                                     5 <span className="text-2xl mt-3">USDT</span>
                                 </div>
                             </div>
                             <div className="p-5">
                                 <div className="flex justify-between items-start mb-1">
                                     <h3 className="text-lg font-bold text-[#EAECEF]">Voucher Crypto</h3>
                                     <span className="text-[#F0B90B] font-black text-sm">500 POL</span>
                                 </div>
                                 <p className="text-[#848E9C] text-xs mb-4">Saldo directo a tu Wallet para usar en trading o retiros.</p>
                                 <button className="w-full bg-[#2B3139] text-[#0ECB81] border border-[#0ECB81]/30 font-black text-xs py-3 rounded-xl uppercase tracking-wide hover:bg-[#0ECB81] hover:text-[#181A20] transition-all">
                                     Canjear
                                 </button>
                             </div>
                        </div>
                    </div>
                </div>
            </MotionDiv>
        )}
      </AnimatePresence>

    </div>
  );
};

export default WalletView;