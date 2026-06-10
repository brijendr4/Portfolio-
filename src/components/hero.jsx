import React from 'react'

const Hero = () => {
    return (
        <section id="about" className="max-w-5xl mx-auto my-12 px-4 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
            
            {/* Left Column: Introduction & Core Objectives */}
            <div className="flex-1 text-center md:text-left">
                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] select-none">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-gray-600 uppercase tracking-wider font-mono">system.status === "active"</span>
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mt-6 mb-4 leading-tight tracking-tight">
                    Hi, I'm <span className="text-blue-500">Brijendra</span> <br />
                    DevOps & Cloud Enthusiast.
                </h1>
                
                <p className="text-gray-600 text-base md:text-lg mb-8 max-w-lg leading-relaxed">
                    Passionate about breaking down monoliths, designing automated CI/CD infrastructure, and deploying cloud-native environments. Focused on turning code deployment pipelines into high-speed, highly available operations.
                </p>
                
                {/* Action CTA Buttons */}
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <a href="#work" className="px-6 py-3 rounded-xl bg-gray-100 text-blue-600 font-bold shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] transition-all duration-200">
                        View Pipelines
                    </a>
                    <a href="#contact" className="px-6 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] transition-all duration-200">
                        Get In Touch
                    </a>
                </div>
            </div>

            {/* Right Column: Neumorphic Console Visualization */}
            <div className="w-full max-w-[320px] md:max-w-[360px] aspect-square rounded-2xl bg-gray-100 p-5 shadow-[8px_8px_16px_#d1d9e6,_-8px_-8px_16px_#ffffff] flex flex-col justify-between relative overflow-hidden select-none">
                
                {/* Simulated Linux Terminal Header */}
                <div className="flex items-center gap-1.5 pb-3 border-b border-gray-200">
                    <span className="w-3 h-3 rounded-full bg-red-400"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                    <span className="w-3 h-3 rounded-full bg-green-400"></span>
                    <span className="text-[11px] text-gray-400 font-mono ml-2">brijendra@cloud-infra:~</span>
                </div>

                {/* Central Floating Cloud Icon Context */}
                <div className="my-auto flex flex-col items-center justify-center gap-3">
                    <div className="w-20 h-20 rounded-full bg-gray-100 shadow-[inset_4px_4px_8px_#d1d9e6,_inset_-4px_-4px_8px_#ffffff] flex items-center justify-center text-4xl text-blue-500 animate-bounce [animation-duration:4s]">
                        ☁️
                    </div>
                    <div className="font-mono text-[11px] font-semibold text-gray-500 text-center tracking-wide px-2 py-1 rounded-lg bg-gray-100 shadow-[2px_2px_4px_#d1d9e6,_-2px_-2px_4px_#ffffff]">
                        $ terraform apply --auto-approve
                    </div>
                </div>

                {/* Live Architecture Status Indicators */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-2.5 rounded-xl bg-gray-100 text-center shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff]">
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Uptime Target</div>
                        <div className="text-sm font-extrabold text-emerald-600 font-mono mt-0.5">99.99%</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-100 text-center shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff]">
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Build Time</div>
                        <div className="text-sm font-extrabold text-blue-500 font-mono mt-0.5">&lt; 3.5m</div>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Hero