import React from 'react';
import { Crown, Zap, ChevronRight } from 'lucide-react';

interface PremiumBannerProps {
  onClick?: () => void;
}

export const PremiumBanner: React.FC<PremiumBannerProps> = ({ onClick }) => {
  return (
    <div onClick={onClick} className="mx-4 mt-6 relative group cursor-pointer">
      
      {/* Background with clipped corners */}
      <div 
        className="relative bg-gradient-to-r from-amber-900/40 via-[#1a1005] to-amber-900/20 border border-amber-500/30 overflow-hidden transition-all duration-300 group-hover:border-amber-500/60"
        style={{ clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)' }}
      >
        
        {/* Animated Sweep */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] skew-x-[-20deg]"></div>
        
        <div className="p-4 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center transform skew-x-[-10deg] shadow-lg border border-amber-400">
                    <Crown size={20} className="text-black transform skew-x-[10deg]" strokeWidth={2.5} />
                </div>
                
                <div>
                    <h3 className="font-display font-black text-white text-lg tracking-wider italic leading-none">
                        ELITE <span className="text-amber-500">PASS</span>
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-mono text-amber-400/80 bg-amber-900/30 px-1 border border-amber-500/20">UNCAPPED SPEED</span>
                        <span className="text-[10px] font-mono text-gray-500">|</span>
                        <span className="text-[10px] font-mono text-amber-400/80">NO ADS</span>
                    </div>
                </div>
            </div>
            
            <div className="text-amber-500 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                 <ChevronRight size={24} />
            </div>
        </div>
      </div>
    </div>
  );
};