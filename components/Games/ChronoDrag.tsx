import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameData, GameItem } from '../../types';
import { Check, Box, ArrowUp, RefreshCcw } from 'lucide-react';

interface BlockForgeProps {
  data: GameData;
  onComplete: (success: boolean) => void;
}

const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

const BlockForge: React.FC<BlockForgeProps> = ({ data, onComplete }) => {
  const [tower, setTower] = useState<GameItem[]>([]);
  const availableItems = data.items?.filter(item => !tower.find(s => s.id === item.id)) || [];

  const addToTower = (item: GameItem) => {
    if (navigator.vibrate) navigator.vibrate(20);
    setTower(prev => [item, ...prev]); // Add to top (visual stack)
  };

  const removeFromTower = (item: GameItem) => {
    if (navigator.vibrate) navigator.vibrate(20);
    setTower(prev => prev.filter(i => i.id !== item.id));
  };

  const checkTower = () => {
    // Current tower is reversed visually (newest on top), but for logic we check insertion order
    // If the logical order matches the correctOrder array.
    // However, in this UI: 
    // If correctOrder is ["a", "b", "c"]
    // User must click "a", then "b", then "c".
    // Visual Stack (Bottom to Top): A -> B -> C.
    // So tower array (which unshifts) would be [C, B, A].
    // Let's reverse tower to check against correctOrder.
    
    const submittedOrderIds = [...tower].reverse().map(i => i.id);
    const isCorrect = JSON.stringify(submittedOrderIds) === JSON.stringify(data.correctOrder);
    onComplete(isCorrect);
  };

  const isFull = tower.length === (data.items?.length || 0);

  return (
    <div className="flex flex-col h-full max-w-sm mx-auto w-full">
      <div className="bg-[#2B3139] rounded-2xl p-4 mb-4 shadow-lg border border-[#2B3139]">
        <h3 className="text-[#848E9C] text-xs font-bold uppercase tracking-widest text-center mb-1">BLOCK FORGE</h3>
        <p className="text-[#EAECEF] text-center font-medium text-sm">{data.instruction}</p>
      </div>

      {/* THE TOWER AREA */}
      <div className="flex-1 flex flex-col justify-end items-center mb-6 relative min-h-[200px] border-b-4 border-[#2B3139] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] rounded-t-2xl overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-t from-[#181A20] to-transparent pointer-events-none" />
         
         {/* Base */}
         <div className="w-32 h-4 bg-[#2B3139] rounded-t-lg mb-0 z-0" />
         
         <div className="flex flex-col-reverse items-center w-full pb-0 z-10 gap-1">
            <AnimatePresence>
                {tower.map((item, index) => (
                    <MotionDiv
                        key={item.id}
                        layoutId={item.id}
                        initial={{ y: -200, opacity: 0, scale: 0.5 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        onClick={() => removeFromTower(item)}
                        className="w-48 h-12 bg-[#F0B90B] border-b-4 border-[#b88c00] rounded-lg shadow-[0_0_15px_rgba(240,185,11,0.3)] flex items-center justify-between px-4 cursor-pointer relative group"
                    >
                        <span className="font-black text-[#181A20] text-sm uppercase truncate">{item.text}</span>
                        <div className="w-6 h-6 bg-[#181A20]/20 rounded flex items-center justify-center">
                            <Box size={14} className="text-[#181A20]" />
                        </div>
                        {/* Connector Visual */}
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-[#b88c00] rounded-b" />
                    </MotionDiv>
                ))}
            </AnimatePresence>
            
            {tower.length === 0 && (
                <div className="text-[#2B3139] font-bold text-sm animate-pulse flex flex-col items-center">
                    <ArrowUp size={24} />
                    <span>CONSTRUYE AQUÍ</span>
                </div>
            )}
         </div>
      </div>

      {/* OPTIONS POOL */}
      <div className="grid grid-cols-1 gap-2 mb-4">
        <AnimatePresence>
          {availableItems.map((item) => (
            <MotionButton
              key={item.id}
              layoutId={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => addToTower(item)}
              className="bg-[#2B3139] h-12 rounded-xl border border-[#2B3139] flex items-center px-4 font-bold text-sm text-[#EAECEF] hover:bg-[#363c45] active:scale-95 transition-all shadow-md"
            >
              <div className="w-6 h-6 rounded bg-[#181A20] flex items-center justify-center mr-3 text-[#848E9C] text-xs font-mono">
                 0x
              </div>
              {item.text}
            </MotionButton>
          ))}
        </AnimatePresence>
      </div>

      {/* CONFIRM BUTTON */}
      {isFull ? (
          <MotionButton
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={checkTower}
            className="w-full bg-[#0ECB81] text-[#181A20] font-black text-lg py-4 rounded-2xl shadow-[0_0_20px_rgba(14,203,129,0.4)] active:scale-95 transition-transform flex items-center justify-center gap-2 border-b-4 border-[#0aa365]"
          >
            <Check size={24} strokeWidth={3} /> VALIDAR BLOQUE
          </MotionButton>
        ) : (
          <button 
            onClick={() => setTower([])}
            className="w-full text-[#848E9C] text-xs font-bold uppercase py-4 flex items-center justify-center gap-2 opacity-50"
          >
            <RefreshCcw size={14} /> Reiniciar Torre
          </button>
      )}

    </div>
  );
};

export default BlockForge;