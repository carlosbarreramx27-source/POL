import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameData } from '../../types';
import { Check, X, Quote, Fuel, Flame } from 'lucide-react';

interface PhraseBuilderProps {
  data: GameData;
  onComplete: (success: boolean) => void;
  onGasChange?: (amount: number) => void;
}

const MotionButton = motion.button as any;
const MotionDiv = motion.div as any;

const PhraseBuilder: React.FC<PhraseBuilderProps> = ({ data, onComplete, onGasChange }) => {
  const { phrases } = data;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [combo, setCombo] = useState(0);
  const [gasFeedback, setGasFeedback] = useState<{ id: number; val: number } | null>(null);

  if (!phrases || phrases.length === 0) return <div>Error: No phrase data</div>;

  const currentPhrase = phrases[currentIndex];

  const handleSelect = (word: string) => {
    if (status !== 'idle') return;
    setSelectedWord(word);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const handleCheck = () => {
    if (!selectedWord || !onGasChange) return;
    setIsChecking(true);

    const isCorrect = selectedWord === currentPhrase.correctWord;

    // Base Cost for attempting
    onGasChange(-1);
    setGasFeedback({ id: Date.now(), val: -1 });

    if (isCorrect) {
      const newCombo = combo + 1;
      setCombo(newCombo);
      setStatus('success');
      
      // Combo Bonus
      if (newCombo % 3 === 0) {
         setTimeout(() => {
             onGasChange(5);
             setGasFeedback({ id: Date.now() + 1, val: 5 });
             if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
         }, 500);
      } else {
         if (navigator.vibrate) navigator.vibrate([20, 50, 20]);
      }

      setTimeout(() => {
        if (currentIndex < phrases.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setSelectedWord(null);
            setStatus('idle');
            setIsChecking(false);
        } else {
            onComplete(true);
        }
      }, 1500);
    } else {
      // Penalty for wrong answer
      onGasChange(-2);
      setGasFeedback({ id: Date.now() + 1, val: -2 });
      
      setCombo(0);
      setStatus('error');
      if (navigator.vibrate) navigator.vibrate(300);
      
      setTimeout(() => {
        setStatus('idle');
        setSelectedWord(null);
        setIsChecking(false);
      }, 1500);
    }
  };

  // Split sentence by "____" to render the blank slot
  const parts = currentPhrase.sentence.split('____');

  return (
    <div className="flex flex-col h-full max-w-sm mx-auto w-full relative">
      
      {/* Gas / Combo Feedback Overlay */}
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

      <div className="flex justify-between items-center mb-6">
         <div className="bg-[#2B3139] rounded-xl px-3 py-1 text-[#848E9C] text-xs font-bold uppercase tracking-widest border border-[#2B3139]">
             Pregunta {currentIndex + 1} / {phrases.length}
         </div>
         {combo >= 2 && (
             <motion.div 
               initial={{ scale: 0 }} animate={{ scale: 1 }}
               className="flex items-center gap-1 text-[#F0B90B] font-black text-sm bg-[#F0B90B]/10 px-3 py-1 rounded-full border border-[#F0B90B]"
             >
                 <Flame size={14} fill="currentColor" /> {combo}x COMBO
             </motion.div>
         )}
      </div>

      {/* Quote Display */}
      <div className="bg-[#181A20] p-8 rounded-3xl border-2 border-[#2B3139] mb-8 relative flex-1 flex flex-col justify-center">
         <Quote className="absolute top-4 left-4 text-[#2B3139] transform rotate-180" size={32} />
         
         <div className="text-xl font-medium text-center leading-relaxed text-[#EAECEF]">
            {parts[0]}
            <span 
              className={`inline-block min-w-[80px] border-b-2 mx-1 text-center font-bold transition-colors duration-300
                ${status === 'success' ? 'text-[#0ECB81] border-[#0ECB81]' : 
                  status === 'error' ? 'text-[#F6465D] border-[#F6465D]' :
                  selectedWord ? 'text-[#F0B90B] border-[#F0B90B]' : 'text-transparent border-[#848E9C]'}
              `}
            >
              {selectedWord || "?"}
            </span>
            {parts[1]}
         </div>
         
         <Quote className="absolute bottom-4 right-4 text-[#2B3139]" size={32} />
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3 mb-auto">
         {currentPhrase.options.map((option) => (
            <MotionButton
               key={option}
               whileTap={{ scale: 0.95 }}
               onClick={() => handleSelect(option)}
               disabled={status !== 'idle'}
               className={`p-4 rounded-xl font-bold text-sm border-2 transition-all
                  ${selectedWord === option 
                     ? 'bg-[#F0B90B] border-[#F0B90B] text-[#181A20]' 
                     : 'bg-[#2B3139] border-[#2B3139] text-[#EAECEF] hover:bg-[#363c45]'}
               `}
            >
               {option}
            </MotionButton>
         ))}
      </div>

      {/* Confirm Button */}
      <div className="mt-6">
        <MotionButton
           initial={{ opacity: 0.5 }}
           animate={{ opacity: selectedWord ? 1 : 0.5 }}
           disabled={!selectedWord || status !== 'idle'}
           onClick={handleCheck}
           className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 transition-all border-b-4
              ${status === 'success' ? 'bg-[#0ECB81] border-[#0aa365] text-[#181A20]' :
                status === 'error' ? 'bg-[#F6465D] border-[#c0392b] text-white' :
                'bg-[#F0B90B] border-[#b88c00] text-[#181A20]'}
           `}
        >
           {status === 'success' ? <Check size={24} strokeWidth={3} /> :
            status === 'error' ? <X size={24} strokeWidth={3} /> :
            "VERIFICAR (-1 GAS)"}
        </MotionButton>
      </div>
    </div>
  );
};

export default PhraseBuilder;