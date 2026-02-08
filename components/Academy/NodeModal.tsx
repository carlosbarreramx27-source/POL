import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Node } from '../../types';
import { X, Play, Timer, Lock, Rocket, Check, Fuel, AlertTriangle, RefreshCw, ExternalLink, ThumbsUp, ArrowRight, Infinity, Film, Loader2 } from 'lucide-react';

// --- LAZY LOAD GAMES (Huge Performance Gain) ---
const PairMatch = lazy(() => import('../Games/PairMatch'));
const PhraseBuilder = lazy(() => import('../Games/PhraseBuilder'));
const MemoryGrid = lazy(() => import('../Games/MemoryGrid'));
const TrendSpotter = lazy(() => import('../Games/TrendSpotter'));
const TransactionSimulation = lazy(() => import('../Modals/TransactionSimulation'));

declare global {
  interface Window {
    confetti: any;
  }
}

interface NodeModalProps {
  node: Node | null;
  currentGas: number;
  onClose: () => void;
  onCompleteNode: (id: number) => void;
  onGasChange: (amount: number) => void;
  onOpenGasStation: () => void;
  isPro?: boolean;
}

const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

const LoadingGame = () => (
    <div className="flex flex-col items-center justify-center h-full text-[#848E9C] gap-2">
        <Loader2 className="animate-spin text-[#F0B90B]" size={32} />
        <span className="text-xs font-bold uppercase tracking-widest">Cargando Misión...</span>
    </div>
);

const NodeModal: React.FC<NodeModalProps> = ({ 
  node, 
  currentGas, 
  onClose, 
  onCompleteNode, 
  onGasChange, 
  onOpenGasStation,
  isPro = false
}) => {
  const [phase, setPhase] = useState<'video' | 'game' | 'action' | 'success' | 'ad' | 'mining' | 'failure'>('video');
  const [timer, setTimer] = useState(5);
  const [canStart, setCanStart] = useState(false);
  const [gameKey, setGameKey] = useState(0); 
  
  // Action State
  const [actionStep, setActionStep] = useState<'initial' | 'waiting' | 'ready'>('initial');
  const [verificationTimer, setVerificationTimer] = useState(0);

  // Ad State
  const [adTimer, setAdTimer] = useState(3);

  useEffect(() => {
    if (!node) return;
    
    // Direct routing based on type
    if (node.type === 'action') {
        setPhase('action');
    } else if (phase === 'video') {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setCanStart(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [node, phase]);

  // Handle Ad Timer
  useEffect(() => {
    if (phase === 'ad') {
       const interval = setInterval(() => {
          setAdTimer(prev => {
             if (prev <= 1) {
                clearInterval(interval);
                return 0;
             }
             return prev - 1;
          });
       }, 1000);
       return () => clearInterval(interval);
    }
  }, [phase]);

  const handleGameComplete = (success: boolean) => {
    if (success) {
      setPhase('success');
      // Just a small burst for immediate feedback, the big one comes after mining
      if (window.confetti) {
        window.confetti({ particleCount: 50, spread: 30, origin: { y: 0.8 } });
      }
    } else {
      setPhase('failure');
    }
  };

  const handleClaimReward = () => {
      // PRO: Skip Ad
      if (isPro) {
          setPhase('mining');
      } else {
          // FREE: Show Ad
          setAdTimer(3);
          setPhase('ad');
      }
  };

  const handleCloseAd = () => {
     setPhase('mining');
  };

  const handleMiningComplete = () => {
      if(node) onCompleteNode(node.id);
      onClose();
      // Reset
      setTimeout(() => {
          setPhase('video');
          setTimer(5);
          setCanStart(false);
          setActionStep('initial');
      }, 500);
  };

  const handleRetry = () => {
    // If Pro, infinite retries. If not, check gas.
    if (isPro || currentGas > 0) {
      setGameKey(prev => prev + 1); 
      setPhase(node?.type === 'action' ? 'action' : 'game');
    } else {
      onOpenGasStation();
    }
  };

  // --- Action Handlers ---
  const handleOpenLink = () => {
      if (!node?.gameData?.action) return;
      
      window.open(node.gameData.action.url, '_blank');
      
      // Start verification timer
      setActionStep('waiting');
      const delay = node.gameData.action.verificationDelay || 5;
      setVerificationTimer(delay);

      const interval = setInterval(() => {
          setVerificationTimer(prev => {
              if (prev <= 1) {
                  clearInterval(interval);
                  setActionStep('ready');
                  return 0;
              }
              return prev - 1;
          });
      }, 1000);
  };

  const handleVerifyAction = () => {
      // Simulate API verification call
      if (navigator.vibrate) navigator.vibrate(50);
      handleGameComplete(true);
  };


  if (!node) return null;

  return (
    <AnimatePresence>
      <MotionDiv 
        initial={{ opacity: 0, y: '100%' }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '100%' }}
        className="fixed inset-0 z-[60] bg-[#181A20] flex flex-col overflow-hidden"
      >
        {/* Header with Gas Display */}
        {phase !== 'success' && phase !== 'failure' && phase !== 'mining' && phase !== 'ad' && (
          <div className="flex justify-between items-center p-6 border-b border-[#2B3139] bg-[#181A20]">
            <h2 className="text-[#EAECEF] font-black uppercase tracking-tight text-lg flex items-center gap-2 truncate pr-4">
              {node.title}
            </h2>
            <div className="flex items-center gap-4 shrink-0">
              {/* Gas or Infinite for Pro */}
              <div className={`flex items-center gap-1 font-black ${isPro ? 'text-[#0ECB81]' : (currentGas < 3 ? 'text-[#F6465D] animate-pulse' : 'text-[#F0B90B]')}`}>
                {isPro ? <Infinity size={20} /> : <Fuel size={16} fill="currentColor" />}
                {!isPro && <span>{currentGas}</span>}
              </div>
              <button onClick={onClose} className="p-2 bg-[#2B3139] rounded-full text-[#EAECEF] hover:bg-[#F6465D] hover:text-white transition-colors">
                <X size={20} strokeWidth={3} />
              </button>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 p-6 relative flex flex-col" id="game-container">
          
          {phase === 'mining' && (
              <Suspense fallback={<LoadingGame />}>
                 <TransactionSimulation onComplete={handleMiningComplete} reward={50} />
              </Suspense>
          )}

          {/* --- ADVERTISEMENT SIMULATION (For Free Users) --- */}
          {phase === 'ad' && (
             <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm bg-white rounded-2xl overflow-hidden shadow-2xl relative">
                    <div className="bg-gray-100 p-2 flex justify-between items-center border-b">
                        <span className="text-[10px] text-gray-500 font-bold uppercase">Advertisement</span>
                        {adTimer > 0 ? (
                           <span className="text-gray-500 font-bold text-xs">Cerrar en {adTimer}s</span>
                        ) : (
                           <button onClick={handleCloseAd} className="bg-black text-white p-1 rounded-full">
                              <X size={14} />
                           </button>
                        )}
                    </div>
                    <div className="aspect-video bg-gray-200 flex items-center justify-center relative">
                        <Film size={48} className="text-gray-400" />
                        <div className="absolute bottom-4 left-4 bg-[#F0B90B] text-black text-[10px] font-bold px-2 py-0.5 rounded">
                           CRYPTO EXCHANGE X
                        </div>
                    </div>
                    <div className="p-4 text-center">
                        <h3 className="text-black font-bold text-lg mb-1">¡Tradea sin comisiones!</h3>
                        <p className="text-gray-600 text-xs mb-4">Regístrate hoy y obtén $10 USD de bono.</p>
                        <button className="w-full bg-[#0ECB81] text-white py-3 rounded-lg font-bold text-sm">
                           INSTALAR AHORA
                        </button>
                    </div>
                </div>
                <p className="text-white/50 text-xs mt-4">Los miembros PRO no ven anuncios.</p>
             </div>
          )}

          {phase === 'action' && node.gameData?.action && (
              <div className="flex flex-col items-center justify-center h-full max-w-sm mx-auto text-center">
                  <div className="w-24 h-24 bg-[#2B3139] rounded-3xl flex items-center justify-center mb-6 border-2 border-[#2B3139] shadow-xl">
                      {node.gameData.action.actionType === 'twitter' && <span className="text-4xl">🐦</span>}
                      {node.gameData.action.actionType === 'telegram' && <span className="text-4xl">✈️</span>}
                      {node.gameData.action.actionType === 'register' && <span className="text-4xl">📝</span>}
                      {node.gameData.action.actionType === 'youtube' && <span className="text-4xl">📺</span>}
                      {node.gameData.action.actionType === 'website' && <span className="text-4xl">🌐</span>}
                  </div>

                  <h3 className="text-2xl font-black text-[#EAECEF] uppercase mb-2">Misión Externa</h3>
                  <p className="text-[#848E9C] text-sm font-medium mb-10 leading-relaxed">
                      {node.gameData.instruction}
                  </p>

                  <div className="w-full space-y-4">
                      {actionStep === 'initial' && (
                          <MotionButton
                             whileTap={{ scale: 0.95 }}
                             onClick={handleOpenLink}
                             className="w-full bg-[#F0B90B] text-[#181A20] font-black text-lg py-4 rounded-2xl shadow-[0_0_20px_rgba(240,185,11,0.4)] flex items-center justify-center gap-2"
                          >
                             {node.gameData.action.label} <ExternalLink size={20} />
                          </MotionButton>
                      )}

                      {actionStep === 'waiting' && (
                          <div className="w-full bg-[#2B3139] text-[#848E9C] font-bold text-lg py-4 rounded-2xl flex items-center justify-center gap-2 cursor-wait">
                             <Timer size={20} className="animate-spin" /> Verificando en {verificationTimer}s...
                          </div>
                      )}

                      {actionStep === 'ready' && (
                          <MotionButton
                             initial={{ scale: 0.8, opacity: 0 }}
                             animate={{ scale: 1, opacity: 1 }}
                             onClick={handleVerifyAction}
                             className="w-full bg-[#0ECB81] text-[#181A20] font-black text-lg py-4 rounded-2xl shadow-[0_0_20px_rgba(14,203,129,0.4)] flex items-center justify-center gap-2"
                          >
                             <Check size={24} strokeWidth={3} /> COMPLETAR
                          </MotionButton>
                      )}
                      
                      {actionStep === 'initial' && (
                          <p className="text-[10px] text-[#848E9C]">
                              *Serás redirigido a una aplicación externa.
                          </p>
                      )}
                  </div>
              </div>
          )}

          {phase === 'video' && (
            <div className="flex flex-col items-center h-full justify-center">
              <div className="w-full aspect-video bg-[#000] rounded-3xl overflow-hidden shadow-[0_10px_0_0_rgba(0,0,0,0.3)] border-4 border-[#2B3139] relative group mb-8">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={node.videoUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ?controls=0"} 
                  title="Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  className="opacity-80 group-hover:opacity-100 transition-opacity"
                ></iframe>
              </div>

              <div className="w-full max-w-xs space-y-4">
                 <div className="flex justify-between items-center text-[#848E9C] text-sm font-bold uppercase">
                   <span>Analizando Bloque...</span>
                   <span className="flex items-center gap-2">
                     <Timer size={14} /> {timer > 0 ? `00:${timer.toString().padStart(2, '0')}` : 'READY'}
                   </span>
                 </div>
                 
                 <div className="h-4 bg-[#2B3139] rounded-full overflow-hidden border border-[#2B3139]">
                   <MotionDiv 
                     className="h-full bg-[#F0B90B]"
                     initial={{ width: "0%" }}
                     animate={{ width: `${((5 - timer) / 5) * 100}%` }}
                   />
                 </div>

                 <button
                   disabled={!canStart}
                   onClick={() => setPhase('game')}
                   className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 transition-all duration-200 border-b-4
                     ${canStart 
                       ? 'bg-[#F0B90B] text-[#181A20] border-[#b88c00] active:border-b-0 active:translate-y-1' 
                       : 'bg-[#2B3139] text-[#848E9C] border-black cursor-not-allowed opacity-50'}`}
                 >
                   {canStart ? (
                     <><Rocket size={24} /> COMENZAR MISIÓN</>
                   ) : (
                     <><Lock size={20} /> ESPERA...</>
                   )}
                 </button>
              </div>
            </div>
          )}

          {phase === 'game' && (
             <Suspense fallback={<LoadingGame />}>
                 <div className="h-full pt-4" key={gameKey}>
                   {node.type === 'game_pair' && node.gameData && <PairMatch data={node.gameData} onComplete={handleGameComplete} />}
                   
                   {node.type === 'game_phrase' && node.gameData && (
                     <PhraseBuilder 
                       data={node.gameData} 
                       onComplete={handleGameComplete} 
                       onGasChange={onGasChange}
                     />
                   )}
                   
                   {node.type === 'game_memory' && node.gameData && <MemoryGrid data={node.gameData} onComplete={handleGameComplete} />}
                   
                   {node.type === 'game_trend' && node.gameData && (
                     <TrendSpotter 
                       data={node.gameData} 
                       onComplete={handleGameComplete} 
                       onGasChange={onGasChange}
                     />
                   )}
                   
                   {node.type === 'video' && (
                     <div className="flex flex-col items-center justify-center h-full">
                       <p className="mb-4 text-[#EAECEF] font-bold">¡Video Completado!</p>
                       <button onClick={() => handleGameComplete(true)} className="bg-[#F0B90B] text-black px-6 py-3 rounded-xl font-bold border-b-4 border-[#b88c00]">Continuar</button>
                     </div>
                   )}
                 </div>
             </Suspense>
          )}

          {phase === 'success' && (
            <div className="flex flex-col items-center justify-center h-full animate-in fade-in zoom-in duration-300">
              <MotionDiv 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-32 h-32 bg-[#0ECB81] rounded-full flex items-center justify-center text-[#181A20] mb-6 shadow-[0_0_50px_rgba(14,203,129,0.5)] border-4 border-[#0aa365]"
              >
                <Check size={64} strokeWidth={4} />
              </MotionDiv>
              <h2 className="text-3xl font-black text-[#EAECEF] mb-2 uppercase italic tracking-tighter">¡BLOCK MINED!</h2>
              <p className="text-[#848E9C] font-bold mb-8">+50 XP Ganados</p>

              <MotionButton
                onClick={handleClaimReward}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="w-full max-w-xs bg-[#F0B90B] text-[#181A20] font-black text-lg py-4 rounded-2xl shadow-[0_0_30px_rgba(240,185,11,0.4)] active:scale-95 transition-transform border-b-4 border-[#b88c00] flex items-center justify-center gap-2 animate-pulse-glow"
              >
                  <Rocket size={24} /> RECLAMAR XP
              </MotionButton>
              
              {!isPro && (
                  <p className="mt-4 text-[10px] text-[#848E9C]">
                      *Verás un anuncio corto para reclamar.
                  </p>
              )}
            </div>
          )}

          {phase === 'failure' && (
            <MotionDiv 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="absolute inset-0 bg-[#F6465D] z-50 flex flex-col items-center justify-center p-6 text-center"
            >
               {/* Incorrect Animation */}
               <MotionDiv 
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="mb-8 relative"
               >
                  <div className="w-32 h-32 bg-[#181A20] rounded-full flex items-center justify-center border-4 border-[#181A20] shadow-2xl">
                     <AlertTriangle size={64} className="text-[#F6465D]" />
                  </div>
               </MotionDiv>

               <h2 className="text-[#181A20] text-4xl font-black uppercase tracking-tighter mb-2">¡Misión Fallida!</h2>
               <p className="text-[#181A20]/80 font-bold text-lg mb-12 max-w-xs leading-tight">
                 {!isPro && currentGas <= 0 
                   ? "Te has quedado sin energía para minar." 
                   : "Demasiados errores en la cadena."}
               </p>

               <div className="w-full max-w-xs space-y-4">
                  {(isPro || currentGas > 0) ? (
                    <MotionButton
                       initial={{ y: 20, opacity: 0 }}
                       animate={{ y: 0, opacity: 1 }}
                       transition={{ delay: 0.3 }}
                       onClick={handleRetry}
                       className="w-full bg-[#181A20] text-white font-black text-lg py-4 rounded-2xl shadow-xl active:scale-95 transition-transform border-b-4 border-black/50 flex items-center justify-center gap-2"
                    >
                       <RefreshCw size={24} /> REINTENTAR
                    </MotionButton>
                  ) : (
                    <MotionButton
                       initial={{ y: 20, opacity: 0 }}
                       animate={{ y: 0, opacity: 1 }}
                       transition={{ delay: 0.3 }}
                       onClick={onOpenGasStation}
                       className="w-full bg-[#F0B90B] text-[#181A20] font-black text-lg py-4 rounded-2xl shadow-xl active:scale-95 transition-transform border-b-4 border-[#b88c00] flex items-center justify-center gap-2"
                    >
                       <Fuel size={24} fill="currentColor" /> RECARGAR GAS
                    </MotionButton>
                  )}
                  
                  <button onClick={onClose} className="text-[#181A20]/60 font-bold text-sm py-2 hover:text-[#181A20]">
                    Salir al Mapa
                  </button>
               </div>
            </MotionDiv>
          )}
        </div>
      </MotionDiv>
    </AnimatePresence>
  );
};

export default NodeModal;