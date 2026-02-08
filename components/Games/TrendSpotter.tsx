import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameData, TrendScenario } from '../../types';
import { TrendingUp, TrendingDown, Newspaper, Fuel, Flame } from 'lucide-react';

interface TrendSpotterProps {
  data: GameData;
  onComplete: (success: boolean) => void;
  onGasChange?: (amount: number) => void;
}

const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

const TrendSpotter: React.FC<TrendSpotterProps> = ({ data, onComplete, onGasChange }) => {
  const [scenarios, setScenarios] = useState<TrendScenario[]>(data.scenarios || []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [chartData, setChartData] = useState<number[]>([50, 50, 50, 50]);
  const [combo, setCombo] = useState(0);
  const [gasFeedback, setGasFeedback] = useState<{ id: number; val: number } | null>(null);

  const current = scenarios[currentIndex];
  const total = scenarios.length;

  useEffect(() => {
    if (!current) {
        // Fallback if empty
        onComplete(true);
    }
  }, [current]);

  const handleDecision = (decision: 'bullish' | 'bearish') => {
    if (!current || result || !onGasChange) return;

    const isCorrect = decision === current.impact;
    
    // Cost
    onGasChange(-1);
    setGasFeedback({ id: Date.now(), val: -1 });

    // Animate Chart
    const endVal = decision === 'bullish' ? (isCorrect ? 100 : 0) : (isCorrect ? 0 : 100);
    setChartData([...chartData, endVal]);

    if (isCorrect) {
      setResult('correct');
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (navigator.vibrate) navigator.vibrate([20, 50]);

      // Combo Bonus
      if (newCombo % 3 === 0) {
        setTimeout(() => {
             onGasChange(5);
             setGasFeedback({ id: Date.now() + 1, val: 5 });
             if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
         }, 500);
      }

    } else {
      setResult('wrong');
      onGasChange(-2); // Penalty
      setGasFeedback({ id: Date.now() + 1, val: -2 });
      setCombo(0);
      if (navigator.vibrate) navigator.vibrate(300);
    }

    setTimeout(() => {
      setResult(null);
      setChartData([50, 50, 50, 50]);
      
      if (currentIndex < total - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        onComplete(true);
      }
    }, 2500);
  };

  if (!current) return <div className="text-white">Cargando mercado...</div>;

  return (
    <div className="flex flex-col h-full max-w-sm mx-auto w-full overflow-hidden relative">
      
      {/* Gas Feedback */}
      <AnimatePresence>
        {gasFeedback && (
            <MotionDiv 
               key={gasFeedback.id}
               initial={{ y: 0, opacity: 1, scale: 1 }}
               animate={{ y: -50, opacity: 0, scale: 1.5 }}
               onAnimationComplete={() => setGasFeedback(null)}
               className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-black text-4xl z-50 flex items-center gap-2 pointer-events-none
                 ${gasFeedback.val > 0 ? 'text-[#0ECB81]' : 'text-[#F6465D]'}
               `}
            >
                {gasFeedback.val > 0 ? '+' : ''}{gasFeedback.val} <Fuel fill="currentColor" />
            </MotionDiv>
        )}
      </AnimatePresence>

      {/* Chart Background */}
      <div className="absolute inset-x-0 top-20 bottom-40 -z-10 opacity-20 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path 
               d={`M 0 50 L 25 50 L 50 50 L 75 50 L 100 ${100 - chartData[chartData.length-1]}`} 
               fill="none" 
               stroke={result === 'correct' ? '#0ECB81' : result === 'wrong' ? '#F6465D' : '#F0B90B'} 
               strokeWidth="2" 
               vectorEffect="non-scaling-stroke"
             />
          </svg>
      </div>

      <div className="flex justify-between items-center mb-4">
         <div className="bg-[#2B3139] rounded-xl px-3 py-1 text-[#848E9C] text-xs font-bold uppercase tracking-widest border border-[#2B3139]">
             Mercado {currentIndex + 1} / {total}
         </div>
         {combo >= 2 && (
             <motion.div 
               initial={{ scale: 0 }} animate={{ scale: 1 }}
               className="flex items-center gap-1 text-[#F0B90B] font-black text-sm bg-[#F0B90B]/10 px-3 py-1 rounded-full border border-[#F0B90B]"
             >
                 <Flame size={14} fill="currentColor" /> {combo}x
             </motion.div>
         )}
      </div>

      {/* News Card */}
      <div className="flex-1 flex flex-col justify-center mb-8 relative">
        <AnimatePresence mode='wait'>
          <MotionDiv
             key={current.id}
             initial={{ x: 300, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             exit={{ x: -300, opacity: 0 }}
             className="bg-[#181A20] border-2 border-[#2B3139] p-6 rounded-3xl relative overflow-hidden shadow-2xl"
          >
             <div className="flex items-center gap-2 mb-4 text-[#F0B90B]">
                <Newspaper size={20} />
                <span className="text-xs font-bold uppercase tracking-widest">BREAKING NEWS</span>
             </div>
             <h2 className="text-xl font-bold text-white leading-snug mb-4">{current.headline}</h2>
             
             {/* Result Overlay */}
             {result && (
                <MotionDiv 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center backdrop-blur-md
                     ${result === 'correct' ? 'bg-[#0ECB81]/80' : 'bg-[#F6465D]/80'}
                  `}
                >
                   <span className="text-4xl mb-2">{result === 'correct' ? '✅' : '📉'}</span>
                   <h3 className="text-white font-black text-xl uppercase mb-2">
                     {result === 'correct' ? 'PROFIT!' : 'REKT!'}
                   </h3>
                   <p className="text-white text-sm font-medium leading-tight">
                     {current.explanation}
                   </p>
                </MotionDiv>
             )}
          </MotionDiv>
        </AnimatePresence>
      </div>

      {/* Trading Buttons */}
      <div className="grid grid-cols-2 gap-4">
         <MotionButton
            whileTap={{ scale: 0.95 }}
            onClick={() => handleDecision('bearish')}
            disabled={!!result}
            className="bg-[#F6465D] h-32 rounded-2xl flex flex-col items-center justify-center border-b-4 border-[#c0392b] active:border-b-0 active:translate-y-1 shadow-[0_0_20px_rgba(246,70,93,0.3)]"
         >
            <TrendingDown size={40} className="text-white mb-2" />
            <span className="text-white font-black text-lg">VENDER</span>
            <span className="text-white/70 text-xs font-bold uppercase">Bearish</span>
         </MotionButton>

         <MotionButton
            whileTap={{ scale: 0.95 }}
            onClick={() => handleDecision('bullish')}
            disabled={!!result}
            className="bg-[#0ECB81] h-32 rounded-2xl flex flex-col items-center justify-center border-b-4 border-[#0aa365] active:border-b-0 active:translate-y-1 shadow-[0_0_20px_rgba(14,203,129,0.3)]"
         >
            <TrendingUp size={40} className="text-white mb-2" />
            <span className="text-white font-black text-lg">COMPRAR</span>
            <span className="text-white/70 text-xs font-bold uppercase">Bullish</span>
         </MotionButton>
      </div>
      
      <div className="text-center mt-2">
         <span className="text-[#848E9C] text-[10px] font-bold">COSTO POR OPERACIÓN: -1 GAS</span>
      </div>
    </div>
  );
};

export default TrendSpotter;