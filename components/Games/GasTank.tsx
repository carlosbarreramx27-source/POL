import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { GameData, GasItem } from '../../types';
import { Fuel, AlertTriangle } from 'lucide-react';

interface GasTankProps {
  data: GameData;
  onComplete: (success: boolean) => void;
}

const MotionDiv = motion.div as any;

const GasTank: React.FC<GasTankProps> = ({ data, onComplete }) => {
  const [fillingId, setFillingId] = useState<string | null>(null);
  const [fillLevels, setFillLevels] = useState<Record<string, number>>({});
  const requestRef = useRef<number>(0);
  const [failedId, setFailedId] = useState<string | null>(null);

  const handlePointerDown = (id: string) => {
    if (failedId) return;
    setFillingId(id);
    
    const animate = () => {
      setFillLevels(prev => {
        const current = prev[id] || 0;
        const next = current + 2; // Speed of fill
        
        if (next >= 100) {
          // Check win condition immediately
          handleFinish(id);
          return { ...prev, [id]: 100 };
        }
        return { ...prev, [id]: next };
      });
      requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);
  };

  const handlePointerUp = () => {
    setFillingId(null);
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    
    // Reset levels if not complete
    // Optional: Keep them filled or reset. Resetting adds difficulty.
    // For MVP "Juicy" feel, let's drain them fast.
    const drain = () => {
       setFillLevels(prev => {
         let changed = false;
         const next = { ...prev };
         Object.keys(next).forEach(key => {
            if (next[key] > 0 && next[key] < 100) {
                next[key] = Math.max(0, next[key] - 5);
                changed = true;
            }
         });
         if (changed) requestAnimationFrame(drain);
         return next;
       });
    };
    drain();
  };

  const handleFinish = (id: string) => {
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    
    const item = data.gasItems?.find(i => i.id === id);
    if (item?.isCorrect) {
       // Winner
       if (navigator.vibrate) navigator.vibrate([50, 50, 50, 50, 200]);
       onComplete(true);
    } else {
       // Explosion
       if (navigator.vibrate) navigator.vibrate(500);
       setFailedId(id);
       setTimeout(() => {
          setFailedId(null);
          setFillLevels(prev => ({ ...prev, [id]: 0 }));
       }, 1000);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-sm mx-auto w-full select-none">
      <div className="bg-[#2B3139] rounded-2xl p-4 mb-6 shadow-lg border border-[#2B3139]">
        <h3 className="text-[#848E9C] text-xs font-bold uppercase tracking-widest text-center mb-1">MISIÓN</h3>
        <p className="text-[#EAECEF] text-center font-medium">{data.instruction}</p>
      </div>

      <div className="flex gap-4 justify-center items-end flex-1 mb-8">
        {data.gasItems?.map((item) => {
          const level = fillLevels[item.id] || 0;
          const isFilling = fillingId === item.id;
          const isFailed = failedId === item.id;

          return (
             <div key={item.id} className="flex flex-col items-center gap-3 w-1/3">
                <div 
                  onPointerDown={() => handlePointerDown(item.id)}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`
                    w-full aspect-[1/2] rounded-2xl border-4 relative overflow-hidden bg-[#181A20] transition-transform duration-100
                    ${isFilling ? 'scale-95 border-[#F0B90B]' : 'border-[#2B3139]'}
                    ${isFailed ? 'border-[#F6465D] animate-shake' : ''}
                  `}
                >
                   {/* Liquid */}
                   <MotionDiv 
                     className={`absolute bottom-0 left-0 right-0 transition-colors ${isFailed ? 'bg-[#F6465D]' : 'bg-[#F0B90B]'}`}
                     style={{ height: `${level}%` }}
                   />
                   
                   {/* Icon Overlay */}
                   <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {isFailed ? <AlertTriangle className="text-white animate-bounce" size={32} /> : <Fuel className={`transition-colors ${level > 50 ? 'text-[#181A20]' : 'text-[#848E9C]'}`} size={32} />}
                   </div>
                </div>
                
                <span className={`text-xs font-bold text-center leading-tight ${isFilling ? 'text-[#F0B90B]' : 'text-[#848E9C]'}`}>
                  {item.label}
                </span>
             </div>
          );
        })}
      </div>

      <div className="text-center text-[#848E9C] text-xs font-mono animate-pulse">
        MANTÉN PRESIONADO PARA LLENAR
      </div>
    </div>
  );
};

export default GasTank;