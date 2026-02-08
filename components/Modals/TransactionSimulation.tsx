import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileSignature, Network, Pickaxe, Check, Hash } from 'lucide-react';

interface TransactionSimulationProps {
  onComplete: () => void;
  reward: number;
}

const TransactionSimulation: React.FC<TransactionSimulationProps> = ({ onComplete, reward }) => {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  // 0: Signing
  // 1: Propagating (Mempool)
  // 2: Mining (Proof of Work)
  // 3: Confirmed

  useEffect(() => {
    const timers = [
        setTimeout(() => setStep(1), 2000), // Sign -> Propagate
        setTimeout(() => setStep(2), 4500), // Propagate -> Mine
        setTimeout(() => {
            setStep(3);
            if (window.confetti) window.confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
        }, 7500), // Mine -> Success
        setTimeout(onComplete, 10500) // Close
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const steps = [
      {
          icon: FileSignature,
          title: "Firmando Transacción",
          desc: "Tu Llave Privada está autorizando matemáticamente este reclamo. Sin ella, nadie puede mover tus fondos.",
          color: "#3B82F6"
      },
      {
          icon: Network,
          title: "Enviando a Mempool",
          desc: "La TX se propaga a miles de nodos. Están verificando que no sea un 'doble gasto' antes de aceptarla.",
          color: "#8B5CF6"
      },
      {
          icon: Pickaxe,
          title: "Minando Bloque",
          desc: "Un minero está resolviendo el puzzle criptográfico (Proof of Work) para sellar tu transacción en la historia.",
          color: "#F0B90B"
      }
  ];

  return (
    <div className="absolute inset-0 bg-[#181A20] z-50 flex flex-col items-center justify-center p-6 text-center">
       
       <AnimatePresence mode='wait'>
         {step < 3 ? (
             <motion.div
                key={step}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center max-w-sm"
             >
                {/* Icon Circle with Ripple */}
                <div className="relative mb-8">
                    <motion.div 
                        className="absolute inset-0 rounded-full opacity-30" 
                        style={{ backgroundColor: steps[step].color }}
                        animate={{ scale: [1, 2], opacity: [0.3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <div className="w-24 h-24 rounded-full bg-[#2B3139] border-4 flex items-center justify-center relative z-10 shadow-[0_0_30px_rgba(0,0,0,0.5)]" style={{ borderColor: steps[step].color }}>
                        {React.createElement(steps[step].icon, { 
                            size: 40, 
                            className: "text-white" 
                        })}
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1 bg-[#2B3139] rounded-full mb-8 overflow-hidden">
                    <motion.div 
                       className="h-full bg-[#F0B90B]"
                       initial={{ width: "0%" }}
                       animate={{ width: "100%" }}
                       transition={{ duration: step === 0 ? 2 : step === 1 ? 2.5 : 3, ease: "linear" }}
                    />
                </div>

                <h2 className="text-2xl font-black text-[#EAECEF] uppercase tracking-wide mb-3">
                    {steps[step].title}
                </h2>
                
                <div className="bg-[#2B3139] p-4 rounded-xl border border-[#2B3139] shadow-lg">
                    <div className="flex items-center justify-center gap-2 mb-2 text-[#848E9C] text-xs font-bold uppercase tracking-widest">
                        <Hash size={12} /> Educativo
                    </div>
                    <p className="text-[#EAECEF] text-sm leading-relaxed">
                        {steps[step].desc}
                    </p>
                </div>

             </motion.div>
         ) : (
             <motion.div
                key="success"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center"
             >
                <div className="w-32 h-32 bg-[#0ECB81] rounded-full flex items-center justify-center text-[#181A20] mb-6 shadow-[0_0_50px_rgba(14,203,129,0.5)] border-4 border-[#0aa365]">
                    <Check size={64} strokeWidth={4} />
                </div>
                <h2 className="text-3xl font-black text-[#EAECEF] mb-1 uppercase tracking-tighter">¡Transacción Confirmada!</h2>
                <div className="font-mono text-[#848E9C] text-xs mb-8 bg-[#2B3139] px-3 py-1 rounded">
                    TXID: 0x{Math.random().toString(16).slice(2, 12)}...{Math.random().toString(16).slice(2, 6)}
                </div>
                <p className="text-[#F0B90B] font-black text-xl">+{reward} XP Añadidos</p>
             </motion.div>
         )}
       </AnimatePresence>
       
       {/* Global Steps Indicator */}
       <div className="absolute bottom-12 flex gap-2">
          {[0, 1, 2].map((i) => (
             <div 
               key={i} 
               className={`w-3 h-3 rounded-full transition-all duration-500 ${step >= i ? (step === i ? 'bg-[#F0B90B] scale-125' : 'bg-[#0ECB81]') : 'bg-[#2B3139]'}`} 
             />
          ))}
       </div>

    </div>
  );
};

export default TransactionSimulation;