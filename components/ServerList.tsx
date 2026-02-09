import React from 'react';
import { Server } from '../types';
import { Signal, Crown, Check } from 'lucide-react';

interface ServerListProps {
  servers: Server[];
  selectedServer: Server;
  onSelect: (server: Server) => void;
}

export const ServerList: React.FC<ServerListProps> = ({ servers, selectedServer, onSelect }) => {
  return (
    <div className="flex flex-col gap-3 px-6 pb-24 animate-in slide-in-from-bottom-10 fade-in duration-500">
      <h2 className="text-lg font-display font-bold text-white mb-2 flex items-center gap-2">
        <span className="text-brand-neon">Region</span> Selection
      </h2>
      
      {servers.map((server) => {
        const isSelected = selectedServer.id === server.id;
        
        // Ping color logic
        let pingColor = 'text-green-500';
        if (server.ping > 100) pingColor = 'text-yellow-500';
        if (server.ping > 200) pingColor = 'text-red-500';

        return (
          <button
            key={server.id}
            onClick={() => onSelect(server)}
            className={`
              relative flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 group
              ${isSelected 
                ? 'bg-gradient-to-r from-brand-purple/20 to-brand-purple/5 border-brand-purple/50 shadow-[0_0_15px_-5px_rgba(168,85,247,0.3)]' 
                : 'bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10'
              }
            `}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl filter drop-shadow-md">{server.flag}</span>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <h3 className={`font-bold font-tech text-lg ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                    {server.country}
                  </h3>
                  {server.isPremium && (
                    <span className="bg-yellow-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      <Crown size={10} fill="black" /> PRO
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{server.region} • Optimized for Gaming</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className={`font-mono text-sm font-bold ${pingColor}`}>{server.ping} ms</span>
                <Signal size={14} className={pingColor} />
              </div>
              
              <div className={`
                w-6 h-6 rounded-full flex items-center justify-center border-2
                ${isSelected ? 'bg-brand-purple border-brand-purple' : 'border-gray-600 bg-transparent'}
              `}>
                {isSelected && <Check size={14} className="text-white" />}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
