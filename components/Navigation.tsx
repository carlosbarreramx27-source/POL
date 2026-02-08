import React from 'react';
import { Map, Calendar, User, Trophy, Wallet, Lock } from 'lucide-react';

export type View = 'ACADEMY' | 'HUB' | 'LEADERBOARD' | 'PROFILE' | 'WALLET';

interface NavigationProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems: { id: View; icon: React.ElementType; label: string; disabled?: boolean }[] = [
    { id: 'ACADEMY', icon: Map, label: 'Academia' },
    { id: 'LEADERBOARD', icon: Trophy, label: 'Ranking' },
    { id: 'WALLET', icon: Wallet, label: 'Wallet' },
    { id: 'HUB', icon: Calendar, label: 'Hub' }, // Enabled now
    { id: 'PROFILE', icon: User, label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#181A20]/95 backdrop-blur-md border-t border-[#2B3139] px-4 py-3 pb-8 z-50">
      <div className="flex justify-between items-center max-w-xl mx-auto">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          const isDisabled = item.disabled;

          return (
            <button
              key={item.id}
              onClick={() => !isDisabled && setView(item.id)}
              disabled={isDisabled}
              className={`flex flex-col items-center gap-1 transition-all duration-300 w-16 active:scale-90 relative ${
                isActive ? 'text-[#F0B90B] -translate-y-2' : isDisabled ? 'text-[#848E9C]/40 cursor-not-allowed' : 'text-[#848E9C]'
              }`}
            >
              <div className={`p-3 rounded-2xl transition-all shadow-lg relative ${
                isActive ? 'bg-[#2B3139] shadow-[#F0B90B]/20' : 'shadow-transparent'
              } ${isDisabled ? 'grayscale' : ''}`}>
                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                
                {isDisabled && (
                    <div className="absolute -top-1 -right-1 bg-[#2B3139] rounded-full p-0.5 border border-[#848E9C]/30">
                        <Lock size={10} className="text-[#848E9C]" />
                    </div>
                )}
              </div>
              
              <span className={`text-[10px] font-bold tracking-wider transition-opacity ${isActive ? 'opacity-100' : isDisabled ? 'opacity-100' : 'opacity-0'}`}>
                {isDisabled ? 'Pronto' : item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;