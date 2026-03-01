"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900 pt-20">

            {/* Background Decorators */}
            <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-cyan/40 via-brand-blue/20 to-transparent pointer-events-none" />
            <div className="absolute -left-40 -bottom-40 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl opacity-50 z-0" />

            <div className="container mx-auto px-6 relative z-10 text-center">

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block mb-6 px-4 py-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan text-sm font-semibold tracking-wider uppercase"
                >
                    Welcome to Excellence
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 tracking-tight text-balance"
                >
                    Electrical Engineering <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-blue-400">
                        Department
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed text-balance"
                >
                    A legacy of shaping brilliant minds, driving innovation, and advancing research in the core and emerging domains of Electrical Engineering since 1961 at MNNIT Allahabad.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link href="/academics" className="btn-primary flex items-center gap-2 group w-full sm:w-auto justify-center">
                        Explore Academics
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link href="/research" className="btn-outline border-slate-600 text-slate-300 hover:border-brand-cyan hover:bg-brand-cyan/10 hover:text-white flex items-center gap-2 group w-full sm:w-auto justify-center">
                        <FileText className="w-5 h-5" />
                        View Research Labs
                    </Link>
                </motion.div>

            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-slate-400"
            >
                <span className="text-xs tracking-widest uppercase mb-2">Scroll Down</span>
                <div className="w-0.5 h-10 bg-gradient-to-b from-brand-cyan to-transparent rounded-full" />
            </motion.div>
        </section>
    );
}
