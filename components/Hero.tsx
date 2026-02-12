'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    // Fade out text as we scroll through the 200vh section
    const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.9]);
    const yTransform = useTransform(scrollYProgress, [0, 0.4], [0, -40]);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="home"
            ref={sectionRef}
            className="relative h-[200vh] w-full bg-[#080808]"
        >
            {/* Sticky Container - This fills the screen and stays there while we scroll the parent */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Full-screen Video Background */}
                <div className="absolute inset-0 w-full h-full z-0">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover opacity-90"
                    >
                        <source src="/sequence/Anush%20intro.mp4" type="video/mp4" />
                    </video>
                    {/* Subtle Overlay for Readability */}
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
                </div>

                {/* Animated Heading */}
                <motion.div
                    style={{ opacity, scale, y: yTransform }}
                    className="relative z-10 flex flex-col items-center justify-center text-center pointer-events-none px-6"
                >
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-[10px] md:text-xs font-mono text-[#d4ff00] mb-8 tracking-[1em] md:tracking-[1.5em] uppercase opacity-80"
                    >
                        // CREATIVE DEVELOPER
                    </motion.p>
                    <h1 className="text-[15vw] md:text-[12rem] font-bold tracking-tighter text-white leading-none flex overflow-hidden">
                        {"ANUSH".split("").map((letter, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 2.5,
                                    delay: 1 + (i * 0.4),
                                    ease: [0.16, 1, 0.3, 1]
                                }}
                                className="inline-block"
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </h1>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.5, delay: 1.8, ease: "circOut" }}
                        className="w-16 md:w-24 h-[1px] bg-[#d4ff00] mt-12 origin-center"
                    />
                </motion.div>

                {/* Fixed Nav Buttons (relative to the sticky container) */}
                <div className="absolute bottom-12 right-6 md:right-12 flex flex-col gap-6 items-end z-30">
                    <button
                        onClick={() => scrollToSection('work')}
                        className="font-mono text-[10px] text-white/50 hover:text-[#d4ff00] uppercase tracking-widest transition-all duration-300 group flex items-center gap-3"
                    >
                        PROJECTS
                        <div className="w-6 h-[1px] bg-white/20 group-hover:w-10 group-hover:bg-[#d4ff00] transition-all duration-300" />
                    </button>
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="font-mono text-[10px] text-white/50 hover:text-[#d4ff00] uppercase tracking-widest transition-all duration-300 group flex items-center gap-3"
                    >
                        CONTACT
                        <div className="w-6 h-[1px] bg-white/20 group-hover:w-10 group-hover:bg-[#d4ff00] transition-all duration-300" />
                    </button>
                </div>

                {/* Side Label */}
                <div className="absolute left-6 md:left-12 bottom-12 hidden lg:block z-30">
                    <span className="font-mono text-[10px] text-white/20 tracking-[0.5em] uppercase [writing-mode:vertical-rl] rotate-180">
                        ANUSH © 2026
                    </span>
                </div>
            </div>
        </section>
    );
}
