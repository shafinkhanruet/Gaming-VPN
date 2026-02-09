import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Backdrop - Solid opacity */}
      <div className="absolute inset-0 bg-black/80" onClick={onClose}></div>
      
      {/* Modal Card - Solid Background */}
      <div className="relative w-full max-w-md bg-[#0f0a1f] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-300">
        
        {/* Glow Effect */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-purple to-transparent"></div>

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/5 bg-[#151025]">
            <h3 className="font-display font-bold text-lg text-white tracking-wide">{title}</h3>
            <button 
                onClick={onClose} 
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
            >
                <X size={20} />
            </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar text-gray-300 leading-relaxed font-sans text-sm">
            {children}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 bg-[#130f20]">
            <button 
                onClick={onClose}
                className="w-full py-3 bg-brand-surface hover:bg-white/5 border border-white/10 rounded-xl text-white font-medium transition-all active:scale-[0.98] font-tech tracking-wide uppercase"
            >
                Acknowledge
            </button>
        </div>
      </div>
    </div>
  );
};