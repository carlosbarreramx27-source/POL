import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy, Coins, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import BlockchainGrid from '../Background/BlockchainGrid';

interface OnboardingScreenProps {
  onLogin: () => void;
}

const slides = [
  {
    id: 1,
    icon: <Gamepad2 size={64} className="text-[#F0B90B]" />,
    title: "Gamificación",
    desc: "Aprende jugando, no estudiando. Supera misiones y desbloquea conocimiento.",
    color: "#F0B90B"
  },
  {
    id: 2,
    icon: <Trophy size={64} className="text-[#0ECB81]" />,
    title: "Gana XP",
    desc: "Compite en torneos semanales, sube de nivel y demuestra tus habilidades.",
    color: "#0ECB81"
  },
  {
    id: 3,
    icon: <Coins size={64} className="text-[#3B82F6]" />,
    title: "Recompensas",
    desc: "Convierte tu conocimiento en activos reales. Tus logros tienen valor.",
    color: "#3B82F6"
  }
];

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onLogin }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Auto-rotate slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleAuth = () => {
    setIsLoading(true);
    // Simulate API Call / Profile Creation
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-[#181A20] flex flex-col justify-between overflow-hidden">
      {/* Background */}
      <BlockchainGrid />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#181A20]/50 to-[#181A20]" pointerEvents="none" />

      {/* --- CONTENT --- */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 pt-20">
        
        {/* Logo Area */}
        <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-12"
        >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F0B90B] rounded-2xl mb-4 shadow-[0_0_40px_rgba(240,185,11,0.4)] relative">
                <span className="text-3xl">🧠</span>
                <div className="absolute -top-2 -right-2 bg-[#EAECEF] text-[#181A20] text-[10px] font-black px-2 py-0.5 rounded-full border border-[#181A20]">BETA</div>
            </div>
            <h1 className="text-4xl font-black text-[#EAECEF] tracking-tighter uppercase italic leading-none">
                PROOF OF <br/> <span className="text-[#F0B90B]">LEARN</span>
            </h1>
        </motion.div>

        {/* Carousel */}
        <div className="w-full max-w-xs h-64 relative">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 flex flex-col items-center text-center"
                >
                    <div className="mb-6 relative">
                        <div 
                            className="absolute inset-0 blur-[40px] opacity-30 rounded-full" 
                            style={{ backgroundColor: slides[currentSlide].color }} 
                        />
                        <div className="relative z-10 drop-shadow-2xl filter">
                            {slides[currentSlide].icon}
                        </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-[#EAECEF] mb-3">
                        {slides[currentSlide].title}
                    </h2>
                    <p className="text-[#848E9C] text-sm leading-relaxed px-4">
                        {slides[currentSlide].desc}
                    </p>
                </motion.div>
            </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-4 mb-8">
            {slides.map((_, idx) => (
                <div 
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-6 bg-[#F0B90B]' : 'w-1.5 bg-[#2B3139]'}`}
                />
            ))}
        </div>

      </div>

      {/* --- ACTIONS --- */}
      <div className="relative z-20 p-6 pb-12 bg-[#181A20] rounded-t-3xl border-t border-[#2B3139] shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
         <div className="max-w-xs mx-auto space-y-4">
             
             {/* Google Button */}
             <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAuth}
                className="w-full bg-[#EAECEF] hover:bg-white text-[#181A20] font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-lg group relative overflow-hidden"
             >
                 {/* Fake G Icon */}
                 <div className="w-5 h-5 bg-gradient-to-tr from-blue-500 via-red-500 to-yellow-500 rounded-full p-[2px]">
                    <div className="w-full h-full bg-white rounded-full" />
                 </div>
                 <span>Continuar con Google</span>
             </motion.button>

             {/* Guest Button */}
             <button 
                onClick={handleAuth}
                className="w-full text-[#848E9C] text-xs font-bold uppercase tracking-widest py-3 hover:text-[#EAECEF] transition-colors"
             >
                 Entrar como Invitado
             </button>
             
             <div className="text-center text-[10px] text-[#2B3139] font-medium pt-2">
                 Al continuar aceptas los Términos y Condiciones
             </div>
         </div>
      </div>

      {/* --- LOADING OVERLAY --- */}
      <AnimatePresence>
        {isLoading && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 bg-[#181A20] flex flex-col items-center justify-center"
            >
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mb-4 text-[#F0B90B]"
                >
                    <Loader2 size={48} />
                </motion.div>
                <h3 className="text-[#EAECEF] font-black text-lg uppercase tracking-wider animate-pulse">Creando Perfil...</h3>
                <p className="text-[#848E9C] text-xs font-mono mt-2">Sincronizando Blockchain</p>
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default OnboardingScreen;