'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';
import { X, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

type Inputs = {
    name: string;
    email: string;
    message: string;
};

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<Inputs>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log(data);
        setIsSubmitting(false);
        setIsSuccess(true);
        setTimeout(() => {
            setIsSuccess(false);
            reset();
            onClose();
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-lg bg-[#111111] border border-[#333] p-8 rounded-2xl relative shadow-2xl"
                    >
                        <button onClick={onClose} className="absolute top-4 right-4 text-[#505050] hover:text-[#d4ff00] transition-colors">
                            <X size={24} />
                        </button>

                        {isSuccess ? (
                            <div className="text-center py-12">
                                <h3 className="text-3xl font-bold text-white mb-2">Message Sent!</h3>
                                <p className="text-[#505050]">I&apos;ll get back to you soon.</p>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-3xl font-bold text-white mb-2">Let&apos;s Talk</h2>
                                <p className="text-[#505050] mb-8">Tell me about your project.</p>

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    <div>
                                        <input
                                            {...register("name", { required: true })}
                                            placeholder="Your Name"
                                            className="w-full bg-[#080808] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4ff00] transition-colors"
                                        />
                                        {errors.name && <span className="text-red-500 text-xs mt-1">Name is required</span>}
                                    </div>
                                    <div>
                                        <input
                                            {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                            placeholder="Your Email"
                                            className="w-full bg-[#080808] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4ff00] transition-colors"
                                        />
                                        {errors.email && <span className="text-red-500 text-xs mt-1">Valid email is required</span>}
                                    </div>
                                    <div>
                                        <textarea
                                            {...register("message", { required: true })}
                                            placeholder="Message"
                                            rows={4}
                                            className="w-full bg-[#080808] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4ff00] transition-colors resize-none"
                                        />
                                        {errors.message && <span className="text-red-500 text-xs mt-1">Message is required</span>}
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-[#d4ff00] text-black hover:bg-[#b0d200] font-bold h-12 text-lg rounded-lg"
                                    >
                                        {isSubmitting ? <Loader2 className="animate-spin" /> : "Send Message"}
                                    </Button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
