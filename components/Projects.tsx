'use client';

import { motion } from 'framer-motion';

const projects = [
    {
        title: "Oral Health Prediction",
        category: "Healthcare AI (CNN)",
        description: "Deployed a CNN-based disease classification system (92% accuracy) used by doctors at Subbaiah Medical College.",
        image: "linear-gradient(to bottom right, #ff512f, #dd2476)"
    },
    {
        title: "Voice to Visualization",
        category: "NLP & Data Viz",
        description: "Award-winning system converting voice commands into real-time data charts using NLP. (1st Place @ RVCE Hackathon)",
        image: "linear-gradient(to bottom right, #00c6ff, #0072ff)"
    },
    {
        title: "Blood Bank Management",
        category: "MERN Stack",
        description: "Full-stack platform for managing blood inventory and donor registrations with secure admin dashboard.",
        image: "linear-gradient(to bottom right, #e52d27, #b31217)"
    }
];

export default function Projects() {
    return (
        <section className="relative z-10 w-full min-h-screen py-32 px-4 md:px-12 flex flex-col justify-center bg-[#121212]">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-16 text-[#ededed] tracking-tight"
            >
                Selected Works
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-7xl mx-auto">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -10, scale: 1.02 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group relative h-[400px] rounded-2xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20"
                    >
                        {/* Abstract Gradient Image Placeholder */}
                        <div
                            className="absolute inset-0 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                            style={{ background: project.image }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end transform transition-transform duration-500">
                            <span className="text-sm font-medium text-blue-300 mb-2 uppercase tracking-wider translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                {project.category}
                            </span>
                            <h3 className="text-3xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                {project.title}
                            </h3>
                            <p className="text-zinc-300 max-w-md translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                {project.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
