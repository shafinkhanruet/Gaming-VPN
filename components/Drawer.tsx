import React from 'react';
import { CreditCard, Settings, Star, Share2, FileText, Lock, HelpCircle, Mail, Info, ChevronRight } from 'lucide-react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onItemClick: (item: string) => void;
}

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, onItemClick }) => {
  return (
    <>
      {/* Backdrop - Solid opacity instead of blur */}
      <div 
        className={`fixed inset-0 bg-black/80 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Drawer Panel */}
      <div className={`fixed top-0 left-0 w-[80%] max-w-[320px] h-full bg-[#0a0514] z-50 transition-transform duration-300 border-r border-white/10 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Header Card */}
        <div className="p-6">
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-white/10 shadow-lg overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/20 blur-xl rounded-full"></div>
                
                <div className="w-12 h-12 bg-[#1a1525] rounded-xl flex items-center justify-center mb-3 border border-brand-purple/30 shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                    <span className="text-2xl">🎮</span>
                </div>
                
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    Gaming VPN Pro 
                    <span className="text-blue-400 text-[10px] bg-blue-500/20 px-1 py-0.5 rounded-full border border-blue-500/30">✓</span>
                </h2>
                
                <div className="flex items-center gap-3 text-[10px] text-gray-300 font-medium">
                    <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-brand-neon"></span> Secure</span>
                    <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-brand-purple"></span> Fast</span>
                    <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></span> Private</span>
                </div>
                
                <div className="mt-4 text-[10px] text-gray-500 flex items-center gap-1">
                    <Info size={10} /> Version 4.2.0 (Stable)
                </div>
            </div>
        </div>

        {/* Menu Items */}
        <div className="px-4 pb-6 overflow-y-auto h-[calc(100vh-220px)] no-scrollbar">
            
            <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 mt-2">General</p>
            <MenuItem icon={CreditCard} label="Subscription" onClick={() => onItemClick('Subscription')} />
            <MenuItem icon={Settings} label="Settings" onClick={() => onItemClick('Settings')} />
            <MenuItem icon={Star} label="Rate Us" color="text-brand-neon" onClick={() => onItemClick('Rate Us')} />
            <MenuItem icon={Share2} label="Share App" color="text-brand-purple" onClick={() => onItemClick('Share App')} />

            <div className="h-px bg-white/5 my-4 mx-4"></div>

            <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Legal & Support</p>
            <MenuItem icon={FileText} label="Terms & Conditions" onClick={() => onItemClick('Terms & Conditions')} />
            <MenuItem icon={Lock} label="Privacy Policy" onClick={() => onItemClick('Privacy Policy')} />
            <MenuItem icon={HelpCircle} label="Refund Policy" onClick={() => onItemClick('Refund Policy')} />
            <MenuItem icon={Mail} label="Contact Us" onClick={() => onItemClick('Contact Us')} />
            <MenuItem icon={Info} label="About" onClick={() => onItemClick('About')} />

        </div>
      </div>
    </>
  );
};

const MenuItem = ({ icon: Icon, label, color = "text-brand-purple", onClick }: { icon: any, label: string, color?: string, onClick: () => void }) => (
    <button onClick={onClick} className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors group active:bg-white/10">
        <div className="flex items-center gap-4">
            <Icon size={20} className={color} />
            <span className="text-gray-200 group-hover:text-white font-medium">{label}</span>
        </div>
        <div className="text-gray-600 group-hover:text-gray-400">
             <ChevronRight size={16} />
        </div>
    </button>
);