import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const BlockchainGrid: React.FC = () => {
  // OPTIMIZATION: Reduced particles from 40 to 12.
  // This drastically reduces CPU usage for background animations.
  const cells = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      active: Math.random() > 0.5, 
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10" 
        style={{
            backgroundImage: `linear-gradient(#2B3139 1px, transparent 1px), linear-gradient(90deg, #2B3139 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
        }}
      />
      
      {/* Active "Blocks" - Reduced Density */}
      <div className="absolute inset-0 grid grid-cols-3 sm:grid-cols-4 gap-8 p-8 opacity-20">
        {cells.map((cell) => (
            cell.active && (
                <motion.div
                    key={cell.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.3, 0] }} // Reduced max opacity for subtle effect
                    transition={{
                        duration: 4, // Slower animation is lighter on CPU
                        repeat: Infinity,
                        delay: cell.delay,
                        ease: "easeInOut"
                    }}
                    className="w-full h-24 bg-[#F0B90B] blur-[50px] rounded-full"
                />
            )
        ))}
      </div>

      {/* Floating Particles - Reduced to 3 items */}
      {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-[8px] font-mono text-[#F0B90B]/20"
            initial={{ y: '110vh', x: `${Math.random() * 100}vw`, opacity: 0 }}
            animate={{ y: '-10vh', opacity: [0, 1, 0] }}
            transition={{
                duration: 15 + Math.random() * 10, // Very slow movement
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
            }}
          >
            0x{Math.random().toString(16).slice(2, 8)}...
          </motion.div>
      ))}
    </div>
  );
};

export default BlockchainGrid;