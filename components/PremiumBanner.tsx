import React from 'react';
import { Crown, Zap } from 'lucide-react';

export const PremiumBanner: React.FC = () => {
  return (
    <div className="mx-6 mt-6 relative overflow-hidden rounded-2xl bg-gradient-to-r from-yellow-600 to-yellow-400 p-0.5 group cursor-pointer shadow-lg shadow-yellow-900/20 hover:shadow-yellow-600/20 transition-all">
      <div className="absolute inset-0 bg-white/20 blur-xl group-hover:opacity-75 transition-opacity opacity-0"></div>
      
      <div className="relative bg-gray-900 rounded-2xl p-4 flex items-center justify-between overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        
        <div className="flex items-center gap-3 z-10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg">
            <Crown size={24} className="text-black" fill="black" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-lg leading-tight">Go Premium</h3>
            <p className="text-gray-400 text-xs">Unlock 100+ Pro Servers & No Ads</p>
          </div>
        </div>

        <button className="z-10 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded-lg text-sm flex items-center gap-1 transition-colors">
          Upgrade <Zap size={14} fill="black" />
        </button>
      </div>
    </div>
  );
};
