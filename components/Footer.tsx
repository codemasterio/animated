'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContactModal from '@/components/ContactModal';

export default function Footer() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <footer id="contact" className="relative w-full pt-32 pb-12 px-6 md:px-12 bg-[#080808] border-t border-white/10 overflow-hidden">

            <div className="flex flex-col items-start gap-12 mb-32 max-w-5xl">
                <span className="font-mono text-sm text-[#505050]">
           // 06 CONTACT
                </span>

                <div>
                    <p className="text-xl md:text-2xl text-[#ededed] mb-4">
                        Have a project in mind?
                    </p>
                    <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold text-white leading-[0.9] tracking-tighter mb-8">
                        Let&apos;s talk.
                    </h2>
                    <Button
                        variant="ghost"
                        onClick={() => setIsModalOpen(true)}
                        className="text-xl h-16 px-8 border border-white/20 rounded-full hover:bg-[#d4ff00] hover:text-black hover:border-transparent transition-all cursor-hover"
                    >
                        Get in touch <ArrowUpRight className="ml-2" />
                    </Button>
                </div>

                <a href="mailto:anush@example.com" className="text-2xl md:text-4xl font-mono text-[#505050] hover:text-[#d4ff00] transition-colors mt-8 cursor-hover">
                    anush@example.com
                </a>
            </div>

            <div className="flex justify-between items-end border-t border-white/10 pt-12">
                <div className="flex gap-8">
                    {['GitHub', 'LinkedIn', 'Twitter', 'Instagram'].map(social => (
                        <a
                            key={social}
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-[#ededed] uppercase tracking-widest hover:text-[#d4ff00] flex items-center gap-1 group cursor-hover"
                        >
                            {social}
                            <ArrowUpRight size={12} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </a>
                    ))}
                </div>

                <div className="text-right">
                    <span className="font-mono text-xs text-[#505050]">
                        BASED IN INDIA
                    </span>
                </div>
            </div>

            {/* Giant Footer Name */}
            <div className="mt-24 select-none pointer-events-none">
                <h1 className="text-[18vw] font-bold text-[#111111] leading-[0.75] tracking-tighter text-center">
                    ANUSH
                </h1>
            </div>

            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </footer>
    );
}
