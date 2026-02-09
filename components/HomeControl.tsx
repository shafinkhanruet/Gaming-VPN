import React from 'react';
import { ConnectionStatus, Server } from '../types';
import { ChevronRight, AlertTriangle } from 'lucide-react';

interface HomeControlProps {
  status: ConnectionStatus;
  onToggle: () => void;
  selectedServer: Server;
  currentIP: string;
  onSelectLocation: () => void;
}

export const HomeControl: React.FC<HomeControlProps> = ({ 
  status, 
  onToggle, 
  selectedServer, 
  currentIP,
  onSelectLocation
}) => {
  const isConnected = status === ConnectionStatus.CONNECTED;
  const isConnecting = status === ConnectionStatus.CONNECTING;

  return (
    <div className="relative mx-6 mt-auto mb-6">
        {/* Gradient Border Container */}
        <div className="p-[2px] rounded-3xl bg-gradient-to-b from-brand-purple to-red-500/50 shadow-[0_0_30px_-10px_rgba(124,58,237,0.5)]">
            <div className="bg-[#0a0514] rounded-[22px] p-6 relative overflow-hidden">
                
                {/* Background Glow inside card */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand-purple/20 to-transparent opacity-50 pointer-events-none"></div>

                {/* Top Section: Status & Toggle */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-gray-400 text-sm mb-1">Your network is</p>
                        <h2 className={`text-2xl font-bold tracking-wide ${isConnected ? 'text-green-500' : 'text-red-500'}`}>
                            {isConnected ? 'Protected' : isConnecting ? 'Connecting...' : 'Unprotected'}
                        </h2>
                    </div>
                    
                    {/* Toggle Switch */}
                    <button 
                        onClick={onToggle}
                        disabled={isConnecting}
                        className={`
                            relative w-20 h-10 rounded-full transition-all duration-300 shadow-inner
                            ${isConnected ? 'bg-white' : 'bg-slate-700'}
                        `}
                    >
                        <div className={`
                            absolute top-1 left-1 w-8 h-8 rounded-full shadow-md transition-all duration-300 flex items-center justify-center
                            ${isConnected 
                                ? 'translate-x-10 bg-brand-purple' 
                                : 'translate-x-0 bg-white'
                            }
                        `}>
                            <div className="w-3 h-3 border-2 border-current rounded-full border-t-transparent animate-spin-slow opacity-0"></div>
                            <svg className={`w-4 h-4 ${isConnected ? 'text-white' : 'text-slate-700'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                    </button>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-white/10 mb-6"></div>

                {/* Location Selector */}
                <div className="flex items-center justify-between mb-6 group cursor-pointer" onClick={onSelectLocation}>
                    <div>
                        <p className="text-gray-500 text-xs mb-1">Your location</p>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-6 rounded overflow-hidden relative shadow-sm">
                                <img src={selectedServer.flag} alt={selectedServer.country} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="font-bold text-white text-lg leading-tight">{selectedServer.country}</p>
                                <p className="text-gray-500 text-xs">{currentIP}</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 group-hover:text-white transition-colors">
                        <span className="text-sm">Select</span>
                        <ChevronRight size={16} />
                    </div>
                </div>

                {/* Warning Footer */}
                {!isConnected && (
                    <div className="flex items-center gap-2 text-red-400/80 bg-red-500/10 p-2 rounded-lg border border-red-500/10">
                        <AlertTriangle size={14} className="shrink-0" />
                        <span className="text-[10px] font-medium">Internet provider can track your activity</span>
                    </div>
                )}
                 {isConnected && (
                    <div className="flex items-center gap-2 text-green-400/80 bg-green-500/10 p-2 rounded-lg border border-green-500/10">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-[10px] font-medium">Connection is encrypted and secure</span>
                    </div>
                )}

            </div>
        </div>
    </div>
  );
};