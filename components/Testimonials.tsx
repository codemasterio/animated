'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
    {
        name: "Dr. Sarah Johnson",
        role: "Head of Research, Subbaiah Medical College",
        quote: "Anush's AI model for oral health prediction significantly improved our diagnostic efficiency. His ability to translate complex medical data into a usable tool is impressive."
    },
    {
        name: "Rahul Verma",
        role: "Hackathon Organizer, RVCE",
        quote: "The Voice to Visualization system was a standout project. Anush demonstrates a rare blend of technical depth in NLP and a keen eye for user experience."
    },
    {
        name: "Michael Chen",
        role: "Senior Dev, TechCorp",
        quote: "Anush writes clean, maintainable code and tackles complex algorithmic challenges with ease. A true full-stack talent."
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonials" className="relative w-full py-24 px-6 md:px-12 bg-[#080808] border-t border-white/10">
            <div className="mb-16 flex justify-between items-end">
                <span className="font-mono text-sm text-[#505050]">
          // 05 TESTIMONIALS
                </span>

                <div className="flex gap-4">
                    <button
                        onClick={prevTestimonial}
                        className="p-4 border border-white/10 rounded-full hover:bg-[#d4ff00] hover:text-black hover:border-transparent transition-all cursor-hover"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button
                        onClick={nextTestimonial}
                        className="p-4 border border-white/10 rounded-full hover:bg-[#d4ff00] hover:text-black hover:border-transparent transition-all cursor-hover"
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto min-h-[400px] relative">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5 }}
                        className="bg-[#111111] border border-white/5 p-12 relative rounded-2xl"
                    >
                        <Quote className="text-[#d4ff00] mb-8" size={48} />
                        <p className="text-2xl md:text-3xl font-light text-[#ededed] mb-12 leading-relaxed">
                            &ldquo;{testimonials[currentIndex].quote}&rdquo;
                        </p>
                        <div>
                            <h4 className="text-xl font-bold text-white">{testimonials[currentIndex].name}</h4>
                            <span className="text-sm font-mono text-[#505050] uppercase tracking-wide">
                                {testimonials[currentIndex].role}
                            </span>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div className="flex justify-center gap-2 mt-8">
                    {testimonials.map((_, idx) => (
                        <div
                            key={idx}
                            className={`h-1 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-[#d4ff00]' : 'w-2 bg-[#333]'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
