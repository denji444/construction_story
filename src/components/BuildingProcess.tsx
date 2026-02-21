"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Copy, Database, Layers, PaintBucket } from "lucide-react";

export default function BuildingProcess() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Stages trigger based on scroll progress
    // 0.0 - 0.3: Framing (Wireframe)
    // 0.3 - 0.6: Systems (Logic/Backend)
    // 0.6 - 1.0: Finishing (UI/UX)

    const wireframeOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [0, 1, 0.2]);
    const systemsOpacity = useTransform(scrollYProgress, [0.25, 0.35, 0.55, 0.65], [0, 1, 1, 0.2]);
    const finishOpacity = useTransform(scrollYProgress, [0.6, 0.7, 1], [0, 1, 1]);

    return (
        <section ref={containerRef} className="relative h-[400vh] bg-surface">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">

                <div className="absolute top-10 left-0 w-full text-center z-20 px-4">
                    {/* Dynamic Title based on scroll could go here or fixed title */}
                    <h2 className="font-heading text-4xl md:text-5xl uppercase text-white mb-2">
                        The Construction Process
                    </h2>
                    <div className="h-1 w-24 bg-primary mx-auto"></div>
                </div>

                {/* The "Building" / Interface Visualization */}
                <div className="relative w-[90%] md:w-[600px] aspect-[4/3] border-4 border-dashed border-white/10 rounded-lg p-4">

                    {/* Stage 1: Framing (Wireframes) */}
                    <motion.div style={{ opacity: wireframeOpacity }} className="absolute inset-0 p-8 flex flex-col gap-4">
                        <div className="w-full h-8 border-2 border-dashed border-primary/50 text-primary/50 font-mono text-xs flex items-center justify-center uppercase">Header_Nav_Frame</div>
                        <div className="flex gap-4 flex-1">
                            <div className="w-1/4 h-full border-2 border-dashed border-primary/50 text-primary/50 font-mono text-xs flex items-center justify-center uppercase vertical-text">Sidebar</div>
                            <div className="flex-1 h-full border-2 border-dashed border-primary/50 flex flex-col gap-2 p-2">
                                <div className="w-full h-32 border border-dashed border-primary/30 flex items-center justify-center">Hero_Frame</div>
                                <div className="flex-1 border border-dashed border-primary/30 flex items-center justify-center">Content_Grid</div>
                            </div>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 p-4 border border-primary text-primary font-mono text-xl backdrop-blur-md">
                            PHASE 1: FRAMING
                        </div>
                    </motion.div>

                    {/* Stage 2: Systems (Logic/Backend) */}
                    <motion.div style={{ opacity: systemsOpacity }} className="absolute inset-0 p-8 flex flex-col gap-4">
                        <div className="w-full h-8 border-2 border-blue-500 bg-blue-500/10 flex items-center px-4 gap-2">
                            <Database size={16} className="text-blue-500" />
                            <div className="h-2 w-full bg-blue-500/30 animate-pulse"></div>
                        </div>
                        <div className="flex gap-4 flex-1">
                            <div className="w-1/4 h-full border-2 border-blue-500 bg-blue-500/10 flex flex-col justify-center items-center gap-2">
                                <Layers size={24} className="text-blue-500" />
                                <span className="text-[10px] font-mono text-blue-300">ROUTING</span>
                            </div>
                            <div className="flex-1 h-full flex flex-col gap-2">
                                <div className="w-full h-32 border-2 border-blue-500 bg-blue-500/10 flex items-center justify-center font-mono text-blue-300 text-xs">
                                    API_DATA_FETCHING...
                                </div>
                                <div className="flex-1 border-2 border-blue-500 bg-blue-500/10 grid grid-cols-2 gap-2 p-2">
                                    <div className="bg-blue-500/20 animate-pulse"></div>
                                    <div className="bg-blue-500/20 animate-pulse delay-75"></div>
                                    <div className="bg-blue-500/20 animate-pulse delay-150"></div>
                                    <div className="bg-blue-500/20 animate-pulse delay-200"></div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 p-4 border border-blue-500 text-blue-500 font-mono text-xl backdrop-blur-md">
                            PHASE 2: PRE-WIRING
                        </div>
                    </motion.div>

                    {/* Stage 3: Finishing (UI/UX) */}
                    <motion.div style={{ opacity: finishOpacity }} className="absolute inset-0 p-8 flex flex-col gap-4 z-10">
                        <div className="w-full h-12 shadow-lg bg-surface border-b border-white/10 flex items-center justify-between px-6 rounded-md">
                            <span className="font-heading font-bold text-lg text-white">Brand.</span>
                            <div className="flex gap-2">
                                <div className="size-8 rounded bg-primary"></div>
                                <div className="size-8 rounded bg-white/10"></div>
                            </div>
                        </div>
                        <div className="flex gap-4 flex-1">
                            <div className="w-1/4 h-full bg-surface/50 border-r border-white/5 rounded-md p-2 flex flex-col gap-2">
                                <div className="h-2 w-12 bg-white/20 rounded"></div>
                                <div className="h-2 w-16 bg-white/20 rounded"></div>
                                <div className="h-2 w-10 bg-white/20 rounded"></div>
                            </div>
                            <div className="flex-1 h-full flex flex-col gap-4">
                                <div className="w-full h-32 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 shadow-inner flex items-center justify-center">
                                    <h3 className="font-heading text-2xl text-primary font-bold">Hero Content</h3>
                                </div>
                                <div className="flex-1 grid grid-cols-2 gap-4">
                                    <div className="bg-card p-2 rounded border border-white/5 hover:border-primary/50 transition-colors"></div>
                                    <div className="bg-card p-2 rounded border border-white/5 hover:border-primary/50 transition-colors"></div>
                                    <div className="bg-card p-2 rounded border border-white/5 hover:border-primary/50 transition-colors"></div>
                                    <div className="bg-card p-2 rounded border border-white/5 hover:border-primary/50 transition-colors"></div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary p-4 text-black font-heading font-bold text-xl shadow-[5px_5px_0px_rgba(255,255,255,0.2)]">
                            PHASE 3: FINISHING
                        </div>
                    </motion.div>

                </div>

                {/* Progress Indicators */}
                <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                    <StepIndicator label="Framing" active={wireframeOpacity} />
                    <StepIndicator label="Systems" active={systemsOpacity} />
                    <StepIndicator label="Finishing" active={finishOpacity} />
                </div>

            </div>
        </section>
    );
}

function StepIndicator({ label, active }: { label: string, active: any }) {
    return (
        <motion.div style={{ opacity: active }} className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]"></div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">{label}</span>
        </motion.div>
    )
}
