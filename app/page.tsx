'use client';

import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import About from '@/components/About';
import Work from '@/components/Work';
import Skills from '@/components/Skills';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import { useRef } from 'react';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <main className="relative bg-[#080808] min-h-screen text-[#ededed] overflow-x-hidden selection:bg-[#d4ff00] selection:text-black">
      <Nav />
      {/* Hero Section */}
      <Hero />

      {/* Content Sections */}
      <div className="relative z-10 bg-[#080808]">
        <About />
        <Work />
        <Skills />
        <Testimonials />
        <Footer />
      </div>
    </main>
  );
}
