import React, { useState, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import Navigation, { View } from './components/Navigation';
import { INITIAL_DATA } from './constants';
import { Node, Campaign, Module, Masterclass } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Sparkles, Loader2 } from 'lucide-react';

// --- LAZY LOAD COMPONENTS (Code Splitting) ---
// These components will only load when requested, reducing initial load time significantly.
const SagaMap = lazy(() => import('./components/Academy/SagaMap'));
const ModeSelection = lazy(() => import('./components/Academy/ModeSelection'));
const NodeModal = lazy(() => import('./components/Academy/NodeModal'));
const HubView = lazy(() => import('./components/Hub/HubView'));
const ProfileView = lazy(() => import('./components/Profile/ProfileView'));
const LeaderboardView = lazy(() => import('./components/Leaderboard/LeaderboardView'));
const WalletView = lazy(() => import('./components/Wallet/WalletView'));
const GasStation = lazy(() => import('./components/Modals/GasStation'));
const SpecialMissionsList = lazy(() => import('./components/Academy/SpecialMissionsList'));
const MasterclassesList = lazy(() => import('./components/Academy/MasterclassesList'));
const SubscriptionModal = lazy(() => import('./components/Modals/SubscriptionModal'));
const OnboardingScreen = lazy(() => import('./components/Auth/OnboardingScreen'));

// --- LOADING SPINNER COMPONENT ---
const PageLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-[#181A20]">
    <Loader2 size={40} className="text-[#F0B90B] animate-spin" />
  </div>
);

const App = () => {
  // --- AUTH STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // --- APP STATE ---
  const [currentView, setView] = useState<View>('ACADEMY');
  const [academyMode, setAcademyMode] = useState<'SELECTION' | 'SAGA' | 'SPECIAL_LIST' | 'SPECIAL_PLAY' | 'MASTERCLASS_PLAY' | 'ALL_MASTERCLASSES'>('SELECTION');
  const [data, setData] = useState(INITIAL_DATA);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isGasStationOpen, setGasStationOpen] = useState(false);
  const [isSubscriptionModalOpen, setSubscriptionModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [selectedMasterclass, setSelectedMasterclass] = useState<Masterclass | null>(null);

  // Gas Logic
  const handleGasChange = (amount: number) => {
    if (data.user.isPro && amount < 0) return;

    setData(prev => {
      const newGas = Math.max(0, Math.min(prev.user.maxGas, prev.user.gas + amount));
      return { ...prev, user: { ...prev.user, gas: newGas } };
    });
  };

  const handleGasRefill = (amount: number) => {
    handleGasChange(amount);
  };

  const handleNodeClick = (node: Node) => {
    if (data.user.gas <= 0 && !data.user.isPro) {
      setGasStationOpen(true);
      return;
    }
    setSelectedNode(node);
  };

  const handleNodeComplete = (nodeId: number) => {
    setData(prev => {
      const updateModules = (mods: Module[]) => mods.map(mod => ({
        ...mod,
        nodes: mod.nodes.map((node, index, arr) => {
           if (node.id === nodeId) {
               return { ...node, status: 'completed' as const };
           }
           const prevNode = arr[index - 1];
           if (prevNode && prevNode.id === nodeId) {
               return { ...node, status: 'active' as const };
           }
           return node;
        })
      }));

      const newModules = updateModules(prev.modules);
      const newCampaigns = prev.specialCampaigns.map(camp => ({
          ...camp,
          modules: updateModules(camp.modules)
      }));
      const newMasterclasses = updateModules(prev.masterclasses) as Masterclass[];

      if (selectedCampaign) {
          const updatedSelectedCamp = newCampaigns.find(c => c.id === selectedCampaign.id) || null;
          setSelectedCampaign(updatedSelectedCamp);
      }
      if (selectedMasterclass) {
        const updatedSelectedMc = newMasterclasses.find(m => m.id === selectedMasterclass.id) || null;
        setSelectedMasterclass(updatedSelectedMc);
      }

      const XP_REWARD = 50; 
      const newLifetimeXP = prev.user.lifetimeXP + XP_REWARD;
      const newWeeklyScore = prev.user.weeklyScore + XP_REWARD;
      const newLevel = Math.floor(newLifetimeXP / 1000) + 1;

      return {
        ...prev,
        modules: newModules,
        specialCampaigns: newCampaigns,
        masterclasses: newMasterclasses,
        user: { 
          ...prev.user, 
          lifetimeXP: newLifetimeXP,
          weeklyScore: newWeeklyScore,
          level: newLevel,
          streak: prev.user.streak,
        }
      };
    });
  };

  const handleSetView = (view: View) => {
    if (view === 'ACADEMY' && currentView !== 'ACADEMY') {
        setAcademyMode('SELECTION');
    }
    setView(view);
  };

  const handleModeSelect = (mode: 'SAGA' | 'SPECIAL') => {
      if (mode === 'SPECIAL') {
          setAcademyMode('SPECIAL_LIST');
          return;
      }
      setAcademyMode(mode);
  };

  const handleCampaignSelect = (campaign: Campaign) => {
      setSelectedCampaign(campaign);
      setAcademyMode('SPECIAL_PLAY');
  };

  const handleMasterclassSelect = (masterclass: Masterclass) => {
      if (!data.user.isPro) {
          setSubscriptionModalOpen(true);
          return;
      }
      setSelectedMasterclass(masterclass);
      setAcademyMode('MASTERCLASS_PLAY');
  };

  const handleTogglePro = () => {
      setData(prev => ({
          ...prev,
          user: { ...prev.user, isPro: !prev.user.isPro }
      }));
  };

  const handleActivatePro = () => {
      setData(prev => ({
          ...prev,
          user: { ...prev.user, isPro: true }
      }));
      setSubscriptionModalOpen(false);
      setGasStationOpen(false);
  };

  // --- ONBOARDING FLOW ---
  if (!isAuthenticated) {
    return (
      <Suspense fallback={<PageLoader />}>
        <OnboardingScreen onLogin={() => setIsAuthenticated(true)} />
      </Suspense>
    );
  }

  // --- MAIN APP FLOW ---
  return (
    <div className="min-h-screen bg-[#181A20] font-sans text-binance-text selection:bg-binance-primary selection:text-binance-bg">
      {/* Content Area */}
      <main className="min-h-screen">
        <Suspense fallback={<PageLoader />}>
            {currentView === 'ACADEMY' && academyMode === 'SELECTION' && (
              <ModeSelection 
                onSelect={handleModeSelect} 
                masterclasses={data.masterclasses}
                onSelectMasterclass={handleMasterclassSelect}
                onViewAllMasterclasses={() => setAcademyMode('ALL_MASTERCLASSES')}
                isPro={data.user.isPro}
              />
            )}

            {currentView === 'ACADEMY' && academyMode === 'SPECIAL_LIST' && (
              <SpecialMissionsList 
                campaigns={data.specialCampaigns}
                onSelectCampaign={handleCampaignSelect}
                onBack={() => setAcademyMode('SELECTION')}
              />
            )}
            
            {currentView === 'ACADEMY' && academyMode === 'ALL_MASTERCLASSES' && (
              <MasterclassesList 
                masterclasses={data.masterclasses}
                onSelectMasterclass={handleMasterclassSelect}
                onBack={() => setAcademyMode('SELECTION')}
              />
            )}
            
            {currentView === 'ACADEMY' && (academyMode === 'SAGA' || academyMode === 'SPECIAL_PLAY' || academyMode === 'MASTERCLASS_PLAY') && (
              <SagaMap 
                modules={
                    academyMode === 'SAGA' ? data.modules : 
                    academyMode === 'SPECIAL_PLAY' ? (selectedCampaign?.modules || []) :
                    (selectedMasterclass ? [selectedMasterclass] : [])
                } 
                user={data.user} 
                onNodeClick={handleNodeClick} 
                onOpenGas={() => setGasStationOpen(true)}
                onBack={() => setAcademyMode(academyMode === 'SPECIAL_PLAY' ? 'SPECIAL_LIST' : (academyMode === 'MASTERCLASS_PLAY' && !selectedMasterclass) ? 'SELECTION' : academyMode === 'MASTERCLASS_PLAY' ? 'SELECTION' : 'SELECTION')}
                campaignContext={academyMode === 'SPECIAL_PLAY' ? selectedCampaign : null}
              />
            )}

            {currentView === 'HUB' && (
              <HubView events={data.events} />
            )}
            {currentView === 'LEADERBOARD' && (
              <LeaderboardView currentUser={data.user} />
            )}
            {currentView === 'WALLET' && (
              <WalletView user={data.user} />
            )}
            {currentView === 'PROFILE' && (
              <ProfileView 
                user={data.user} 
                modules={data.modules} 
                onTogglePro={handleTogglePro} 
                onOpenSubscription={() => setSubscriptionModalOpen(true)}
              />
            )}
        </Suspense>
      </main>

      {/* --- NON-INVASIVE PRO UPSELL BANNER --- */}
      <AnimatePresence>
        {!data.user.isPro && !isSubscriptionModalOpen && !selectedNode && (
            <motion.div 
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: 100, opacity: 0 }}
               onClick={() => setSubscriptionModalOpen(true)}
               className="fixed bottom-28 left-4 right-4 z-40 cursor-pointer"
            >
                <div className="bg-gradient-to-r from-[#F0B90B] to-[#b88c00] rounded-2xl p-0.5 shadow-[0_5px_20px_rgba(240,185,11,0.3)]">
                    <div className="bg-[#181A20] rounded-[14px] p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#F0B90B] flex items-center justify-center animate-pulse">
                                <Crown size={20} className="text-[#181A20] fill-current" />
                            </div>
                            <div>
                                <div className="text-[#EAECEF] font-black text-sm uppercase leading-none mb-1 flex items-center gap-1">
                                    Mejora a Pro <Sparkles size={10} className="text-[#F0B90B]" />
                                </div>
                                <div className="text-[#848E9C] text-[10px] font-bold">
                                    Gas Infinito + Masterclasses
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#F0B90B] text-[#181A20] px-3 py-1.5 rounded-lg text-xs font-black uppercase">
                            VER
                        </div>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      <Navigation currentView={currentView} setView={handleSetView} />

      <Suspense fallback={null}>
        <NodeModal 
            node={selectedNode} 
            currentGas={data.user.gas}
            onClose={() => setSelectedNode(null)} 
            onCompleteNode={handleNodeComplete}
            onGasChange={handleGasChange}
            onOpenGasStation={() => {
            setSelectedNode(null);
            setGasStationOpen(true);
            }}
            isPro={data.user.isPro}
        />

        <GasStation 
            isOpen={isGasStationOpen}
            onClose={() => setGasStationOpen(false)}
            onRefill={handleGasRefill}
            currentGas={data.user.gas}
            maxGas={data.user.maxGas}
            onOpenSubscription={() => setSubscriptionModalOpen(true)}
        />

        <SubscriptionModal 
            isOpen={isSubscriptionModalOpen}
            onClose={() => setSubscriptionModalOpen(false)}
            onConfirm={handleActivatePro}
        />
      </Suspense>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);