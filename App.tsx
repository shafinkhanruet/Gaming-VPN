import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ConnectButton } from './components/ConnectButton';
import { StatsPanel } from './components/StatsPanel';
import { ServerList } from './components/ServerList';
import { BottomNav } from './components/BottomNav';
import { PremiumBanner } from './components/PremiumBanner';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SERVERS, GAMES, MOCK_IP, MOCK_VPN_IP } from './constants';
import { ConnectionStatus, Server, Tab, UserStats } from './types';
import { ChevronRight, ShieldCheck, Gamepad2 } from 'lucide-react';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  const [selectedServer, setSelectedServer] = useState<Server>(SERVERS[0]);
  const [stats, setStats] = useState<UserStats>({ downloadSpeed: 0, uploadSpeed: 0, duration: 0 });
  const [timerInterval, setTimerInterval] = useState<number | null>(null);

  const toggleConnection = () => {
    if (status === ConnectionStatus.DISCONNECTED) {
      setStatus(ConnectionStatus.CONNECTING);
      // Simulate connection delay
      setTimeout(() => {
        setStatus(ConnectionStatus.CONNECTED);
        startTimer();
      }, 2500);
    } else if (status === ConnectionStatus.CONNECTED) {
      setStatus(ConnectionStatus.DISCONNECTED);
      stopTimer();
    }
  };

  const startTimer = () => {
    setStats({ downloadSpeed: 45.5, uploadSpeed: 12.8, duration: 0 });
    const interval = setInterval(() => {
      setStats(prev => ({ ...prev, duration: prev.duration + 1 }));
    }, 1000);
    setTimerInterval(interval);
  };

  const stopTimer = () => {
    if (timerInterval) clearInterval(timerInterval);
    setStats({ downloadSpeed: 0, uploadSpeed: 0, duration: 0 });
  };

  const handleServerSelect = (server: Server) => {
    setSelectedServer(server);
    setActiveTab('home');
    if (status === ConnectionStatus.CONNECTED) {
      // Reconnect if already connected
      setStatus(ConnectionStatus.CONNECTING);
      setTimeout(() => {
        setStatus(ConnectionStatus.CONNECTED);
      }, 1500);
    }
  };

  useEffect(() => {
    return () => {
      if (timerInterval) clearInterval(timerInterval);
    };
  }, [timerInterval]);

  if (showWelcome) {
    return <WelcomeScreen onGetStarted={() => setShowWelcome(false)} />;
  }

  // Render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="pb-28 animate-in fade-in duration-500">
            <PremiumBanner />
            
            {/* Selected Server Mini Card */}
            <div className="mx-6 mt-6 mb-2">
               <div 
                 onClick={() => setActiveTab('servers')}
                 className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-3 cursor-pointer hover:bg-white/10 transition-colors"
               >
                  <div className="flex items-center gap-3">
                     <div className="text-2xl">{selectedServer.flag}</div>
                     <div>
                        <p className="text-xs text-gray-400">Current Server</p>
                        <p className="font-bold font-tech text-white">{selectedServer.country}</p>
                     </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-500" />
               </div>
            </div>

            <ConnectButton status={status} onClick={toggleConnection} />
            
            {/* Game Optimization Badge */}
            <div className="flex justify-center mb-4">
                <div className="bg-brand-purple/20 border border-brand-purple/30 rounded-full px-4 py-1 flex items-center gap-2">
                    <Gamepad2 size={14} className="text-brand-neon" />
                    <span className="text-xs text-brand-neon font-medium">Optimized for Competitive Gaming</span>
                </div>
            </div>

            <StatsPanel 
                status={status} 
                stats={stats} 
                currentIP={status === ConnectionStatus.CONNECTED ? MOCK_VPN_IP : MOCK_IP} 
            />

            {/* Supported Games Row */}
            <div className="px-6 mt-6">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-3 font-semibold">Supported Games</p>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    {GAMES.map(game => (
                        <div key={game.name} className="flex-shrink-0 bg-white/5 rounded-xl p-3 min-w-[100px] flex flex-col items-center border border-white/5 grayscale hover:grayscale-0 transition-all cursor-default">
                            <span className="text-2xl mb-1">{game.icon}</span>
                            <span className="text-[10px] font-bold text-gray-300">{game.name}</span>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Security Badge */}
            <div className="mx-6 mt-2 mb-6 bg-green-900/20 border border-green-500/20 rounded-xl p-3 flex items-center gap-3">
               <ShieldCheck size={20} className="text-green-500" />
               <div className="flex-1">
                 <p className="text-green-400 font-bold text-sm">Strict No-Log Policy</p>
                 <p className="text-green-500/60 text-[10px]">Your gaming data is encrypted & secure.</p>
               </div>
            </div>
          </div>
        );
      case 'servers':
        return <ServerList servers={SERVERS} selectedServer={selectedServer} onSelect={handleServerSelect} />;
      case 'premium':
        return (
            <div className="px-6 py-10 text-center animate-in zoom-in-95 duration-300">
                <div className="w-24 h-24 bg-gradient-to-tr from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-yellow-500/30">
                    <ShieldCheck size={48} className="text-black" />
                </div>
                <h2 className="text-2xl font-display font-bold text-white mb-2">Upgrade to Pro</h2>
                <p className="text-gray-400 mb-8">Get ultra-low latency, remove ads, and unlock all 100+ global servers.</p>
                
                <div className="space-y-3 mb-8">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-neon"></div>
                        <span>Ultra Low 20ms Latency</span>
                    </div>
                     <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-neon"></div>
                        <span>Kill Switch Protection</span>
                    </div>
                     <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-neon"></div>
                        <span>Dedicated Gaming IP</span>
                    </div>
                </div>

                <button className="w-full py-4 bg-brand-neon hover:bg-purple-500 text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 transition-all transform hover:scale-[1.02]">
                    Start 7-Day Free Trial
                </button>
            </div>
        );
      case 'settings':
        return (
            <div className="px-6 py-4 animate-in fade-in">
                <h2 className="text-xl font-display font-bold mb-6">Settings</h2>
                <div className="space-y-4">
                     <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
                        <span className="text-gray-300">Notifications</span>
                        <div className="w-10 h-5 bg-brand-purple rounded-full relative">
                            <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
                        <span className="text-gray-300">Auto-Connect</span>
                        <div className="w-10 h-5 bg-gray-700 rounded-full relative">
                            <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
                        <span className="text-gray-300">Protocol</span>
                        <span className="text-gray-500 text-sm">IKEv2</span>
                    </div>
                     <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
                        <span className="text-gray-300">Version</span>
                        <span className="text-gray-500 text-sm">v2.4.0 (Beta)</span>
                    </div>
                </div>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#05020a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a0b2e] via-[#05020a] to-[#000000] text-white font-sans overflow-hidden max-w-md mx-auto relative shadow-2xl">
        <Header />
        
        <main className="h-full overflow-y-auto custom-scrollbar" style={{ height: 'calc(100vh - 80px)'}}>
            {renderContent()}
        </main>

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
