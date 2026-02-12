'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';

const projects = [
    {
        title: "Algorithm Visualizer",
        tags: ["Canvas API", "DSA", "TypeScript"],
        color: "from-[#d4ff00]/20 to-transparent",
        glow: "shadow-[0_0_50px_-12px_rgba(212,255,0,0.3)]",
        link: "https://github.com/anush/viz"
    },
    {
        title: "Python ML Pipeline",
        tags: ["FastAPI", "scikit-learn", "Docker"],
        color: "from-emerald-500/10 to-transparent",
        glow: "shadow-[0_0_50px_-12px_rgba(16,185,129,0.2)]",
        link: "https://github.com/anush/ml-pipe"
    },
    {
        title: "Full-Stack SaaS",
        tags: ["Next.js", "Prisma", "Stripe"],
        color: "from-blue-500/10 to-transparent",
        glow: "shadow-[0_0_50px_-12px_rgba(59,130,246,0.2)]",
        link: "https://github.com/anush/saas"
    }
];

export default function Work() {
    return (
        <section id="work" className="relative w-full py-32 px-6 md:px-24 bg-[#080808] border-t border-white/5">
            <div className="flex justify-between items-baseline mb-24">
                <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs text-[#d4ff00] tracking-[0.4em] uppercase">// PORTFOLIO</span>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">SELECTED WORK</h2>
                </div>
                <div className="hidden md:block">
                    <span className="font-mono text-[10px] text-[#505050] uppercase tracking-widest">
                        Total Units: {projects.length}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={`group relative aspect-[4/3] md:aspect-video bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-end p-8 md:p-12 transition-all duration-700 hover:border-[#d4ff00]/30 ${project.glow}`}
                        onClick={() => window.open(project.link, '_blank')}
                    >
                        {/* Dynamic Background Textures */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-50 group-hover:opacity-100 transition-opacity duration-700`} />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02)_0,transparent_100%)]" />

                        {/* Abstract Grid Texture */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />

                        <div className="relative z-10 w-full">
                            <div className="flex gap-2 mb-6">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-[10px] font-mono text-white/40 uppercase tracking-widest bg-white/5 px-2 py-1 rounded border border-white/5 group-hover:border-[#d4ff00]/20 group-hover:text-[#d4ff00]/80 transition-all duration-500">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-end">
                                <div className="flex flex-col">
                                    <h3 className="text-3xl md:text-5xl font-bold tracking-tighter text-white mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        {project.title}
                                    </h3>
                                    <div className="w-0 group-hover:w-full h-[1px] bg-[#d4ff00] transition-all duration-700" />
                                </div>

                                <div className="flex gap-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                    <Github size={20} className="text-white/40 hover:text-[#d4ff00] transition-colors" />
                                    <ArrowUpRight size={20} className="text-white/40 group-hover:text-[#d4ff00] transition-colors" />
                                </div>
                            </div>
                        </div>

                        {/* Hover Overlay Light */}
                        <div className="absolute -inset-full bg-[radial-gradient(circle_at_center,rgba(212,255,0,0.05)_0,transparent_20%)] translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </motion.div>
                ))}
            </div>

            {/* View Archive CTA */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="mt-20 flex justify-center"
            >
                <button className="group flex items-center gap-4 text-xs font-mono text-[#505050] hover:text-[#d4ff00] tracking-widest uppercase transition-colors">
                    <span className="w-12 h-[1px] bg-white/10 group-hover:bg-[#d4ff00] transition-all" />
                    Archive Explorer
                    <span className="w-12 h-[1px] bg-white/10 group-hover:bg-[#d4ff00] transition-all" />
                </button>
            </motion.div>
        </section>
    );
}
