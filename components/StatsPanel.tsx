import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Clock, Globe } from 'lucide-react';
import { ConnectionStatus, UserStats } from '../types';

interface StatsPanelProps {
  status: ConnectionStatus;
  stats: UserStats;
  currentIP: string;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ status, stats, currentIP }) => {
  const [displayedStats, setDisplayedStats] = useState(stats);

  // Animate numbers for a "live" feel
  useEffect(() => {
    if (status !== ConnectionStatus.CONNECTED) {
      setDisplayedStats({ downloadSpeed: 0, uploadSpeed: 0, duration: 0 });
      return;
    }
    
    const interval = setInterval(() => {
        // Fluctuate speeds slightly to look real
        setDisplayedStats({
            downloadSpeed: stats.downloadSpeed + (Math.random() * 2 - 1),
            uploadSpeed: stats.uploadSpeed + (Math.random() * 1 - 0.5),
            duration: stats.duration
        });
    }, 1000);
    return () => clearInterval(interval);
  }, [status, stats]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full px-6 mt-8">
      {/* Speed Cards */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Download */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 bg-green-500/10 w-20 h-20 rounded-full blur-xl group-hover:bg-green-500/20 transition-all"></div>
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-green-500/20 p-1.5 rounded-lg">
              <ArrowDown size={16} className="text-green-400" />
            </div>
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Download</span>
          </div>
          <div className="text-2xl font-display font-bold text-white">
            {displayedStats.downloadSpeed.toFixed(1)} <span className="text-sm font-sans text-gray-500 font-normal">Mb/s</span>
          </div>
        </div>

        {/* Upload */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 bg-orange-500/10 w-20 h-20 rounded-full blur-xl group-hover:bg-orange-500/20 transition-all"></div>
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-orange-500/20 p-1.5 rounded-lg">
              <ArrowUp size={16} className="text-orange-400" />
            </div>
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Upload</span>
          </div>
          <div className="text-2xl font-display font-bold text-white">
            {displayedStats.uploadSpeed.toFixed(1)} <span className="text-sm font-sans text-gray-500 font-normal">Mb/s</span>
          </div>
        </div>
      </div>

      {/* Info Strip */}
      <div className="bg-brand-surface rounded-xl p-3 flex justify-between items-center border border-white/5">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-purple/20 rounded-full">
                <Globe size={18} className="text-brand-neon" />
            </div>
            <div>
                <p className="text-[10px] text-gray-400 uppercase">Virtual IP</p>
                <p className="font-mono text-sm text-gray-200">{status === ConnectionStatus.CONNECTED ? currentIP : '---.---.---.---'}</p>
            </div>
        </div>
        <div className="h-8 w-px bg-white/10"></div>
        <div className="flex items-center gap-3 pr-2">
             <div className="text-right">
                <p className="text-[10px] text-gray-400 uppercase">Session Time</p>
                <p className="font-mono text-sm text-brand-accent">{status === ConnectionStatus.CONNECTED ? formatTime(stats.duration) : '00:00:00'}</p>
            </div>
            <div className="p-2 bg-yellow-500/10 rounded-full">
                <Clock size={18} className="text-yellow-500" />
            </div>
        </div>
      </div>
    </div>
  );
};
