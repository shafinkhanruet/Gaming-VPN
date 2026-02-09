import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Activity } from 'lucide-react';
import { ConnectionStatus, UserStats } from '../types';

interface StatsPanelProps {
  status: ConnectionStatus;
  stats: UserStats;
  currentIP: string;
}

// Tactical Scanning Graph
const HUDGraph = ({ color, active }: { color: string; active: boolean }) => {
    return (
        <div className="flex items-end gap-[2px] h-8 w-full mt-2 relative overflow-hidden">
            {/* Scanline Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-[50%] h-full animate-[shimmer_2s_infinite] pointer-events-none"></div>
            
            {[...Array(20)].map((_, i) => (
                <div 
                    key={i} 
                    className={`w-1 rounded-[1px] transition-all duration-300 ${active ? color : 'bg-white/5'}`}
                    style={{ 
                        height: active ? `${Math.random() * 80 + 10}%` : '10%',
                        opacity: active ? (i % 2 === 0 ? 0.8 : 0.5) : 0.1,
                    }}
                ></div>
            ))}
        </div>
    );
};

export const StatsPanel: React.FC<StatsPanelProps> = ({ status, stats, currentIP }) => {
  const [displayedStats, setDisplayedStats] = useState(stats);

  useEffect(() => {
    if (status !== ConnectionStatus.CONNECTED) {
      setDisplayedStats({ downloadSpeed: 0, uploadSpeed: 0, duration: 0 });
      return;
    }
    const interval = setInterval(() => {
        setDisplayedStats({
            downloadSpeed: stats.downloadSpeed + (Math.random() * 15 - 5),
            uploadSpeed: stats.uploadSpeed + (Math.random() * 5 - 2),
            duration: stats.duration
        });
    }, 800);
    return () => clearInterval(interval);
  }, [status, stats]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isActive = status === ConnectionStatus.CONNECTED;

  return (
    <div className="w-full px-4 mt-2 mb-20">
      
      {/* HUD Container */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        
        {/* DOWNLOAD HUD */}
        <div className="relative group">
            <div 
                className={`
                    relative h-full bg-[#0f0a15]/90 border border-white/10 p-4 transition-all duration-300
                    ${isActive ? 'border-cyan-500/50 shadow-[0_0_15px_-5px_rgba(6,182,212,0.3)]' : ''}
                `}
                style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
            >
                {/* Decorative Corner Trim */}
                <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 transition-colors ${isActive ? 'border-cyan-500' : 'border-white/10'}`}></div>
                <div className={`absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 transition-colors ${isActive ? 'border-cyan-500' : 'border-white/10'}`}></div>

                <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-display font-bold text-gray-500 tracking-widest">DL_SPEED</span>
                    {isActive && <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_5px_#06b6d4]"></div>}
                </div>

                <div className="flex items-baseline gap-1 mb-1">
                    <span className={`text-3xl font-tech font-bold italic tracking-tighter ${isActive ? 'text-white' : 'text-white/20'}`}>
                        {isActive ? displayedStats.downloadSpeed.toFixed(1) : '00.0'}
                    </span>
                    <span className="text-[9px] text-gray-500 font-bold">MBPS</span>
                </div>
                
                <HUDGraph color="bg-cyan-400" active={isActive} />
            </div>
        </div>

        {/* UPLOAD HUD */}
        <div className="relative group">
            <div 
                className={`
                    relative h-full bg-[#0f0a15]/90 border border-white/10 p-4 transition-all duration-300
                    ${isActive ? 'border-rose-500/50 shadow-[0_0_15px_-5px_rgba(244,63,94,0.3)]' : ''}
                `}
                style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
            >
                {/* Decorative Corner Trim */}
                <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 transition-colors ${isActive ? 'border-rose-500' : 'border-white/10'}`}></div>
                <div className={`absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 transition-colors ${isActive ? 'border-rose-500' : 'border-white/10'}`}></div>

                <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-display font-bold text-gray-500 tracking-widest">UL_SPEED</span>
                    {isActive && <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse shadow-[0_0_5px_#f43f5e]"></div>}
                </div>

                <div className="flex items-baseline gap-1 mb-1">
                    <span className={`text-3xl font-tech font-bold italic tracking-tighter ${isActive ? 'text-white' : 'text-white/20'}`}>
                        {isActive ? displayedStats.uploadSpeed.toFixed(1) : '00.0'}
                    </span>
                    <span className="text-[9px] text-gray-500 font-bold">MBPS</span>
                </div>

                 <HUDGraph color="bg-rose-400" active={isActive} />
            </div>
        </div>
      </div>

      {/* SESSION & IP STRIP */}
      <div className="flex items-center gap-1">
          <div className="flex-1 bg-[#0f0a15] border border-white/10 p-2 flex items-center justify-between px-3 relative overflow-hidden">
               {isActive && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-purple-500"></div>}
               <span className="text-[9px] font-bold text-gray-600 tracking-widest">REAL_IP</span>
               <span className={`font-mono text-[10px] ${isActive ? 'text-purple-400' : 'text-gray-700'}`}>
                   {isActive ? 'HIDDEN' : currentIP}
               </span>
          </div>
          
          <div className="flex-1 bg-[#0f0a15] border border-white/10 p-2 flex items-center justify-between px-3 relative overflow-hidden">
               {isActive && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-amber-500"></div>}
               <span className="text-[9px] font-bold text-gray-600 tracking-widest">DURATION</span>
               <span className={`font-mono text-[10px] ${isActive ? 'text-amber-400' : 'text-gray-700'}`}>
                   {isActive ? formatTime(stats.duration) : '--:--:--'}
               </span>
          </div>
      </div>
    </div>
  );
};