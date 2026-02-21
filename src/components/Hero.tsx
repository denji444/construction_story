"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    return (
        <div ref={containerRef} className="relative h-[200vh] bg-background">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
                {/* Background Grid - Blueprint Effect */}
                <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

                {/* Animated Blueprint Lines */}
                <BlueprintLines />

                <motion.div
                    style={{ y, opacity, scale }}
                    className="relative z-10 text-center px-4"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-block px-4 py-2 mb-6 border border-primary/20 bg-primary/10 rounded-full"
                    >
                        <span className="text-primary font-mono text-sm uppercase tracking-widest">
                            Project Status: Under Construction
                        </span>
                    </motion.div>

                    <h1 className="font-heading font-bold text-6xl md:text-8xl lg:text-9xl mb-6 tracking-tighter uppercase relative">
                        <span className="relative inline-block">
                            Building
                            <motion.span
                                className="absolute -bottom-2 left-0 h-4 bg-primary -z-10"
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
                            ></motion.span>
                        </span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                            The Future
                        </span>
                    </h1>

                    <p className="font-body text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10">
                        Crafting digital foundations with precision and code.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="flex flex-col md:flex-row gap-4 justify-center"
                    >
                        <button className="px-8 py-4 bg-primary text-black font-bold font-heading uppercase tracking-wide hover:bg-white transition-colors clip-path-slant relative overflow-hidden group">
                            <span className="relative z-10">View Projects</span>
                            <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-0"></div>
                        </button>
                        <button className="px-8 py-4 border border-white/20 text-white font-bold font-heading uppercase tracking-wide hover:bg-white/5 transition-colors">
                            Our Services
                        </button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

function BlueprintLines() {
    return (
        <div className="absolute inset-0 pointer-events-none opacity-20">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Animated Construction Lines */}
                <motion.path
                    d="M0,100 Q400,50 800,100 T1600,100"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                />
            </svg>
        </div>
    );
}
