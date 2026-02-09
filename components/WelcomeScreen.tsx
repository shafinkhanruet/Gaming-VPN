import React, { useEffect, useState } from 'react';
import { Zap, Shield, Target, Crosshair, Swords, Cpu, Globe, ChevronRight } from 'lucide-react';
import { WorldMap } from './WorldMap';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="h-screen w-full bg-[#020104] relative flex flex-col items-center justify-between py-6 px-6 overflow-hidden font-sans select-none">
        
        {/* --- DYNAMIC BACKGROUND LAYERS --- */}
        
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_#1a1025_0%,_#05020a_60%,_#000000_100%)] z-0 pointer-events-none"></div>

        {/* Animated Grid Floor */}
        <div className="absolute bottom-0 left-[-50%] right-[-50%] h-[45%] bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [transform:perspective(800px)_rotateX(70deg)] opacity-40 pointer-events-none mask-image-gradient-to-t z-0 animate-[float_10s_ease-in-out_infinite]"></div>

        {/* Ambient Spotlights */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-brand-purple/20 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-cyan/10 blur-[100px] rounded-full mix-blend-screen animate-pulse-slow delay-1000"></div>

        {/* Digital Rain / Particles */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            {[...Array(15)].map((_, i) => (
                <div 
                    key={i}
                    className="absolute w-[2px] h-[2px] bg-white rounded-full animate-float"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        opacity: Math.random() * 0.3 + 0.1,
                        animationDelay: `${Math.random() * 5}s`,
                        animationDuration: `${3 + Math.random() * 4}s`
                    }}
                ></div>
            ))}
        </div>

        {/* Holographic World Map Overlay */}
        <div className="absolute top-[15%] inset-x-0 h-1/2 opacity-[0.08] pointer-events-none z-0 mix-blend-screen scale-125">
             <WorldMap />
        </div>


        {/* --- HERO SECTION: REACTOR CORE --- */}
        <div className={`relative z-10 flex flex-col items-center justify-center w-full flex-grow transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
             
             {/* Main HUD Assembly */}
             <div className="relative w-80 h-80 flex items-center justify-center mb-12">
                 
                 {/* Core Energy Field */}
                 <div className="absolute inset-0 bg-brand-neon/5 rounded-full blur-[60px] animate-pulse"></div>

                 {/* Ring 1: Outer Reticle (Static with details) */}
                 <div className="absolute inset-0 rounded-full border border-white/5 flex items-center justify-center">
                    {/* Compass Points */}
                    <div className="absolute top-0 w-1 h-3 bg-white/20"></div>
                    <div className="absolute bottom-0 w-1 h-3 bg-white/20"></div>
                    <div className="absolute left-0 w-3 h-1 bg-white/20"></div>
                    <div className="absolute right-0 w-3 h-1 bg-white/20"></div>
                 </div>

                 {/* Ring 2: Rotating Data Ring */}
                 <div className="absolute w-[115%] h-[115%] rounded-full border border-transparent border-t-white/10 border-b-white/10 animate-[spin_12s_linear_infinite]"></div>
                 
                 {/* Ring 3: Segmented Speed Ring (Cyan) */}
                 <div className="absolute w-[108%] h-[108%] rounded-full border-2 border-transparent border-r-brand-cyan/30 border-t-brand-cyan/30 rotate-45 animate-[spin_3s_ease-in-out_infinite]"></div>

                 {/* Ring 4: Counter-Rotating Lock Ring (Purple) */}
                 <div className="absolute w-[95%] h-[95%] rounded-full border border-transparent border-l-brand-neon/40 border-b-brand-neon/40 animate-[spin_8s_linear_infinite_reverse]"></div>

                 {/* Central Shield Emitter */}
                 <div className="relative z-20 group cursor-pointer perspective-1000">
                     <div className="relative transform transition-transform duration-500 group-hover:scale-105 group-hover:rotate-y-12">
                        {/* Shield Body */}
                        <Shield size={150} className="text-[#0a0514] fill-[#0a0514] stroke-[1px] stroke-brand-cyan/60 drop-shadow-[0_0_30px_rgba(6,182,212,0.4)]" />
                        
                        {/* Inner Plasma */}
                        <div className="absolute inset-0 flex items-center justify-center pt-2">
                            <Zap size={64} className="text-amber-400 fill-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,0.8)] animate-[pulse_1.5s_ease-in-out_infinite]" />
                        </div>

                        {/* Glass Reflection overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-30 rounded-full pointer-events-none mask-image-shield"></div>
                     </div>
                     
                     {/* Floating Stat: Ping */}
                     <div className="absolute -right-20 top-1/4 flex items-center gap-2 animate-in slide-in-from-left-4 fade-in duration-700 delay-500">
                        <div className="w-12 h-[1px] bg-gradient-to-r from-brand-cyan to-transparent"></div>
                        <div className="bg-[#0f0a1f]/80 backdrop-blur-md border-l-2 border-brand-cyan px-2 py-1 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                            <div className="text-[8px] text-gray-400 font-mono leading-none">LATENCY</div>
                            <div className="text-xs font-bold text-brand-cyan font-display leading-none mt-0.5">12ms</div>
                        </div>
                     </div>

                     {/* Floating Stat: Protection */}
                     <div className="absolute -left-20 bottom-1/4 flex items-center gap-2 flex-row-reverse animate-in slide-in-from-right-4 fade-in duration-700 delay-700">
                        <div className="w-12 h-[1px] bg-gradient-to-l from-brand-neon to-transparent"></div>
                        <div className="bg-[#0f0a1f]/80 backdrop-blur-md border-r-2 border-brand-neon px-2 py-1 shadow-[0_0_15px_rgba(217,70,239,0.2)] text-right">
                            <div className="text-[8px] text-gray-400 font-mono leading-none">PROTOCOL</div>
                            <div className="text-xs font-bold text-brand-neon font-display leading-none mt-0.5">IKEv2</div>
                        </div>
                     </div>
                 </div>
             </div>

             {/* Typographic Lockup */}
             <div className="text-center relative z-10 space-y-4">
                <div className="flex items-center justify-center gap-3 opacity-80">
                    <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-amber-400"></div>
                    <span className="text-amber-400 font-mono font-bold tracking-[0.4em] text-[9px] uppercase drop-shadow-glow animate-pulse">
                        System Optimized
                    </span>
                    <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-amber-400"></div>
                </div>
                
                <h1 className="text-6xl font-display font-black text-white italic tracking-tighter leading-[0.8] drop-shadow-2xl transform skew-x-[-5deg]">
                    <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400" style={{WebkitTextStroke: '1px rgba(255,255,255,0.1)'}}>GAMING</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-neon via-purple-300 to-brand-cyan drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
                        VPN PRO
                    </span>
                </h1>
             </div>
        </div>

        {/* --- FOOTER: TACTICAL CONTROLS --- */}
        <div className={`w-full relative z-10 flex flex-col items-center pb-8 transition-all duration-1000 delay-300 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            
            {/* Supported Games Ribbon */}
            <div className="flex flex-wrap justify-center gap-3 mb-8 w-full max-w-sm">
                {[
                    { name: 'BGMI', color: 'text-amber-400', shadow: 'shadow-amber-400/20', icon: Crosshair },
                    { name: 'CODM', color: 'text-cyan-400', shadow: 'shadow-cyan-400/20', icon: Target },
                    { name: 'FREE FIRE', color: 'text-rose-500', shadow: 'shadow-rose-500/20', icon: Swords },
                    { name: 'MLBB', color: 'text-purple-400', shadow: 'shadow-purple-400/20', icon: Cpu }
                ].map((game, idx) => (
                    <div 
                        key={game.name} 
                        className={`
                            group relative px-3 py-2 rounded bg-[#0f0a1f]/60 border border-white/5 backdrop-blur-sm 
                            flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:bg-[#1a1525] hover:border-white/20
                            hover:shadow-[0_0_15px_-5px_currentColor] ${game.color}
                        `}
                        style={{ animationDelay: `${idx * 150}ms` }}
                    >
                        <game.icon size={12} className={`${game.color} group-hover:rotate-12 transition-transform`} />
                        <span className="text-[10px] font-display font-bold tracking-wider text-gray-400 group-hover:text-white transition-colors">{game.name}</span>
                    </div>
                ))}
            </div>

            {/* Main Action Trigger */}
            <button 
                onClick={onGetStarted}
                className="w-full max-w-xs group relative"
            >
                {/* Button Glow Halo */}
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-neon via-purple-600 to-brand-cyan rounded-xl opacity-50 blur-lg group-hover:opacity-100 group-hover:blur-xl transition-all duration-500 animate-pulse-slow"></div>
                
                {/* Button Container */}
                <div className="relative h-16 bg-[#0a0510] rounded-xl border border-white/10 flex items-center justify-between px-2 overflow-hidden group-active:scale-[0.98] transition-transform">
                    
                    {/* Animated Gradient Border Overlay */}
                    <div className="absolute inset-0 p-[1px] rounded-xl bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity mask-image-gradient-to-b"></div>

                    {/* Sliding Shine */}
                    <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:250%_100%] animate-[shimmer_3s_infinite] pointer-events-none"></div>

                    {/* Left Icon Area */}
                    <div className="w-12 h-12 bg-[#151025] rounded-lg flex items-center justify-center border border-white/5 group-hover:border-brand-accent/50 group-hover:bg-brand-accent/10 transition-colors">
                        <Zap size={24} className="text-gray-400 group-hover:text-brand-accent transition-colors" fill="currentColor" />
                    </div>

                    {/* Text Area */}
                    <div className="flex-1 text-center">
                        <span className="block text-white font-display font-black text-xl italic tracking-widest group-hover:scale-105 transition-transform drop-shadow-lg">
                            BOOST NOW
                        </span>
                        <span className="text-[9px] text-gray-500 font-mono uppercase tracking-[0.2em] group-hover:text-brand-cyan transition-colors">
                            Initialize Engine
                        </span>
                    </div>

                    {/* Right Arrow Area */}
                    <div className="w-12 h-12 flex items-center justify-center text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all">
                        <ChevronRight size={24} />
                    </div>
                </div>
            </button>
            
            {/* Status Footer */}
            <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-gray-400 tracking-widest">SERVERS ONLINE</span>
                </div>
                <div className="h-3 w-[1px] bg-gray-700"></div>
                <div className="flex items-center gap-2">
                    <Globe size={10} className="text-brand-cyan" />
                    <span className="text-[10px] font-mono font-bold text-brand-cyan tracking-widest">GLOBAL v4.2</span>
                </div>
            </div>

        </div>
    </div>
  );
};