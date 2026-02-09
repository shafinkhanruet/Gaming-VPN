import React from 'react';
import { Bell, Menu, Activity, Shield } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
  onNotificationClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, onNotificationClick }) => {
  return (
    <div className="sticky top-0 z-50">
      {/* Cyber Glass Header */}
      <div className="px-5 py-4 bg-[#05020a]/90 border-b border-white/10 backdrop-blur-md relative">
        
        {/* Scanning Bottom Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5 overflow-hidden">
            <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-[shimmer_3s_infinite]"></div>
        </div>

        <div className="flex items-center justify-between relative z-10">
            <button onClick={onMenuClick} className="p-1 text-gray-400 hover:text-white active:scale-95 transition-transform">
                <Menu size={20} />
            </button>

            <div className="flex items-center gap-2">
                <Shield size={16} className="text-purple-500" fill="currentColor" />
                <h1 className="text-lg font-display font-black tracking-wider text-white italic">
                GAMING<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">PRO</span>
                </h1>
            </div>

            <div 
                onClick={onNotificationClick}
                className="relative cursor-pointer group p-1 active:scale-95 transition-transform"
            >
                <Bell size={20} className="text-gray-400 group-hover:text-white transition-colors" />
                {/* Tech Dot */}
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-sm shadow-[0_0_5px_#ef4444]"></span>
            </div>
        </div>
      </div>
    </div>
  );
};