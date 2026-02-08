import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameData, CatcherItem } from '../../types';
import { Wallet, ShieldAlert, Coins, Skull, Bomb } from 'lucide-react';

interface TokenCatcherProps {
  data: GameData;
  onComplete: (success: boolean) => void;
}

const TokenCatcher: React.FC<TokenCatcherProps> = ({ data, onComplete }) => {
  const [playerPosition, setPlayerPosition] = useState(50); // % from left
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [fallingItems, setFallingItems] = useState<{ id: number; x: number; y: number; type: 'good' | 'bad'; label: string }[]>([]);
  const [gameActive, setGameActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const lastSpawnTime = useRef<number>(0);

  const WIN_SCORE = 5;

  // Start Game
  useEffect(() => {
    const timer = setTimeout(() => setGameActive(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Controls
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current || !gameActive) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPlayerPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || !gameActive) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPlayerPosition(percentage);
  };

  // Game Loop
  useEffect(() => {
    if (!gameActive) return;

    const loop = (time: number) => {
      // Spawn items
      if (time - lastSpawnTime.current > 1200) { // Spawn rate
        const pool = data.catcherItems || [];
        const randomItem = pool[Math.floor(Math.random() * pool.length)];
        
        setFallingItems(prev => [
          ...prev,
          {
            id: time,
            x: Math.random() * 80 + 10, // 10% to 90%
            y: -10,
            type: randomItem.type,
            label: randomItem.label
          }
        ]);
        lastSpawnTime.current = time;
      }

      // Move Items & Collision
      setFallingItems(prev => {
        const nextItems: typeof fallingItems = [];
        let hit = false;
        let gained = false;

        prev.forEach(item => {
          const newY = item.y + 1.5; // Speed

          // Collision Check
          if (newY > 80 && newY < 95 && Math.abs(item.x - playerPosition) < 15) {
            // Hit Player
            if (item.type === 'good') {
              gained = true;
            } else {
              hit = true;
            }
          } else if (newY < 100) {
             nextItems.push({ ...item, y: newY });
          }
        });

        if (gained) {
            setScore(s => s + 1);
            if (navigator.vibrate) navigator.vibrate(50);
        }
        if (hit) {
            setLives(l => l - 1);
            if (navigator.vibrate) navigator.vibrate(200);
        }
        
        return nextItems;
      });

      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameActive, playerPosition, data]);

  // Win/Loss Condition Checks
  useEffect(() => {
    if (lives <= 0) {
        setGameActive(false);
        onComplete(false);
    }
    if (score >= WIN_SCORE) {
        setGameActive(false);
        onComplete(true);
    }
  }, [lives, score]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-[#181A20] rounded-xl overflow-hidden border-2 border-[#2B3139] touch-none select-none cursor-crosshair"
      onTouchMove={handleTouchMove}
      onMouseMove={handleMouseMove}
    >
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(43,49,57,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(43,49,57,0.2)_1px,transparent_1px)] bg-[size:20px_20px]" />

      {/* HUD */}
      <div className="absolute top-4 left-4 right-4 flex justify-between z-10 pointer-events-none">
         <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
               <ShieldAlert key={i} size={20} className={i < lives ? "text-[#F0B90B]" : "text-[#2B3139]"} />
            ))}
         </div>
         <div className="bg-[#2B3139] px-3 py-1 rounded-lg border border-[#F0B90B] text-[#F0B90B] font-black font-mono">
            SCORE: {score}/{WIN_SCORE}
         </div>
      </div>

      {!gameActive && score === 0 && lives === 3 && (
         <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20">
             <div className="bg-[#181A20] p-4 rounded-xl border border-[#F0B90B] text-center animate-pulse">
                <p className="text-[#EAECEF] font-bold">¡PREPÁRATE!</p>
                <p className="text-xs text-[#848E9C]">Arrastra para moverte</p>
             </div>
         </div>
      )}

      {/* Falling Items */}
      {fallingItems.map(item => (
         <div 
           key={item.id}
           className="absolute transform -translate-x-1/2 flex flex-col items-center"
           style={{ top: `${item.y}%`, left: `${item.x}%` }}
         >
            {item.type === 'good' ? (
                <div className="w-10 h-10 bg-[#F0B90B] rounded-full flex items-center justify-center shadow-[0_0_15px_#F0B90B] border-2 border-white">
                   <Coins size={20} className="text-[#181A20]" />
                </div>
            ) : (
                <div className="w-10 h-10 bg-[#F6465D] rounded-lg rotate-45 flex items-center justify-center shadow-[0_0_15px_#F6465D] border-2 border-[#800000]">
                   <Bomb size={20} className="text-white -rotate-45" />
                </div>
            )}
            <span className="text-[10px] font-black text-white mt-1 bg-black/50 px-1 rounded">{item.label}</span>
         </div>
      ))}

      {/* Player (Wallet) */}
      <div 
         className="absolute bottom-4 transform -translate-x-1/2 w-16 h-16 transition-all duration-75 ease-out"
         style={{ left: `${playerPosition}%` }}
      >
         {/* Shield Effect */}
         <div className="absolute inset-0 bg-[#0ECB81]/20 rounded-full animate-ping" />
         
         <div className="w-full h-full bg-[#181A20] border-4 border-[#0ECB81] rounded-2xl flex items-center justify-center relative z-10 shadow-[0_0_30px_#0ECB81]">
            <Wallet size={32} className="text-[#0ECB81]" />
            <div className="absolute -top-2 w-full h-2 bg-[#0ECB81]/50 blur-sm" />
         </div>
      </div>

    </div>
  );
};

export default TokenCatcher;