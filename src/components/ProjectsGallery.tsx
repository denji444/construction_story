"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Folder, FileText } from "lucide-react";

const projects = [
    {
        id: "001",
        title: "Eco-Friendly Residence",
        category: "Web Application",
        description: "A sustainable living platform built with Next.js and Tailwind. Features real-time energy tracking.",
        status: "Completed",
        specs: "React / Node / MongoDB"
    },
    {
        id: "002",
        title: "Urban Commercial Tower",
        category: "E-Commerce",
        description: "High-traffic retail interface engineered for performance and conversion. Scalable architecture.",
        status: "In Progress",
        specs: "Shopify / Liquid / JS"
    },
    {
        id: "003",
        title: "Civic Center Hub",
        category: "Community Platform",
        description: "Centralized communication system for local governance. Accessible and secure design.",
        status: "Completed",
        specs: "Vue / Firebase"
    }
];

export default function ProjectsGallery() {
    return (
        <section id="projects" className="py-20 bg-background relative border-t border-white/5">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs uppercase">
                            <Folder size={14} />
                            <span>Project Archive</span>
                        </div>
                        <h2 className="font-heading text-5xl md:text-6xl font-bold uppercase">
                            Selected Works
                        </h2>
                    </div>
                    <button className="px-6 py-3 border border-white/20 hover:border-primary/50 text-white font-mono text-xs uppercase tracking-widest hover:bg-white/5 transition-all">
                        View All Blueprints
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-surface border border-white/10 p-6 md:p-8 hover:border-primary/50 transition-all duration-300"
                        >
                            {/* Card Decoration: Tape */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-yellow-500/20 rotate-1 backdrop-blur-sm border-l border-r border-white/10"></div>

                            <div className="flex justify-between items-start mb-6">
                                <span className="font-mono text-xs text-gray-500">REF: {project.id}</span>
                                <div className={`px-2 py-0.5 text-[10px] font-mono border ${project.status === 'Completed' ? 'border-green-500/30 text-green-500' : 'border-yellow-500/30 text-yellow-500'}`}>
                                    {project.status.toUpperCase()}
                                </div>
                            </div>

                            <div className="mb-8 h-40 bg-background/50 border border-white/5 rounded-sm flex items-center justify-center relative overflow-hidden group-hover:bg-background/80 transition-colors">
                                {/* Blueprint Grid inside image placeholder */}
                                <div className="absolute inset-0 bg-[linear-gradient(45deg,#0052cc10_1px,transparent_1px)] bg-[size:10px_10px]"></div>
                                <FileText className="text-gray-600 group-hover:text-primary transition-colors duration-500" size={48} strokeWidth={1} />
                            </div>

                            <h3 className="font-heading text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                                {project.title}
                            </h3>
                            <p className="font-mono text-xs text-primary mb-3">
                // {project.category}
                            </p>
                            <p className="font-body text-gray-400 text-sm mb-6 line-clamp-3">
                                {project.description}
                            </p>

                            <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                                <span className="font-mono text-[10px] text-gray-500">{project.specs}</span>
                                <button className="size-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all group-hover:scale-110">
                                    <ArrowUpRight size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
