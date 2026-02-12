'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Overlay({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Section 1: Intro (0-25%)
    // Starts fully visible, moves down and fades away as you scroll
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.25], [0, 80]);
    const scale1 = useTransform(scrollYProgress, [0, 0.25], [1, 0.9]);

    // Section 2: Statement (40-65%)
    const opacity2 = useTransform(scrollYProgress, [0.40, 0.45, 0.60, 0.65], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.40, 0.65], [50, -50]);

    // Section 3: Bridge (70-95%)
    const opacity3 = useTransform(scrollYProgress, [0.70, 0.75, 0.90, 0.95], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.70, 0.95], [50, -50]);

    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-center text-[#ededed]">

            {/* Section 1: Centered */}
            <motion.div
                style={{ opacity: opacity1, y: y1, scale: scale1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
            >
                <motion.p className="text-sm font-mono text-[#505050] mb-4 tracking-widest uppercase">
                     // 01 INTRODUCTION
                </motion.p>
                <div className="w-16 h-[1px] bg-[#d4ff00] mb-8" />

                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-4 text-white">
                    ANUSH
                </h1>
                <p className="text-xl md:text-2xl font-mono text-[#d4ff00] uppercase tracking-widest">
                    Software Developer
                </p>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="absolute bottom-12 text-[#d4ff00]"
                >
                    <ArrowDown size={32} />
                </motion.div>
            </motion.div>

            {/* Section 2: Left Aligned */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-8 md:px-24 text-left"
            >
                <div className="flex flex-col items-start max-w-4xl">
                    <span className="font-mono text-[#d4ff00] mb-4">// 02 EXPERTISE</span>
                    <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tighter text-white mb-6">
                        I build digital <span className="text-[#505050]">experiences</span>.
                    </h2>
                    <div className="flex gap-3">
                        {['React', 'Next.js', 'Framer Motion'].map(tag => (
                            <span key={tag} className="px-3 py-1 border border-[#d4ff00]/30 rounded-full text-xs font-mono text-[#d4ff00] bg-[#d4ff00]/5">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Section 3: Right Aligned */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-8 md:px-24 text-right flex flex-col items-end"
            >
                <div className="flex flex-col items-end max-w-4xl">
                    <span className="font-mono text-[#d4ff00] mb-4">// 03 PHILOSOPHY</span>
                    <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tighter text-white mb-6">
                        Bridging <span className="text-[#d4ff00]">design</span> & engineering.
                    </h2>
                    <div className="flex gap-3 justify-end">
                        {['Python', 'DSA', 'System Design'].map(tag => (
                            <span key={tag} className="px-3 py-1 border border-[#d4ff00]/30 rounded-full text-xs font-mono text-[#d4ff00] bg-[#d4ff00]/5">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
