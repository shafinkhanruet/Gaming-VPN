import React from 'react';
import { Menu, User } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="flex items-center justify-between px-6 py-5 sticky top-0 z-50 bg-[#05020a]/80 backdrop-blur-md">
      <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
        <Menu className="text-white" size={24} />
      </button>
      
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-gradient-to-tr from-brand-purple to-brand-neon flex items-center justify-center font-display font-bold text-xl italic shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            G
        </div>
        <h1 className="text-xl font-display font-bold tracking-wider">
          GAMERS <span className="text-brand-neon">VPN</span>
        </h1>
      </div>

      <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors relative">
        <User className="text-white" size={24} />
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-black"></span>
      </button>
    </div>
  );
};
