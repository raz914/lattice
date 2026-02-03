import React from 'react';
import { Globe, User, ChevronDown, Layout, Cloud, Box, RotateCcw } from 'lucide-react';

const TopBar = () => {
    const [isProfileOpen, setIsProfileOpen] = React.useState(false);
    return (
        <div className="h-[60px] bg-[#000000] border-b border-white/5 flex items-center justify-between px-8 select-none relative z-50">
            <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tighter text-white">mooos</span>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                    <Globe size={18} />
                    <ChevronDown size={14} className="opacity-40" />
                </div>

                <div className="relative">
                    <div
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-2 text-white/80 cursor-pointer bg-white/5 px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
                    >
                        <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center overflow-hidden">
                            <User size={14} className="text-white" />
                        </div>
                        <ChevronDown size={14} className="opacity-40" />
                    </div>

                    {isProfileOpen && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50">
                            {[
                                { icon: <Layout size={14} />, label: 'Dashboard' },
                                { icon: <User size={14} />, label: 'Profile Settings' },
                                { icon: <Cloud size={14} />, label: 'Design History' },
                                { icon: <Box size={14} />, label: 'Templates' },
                            ].map((item, i) => (
                                <button key={i} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] text-white/60 hover:bg-white/5 hover:text-white transition-colors border-b border-white/5 last:border-0 text-left">
                                    {item.icon}
                                    {item.label}
                                </button>
                            ))}
                            <button className="w-full flex items-center gap-3 px-4 py-3 text-[11px] text-red-500 hover:bg-red-500/10 transition-colors text-left">
                                <RotateCcw size={14} /> Log Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TopBar;
