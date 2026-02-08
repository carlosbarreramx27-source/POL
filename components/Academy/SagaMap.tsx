import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Module, Node, User, Campaign } from '../../types';
import { Lock, Play, Check, Flame, Fuel, Zap, Box, Hash, ChevronLeft, Shield, Gem, Gift, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BlockchainGrid from '../Background/BlockchainGrid';
import BountyModal from '../Modals/BountyModal';

interface SagaMapProps {
  modules: Module[];
  user: User;
  onNodeClick: (node: Node) => void;
  onOpenGas: () => void;
  onBack: () => void;
  campaignContext?: Campaign | null; // Optional prop to know if we are in a campaign
}

const MotionButton = motion.button as any;
const MotionDiv = motion.div as any;

const CONFIG = {
  START_Y: 160, 
  MODULE_GAP: 80, 
  NODE_GAP: 120, 
  X_OFFSET: 30,  
};

const SagaMap: React.FC<SagaMapProps> = ({ modules, user, onNodeClick, onOpenGas, onBack, campaignContext }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [previewNodeId, setPreviewNodeId] = useState<number | null>(null);
  const [showBountyModal, setShowBountyModal] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    setContainerWidth(containerRef.current.offsetWidth);
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) setContainerWidth(entry.contentRect.width);
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // --- PROGRESS CHECK ---
  const hasProgress = useMemo(() => {
    return modules.some(m => m.nodes.some(n => n.status === 'completed'));
  }, [modules]);

  // --- INTRO POPUP LOGIC ---
  useEffect(() => {
    // Only if we are inside a campaign
    if (campaignContext) {
        // If user has NO progress (0 nodes completed), show the intro popup
        if (!hasProgress) {
            setShowBountyModal(true);
        }
    }
    // We rely on campaignContext.id to trigger this ONLY when switching/entering a campaign
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [campaignContext?.id]);

  const handleNodeInteraction = (node: Node) => {
    if (node.status === 'locked') {
        if (navigator.vibrate) navigator.vibrate(50);
        return;
    }
    
    // Toggle preview card
    if (previewNodeId === node.id) {
        setPreviewNodeId(null);
    } else {
        setPreviewNodeId(node.id);
        if (navigator.vibrate) navigator.vibrate(10);
    }
  };

  const handleStartMission = (node: Node) => {
      setPreviewNodeId(null);
      onNodeClick(node);
  };

  // --- LAYOUT CALCULATION ---
  const layout = useMemo(() => {
    const items: Array<{ type: 'header' | 'node' | 'end'; x: number; y: number; data?: any }> = [];
    let currentY = CONFIG.START_Y;

    modules.forEach((module, mIndex) => {
      // Module Header (Block)
      items.push({ type: 'header', x: 50, y: currentY, data: module });
      currentY += CONFIG.MODULE_GAP + 20;

      // Nodes (Transactions)
      module.nodes.forEach((node, i) => {
        const isRight = i % 2 === 0;
        const x = isRight ? 50 + CONFIG.X_OFFSET : 50 - CONFIG.X_OFFSET;
        
        items.push({ type: 'node', x, y: currentY, data: node });
        currentY += CONFIG.NODE_GAP;
      });

      currentY += 40;
    });

    items.push({ type: 'end', x: 50, y: currentY });
    return { items, totalHeight: currentY + 160 }; 
  }, [modules]);

  // --- PATH GENERATION ---
  const pathD = useMemo(() => {
    if (containerWidth === 0 || layout.items.length < 2) return '';
    const toPx = (pct: number) => (pct / 100) * containerWidth;

    const pathItems = layout.items; 

    if (pathItems.length === 0) return '';

    let d = `M ${toPx(pathItems[0].x)} ${pathItems[0].y} `;

    for (let i = 0; i < pathItems.length - 1; i++) {
      const curr = pathItems[i];
      const next = pathItems[i + 1];
      const currX = toPx(curr.x);
      const nextX = toPx(next.x);
      // const distY = next.y - curr.y;
      
      // Tech/Circuit style straight lines
      d += `L ${currX} ${curr.y + 20} L ${nextX} ${next.y - 20} L ${nextX} ${next.y} `;
    }
    return d;
  }, [layout, containerWidth]);

  return (
    <div className="min-h-screen bg-[#141619] font-sans overflow-hidden flex flex-col items-center relative" onClick={() => setPreviewNodeId(null)}>
      
      {/* 1. LIVING MAP BACKGROUND */}
      <BlockchainGrid />

      {/* --- PROFESSIONAL FULL WIDTH HUD --- */}
      <div className="fixed top-0 inset-x-0 z-50 bg-[#181A20]/95 backdrop-blur-md border-b border-[#2B3139] shadow-2xl pt-safe-top">
         <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-4">
            
            {/* Back Button */}
            <button 
               onClick={onBack}
               className="w-10 h-10 rounded-xl bg-[#2B3139] flex items-center justify-center text-[#EAECEF] hover:bg-[#363c45] active:scale-95 transition-all border border-[#2B3139] shrink-0"
            >
               <ChevronLeft size={20} strokeWidth={3} />
            </button>

            {/* Stats Grid - Using screen width */}
            <div className="flex-1 grid grid-cols-4 gap-2">
               
               {/* LEVEL */}
               <div className="bg-[#2B3139] rounded-lg p-1.5 flex flex-col items-center justify-center border border-[#2B3139] shadow-inner relative overflow-hidden group">
                  <span className="text-[8px] text-[#848E9C] font-black uppercase tracking-wider relative z-10">NIVEL</span>
                  <div className="flex items-center gap-1 text-[#EAECEF] font-black text-xs relative z-10">
                     <Shield size={10} className="text-[#F0B90B] fill-[#F0B90B]/20" /> {user.level}
                  </div>
               </div>

               {/* STREAK */}
               <div className="bg-[#2B3139] rounded-lg p-1.5 flex flex-col items-center justify-center border border-[#2B3139] shadow-inner">
                  <span className="text-[8px] text-[#848E9C] font-black uppercase tracking-wider">RACHA</span>
                  <div className="flex items-center gap-1 text-[#EAECEF] font-black text-xs">
                     <Flame size={10} className="text-[#F6465D] fill-[#F6465D]/20" /> {user.streak}
                  </div>
               </div>

               {/* XP (LIFETIME) */}
               <div className="bg-[#2B3139] rounded-lg p-1.5 flex flex-col items-center justify-center border border-[#2B3139] shadow-inner">
                  <span className="text-[8px] text-[#848E9C] font-black uppercase tracking-wider">XP TOTAL</span>
                  <div className="flex items-center gap-1 text-[#EAECEF] font-black text-xs">
                     <Gem size={10} className="text-[#0ECB81] fill-[#0ECB81]/20" /> {user.lifetimeXP}
                  </div>
               </div>

               {/* GAS / ENERGY (Action Button) */}
               <button 
                  onClick={(e) => { e.stopPropagation(); onOpenGas(); }}
                  className="bg-gradient-to-b from-[#F0B90B] to-[#D9A505] rounded-lg p-1.5 flex flex-col items-center justify-center border-b-2 border-[#b88c00] active:border-b-0 active:translate-y-[1px] transition-all shadow-lg relative overflow-hidden group"
               >
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1s_infinite]" />
                  
                  <span className="text-[8px] text-[#181A20] font-black uppercase tracking-wider opacity-80">ENERGÍA</span>
                  <div className="flex items-center gap-1 text-[#181A20] font-black text-xs">
                     <Fuel size={10} fill="currentColor" /> {user.gas}
                  </div>
               </button>

            </div>
         </div>
      </div>

      {/* --- MAP CONTENT --- */}
      <div className="relative w-full max-w-xl mx-auto z-10" ref={containerRef} style={{ height: layout.totalHeight + 100 }}>
         
         {/* 2. FLOWING PATH ANIMATION */}
         <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
            {/* Outer Dark Stroke (Border) */}
            <path d={pathD} stroke="#0B0C0E" strokeWidth="14" fill="none" strokeLinecap="square" />
            {/* Inner Dark Background */}
            <path d={pathD} stroke="#2B3139" strokeWidth="10" fill="none" strokeLinecap="square" />
            {/* Core Flowing Line */}
            <path 
                d={pathD} 
                stroke="#F0B90B" 
                strokeWidth="4" 
                fill="none" 
                strokeLinecap="round" 
                strokeDasharray="20 15"
                className="animate-dash drop-shadow-[0_0_8px_rgba(240,185,11,0.6)]" 
            />
         </svg>

         {layout.items.map((item, index) => {
            
            // --- MODULE HEADER (BLOCKCHAIN CUBE) ---
            if (item.type === 'header') {
               const module = item.data as Module;
               return (
                  <div key={index} className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 w-full px-12"
                       style={{ left: `${item.x}%`, top: `${item.y}px` }}>
                     
                     {/* 3D Block Design */}
                     <div className="bg-[#1E2329] border-2 border-[#2B3139] shadow-[6px_6px_0px_#0B0C0E] rounded-lg p-3 relative flex items-center gap-4">
                        {/* Cube Icon */}
                        <div className="w-10 h-10 bg-[#2B3139] flex items-center justify-center rounded border border-[#848E9C]/20 shrink-0">
                           <Box size={20} className="text-[#F0B90B]" />
                        </div>
                        
                        <div className="flex flex-col flex-1 min-w-0">
                           <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[9px] font-black text-[#848E9C] bg-[#141619] px-1.5 py-0.5 rounded uppercase tracking-wider">
                                 BLOCK #{module.id}
                              </span>
                              <div className="h-px bg-[#2B3139] flex-1" />
                           </div>
                           <span className="text-[#EAECEF] text-sm font-bold truncate leading-tight">
                              {module.title.split(':')[1] || module.title}
                           </span>
                        </div>
                     </div>

                     {/* Connector to next node */}
                     <div className="absolute left-1/2 top-full h-8 w-1 bg-[#F0B90B] -translate-x-1/2 w-[4px]" />
                  </div>
               );
            }

            // --- GAME NODE (TRANSACTION) ---
            if (item.type === 'node') {
               const node = item.data as Node;
               const isLocked = node.status === 'locked';
               const isActive = node.status === 'active';
               const isCompleted = node.status === 'completed';
               const showPreview = previewNodeId === node.id;

               return (
                  <div key={index} 
                       className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                       style={{ left: `${item.x}%`, top: `${item.y}px` }}
                       onClick={(e) => e.stopPropagation()} 
                  >
                     
                     {/* 3. FLOATING AVATAR ON ACTIVE NODE */}
                     <AnimatePresence>
                         {isActive && (
                            <MotionDiv
                                layoutId="user-avatar"
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute -top-16 z-50 pointer-events-none"
                            >
                                <div className="w-14 h-14 rounded-full bg-[#181A20] border-4 border-[#F0B90B] shadow-[0_0_30px_rgba(240,185,11,0.6)] flex items-center justify-center relative animate-float">
                                    <span className="text-2xl">🧑‍🚀</span>
                                    {/* Tooltip */}
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#F0B90B] text-[#181A20] text-[9px] font-black px-2 py-0.5 rounded shadow-lg whitespace-nowrap">
                                        ESTÁS AQUÍ
                                    </div>
                                    {/* Triangle */}
                                    <div className="absolute -bottom-2 w-4 h-4 bg-[#F0B90B] rotate-45 z-[-1]" />
                                </div>
                            </MotionDiv>
                         )}
                     </AnimatePresence>

                     {/* --- FLOATING MISSION CARD (SMALLER & COMPACT) --- */}
                     <AnimatePresence>
                     {showPreview && (
                        <MotionDiv 
                           initial={{ scale: 0.8, opacity: 0, y: 10 }}
                           animate={{ scale: 1, opacity: 1, y: 0 }}
                           exit={{ scale: 0.8, opacity: 0, y: 10 }}
                           className="absolute bottom-[calc(100%+16px)] w-40 z-50 pointer-events-auto"
                        >
                           <div className="bg-[#0ECB81] rounded-2xl p-3 shadow-[0_10px_40px_rgba(0,0,0,0.5)] border-b-4 border-[#0aa365] relative text-center">
                              {/* Tail */}
                              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#0ECB81] rotate-45 border-r-4 border-b-4 border-[#0aa365]" />
                              
                              <div className="flex items-center justify-center gap-1 mb-1">
                                 <Hash size={10} className="text-[#181A20]" />
                                 <span className="text-[#181A20] font-black text-[9px] uppercase tracking-widest">TX ID: {node.id}</span>
                              </div>

                              <h3 className="text-[#181A20] font-black text-xs uppercase leading-tight mb-2 line-clamp-2">{node.title}</h3>
                              
                              <button 
                                 onClick={() => handleStartMission(node)}
                                 className="w-full bg-[#181A20] text-white text-[10px] font-black py-2 rounded-lg uppercase tracking-wider shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-1"
                              >
                                 <Play size={10} fill="currentColor" /> START
                              </button>
                           </div>
                        </MotionDiv>
                     )}
                     </AnimatePresence>

                     {/* --- NODE LABEL (Always Visible, Dimmed if Locked) --- */}
                     <div className={`
                        absolute -top-6 w-32 text-center transition-opacity duration-300
                        ${isLocked ? 'opacity-40 grayscale' : 'opacity-100'}
                     `}>
                        <span className={`text-[9px] font-bold uppercase tracking-tight px-2 py-0.5 rounded bg-[#181A20]/80 backdrop-blur-sm border border-[#2B3139] ${isLocked ? 'text-[#848E9C]' : 'text-[#EAECEF]'}`}>
                           {node.title}
                        </span>
                     </div>

                     {/* --- NODE BUTTON --- */}
                     <MotionButton
                        whileTap={!isLocked ? { scale: 0.9 } : { x: [0, -5, 5, 0] }}
                        onClick={() => handleNodeInteraction(node)}
                        className={`
                           w-16 h-16 rounded-full flex items-center justify-center relative transition-all duration-300 z-10
                           ${isActive 
                              ? 'bg-[#F0B90B] border-4 border-[#F0B90B] shadow-[0_0_20px_rgba(240,185,11,0.6)]' 
                              : isCompleted
                                 ? 'bg-[#181A20] border-2 border-[#0ECB81]'
                                 : 'bg-[#1E2329] border-2 border-[#2B3139]'}
                        `}
                     >
                        {/* Icon */}
                        <div className={`
                           ${isActive ? 'text-[#181A20]' : isCompleted ? 'text-[#0ECB81]' : 'text-[#5E6673]'}
                        `}>
                           {isLocked ? (
                              <Lock size={20} />
                           ) : isCompleted ? (
                              <Check size={24} strokeWidth={4} />
                           ) : (
                              <Play size={24} fill="currentColor" className="ml-1" />
                           )}
                        </div>
                        
                        {/* Active Ripple */}
                        {isActive && (
                           <div className="absolute inset-0 rounded-full border-2 border-[#F0B90B] opacity-50 animate-ping" />
                        )}
                     </MotionButton>
                  </div>
               );
            }

            // --- END MARKER (BOUNTY OR LOCK) ---
            if (item.type === 'end') {
               // If in a Campaign Context, show Bounty Chest instead of generic Lock
               if (campaignContext) {
                 return (
                    <motion.div 
                        key={index} 
                        initial={{ scale: 0.8 }}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        onClick={() => setShowBountyModal(true)}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center mt-10 cursor-pointer"
                        style={{ left: `${item.x}%`, top: `${item.y}px` }}
                    >
                        <div className="relative">
                           {/* Glow */}
                           <div className="absolute inset-0 bg-[#F0B90B] blur-[30px] opacity-40 animate-pulse" />
                           
                           {/* Chest Icon */}
                           <div className="w-20 h-20 bg-gradient-to-b from-[#F0B90B] to-[#b88c00] rounded-2xl border-4 border-[#FFFF] shadow-[0_10px_30px_rgba(240,185,11,0.5)] flex items-center justify-center relative z-10 transform rotate-3 hover:rotate-0 transition-transform">
                              <span className="text-4xl">💰</span>
                              <div className="absolute -top-3 -right-3 bg-[#F6465D] text-white text-[10px] font-black px-2 py-0.5 rounded-full border border-white shadow-sm">
                                CLAIM
                              </div>
                           </div>
                        </div>
                        
                        <div className="mt-4 bg-[#F0B90B] text-[#181A20] font-black text-xs uppercase px-4 py-2 rounded-full shadow-lg border-2 border-[#181A20] animate-bounce">
                           BOUNTY
                        </div>
                    </motion.div>
                 );
               }

               // Default Saga End
               return (
                  <div key={index} className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center opacity-40 mt-10"
                       style={{ left: `${item.x}%`, top: `${item.y}px` }}>
                     <div className="bg-[#1E2329] border border-[#2B3139] rounded-lg p-2 mb-2 shadow-lg">
                        <Lock size={20} className="text-[#848E9C]" />
                     </div>
                     <span className="text-[9px] font-black text-[#848E9C] uppercase tracking-widest bg-[#141619] px-2">End of Chain</span>
                  </div>
               );
            }
            return null;
         })}
      </div>

      {/* BOUNTY MODAL */}
      {showBountyModal && (
          <BountyModal 
             campaign={campaignContext || null}
             onClose={() => setShowBountyModal(false)}
             showStartButton={!hasProgress}
             onStart={() => setShowBountyModal(false)}
          />
      )}

    </div>
  );
};

export default SagaMap;