import React from 'react';
import { Power, Shield, Lock, Unlock, Globe, Zap, Cpu, Activity } from 'lucide-react';
import { ConnectionStatus, Server } from '../types';

interface ConnectButtonProps {
  status: ConnectionStatus;
  onClick: () => void;
  message?: string;
  server: Server;
  accentColor?: string; // e.g. 'cyan-400'
}

export const ConnectButton: React.FC<ConnectButtonProps> = ({ status, onClick, message, server, accentColor = 'cyan-400' }) => {
  const isConnected = status === ConnectionStatus.CONNECTED;
  const isConnecting = status === ConnectionStatus.CONNECTING;

  // Determine main accent color based on status or props
  // Connected = Cyan (Speed), Connecting = Amber (Caution), Disconnected = White/Red
  const mainColor = isConnected ? 'cyan' : isConnecting ? 'amber' : 'white';
  const shadowColor = isConnected ? '#06b6d4' : isConnecting ? '#fbbf24' : '#ffffff';

  return (
    <div className="relative flex flex-col items-center justify-center py-6 overflow-visible">
      
      {/* --- REACTOR CORE --- */}
      <div className="relative flex items-center justify-center mb-10 w-80 h-80 group">
        
        {/* Core Glow (Ambience) */}
        <div className={`absolute inset-0 rounded-full blur-[60px] opacity-40 transition-colors duration-700 ${isConnected ? 'bg-cyan-500' : isConnecting ? 'bg-amber-500' : 'bg-transparent'}`}></div>

        {/* Outer Data Ring (Static with Ticks) */}
        <div className="absolute w-[300px] h-[300px] rounded-full border border-white/5 flex items-center justify-center">
            {/* Compass Ticks */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <div 
                    key={deg}
                    className="absolute w-1 h-3 bg-white/20 origin-bottom"
                    style={{ 
                        top: '50%', 
                        left: '50%', 
                        transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-148px)` 
                    }}
                ></div>
            ))}
        </div>

        {/* Rotating Segmented Ring 1 (Slow) */}
        <div className={`absolute w-[260px] h-[260px] rounded-full border border-transparent border-t-white/20 border-b-white/20 ${isConnected ? 'animate-spin-slow border-t-cyan-500/50 border-b-cyan-500/50' : isConnecting ? 'animate-spin border-t-amber-500/50' : 'opacity-30'}`}></div>

        {/* Rotating Segmented Ring 2 (Fast Reverse) */}
        <div className={`absolute w-[230px] h-[230px] rounded-full border-2 border-dashed border-white/10 ${isConnecting ? 'animate-spin-reverse-fast opacity-80' : 'animate-[spin_20s_linear_infinite_reverse] opacity-40'}`}></div>

        {/* Inner Shield / Trigger Button */}
        <div className="relative z-20">
            {/* Shockwave Ripple */}
            <div className={`absolute inset-0 rounded-full bg-white/10 ${isConnecting ? 'animate-ping' : ''}`}></div>
            
            <button
                onClick={onClick}
                disabled={isConnecting}
                className={`
                    w-44 h-44 rounded-full 
                    bg-[#0a0510]
                    flex items-center justify-center relative overflow-hidden
                    transition-all duration-300
                    border-4
                    group-hover:scale-[1.02] active:scale-95
                    shadow-[0_0_30px_-10px_rgba(0,0,0,1)]
                    ${isConnected 
                        ? 'border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.4)]' 
                        : isConnecting 
                            ? 'border-amber-400 shadow-[0_0_40px_rgba(251,191,36,0.4)]' 
                            : 'border-white/10 group-hover:border-white/30'
                    }
                `}
            >
                {/* Internal Grid/Hex Pattern */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                {/* Inner Spinner (Active State) */}
                {isConnected && (
                    <div className="absolute inset-0 border-[30px] border-cyan-500/10 border-t-cyan-500/40 rounded-full animate-spin"></div>
                )}

                {/* Central Icon */}
                <div className="relative z-10 flex flex-col items-center gap-1">
                    {isConnected ? (
                        <>
                            <Shield size={48} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" strokeWidth={2} />
                            <span className="text-[10px] font-display font-bold text-cyan-400 tracking-widest animate-pulse">SECURE</span>
                        </>
                    ) : (
                        <>
                            <Power 
                                size={48} 
                                className={`${isConnecting ? 'text-amber-400 animate-pulse' : 'text-gray-500 group-hover:text-white'} transition-colors duration-300`} 
                                strokeWidth={2}
                            />
                            <span className={`text-[10px] font-display font-bold tracking-widest ${isConnecting ? 'text-amber-400' : 'text-gray-600 group-hover:text-gray-400'}`}>
                                {isConnecting ? 'INIT' : 'START'}
                            </span>
                        </>
                    )}
                </div>
            </button>
            
            {/* Decorative Side Pins */}
            <div className={`absolute top-1/2 -left-3 w-2 h-8 bg-[#151025] border border-white/20 transform -translate-y-1/2 rounded-l ${isConnected ? 'border-cyan-500 bg-cyan-900' : ''}`}></div>
            <div className={`absolute top-1/2 -right-3 w-2 h-8 bg-[#151025] border border-white/20 transform -translate-y-1/2 rounded-r ${isConnected ? 'border-cyan-500 bg-cyan-900' : ''}`}></div>
        </div>
      </div>

      {/* --- STATUS READOUT --- */}
      <div className="flex flex-col items-center justify-start w-full px-6 min-h-[100px]">
        {status === ConnectionStatus.DISCONNECTED && (
             <div className="text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <h3 className="font-display font-bold text-2xl text-white/30 tracking-[0.2em] mb-1 scale-y-90">
                     SYSTEM IDLE
                 </h3>
                 <div className="flex items-center gap-2 justify-center text-xs text-gray-600 font-mono tracking-widest">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                    WAITING FOR INPUT
                 </div>
             </div>
        )}
        
        {status === ConnectionStatus.CONNECTING && (
            <div className="flex flex-col items-center w-full max-w-[240px]">
                <span className="font-display font-bold tracking-[0.1em] text-lg text-amber-400 uppercase animate-pulse mb-2 text-shadow-glow">
                    {message || 'INITIALIZING'}
                </span>
                {/* Progress Bar */}
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
                    <div className="h-full bg-amber-400 w-1/2 animate-[shimmer_1s_infinite]"></div>
                </div>
                <div className="w-full flex justify-between text-[9px] text-amber-500/70 font-mono mt-1">
                    <span>SEQ_01</span>
                    <span>LOADING...</span>
                </div>
            </div>
        )}
        
        {status === ConnectionStatus.CONNECTED && (
            <div className="flex flex-col items-center w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Hero Status */}
                <div className="relative mb-6 text-center">
                    <h3 className="font-display font-black text-4xl text-transparent bg-clip-text bg-gradient-to-b from-cyan-200 to-cyan-500 tracking-[0.1em] drop-shadow-[0_0_15px_rgba(6,182,212,0.6)] scale-y-90 italic">
                        CONNECTED
                    </h3>
                    <div className="flex items-center justify-center gap-2 mt-1">
                        <div className="h-[2px] w-8 bg-cyan-500/50"></div>
                        <span className="text-[10px] text-cyan-400 font-mono tracking-[0.2em]">ENCRYPTED CHANNEL</span>
                        <div className="h-[2px] w-8 bg-cyan-500/50"></div>
                    </div>
                </div>

                {/* Telemetry Pills */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 px-3 py-1 bg-cyan-900/20 border border-cyan-500/30 rounded-sm skew-x-[-10deg]">
                        <Zap size={10} className="text-amber-400 skew-x-[10deg]" fill="currentColor" />
                        <span className="font-tech text-sm font-bold text-cyan-100 skew-x-[10deg]">{server.ping}ms</span>
                    </div>

                    <div className="flex items-center gap-2 px-3 py-1 bg-purple-900/20 border border-purple-500/30 rounded-sm skew-x-[-10deg]">
                        <Globe size={10} className="text-purple-400 skew-x-[10deg]" />
                        <span className="font-tech text-sm font-bold text-purple-100 skew-x-[10deg]">{server.country.substring(0, 3).toUpperCase()}</span>
                    </div>

                    <div className="flex items-center gap-2 px-3 py-1 bg-rose-900/20 border border-rose-500/30 rounded-sm skew-x-[-10deg]">
                        <Lock size={10} className="text-rose-400 skew-x-[10deg]" />
                        <span className="font-tech text-xs font-bold text-rose-100 skew-x-[10deg]">AES</span>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};