"use client";

import { motion } from "framer-motion";
import { PenTool, Box, Zap, Search } from "lucide-react";

const services = [
    {
        icon: <PenTool size={32} />,
        title: "Architectural Design",
        description: "Crafting the visual blueprints and user experience flows. We ensure the aesthetics match the structural integrity."
    },
    {
        icon: <Box size={32} />,
        title: "Structural Engineering",
        description: "Developing robust backend systems and database schemas. The hidden framework that holds everything together."
    },
    {
        icon: <Zap size={32} />,
        title: "Electrical & Plumbing",
        description: "integrating APIs and third-party services. ensuring data flows seamlessly through the application."
    },
    {
        icon: <Search size={32} />,
        title: "Inspection & Safety",
        description: "Rigorous testing, SEO optimization, and performance auditing. We don't hand over the keys until it's up to code."
    }
];

export default function ServicesList() {
    return (
        <section id="services" className="py-24 bg-surface relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top-right"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-16">
                    <h2 className="font-heading text-5xl font-bold uppercase mb-4">
                        Our Services
                    </h2>
                    <div className="w-24 h-1 bg-primary"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-background p-8 border-b-2 border-transparent hover:border-primary transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="font-body text-gray-400 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
