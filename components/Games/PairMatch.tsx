import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameData, PairItem } from '../../types';
import { Zap, Link2 } from 'lucide-react';

interface PairMatchProps {
  data: GameData;
  onComplete: (success: boolean) => void;
}

const MotionButton = motion.button as any;

const PairMatch: React.FC<PairMatchProps> = ({ data, onComplete }) => {
  const [items, setItems] = useState<PairItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [shakeId, setShakeId] = useState<string | null>(null);

  useEffect(() => {
    if (data.pairs) {
      setItems([...data.pairs].sort(() => Math.random() - 0.5));
    }
  }, [data]);

  const handleTap = (item: PairItem) => {
    if (matchedIds.includes(item.id) || selectedIds.includes(item.id)) return;
    
    if (navigator.vibrate) navigator.vibrate(10);

    const newSelected = [...selectedIds, item.id];
    setSelectedIds(newSelected);

    if (newSelected.length === 2) {
      const firstItem = items.find(i => i.id === newSelected[0]);
      const secondItem = item;

      if (firstItem && secondItem && firstItem.pairId === secondItem.pairId) {
        // Match found
        if (navigator.vibrate) navigator.vibrate([20, 50, 20]);
        setTimeout(() => {
          const newMatched = [...matchedIds, firstItem.id, secondItem.id];
          setMatchedIds(newMatched);
          setSelectedIds([]);
          
          if (newMatched.length === items.length) {
            onComplete(true);
          }
        }, 300);
      } else {
        // No match
        if (navigator.vibrate) navigator.vibrate(300);
        setTimeout(() => {
          setShakeId(firstItem?.id || null);
          setTimeout(() => setShakeId(secondItem.id), 50);
          
          setTimeout(() => {
            setSelectedIds([]);
            setShakeId(null);
          }, 600);
        }, 300);
      }
    }
  };

  return (
    <div className="flex flex-col h-full max-w-sm mx-auto w-full">
      <div className="bg-[#2B3139] rounded-2xl p-4 mb-6 shadow-lg border border-[#2B3139]">
        <h3 className="text-[#848E9C] text-xs font-bold uppercase tracking-widest text-center mb-1">MISIÓN</h3>
        <p className="text-[#EAECEF] text-center font-medium">{data.instruction}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 auto-rows-fr">
        {items.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          const isMatched = matchedIds.includes(item.id);
          const isShaking = shakeId === item.id;

          return (
            <AnimatePresence key={item.id}>
              {!isMatched ? (
                <MotionButton
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    x: isShaking ? [0, -10, 10, -10, 10, 0] : 0,
                    backgroundColor: isSelected ? '#F0B90B' : '#2B3139',
                    borderColor: isSelected ? '#F0B90B' : isShaking ? '#F6465D' : '#2B3139',
                    color: isSelected ? '#181A20' : '#EAECEF'
                  }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleTap(item)}
                  className={`
                    p-3 rounded-xl border-b-4 flex flex-col items-center justify-center min-h-[90px] text-center relative transition-colors
                    ${isSelected ? 'shadow-[0_0_20px_rgba(240,185,11,0.4)]' : ''}
                    ${isShaking ? 'border-[#F6465D]' : ''}
                  `}
                >
                  {isSelected ? <Link2 className="mb-2" size={24} /> : <div className="mb-2 w-6 h-6 rounded-full bg-[#181A20]/30" />}
                  <span className="font-bold text-xs leading-tight">{item.text}</span>
                </MotionButton>
              ) : (
                 <div className="min-h-[90px] rounded-xl border-2 border-dashed border-[#0ECB81]/30 flex items-center justify-center opacity-50">
                    <Zap className="text-[#0ECB81]" size={20} />
                 </div>
              )}
            </AnimatePresence>
          );
        })}
      </div>
      
      {matchedIds.length > 0 && (
        <div className="mt-8 flex justify-center">
           <div className="flex items-center gap-2 text-[#0ECB81] font-bold bg-[#0ECB81]/10 px-4 py-2 rounded-full border border-[#0ECB81]/20">
              <Zap size={16} className="fill-current" />
              <span className="text-sm">{matchedIds.length / 2} / {items.length / 2} CONEXIONES</span>
           </div>
        </div>
      )}
    </div>
  );
};

export default PairMatch;