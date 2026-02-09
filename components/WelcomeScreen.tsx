import React from 'react';
import { Lock, Server, Star } from 'lucide-react';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  return (
    <div className="h-screen w-full bg-[#05020a] relative flex flex-col items-center justify-between py-12 px-6 overflow-hidden animate-in fade-in duration-700">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand-purple/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-neon/10 blur-[80px] rounded-full pointer-events-none"></div>

        {/* 3D-like Icon Representation */}
        <div className="relative mt-16 mb-8 transform hover:scale-105 transition-transform duration-500 ease-out cursor-pointer group">
            <div className="relative w-40 h-40">
                 {/* Decorative elements to simulate the 3D box glow */}
                 <div className="absolute inset-0 bg-gradient-to-br from-brand-purple to-brand-neon rounded-[2rem] transform rotate-12 opacity-40 blur-xl group-hover:opacity-60 transition-opacity"></div>
                 
                 {/* Back Layer */}
                 <div className="absolute inset-0 bg-brand-surface border border-white/5 rounded-[2rem] transform rotate-6 shadow-2xl flex items-center justify-center z-10"></div>
                 
                 {/* Front Layer (Main Box) */}
                 <div className="absolute inset-0 bg-gradient-to-br from-[#2d2a42] to-[#0f0518] border border-white/10 rounded-[2rem] shadow-inner flex items-center justify-center z-20 overflow-hidden relative">
                     
                     {/* Inner Server Rack details */}
                     <div className="flex flex-col gap-3 w-full px-10 relative z-20">
                         <div className="h-1.5 bg-brand-neon rounded-full shadow-[0_0_15px_rgba(168,85,247,1)] animate-pulse"></div>
                         <div className="h-1.5 bg-white/10 rounded-full w-3/4"></div>
                         <div className="h-1.5 bg-white/10 rounded-full w-1/2"></div>
                         <div className="mt-4 h-1.5 bg-brand-accent rounded-full shadow-[0_0_15px_rgba(250,204,21,0.8)] w-full"></div>
                     </div>

                     {/* Subtle Background Icon */}
                     <Server size={80} className="text-white/5 absolute -bottom-6 -right-6 z-10 rotate-12" />
                     
                     {/* Status Light */}
                     <div className="absolute top-5 right-5 w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                 </div>
            </div>
             
             {/* Floating Lock Icon (Reference Element) */}
             <div className="absolute -top-3 -right-3 bg-gradient-to-br from-brand-accent to-yellow-600 p-3.5 rounded-2xl shadow-lg z-30 transform rotate-12 group-hover:rotate-6 transition-all duration-300 border border-yellow-300/50">
                 <Lock size={20} className="text-black" fill="black" strokeWidth={2.5} />
             </div>
        </div>

        <div className="flex flex-col items-center text-center z-10 w-full max-w-sm">
            <h1 className="text-4xl font-display font-bold text-white mb-3 tracking-wide drop-shadow-lg">
                Gamers <span className="text-brand-accent">VPN</span>
            </h1>

            <div className="flex items-center gap-2 mb-6 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                <span className="text-gray-200 font-sans font-medium text-sm tracking-wide">Superfast Servers</span>
                <Lock size={12} className="text-brand-accent" fill="#facc15" />
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-12 px-6 font-light">
                Access <span className="text-brand-neon font-bold">1000+</span> VPN servers across the globe in a <span className="text-white font-bold">One click</span>.
                <br /> Optimized for competitive gaming.
            </p>

            <div className="w-full space-y-4">
                <button 
                    onClick={onGetStarted}
                    className="w-full bg-gradient-to-r from-brand-accent to-yellow-500 text-black font-display font-bold text-lg py-4 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.3)] hover:shadow-[0_0_40px_rgba(250,204,21,0.5)] transition-all transform hover:scale-[1.02] active:scale-95 border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1 relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
                    Get Started
                </button>
                
                <button className="w-full bg-transparent border-2 border-white/10 text-white font-display font-medium text-lg py-3.5 rounded-full hover:bg-white/5 hover:border-white/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                    Rate Us <Star size={18} className="text-gray-400 group-hover:text-yellow-400" />
                </button>
            </div>
        </div>
    </div>
  );
};
