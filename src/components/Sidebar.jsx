import React from 'react';
import { ChevronDown, Plus, Trash2, Maximize, RotateCcw } from 'lucide-react';

const Sidebar = ({ dimensions, setDimensions }) => {
    const handleChange = (key, value) => {
        setDimensions(prev => ({ ...prev, [key]: parseInt(value) }));
    };

    return (
        <div className="w-[320px] bg-[#0d0d0d] text-white h-screen flex flex-col overflow-y-auto border-r border-white/10 shrink-0 select-none no-scrollbar">
            <div className="p-4 space-y-6">
                {/* Tray Size Section */}
                <section>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/50">Tray Size</h3>
                        <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded text-[10px]">
                            Millimeter <ChevronDown size={12} className="text-white/40" />
                        </div>
                    </div>

                    {[
                        { label: 'Width (mm)', key: 'width', min: 400, max: 2000, desc: 'Min. 50mm, Max. 2000mm' },
                        { label: 'Depth (mm)', key: 'depth', min: 300, max: 1200, desc: 'Min. 50mm, Max. 1200mm' },
                        { label: 'Height (mm)', key: 'height', min: 20, max: 500, desc: 'Min. 35mm, Max. 500mm' },
                        { label: 'Grid Rows', key: 'rows', min: 1, max: 6, desc: 'Horizontal Slots' },
                        { label: 'Grid Cols', key: 'cols', min: 1, max: 6, desc: 'Vertical Slots' },
                    ].map((item) => (
                        <div key={item.key} className="mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <label className="text-[13px] font-medium text-white/90">{item.label}</label>
                                <div className="bg-white/10 px-2 py-0.5 rounded text-[12px] font-mono w-8 text-center">
                                    {dimensions[item.key].toString().padStart(2, '0')}
                                </div>
                            </div>
                            <input
                                type="range"
                                min={item.min}
                                max={item.max}
                                value={dimensions[item.key]}
                                onChange={(e) => handleChange(item.key, e.target.value)}
                                className="w-full h-[2px] bg-white/10 appearance-none cursor-pointer accent-white hover:accent-white transition-all [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                            />
                            <p className="text-[9px] text-white/30 mt-2 font-light">{item.desc}</p>
                        </div>
                    ))}

                    <div className="mt-4">
                        <p className="text-[11px] text-white/50 mb-3">Tray Finish</p>
                        <div className="flex gap-1 p-1 bg-white/5 rounded-full overflow-hidden">
                            <button className="flex-1 text-[11px] py-1.5 px-3 rounded-full bg-white text-black font-semibold">Leather with Velvet</button>
                            <button className="flex-1 text-[11px] py-1.5 px-3 rounded-full text-white/40 font-medium">Full Leather</button>
                        </div>
                    </div>
                </section>

                <hr className="border-white/5" />

                {/* Top Cover */}
                <div className="flex justify-between items-center">
                    <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/50">Top Cover</h3>
                    <div className="w-8 h-4 bg-white/20 rounded-full relative cursor-pointer">
                        <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white/40 rounded-full"></div>
                    </div>
                </div>

                <hr className="border-white/5" />

                {/* Horizontal Dividers */}
                <section>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/50">Horizontal Dividers</h3>
                        <button className="p-1 bg-white/10 rounded-sm"><Plus size={14} /></button>
                    </div>

                    <div className="space-y-4">
                        {['01', '02'].map(id => (
                            <div key={id} className="bg-white/5 p-3 rounded border border-white/5">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-[11px] text-white/70">Y Divider {id}</span>
                                    <div className="flex gap-2">
                                        <Trash2 size={12} className="text-white/30" />
                                        <div className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-mono">50mm</div>
                                    </div>
                                </div>
                                <input type="range" className="w-full h-[1px] bg-white/10 appearance-none accent-white" />
                                <p className="text-[9px] text-white/30 mt-2">From Front</p>
                            </div>
                        ))}
                    </div>
                </section>

                <hr className="border-white/5" />

                {/* Vertical Dividers */}
                <section>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/50">Vertical Dividers</h3>
                        <button className="p-1 bg-white/10 rounded-sm"><Plus size={14} /></button>
                    </div>
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[11px] text-white/70">X Divider 01</span>
                            <div className="flex gap-2">
                                <Trash2 size={12} className="text-white/30" />
                                <div className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-mono">50mm</div>
                            </div>
                        </div>
                        <input type="range" className="w-full h-[1px] bg-white/10 appearance-none accent-white" />
                        <p className="text-[9px] text-white/30 mt-2">From Left</p>
                    </div>
                </section>

                <hr className="border-white/5" />

                {/* Modules */}
                <section>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/50">Modules</h3>
                        <button className="p-1 bg-white/10 rounded-sm"><Plus size={14} /></button>
                    </div>
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[11px] text-white/90">Glasses 01 <Maximize size={10} className="inline ml-1 opacity-40" /></span>
                            <ChevronDown size={14} className="opacity-40" />
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-[9px] text-white/30">Finish:</span>
                            <div className="flex gap-1 p-0.5 bg-black/40 rounded-full border border-white/5">
                                <span className="text-[8px] px-2 py-0.5 bg-white text-black rounded-full font-bold">Leather with Velvet</span>
                                <span className="text-[8px] px-2 py-0.5 text-white/40 rounded-full font-bold">Full Leather</span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between text-[9px] text-white/30 uppercase tracking-wider">
                            <div className="flex items-center gap-1">Size <span className="text-white/60 ml-1">W</span> <span className="bg-white/10 px-1 rounded text-white font-mono">02</span> <span className="text-white/60 ml-1">H</span> <span className="bg-white/10 px-1 rounded text-white font-mono">02</span> <span className="text-white/60 ml-1">D</span> <span className="bg-white/10 px-1 rounded text-white font-mono">02</span></div>
                            <RotateCcw size={10} />
                        </div>
                    </div>
                </section>

                {/* Color Palette */}
                <section>
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-[11px] font-bold tracking-wider text-white/50 uppercase">Select Color:</p>
                        <p className="text-[11px] text-white/90 font-medium">Gray (B2)</p>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                        {[
                            'bg-red-500', 'bg-pink-500', 'bg-purple-600', 'bg-indigo-600', 'bg-blue-600',
                            'bg-blue-400', 'bg-cyan-500', 'bg-cyan-600', 'bg-teal-500', 'bg-green-600'
                        ].map((color, i) => (
                            <div key={i} className={`w-10 h-10 rounded shadow-inner cursor-pointer hover:border-2 hover:border-white/50 transition-all ${color} ${i === 2 ? 'border-2 border-white' : ''}`}></div>
                        ))}
                    </div>
                </section>

                {/* Request Quote Button */}
                <button className="w-full bg-white text-black font-bold py-3 rounded-full mt-4 flex items-center justify-center gap-2 text-[13px] hover:bg-white/90 transition-colors">
                    <Maximize size={16} /> Request Qoute
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
