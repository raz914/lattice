import React from 'react';
import { RotateCcw, RotateCw, Cloud, Plus, Box, Layout, User } from 'lucide-react';

const CanvasControls = ({ viewMode, setViewMode }) => {
    return (
        <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between select-none">
            <div className="flex justify-between items-start pointer-events-auto">
                <div className="flex gap-2">
                    <div className="flex bg-black/40 backdrop-blur-md rounded-lg p-1 border border-white/10">
                        <button className="p-2 text-white/40 hover:text-white transition-colors"><RotateCcw size={18} /></button>
                        <div className="w-[1px] bg-white/10 mx-1 self-stretch"></div>
                        <button className="p-2 text-white/40 hover:text-white transition-colors"><RotateCw size={18} /></button>
                    </div>

                    <button className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-[11px] font-bold text-white/50">
                        <Cloud size={14} /> Saved
                    </button>
                </div>

                <div className="flex bg-black/40 backdrop-blur-md rounded-lg p-1 border border-white/10">
                    <button
                        onClick={() => setViewMode('2d')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-[11px] font-bold transition-all ${viewMode === '2d' ? 'bg-white text-black' : 'text-white/50 hover:text-white'}`}
                    >
                        <Layout size={14} /> Top View
                    </button>
                    <button
                        onClick={() => setViewMode('3d')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-[11px] font-bold transition-all ${viewMode === '3d' ? 'bg-white text-black' : 'text-white/50 hover:text-white'}`}
                    >
                        <Box size={14} /> 3D View
                    </button>
                </div>

                <button className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-5 py-2.5 rounded-lg border border-white/10 text-[11px] font-bold text-white hover:bg-white/10 transition-all pointer-events-auto">
                    <Plus size={16} /> New Design
                </button>
            </div>

        </div>
    );
};

export default CanvasControls;
