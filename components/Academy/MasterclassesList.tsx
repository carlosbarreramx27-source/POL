import React from 'react';
import { motion } from 'framer-motion';
import { Masterclass } from '../../types';
import { ChevronLeft, PlayCircle, Clock, Star, Users } from 'lucide-react';

interface MasterclassesListProps {
  masterclasses: Masterclass[];
  onSelectMasterclass: (mc: Masterclass) => void;
  onBack: () => void;
}

const MotionButton = motion.button as any;

const MasterclassesList: React.FC<MasterclassesListProps> = ({ masterclasses, onSelectMasterclass, onBack }) => {
  // Generate some fake additional courses for the "Full List" feel
  const allCourses = [
      ...masterclasses,
      {
          id: 9991,
          title: "Technical Analysis Advanced",
          description: "Domina las velas japonesas y el RSI.",
          isPremium: true,
          instructor: { name: "Chart_Wizard", avatar: "📈", role: "Trader" },
          nodes: []
      },
      {
          id: 9992,
          title: "NFT Flipping 101",
          description: "Cómo encontrar proyectos antes del mint.",
          isPremium: true,
          instructor: { name: "JPEG_King", avatar: "🎨", role: "Collector" },
          nodes: []
      },
      {
          id: 9993,
          title: "Yield Farming Strategies",
          description: "Maximiza tu APY con seguridad.",
          isPremium: true,
          instructor: { name: "DeFi_Dad", avatar: "👨‍🌾", role: "Farmer" },
          nodes: []
      }
  ];

  return (
    <div className="min-h-screen bg-[#141619] flex flex-col">
       {/* Header */}
       <div className="p-6 pt-8 flex items-center gap-4 sticky top-0 bg-[#141619]/95 backdrop-blur-md z-40 border-b border-[#2B3139]">
         <button onClick={onBack} className="w-10 h-10 rounded-full bg-[#2B3139] flex items-center justify-center text-[#EAECEF] hover:bg-[#363c45]">
             <ChevronLeft size={24} />
         </button>
         <div>
             <h1 className="text-xl font-black text-[#EAECEF] uppercase leading-none">Masterclasses</h1>
             <p className="text-[#848E9C] text-xs font-bold uppercase tracking-wider">Catálogo Completo</p>
         </div>
      </div>

      <div className="p-6 grid gap-4 pb-32">
          {allCourses.map((mc, index) => (
              <MotionButton
                  key={mc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectMasterclass(mc as Masterclass)} // Casting for mock data
                  className="bg-[#1E2329] border border-[#2B3139] rounded-2xl p-4 text-left hover:border-[#0ECB81] transition-colors group relative overflow-hidden"
              >
                  <div className="flex items-start gap-4 relative z-10">
                      <div className="w-16 h-16 rounded-xl bg-[#2B3139] flex items-center justify-center text-3xl border border-[#848E9C]/20 shadow-lg">
                          {mc.instructor.avatar}
                      </div>
                      
                      <div className="flex-1">
                          <h3 className="text-[#EAECEF] font-black text-lg leading-tight mb-1 group-hover:text-[#0ECB81] transition-colors">
                              {mc.title}
                          </h3>
                          <div className="flex items-center gap-2 mb-2">
                             <span className="text-[#848E9C] text-xs font-medium bg-[#181A20] px-2 py-0.5 rounded">
                                {mc.instructor.name}
                             </span>
                             <div className="flex items-center gap-1 text-[#F0B90B] text-xs font-bold">
                                <Star size={10} fill="currentColor" /> 4.9
                             </div>
                          </div>
                          <p className="text-[#848E9C] text-xs line-clamp-2">
                              {mc.description || "Curso avanzado para miembros Pro."}
                          </p>
                      </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#2B3139] flex justify-between items-center relative z-10">
                      <div className="flex items-center gap-3 text-[#848E9C] text-xs font-bold">
                          <span className="flex items-center gap-1"><Clock size={12} /> 2h 30m</span>
                          <span className="flex items-center gap-1"><Users size={12} /> 1.2k</span>
                      </div>
                      <div className="text-[#0ECB81] flex items-center gap-1 text-xs font-black uppercase">
                          <PlayCircle size={14} /> Comenzar
                      </div>
                  </div>

              </MotionButton>
          ))}
      </div>

    </div>
  );
};

export default MasterclassesList;