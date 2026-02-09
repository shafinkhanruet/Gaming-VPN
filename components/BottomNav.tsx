import React from 'react';
import { Home, Globe, Zap, Settings } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'CMD' },
    { id: 'servers', icon: Globe, label: 'NET' },
    { id: 'premium', icon: Zap, label: 'PRO' },
    { id: 'settings', icon: Settings, label: 'SYS' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Angled Background Container */}
      <div 
        className="bg-[#0a0510]/95 backdrop-blur-xl border-t border-white/10 px-6 pb-6 pt-2 shadow-[0_-10px_40px_-10px_rgba(0,0,0,1)]"
      >
        <div className="flex items-center justify-between max-w-sm mx-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id as Tab)}
                className={`
                  relative flex flex-col items-center justify-center w-16 h-14 group
                  transition-all duration-300
                `}
              >
                {isActive && (
                  <>
                     {/* Active Indicator Scan */}
                     <div className="absolute -top-2 w-10 h-[2px] bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
                     <div className="absolute top-0 w-8 h-8 bg-cyan-500/10 blur-xl rounded-full"></div>
                  </>
                )}
                
                <div className={`relative z-10 transition-all duration-300 ${isActive ? '-translate-y-1' : ''}`}>
                   <Icon 
                      size={20} 
                      className={`transition-colors duration-300 ${isActive ? 'text-cyan-400' : 'text-gray-600 group-hover:text-gray-400'}`} 
                   />
                </div>
                
                <span className={`text-[9px] font-display font-bold mt-1 tracking-widest ${isActive ? 'text-cyan-400' : 'text-gray-700'}`}>
                    {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};