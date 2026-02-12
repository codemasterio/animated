'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Briefcase, MessageSquare, Quote, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const links = [
    { name: 'About', href: '#about', icon: User },
    { name: 'Work', href: '#work', icon: Briefcase },
    { name: 'Skills', href: '#skills', icon: MessageSquare }, // Changed label for pill nav
    { name: 'Testimonials', href: '#testimonials', icon: Quote },
    { name: 'Contact', href: '#contact', icon: MessageSquare },
];

export default function Nav() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsOpen(false);
        const targetId = href.replace('#', '');
        const elem = document.getElementById(targetId);
        elem?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -30% 0px', // Focus on middle third of screen
            threshold: 0
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        const sections = ['home', 'about', 'work', 'skills', 'testimonials', 'contact'];
        sections.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* 1. Sticky Minimal Top Nav */}
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 mix-blend-difference text-white"
            >
                <Link href="/" className="pointer-events-auto">
                    <span className="text-xl font-bold tracking-tighter">ANUSH.</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-8 pointer-events-auto">
                    {links.filter(l => l.name !== 'Testimonials').map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleScroll(e, link.href)}
                            className={`text-sm font-medium uppercase tracking-widest hover:text-[#d4ff00] transition-colors ${activeSection === link.href.replace('#', '') ? 'text-[#d4ff00]' : ''}`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden pointer-events-auto text-white"
                    onClick={() => setIsOpen(true)}
                >
                    <Menu />
                </button>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-[#080808] flex flex-col items-center justify-center gap-8"
                    >
                        <button
                            className="absolute top-6 right-6 text-white hover:text-[#d4ff00]"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={32} />
                        </button>
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleScroll(e, link.href)}
                                className="text-4xl font-bold text-white hover:text-[#d4ff00] tracking-tighter"
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* 2. Floating Bottom Pill Nav */}
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 hidden md:block"
            >
                <nav className="flex items-center gap-1 p-2 rounded-full bg-[#111111]/80 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/50">
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="p-3 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                    >
                        <Home size={20} />
                    </a>
                    <div className="w-px h-6 bg-white/10 mx-1" />
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleScroll(e, link.href)}
                            className={`p-3 rounded-full transition-all relative group ${activeSection === link.href.replace('#', '') ? 'text-[#d4ff00] bg-white/5' : 'text-zinc-400 hover:text-[#d4ff00] hover:bg-white/5'}`}
                        >
                            <link.icon size={20} />
                            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#d4ff00] text-black text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                {link.name}
                            </span>
                        </a>
                    ))}
                </nav>
            </motion.div>
        </>
    );
}
