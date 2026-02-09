import React from 'react';
import { Home, Globe, Zap, Settings } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'servers', icon: Globe, label: 'Servers' },
    { id: 'premium', icon: Zap, label: 'Premium' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0f0518]/90 backdrop-blur-xl border-t border-white/5 pb-6 pt-2 px-6 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as Tab)}
              className="flex flex-col items-center gap-1 p-2 relative group"
            >
              <div className={`
                p-2 rounded-xl transition-all duration-300
                ${isActive ? 'bg-brand-purple text-white shadow-[0_0_15px_rgba(109,40,217,0.5)] translate-y-[-5px]' : 'text-gray-500 hover:text-gray-300'}
              `}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-medium tracking-wide transition-colors ${isActive ? 'text-white' : 'text-gray-600'}`}>
                {item.label}
              </span>
              
              {/* Active Indicator Dot */}
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-brand-neon rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
