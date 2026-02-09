import React from 'react';
import { Power } from 'lucide-react';
import { ConnectionStatus } from '../types';

interface ConnectButtonProps {
  status: ConnectionStatus;
  onClick: () => void;
}

export const ConnectButton: React.FC<ConnectButtonProps> = ({ status, onClick }) => {
  const isConnected = status === ConnectionStatus.CONNECTED;
  const isConnecting = status === ConnectionStatus.CONNECTING;

  // Determine styles based on state
  let ringColor = 'border-white/10';
  let glowColor = 'shadow-purple-500/20';
  let buttonBg = 'bg-slate-800';
  let iconColor = 'text-white/50';

  if (isConnecting) {
    ringColor = 'border-yellow-500/50';
    glowColor = 'shadow-yellow-500/40';
    buttonBg = 'bg-slate-800';
    iconColor = 'text-yellow-400';
  } else if (isConnected) {
    ringColor = 'border-brand-neon';
    glowColor = 'shadow-brand-neon/60';
    buttonBg = 'bg-brand-purple';
    iconColor = 'text-white';
  }

  return (
    <div className="relative flex items-center justify-center py-10">
      {/* Outer spinning ring for connecting state */}
      {isConnecting && (
        <div className="absolute w-48 h-48 border-4 border-t-yellow-400 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin-slow opacity-80"></div>
      )}
      
      {/* Outer pulsing ring for connected state */}
      {isConnected && (
         <div className="absolute w-48 h-48 rounded-full border border-purple-500/30 animate-ping opacity-20"></div>
      )}

      {/* Static decorative rings */}
      <div className={`w-40 h-40 rounded-full border-4 ${ringColor} flex items-center justify-center transition-all duration-500 relative bg-brand-surface/50 backdrop-blur-sm shadow-[0_0_40px_-10px] ${glowColor}`}>
        
        {/* Inner Button */}
        <button
          onClick={onClick}
          className={`w-28 h-28 rounded-full ${buttonBg} flex items-center justify-center shadow-inner transition-all duration-300 transform active:scale-95 group overflow-hidden relative`}
        >
           {/* Liquid fill effect could go here, simplified to gradient */}
           <div className={`absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>

          <Power 
            size={48} 
            className={`${iconColor} transition-colors duration-300 ${isConnecting ? 'animate-pulse' : ''}`} 
            strokeWidth={2.5}
          />
        </button>
      </div>

      {/* Status Label below button */}
      <div className="absolute -bottom-4 font-display font-bold tracking-widest text-lg">
        {status === ConnectionStatus.DISCONNECTED && <span className="text-gray-500">TAP TO START</span>}
        {status === ConnectionStatus.CONNECTING && <span className="text-yellow-400 animate-pulse">CONNECTING...</span>}
        {status === ConnectionStatus.CONNECTED && <span className="text-brand-neon drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">CONNECTED</span>}
      </div>
    </div>
  );
};
