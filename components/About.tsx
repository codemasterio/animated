'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="relative w-full py-24 md:py-48 px-6 md:px-12 bg-[#0d0d0d] border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                <div className="md:w-1/4">
                    <span className="font-mono text-sm text-[#555555] block mb-8">
                        /02 ABOUT ↓
                    </span>
                </div>

                <div className="md:w-3/4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <p className="about-text text-[clamp(1.5rem,4vw,3rem)] leading-[1.2] font-medium text-[#f0f0f0] mb-16 max-w-5xl">
                            I&apos;m <span className="text-[#c8f135]">Anush</span>, a software developer deeply immersed in building fast, elegant, user-centric digital products. I specialize in <span className="text-white decoration-1 underline underline-offset-4 decoration-[#c8f135]">Python</span>, <span className="text-white decoration-1 underline underline-offset-4 decoration-[#c8f135]">React</span>, and solving complex problems through clean code and strong fundamentals.
                        </p>

                        <div className="flex gap-4 overflow-hidden group w-full">
                            {/* Marquee Effect Simulation for CTA */}
                            <Button
                                variant="outline"
                                className="h-16 px-8 rounded-full text-lg border-white/20 hover:bg-[#c8f135] hover:text-black hover:border-transparent transition-all duration-300 group"
                            >
                                About <ArrowUpRight className="ml-2 group-hover:rotate-45 transition-transform" />
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
