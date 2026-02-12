'use client';

import { motion } from 'framer-motion';

const experiences = [
    {
        company: "Luxoft",
        role: "Automation & System Architect Intern",
        period: "Aug 2024 – Oct 2025",
        description: "Designed automation workflows to transform complex system data into intuitive visual representations. Processed ARXML files and built Python-based pipelines to improve system traceability."
    },
    {
        company: "Vidal Health",
        role: "Frontend Developer",
        period: "Dec 2023 – May 2024",
        description: "Developed production-grade frontend features for a healthcare app on Google Play Store. Focused on responsive UI, accessibility, and performance optimization."
    }
];

export default function Experience() {
    return (
        <section className="relative z-10 w-full py-32 px-4 md:px-12 bg-[#121212] text-[#ededed]">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-16 tracking-tight"
                >
                    Experience
                </motion.h2>

                <div className="relative border-l border-zinc-700 ml-4 md:ml-8 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12 group"
                        >
                            {/* Timeline Dot */}
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                                className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-zinc-600 group-hover:bg-blue-500 ring-4 ring-[#121212] transition-colors duration-300"
                            />

                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-2">
                                <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                    {exp.role}
                                </h3>
                                <span className="text-zinc-400 font-medium group-hover:text-zinc-200 transition-colors">
                                    @ {exp.company}
                                </span>
                            </div>

                            <span className="block text-sm text-zinc-500 mb-4 font-mono uppercase tracking-wide">
                                {exp.period}
                            </span>

                            <p className="text-lg text-zinc-300 leading-relaxed max-w-2xl group-hover:text-zinc-100 transition-colors">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
