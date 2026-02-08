
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameData } from '../../types';
import { Bitcoin, Zap, Box, Disc, Gem, Shield, Coins, Wallet, Check } from 'lucide-react';

interface MemoryGridProps {
  data: GameData;
  onComplete: (success: boolean) => void;
}

const MotionDiv = motion.div as any;

const Icons: Record<string, React.ElementType> = {
  'BTC': Bitcoin,
  'ETH': Gem,
  'SOL': Zap,
  'DOGE': Coins,
  'MetaMask': Wallet,
  'Ledger': Shield,
  'Uniswap': Disc,
  'Aave': Box,
};

const MemoryGrid: React.FC<MemoryGridProps> = ({ data, onComplete }) => {
  const [cards, setCards] = useState<Array<{ id: string; icon: string; label: string; isFlipped: boolean; isMatched: boolean }>>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    if (data.memoryCards) {
      // Duplicate and shuffle
      const deck = [...data.memoryCards, ...data.memoryCards]
        .map((card, i) => ({ ...card, uniqueId: i, isFlipped: false, isMatched: false }))
        .sort(() => Math.random() - 0.5);
      
      // @ts-ignore
      setCards(deck);
    }
  }, [data]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length >= 2 || cards[index].isFlipped || cards[index].isMatched) return;

    if (navigator.vibrate) navigator.vibrate(10);

    // Flip card
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const idx1 = newFlipped[0];
      const idx2 = newFlipped[1];

      if (cards[idx1].id === cards[idx2].id) {
        // Match
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => 
            (i === idx1 || i === idx2) ? { ...c, isMatched: true } : c
          ));
          setFlippedIndices([]);
          setMatches(m => m + 1);
          if (navigator.vibrate) navigator.vibrate([20, 50]);
          
          if (matches + 1 === (data.memoryCards?.length || 0)) {
            setTimeout(() => onComplete(true), 500);
          }
        }, 500);
      } else {
        // No Match
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => 
            (i === idx1 || i === idx2) ? { ...c, isFlipped: false } : c
          ));
          setFlippedIndices([]);
          if (navigator.vibrate) navigator.vibrate(50);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col h-full max-w-sm mx-auto w-full">
      <div className="bg-[#2B3139] rounded-2xl p-4 mb-6 shadow-lg border border-[#2B3139]">
        <h3 className="text-[#848E9C] text-xs font-bold uppercase tracking-widest text-center mb-1">MEMORIA DE HASH</h3>
        <p className="text-[#EAECEF] text-center font-medium text-xs">Encuentra los pares idénticos</p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {cards.map((card, index) => {
          const Icon = Icons[card.icon] || Box;

          return (
            <div key={index} className="aspect-square perspective-1000" onClick={() => handleCardClick(index)}>
              <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-500"
                animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
              >
                {/* Front (Hidden) */}
                <div className="absolute inset-0 backface-hidden bg-[#1E2329] border-2 border-[#2B3139] rounded-xl flex items-center justify-center shadow-lg">
                   <div className="w-4 h-4 rounded-full bg-[#2B3139]" />
                </div>

                {/* Back (Revealed) */}
                <div className={`
                  absolute inset-0 backface-hidden rotate-y-180 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(240,185,11,0.2)] border-2
                  ${card.isMatched ? 'bg-[#0ECB81]/20 border-[#0ECB81]' : 'bg-[#F0B90B] border-[#b88c00]'}
                `}>
                   {card.isMatched ? (
                      <Check className="text-[#0ECB81]" size={24} strokeWidth={4} />
                   ) : (
                      <Icon className="text-[#181A20]" size={28} />
                   )}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className="mt-auto text-center">
         <p className="text-[#848E9C] text-xs font-mono uppercase">
           PARES ENCONTRADOS: {matches} / {data.memoryCards?.length || 0}
         </p>
      </div>
    </div>
  );
};

export default MemoryGrid;
