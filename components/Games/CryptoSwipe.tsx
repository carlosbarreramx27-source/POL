import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { GameData, CardItem } from '../../types';
import { Check, X, ShieldCheck, Building2, ThumbsUp, ThumbsDown } from 'lucide-react';

interface CryptoSwipeProps {
  data: GameData;
  onComplete: (success: boolean) => void;
}

const MotionDiv = motion.div as any;

const CryptoSwipe: React.FC<CryptoSwipeProps> = ({ data, onComplete }) => {
  const [cards, setCards] = useState<CardItem[]>(data.cards || []);
  const [score, setScore] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const bg = useTransform(x, [-150, 0, 150], ["#F6465D", "#2B3139", "#0ECB81"]);
  const borderColor = useTransform(x, [-150, 0, 150], ["#F6465D", "#2B3139", "#0ECB81"]);
  
  const opacityRight = useTransform(x, [50, 150], [0, 1]);
  const opacityLeft = useTransform(x, [-50, -150], [0, 1]);

  const handleSwipe = (dir: 'left' | 'right') => {
    if (cards.length === 0) return;

    const currentCard = cards[0];
    const isDecentralized = currentCard.isDecentralized;
    
    // Right = Decentralized (True), Left = Centralized (False)
    const isCorrect = (dir === 'right' && isDecentralized) || (dir === 'left' && !isDecentralized);

    if (isCorrect) {
       setScore(s => s + 1);
       if (navigator.vibrate) navigator.vibrate([10, 30, 10]);
    } else {
       if (navigator.vibrate) navigator.vibrate(200);
    }

    setDirection(dir);

    setTimeout(() => {
      setCards(prev => prev.slice(1));
      setDirection(null);
      x.set(0);
      
      // Check if finished
      if (cards.length === 1) {
        onComplete(score + (isCorrect ? 1 : 0) >= Math.ceil((data.cards?.length || 0) * 0.7)); // Pass if 70% correct
      }
    }, 200);
  };

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 100) {
      handleSwipe('right');
    } else if (info.offset.x < -100) {
      handleSwipe('left');
    }
  };

  const currentCard = cards[0];

  if (!currentCard) return <div className="text-center mt-20 text-[#0ECB81] font-bold text-2xl animate-pulse">Completado!</div>;

  return (
    <div className="flex flex-col h-full items-center relative max-w-sm mx-auto w-full">
      <div className="bg-[#2B3139] rounded-2xl p-4 mb-8 shadow-lg w-full border-2 border-[#2B3139]">
        <h3 className="text-[#848E9C] text-xs font-bold uppercase tracking-widest text-center mb-1">MISIÓN</h3>
        <p className="text-[#EAECEF] text-center font-medium">¿Es Descentralizado?</p>
      </div>
      
      <div className="relative w-full aspect-[3/4] max-h-[400px]">
        {/* Background Placeholders */}
        <div className="absolute top-4 w-full h-full bg-[#2B3139]/30 rounded-3xl scale-90" />
        <div className="absolute top-2 w-full h-full bg-[#2B3139]/60 rounded-3xl scale-95" />

        {/* Active Card */}
        <MotionDiv
          style={{ x, rotate, backgroundColor: bg, borderColor }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          className="absolute w-full h-full rounded-3xl border-4 flex flex-col items-center justify-center p-8 shadow-2xl cursor-grab active:cursor-grabbing bg-[#2B3139]"
        >
           {/* Visual Feedback Overlay Icons */}
           <MotionDiv style={{ opacity: opacityRight }} className="absolute inset-0 flex items-center justify-center bg-[#0ECB81]/80 rounded-2xl z-20 pointer-events-none">
             <div className="bg-white rounded-full p-4">
               <ThumbsUp size={64} className="text-[#0ECB81]" fill="currentColor" />
             </div>
           </MotionDiv>
           <MotionDiv style={{ opacity: opacityLeft }} className="absolute inset-0 flex items-center justify-center bg-[#F6465D]/80 rounded-2xl z-20 pointer-events-none">
             <div className="bg-white rounded-full p-4">
               <ThumbsDown size={64} className="text-[#F6465D]" fill="currentColor" />
             </div>
           </MotionDiv>

           <div className="w-24 h-24 bg-[#181A20]/20 rounded-full flex items-center justify-center mb-6">
              {currentCard.isDecentralized ? <ShieldCheck size={48} className="text-[#EAECEF]" /> : <Building2 size={48} className="text-[#EAECEF]" />}
           </div>
           
           <h2 className="text-3xl font-bold text-center text-white mb-4 leading-tight">{currentCard.text}</h2>
           
           <div className="bg-[#181A20]/20 px-4 py-2 rounded-full">
             <p className="text-white/70 text-center text-xs font-bold uppercase tracking-wider">Desliza para decidir</p>
           </div>

        </MotionDiv>
      </div>

      {/* Controls */}
      <div className="flex justify-between w-full mt-8 px-8">
        <button 
          onClick={() => handleSwipe('left')}
          className="w-16 h-16 rounded-full bg-[#2B3139] border-2 border-[#F6465D] text-[#F6465D] flex items-center justify-center shadow-lg active:scale-90 transition-transform"
        >
          <X size={32} strokeWidth={4} />
        </button>
        <button 
          onClick={() => handleSwipe('right')}
          className="w-16 h-16 rounded-full bg-[#2B3139] border-2 border-[#0ECB81] text-[#0ECB81] flex items-center justify-center shadow-lg active:scale-90 transition-transform"
        >
          <Check size={32} strokeWidth={4} />
        </button>
      </div>
      
      <div className="flex justify-between w-full px-10 mt-2 text-[10px] font-black text-[#848E9C] tracking-widest">
        <span>CENTRALIZADO</span>
        <span>DESCENTRALIZADO</span>
      </div>
    </div>
  );
};

export default CryptoSwipe;