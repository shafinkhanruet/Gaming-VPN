import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ConnectButton } from './components/ConnectButton';
import { StatsPanel } from './components/StatsPanel';
import { ServerList } from './components/ServerList';
import { BottomNav } from './components/BottomNav';
import { PremiumBanner } from './components/PremiumBanner';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Drawer } from './components/Drawer';
import { Modal } from './components/Modal';
import { SERVERS, MOCK_IP, MOCK_VPN_IP } from './constants';
import { ConnectionStatus, Server, Tab, UserStats } from './types';
import { 
  Cpu, Crosshair, Target, Zap, Crown, ShieldCheck, Globe, Layers, 
  Settings, Network, RefreshCw, ShieldAlert, Smartphone, Bell, CheckCircle2 
} from 'lucide-react';

const GAME_MODES = [
  { id: 'bgmi', name: 'BGMI', label: 'ULTRA LOW PING', color: 'text-amber-400', bg: 'bg-amber-400', border: 'border-amber-400' },
  { id: 'codm', name: 'CODM', label: 'RANKED READY', color: 'text-cyan-400', bg: 'bg-cyan-400', border: 'border-cyan-400' },
  { id: 'ff', name: 'FREE FIRE', label: 'TURBO BOOST', color: 'text-rose-500', bg: 'bg-rose-500', border: 'border-rose-500' },
  { id: 'mlbb', name: 'MLBB', label: 'STABLE LINK', color: 'text-purple-400', bg: 'bg-purple-400', border: 'border-purple-400' },
];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  const [connectionMessage, setConnectionMessage] = useState("");
  const [selectedServer, setSelectedServer] = useState<Server>(SERVERS[0]);
  const [stats, setStats] = useState<UserStats>({ downloadSpeed: 0, uploadSpeed: 0, duration: 0 });
  const [timerInterval, setTimerInterval] = useState<number | null>(null);
  
  // UI State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [activeGameMode, setActiveGameMode] = useState(GAME_MODES[0]);
  
  // Settings State
  const [settings, setSettings] = useState({
    pushNotifications: true,
    autoLink: false,
    killSwitch: false,
    splitTunneling: true,
    protocol: 'IKEv2',
  });

  // Modal State
  const [modalConfig, setModalConfig] = useState<{isOpen: boolean; title: string; content: React.ReactNode}>({
    isOpen: false,
    title: '',
    content: null
  });

  // Helper to show temporary toast
  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleConnection = () => {
    if (status === ConnectionStatus.DISCONNECTED) {
      setStatus(ConnectionStatus.CONNECTING);
      setConnectionMessage("INIT_BATTLE_PROTOCOL...");

      const steps = [
        { msg: "ALLOCATING_RESOURCES...", delay: 500 },
        { msg: "BYPASSING_ISP_THROTTLE...", delay: 1100 },
        { msg: "OPTIMIZING_PACKET_ROUTE...", delay: 1800 },
        { msg: "ESTABLISHING_SECURE_Handshake...", delay: 2400 },
        { msg: "LOCKING_TARGET_SERVER...", delay: 3000 },
        { msg: "PING_STABILIZATION...", delay: 3600 },
      ];

      steps.forEach(step => {
        setTimeout(() => setConnectionMessage(step.msg), step.delay);
      });
      
      setTimeout(() => {
        setStatus(ConnectionStatus.CONNECTED);
        setConnectionMessage("");
        startTimer();
      }, 4200);

    } else if (status === ConnectionStatus.CONNECTED) {
      setStatus(ConnectionStatus.CONNECTING);
      setConnectionMessage("DISENGAGING...");
      
      setTimeout(() => {
        setStatus(ConnectionStatus.DISCONNECTED);
        setConnectionMessage("");
        stopTimer();
      }, 1500);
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
      setStatus(ConnectionStatus.CONNECTING);
      setConnectionMessage("TACTICAL_REROUTE...");
      setTimeout(() => {
        setStatus(ConnectionStatus.CONNECTED);
        setConnectionMessage("");
      }, 1500);
    }
  };

  const handleDrawerItemClick = (item: string) => {
    setIsDrawerOpen(false);
    showToast(`${item} Selected`);
  };

  const handlePremiumSubscribe = () => {
    showToast("INITIATING PREMIUM UPGRADE...");
    setTimeout(() => {
        showToast("GATEWAY UNREACHABLE - DEMO MODE");
    }, 1500);
  };

  const handleSettingToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const cycleProtocol = () => {
    const protocols = ['IKEv2', 'WireGuard', 'OpenVPN'];
    const currentIndex = protocols.indexOf(settings.protocol);
    const nextIndex = (currentIndex + 1) % protocols.length;
    setSettings(prev => ({ ...prev, protocol: protocols[nextIndex] }));
  };

  useEffect(() => {
    return () => {
      if (timerInterval) clearInterval(timerInterval);
    };
  }, [timerInterval]);

  if (showWelcome) {
    return <WelcomeScreen onGetStarted={() => setShowWelcome(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#020104] text-white font-sans overflow-hidden max-w-md mx-auto relative shadow-2xl border-x border-white/5 selection:bg-cyan-500/30">
        
        {/* --- ARENA ATMOSPHERE --- */}
        <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#0a0510] via-[#05020a] to-black pointer-events-none"></div>

        {/* Moving Nebula/Smoke */}
        <div className="fixed inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none overflow-hidden">
             <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,_rgba(6,182,212,0.15),_transparent_60%)] animate-spin-slow duration-[60s]"></div>
             <div className="absolute top-[20%] right-[-20%] w-[100%] h-[100%] bg-[radial-gradient(circle_at_50%_50%,_rgba(244,63,94,0.1),_transparent_60%)] animate-pulse-fast"></div>
        </div>

        {/* HUD Grid Overlay */}
        <div className="fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none transform perspective-[500px] rotateX(20deg) scale(1.5) opacity-20"></div>
        
        {/* Radar Sweep */}
        <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-10">
            <div className="w-[800px] h-[800px] border border-white/5 rounded-full relative">
                 <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(0,255,255,0.5)_360deg)] rounded-full animate-spin-slow duration-[10s] opacity-50"></div>
            </div>
        </div>

        {/* Drawer Component */}
        <Drawer 
            isOpen={isDrawerOpen} 
            onClose={() => setIsDrawerOpen(false)} 
            onItemClick={handleDrawerItemClick}
        />

        {/* Modal Component */}
        <Modal 
            isOpen={modalConfig.isOpen} 
            onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))} 
            title={modalConfig.title}
        >
            {modalConfig.content}
        </Modal>

        {/* Toast Notification - Tactical */}
        <div className={`fixed bottom-28 left-1/2 transform -translate-x-1/2 bg-[#0f0a1f]/95 border border-cyan-500/30 text-cyan-400 pl-4 pr-6 py-2 rounded-sm shadow-[0_0_20px_rgba(6,182,212,0.2)] z-[70] backdrop-blur-md transition-all duration-300 flex items-center gap-3 ${notification ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
             <Target size={16} className="animate-pulse" />
             <span className="font-tech tracking-widest font-bold uppercase text-sm">{notification}</span>
        </div>

        <div className="relative z-10 h-full flex flex-col">
            <Header 
                onMenuClick={() => setIsDrawerOpen(true)} 
                onNotificationClick={() => showToast('SYSTEM OPTIMAL')} 
            />
            
            <main className="flex-1 overflow-y-auto custom-scrollbar relative pb-8" style={{ height: 'calc(100vh - 80px)'}}>
                
                {activeTab === 'home' && (
                    <div className="animate-in fade-in duration-500 flex flex-col">
                        
                        <PremiumBanner onClick={() => setActiveTab('premium')} />

                        {/* Game Mode Selector - Tactical Tabs */}
                        <div className="mx-4 mt-6 mb-2">
                             <div className="flex justify-between items-center mb-2 px-2">
                                <span className="text-[10px] text-gray-500 font-display tracking-widest uppercase">Select Operation Mode</span>
                                <Cpu size={12} className="text-gray-600" />
                             </div>
                             <div className="grid grid-cols-4 gap-2">
                                {GAME_MODES.map((mode) => (
                                    <button
                                        key={mode.id}
                                        onClick={() => {
                                            setActiveGameMode(mode);
                                            showToast(`${mode.name} PROTOCOL ENGAGED`);
                                        }}
                                        className={`
                                            relative flex flex-col items-center justify-center py-2.5 rounded-sm border transition-all duration-300
                                            ${activeGameMode.id === mode.id 
                                                ? `bg-[#151025] ${mode.border} shadow-[0_0_15px_-5px_currentColor] ${mode.color}` 
                                                : 'bg-[#0a0510] border-white/5 text-gray-600 hover:border-white/20'
                                            }
                                        `}
                                    >
                                        <span className="font-display font-bold text-[10px] tracking-wider mb-0.5">{mode.name}</span>
                                        {activeGameMode.id === mode.id && (
                                            <div className={`w-1 h-1 rounded-full ${mode.bg} animate-pulse absolute top-1 right-1`}></div>
                                        )}
                                    </button>
                                ))}
                             </div>
                             
                             {/* Active Mode Status Bar */}
                             <div className={`mt-2 flex items-center justify-between px-3 py-1.5 border-l-2 ${activeGameMode.border} bg-white/[0.02] mx-1`}>
                                 <span className={`text-[10px] font-bold font-display tracking-widest uppercase ${activeGameMode.color}`}>
                                    {activeGameMode.label}
                                 </span>
                                 <Zap size={10} className={activeGameMode.color} fill="currentColor" />
                             </div>
                        </div>

                        {/* Selected Server Tactical Strip */}
                        <div 
                             onClick={() => setActiveTab('servers')}
                             className="mx-6 mt-4 mb-2 p-3 bg-[#0a0510]/80 border border-white/10 hover:border-cyan-500/50 cursor-pointer group relative overflow-hidden backdrop-blur-sm transition-all"
                             style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 95% 100%, 0 100%)' }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-6 relative overflow-hidden shadow-sm opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all border border-white/10">
                                        <img src={selectedServer.flag} alt={selectedServer.country} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold font-display text-white text-sm tracking-wider">{selectedServer.country.toUpperCase()}</p>
                                            <span className="text-[9px] text-cyan-500 bg-cyan-900/20 border border-cyan-500/30 px-1 rounded-sm">TARGET</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-gray-500 group-hover:text-cyan-400">
                                    <span className="text-[10px] font-mono">CHANGE</span>
                                    <Crosshair size={14} />
                                </div>
                            </div>
                        </div>

                        <ConnectButton 
                            status={status} 
                            onClick={toggleConnection} 
                            message={connectionMessage}
                            server={selectedServer}
                            accentColor={activeGameMode.color.replace('text-', '')} // Pass accent color class base
                        />
                        
                        <StatsPanel 
                            status={status} 
                            stats={stats} 
                            currentIP={status === ConnectionStatus.CONNECTED ? MOCK_VPN_IP : MOCK_IP} 
                        />
                    </div>
                )}
                
                {activeTab === 'servers' && <ServerList servers={SERVERS} selectedServer={selectedServer} onSelect={handleServerSelect} />}
                
                {activeTab === 'premium' && (
                    <div className="px-4 py-6 animate-in zoom-in-95 duration-300 pb-32">
                        {/* Hero Section */}
                        <div className="relative mb-8 text-center group">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500/20 blur-[50px] rounded-full group-hover:bg-amber-500/30 transition-all"></div>
                            <div className="relative inline-block">
                                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-amber-400 to-amber-700 rounded-2xl flex items-center justify-center transform rotate-45 border-4 border-[#0a0510] shadow-2xl z-10">
                                    <Crown size={40} className="text-[#0a0510] -rotate-45" strokeWidth={2.5} />
                                </div>
                                <div className="absolute inset-0 border-2 border-amber-500/50 rounded-2xl rotate-45 scale-110 animate-pulse-slow"></div>
                            </div>
                            <h2 className="text-3xl font-display font-black text-white mt-8 tracking-wider italic">
                                ELITE <span className="text-amber-500">STATUS</span>
                            </h2>
                            <p className="text-amber-500/60 font-mono text-xs tracking-widest mt-2 uppercase">Unlock Full Combat Capabilities</p>
                        </div>

                        {/* Perks Grid */}
                        <div className="grid gap-3 mb-8">
                            {[
                                { icon: Zap, label: 'Uncapped Speed', desc: 'No bandwidth limits' },
                                { icon: ShieldCheck, label: 'DDoS Shield', desc: 'L7 Attack Protection' },
                                { icon: Globe, label: '100+ Pro Nodes', desc: 'Global esports servers' },
                                { icon: Layers, label: 'Double VPN', desc: 'Multi-hop routing' }
                            ].map((perk, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-[#0f0a1f] border border-white/5 hover:border-amber-500/50 transition-colors group relative overflow-hidden" style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}>
                                    <div className="w-10 h-10 rounded bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                                        <perk.icon size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold font-display text-sm tracking-wide text-gray-200 group-hover:text-white">{perk.label}</h3>
                                        <p className="text-xs text-gray-500 font-mono">{perk.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Plan Selector (Mock) */}
                        <div className="flex gap-4 mb-8">
                            <button className="flex-1 py-3 border border-amber-500/20 bg-amber-500/5 rounded hover:bg-amber-500/10 transition-colors flex flex-col items-center gap-1">
                                <span className="text-[10px] font-mono text-gray-400">MONTHLY</span>
                                <span className="text-lg font-bold font-display text-amber-500">$9.99</span>
                            </button>
                            <button className="flex-1 py-3 border border-amber-500 bg-amber-500/20 rounded relative flex flex-col items-center gap-1">
                                <div className="absolute -top-2 bg-amber-500 text-black text-[9px] font-bold px-2 py-0.5 rounded-sm">BEST VALUE</div>
                                <span className="text-[10px] font-mono text-gray-300">YEARLY</span>
                                <span className="text-lg font-bold font-display text-white">$4.99<span className="text-xs font-sans font-normal text-gray-400">/mo</span></span>
                            </button>
                        </div>

                        <button onClick={handlePremiumSubscribe} className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-display font-black text-xl tracking-widest clip-corner-lg shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all active:scale-[0.98]" style={{ clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)' }}>
                            INITIATE UPGRADE
                        </button>
                    </div>
                )}
                
                {activeTab === 'settings' && (
                    <div className="px-5 py-6 animate-in slide-in-from-right-4 fade-in duration-300 pb-32">
                        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                            <div>
                                <h2 className="text-2xl font-display font-bold text-white tracking-widest">SYSTEM</h2>
                                <p className="text-[10px] text-cyan-500 font-mono tracking-wide">CONFIGURATION_MENU_V4.2</p>
                            </div>
                            <div className="w-10 h-10 bg-cyan-900/20 rounded flex items-center justify-center border border-cyan-500/30 animate-pulse">
                                <Settings size={20} className="text-cyan-400" />
                            </div>
                        </div>

                        {/* Connection Settings */}
                        <div className="mb-6">
                            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Network size={12} /> Connection Protocols
                            </h3>
                            <div className="space-y-3">
                                {/* Protocol Cycle */}
                                <div 
                                    onClick={cycleProtocol}
                                    className="flex items-center justify-between p-4 bg-[#0f0a1f] border border-white/5 hover:border-cyan-500/30 transition-all cursor-pointer group rounded-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <RefreshCw size={18} className="text-gray-500 group-hover:text-cyan-400 transition-colors" />
                                        <div>
                                            <div className="text-sm font-bold text-gray-200">Tunnel Protocol</div>
                                            <div className="text-[10px] text-gray-500 font-mono">Current: {settings.protocol}</div>
                                        </div>
                                    </div>
                                    <div className="bg-cyan-900/20 border border-cyan-500/20 px-3 py-1 text-cyan-400 font-mono text-xs font-bold rounded-sm">
                                        {settings.protocol}
                                    </div>
                                </div>
                                
                                {/* Kill Switch */}
                                <div 
                                    onClick={() => handleSettingToggle('killSwitch')}
                                    className={`flex items-center justify-between p-4 bg-[#0f0a1f] border transition-all cursor-pointer group rounded-sm ${settings.killSwitch ? 'border-red-500/50 shadow-[0_0_15px_-5px_rgba(239,68,68,0.3)]' : 'border-white/5'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <ShieldAlert size={18} className={`${settings.killSwitch ? 'text-red-500' : 'text-gray-500'} transition-colors`} />
                                        <div>
                                            <div className={`text-sm font-bold ${settings.killSwitch ? 'text-red-400' : 'text-gray-200'}`}>Kill Switch</div>
                                            <div className="text-[10px] text-gray-500 font-mono">Block traffic on disconnect</div>
                                        </div>
                                    </div>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${settings.killSwitch ? 'bg-red-500' : 'bg-gray-700'}`}>
                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${settings.killSwitch ? 'left-6' : 'left-1'}`}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* General Settings */}
                        <div className="mb-6">
                            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Smartphone size={12} /> App Preferences
                            </h3>
                            <div className="space-y-3">
                                <div 
                                    onClick={() => handleSettingToggle('pushNotifications')}
                                    className="flex items-center justify-between p-4 bg-[#0f0a1f] border border-white/5 hover:border-white/20 transition-all cursor-pointer group rounded-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <Bell size={18} className="text-gray-500 group-hover:text-white transition-colors" />
                                        <div className="text-sm font-bold text-gray-200">Notifications</div>
                                    </div>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${settings.pushNotifications ? 'bg-cyan-600' : 'bg-gray-700'}`}>
                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${settings.pushNotifications ? 'left-6' : 'left-1'}`}></div>
                                    </div>
                                </div>

                                <div 
                                    onClick={() => handleSettingToggle('autoLink')}
                                    className="flex items-center justify-between p-4 bg-[#0f0a1f] border border-white/5 hover:border-white/20 transition-all cursor-pointer group rounded-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <Zap size={18} className="text-gray-500 group-hover:text-white transition-colors" />
                                        <div className="text-sm font-bold text-gray-200">Auto-Link</div>
                                    </div>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${settings.autoLink ? 'bg-cyan-600' : 'bg-gray-700'}`}>
                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${settings.autoLink ? 'left-6' : 'left-1'}`}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-8 p-4 bg-[#0a0510] border border-white/5 rounded-sm flex items-center justify-between opacity-60">
                            <span className="text-[10px] text-gray-600 font-mono">DEVICE ID: A7X-99-PRO</span>
                            <span className="text-[10px] text-green-900 font-bold bg-green-500/20 px-2 py-0.5 rounded-full">SECURE</span>
                        </div>
                    </div>
                )}
            </main>

            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
    </div>
  );
}