import React from 'react';
import { Server } from '../types';
import { Crown, Check, Zap, Globe, Router, Signal } from 'lucide-react';

interface ServerListProps {
  servers: Server[];
  selectedServer: Server;
  onSelect: (server: Server) => void;
}

export const ServerList: React.FC<ServerListProps> = ({ servers, selectedServer, onSelect }) => {
  // Find server with lowest ping
  const fastestServer = servers.reduce((prev, curr) => 
    (prev.ping < curr.ping ? prev : curr), servers[0]);

  const isFastestSelected = selectedServer.id === fastestServer.id;

  // Sort servers by ping (lowest first)
  const sortedServers = [...servers].sort((a, b) => a.ping - b.ping);

  return (
    <div className="flex flex-col gap-3 px-6 pb-32 pt-4 animate-in slide-in-from-bottom-10 fade-in duration-500">
      
      {/* Smart Routing Header */}
      <div className="flex items-center gap-2 mb-2 pb-1 border-b border-white/10">
        <Zap size={14} className="text-brand-accent fill-brand-accent" />
        <h2 className="text-xs font-display font-bold text-gray-400 uppercase tracking-widest">
          SMART ROUTING
        </h2>
      </div>
      
      {/* Auto Select Hero Card - Clean Glass */}
      <button
        onClick={() => onSelect(fastestServer)}
        className={`
          relative group w-full p-[1px] rounded-2xl transition-all duration-300 overflow-hidden
          ${isFastestSelected ? 'shadow-lg shadow-brand-neon/10' : ''}
        `}
      >
         {/* Sharp Gradient Border */}
         <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_340deg,theme(colors.brand.neon)_360deg)] animate-spin-slow opacity-80"></div>
         
         {/* Inner Content - Clean Dark Panel */}
         <div className="relative w-full h-full bg-[#13111C] rounded-[15px] p-5 flex items-center justify-between z-10 border border-white/5 backdrop-blur-xl">
             
             {/* Subtle Sweep */}
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer pointer-events-none"></div>

             <div className="flex items-center gap-4 relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-brand-accent to-orange-600 text-white shadow-md transition-transform duration-500 border border-white/20`}>
                    <Router size={28} />
                </div>
                <div className="text-left">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold font-display text-xl tracking-wide text-white">
                        AUTO SELECT
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] bg-brand-accent/10 text-brand-accent px-2 py-0.5 rounded font-bold tracking-wider border border-brand-accent/20">RECOMMENDED</span>
                        <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                        <p className="text-xs text-gray-400 font-mono flex items-center gap-1">
                             <Signal size={10} className="text-green-500" />
                             {fastestServer.ping}ms
                        </p>
                    </div>
                </div>
             </div>
             
             <div className="relative z-10">
                 <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                    ${isFastestSelected 
                        ? 'bg-brand-neon text-white shadow-md' 
                        : 'bg-white/5 text-transparent border border-white/10 group-hover:border-white/30'
                    }
                  `}>
                    <Check size={20} strokeWidth={3} />
                  </div>
             </div>
         </div>
      </button>

      {/* Global Nodes Header */}
      <div className="flex items-center justify-between mt-4 mb-2 px-1">
         <h2 className="text-xs font-display font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
             <Globe size={12} className="text-brand-cyan" /> Global Nodes
         </h2>
         <span className="text-[10px] font-mono text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-full border border-brand-cyan/20">
            {servers.length} ONLINE
         </span>
      </div>
      
      {sortedServers.map((server) => {
        const isSelected = selectedServer.id === server.id;
        
        let pingColor = 'text-brand-cyan';
        let pingBarColor = 'bg-brand-cyan';
        let pingLevel = 3;
        
        if (server.ping > 100) { 
            pingColor = 'text-brand-purple'; 
            pingBarColor = 'bg-brand-purple'; 
            pingLevel = 2; 
        }
        if (server.ping > 200) { 
            pingColor = 'text-orange-500'; 
            pingBarColor = 'bg-orange-500'; 
            pingLevel = 1; 
        }

        return (
          <button
            key={server.id}
            onClick={() => onSelect(server)}
            className={`
              relative flex items-center justify-between p-4 rounded-xl transition-all duration-200 group overflow-hidden
              ${isSelected 
                ? 'bg-[#1A1625] border border-brand-neon/40 shadow-md' 
                : 'bg-[#13111C]/60 border border-white/5 hover:bg-[#1A1625] hover:border-brand-purple/20'
              }
            `}
          >
            {/* Left Edge Bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${isSelected ? 'bg-brand-neon' : 'bg-transparent'}`}></div>

            <div className="flex items-center gap-4 relative z-10 pl-2">
              <div className="w-10 h-7 flex-shrink-0 relative overflow-hidden rounded shadow-sm border border-white/10">
                  <img src={server.flag} alt={server.country} className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <h3 className={`font-bold font-tech text-lg tracking-wide ${isSelected ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                    {server.country.toUpperCase()}
                  </h3>
                  {server.isPremium && (
                    <div className="bg-yellow-500 text-black text-[9px] font-bold px-1.5 rounded-sm flex items-center gap-0.5 shadow-sm">
                      <Crown size={8} fill="black" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[9px] px-2 py-0.5 rounded text-xs font-medium border ${isSelected ? 'bg-brand-neon/10 text-brand-neon border-brand-neon/20' : 'bg-white/5 text-gray-500 border-white/5'}`}>
                        {server.region}
                    </span>
                    <span className="text-[10px] text-gray-600 font-mono">#{server.id}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1.5">
                     <span className={`font-mono text-sm font-bold ${pingColor}`}>{server.ping}</span>
                     <span className={`text-[10px] ${pingColor} opacity-70`}>ms</span>
                </div>
                {/* Crisp Signal Bars */}
                <div className="flex items-end gap-[2px] h-3 mt-1 justify-end">
                    {[...Array(3)].map((_, i) => (
                        <div 
                            key={i} 
                            className={`w-1.5 rounded-[1px] transition-all duration-500 ${i < pingLevel ? pingBarColor : 'bg-white/10'}`}
                            style={{ height: `${(i + 1) * 33}%` }}
                        ></div>
                    ))}
                </div>
              </div>
              
              {isSelected && (
                  <div className="w-2 h-2 rounded-full bg-brand-neon shadow-sm"></div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};