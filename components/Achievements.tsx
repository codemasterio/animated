'use client';

import { motion } from 'framer-motion';

const achievements = [
    {
        title: "1st Place - National Hackathon",
        org: "RV College of Engineering (RVCE)",
        desc: "Voice to Visualization AI System"
    },
    {
        title: "Best Innovation Award",
        org: "Enigma Hackathon, JIT Bangalore",
        desc: "AI-based Stock Analysis System"
    },
    {
        title: "Hackathon Mentor",
        org: "Hackathon Mentorship Program India",
        desc: "Mentored 200+ students & guided SIH winners"
    },
    {
        title: "Core Team Member",
        org: "Google Developer Student Clubs (GDSC)",
        desc: "Organized technical workshops & coding events"
    },
    {
        title: "U19 National Captain",
        org: "National Volleyball Team - NVS India",
        desc: "Led team in national-level tournaments"
    }
];

export default function Achievements() {
    return (
        <section className="relative z-10 w-full py-32 px-4 md:px-12 bg-[#121212] text-[#ededed]">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-16 tracking-tight"
                >
                    Achievements & Impact
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{
                                scale: 1.05,
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderColor: "rgba(255, 255, 255, 0.3)"
                            }}
                            transition={{ duration: 0.3 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl bg-white/5 border border-white/10 transition-colors cursor-pointer"
                        >
                            <h3 className="text-xl font-bold text-blue-400 mb-2">
                                {item.title}
                            </h3>
                            <p className="text-white font-medium mb-1">
                                {item.org}
                            </p>
                            <p className="text-zinc-400 text-sm">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
