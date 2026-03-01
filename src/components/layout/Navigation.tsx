"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, BookOpen, Users, Lightbulb, Building } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
    { name: 'EED Home', href: '/', icon: Building },
    { name: 'Academics', href: '/academics', icon: BookOpen, hasDropdown: true },
    { name: 'Research', href: '/research', icon: Lightbulb, hasDropdown: true },
    { name: 'People', href: '/people', icon: Users, hasDropdown: true },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md ${isScrolled ? 'bg-white/80 dark:bg-slate-900/90 shadow-lg py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between">

                    {/* Logo Section */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-12 h-12 rounded-full hidden md:flex items-center justify-center bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-lg overflow-hidden shrink-0">
                            {/* Replace with actual image later */}
                            <span className="font-bold text-lg font-heading tracking-tighter">EE</span>
                        </div>
                        <div className="flex flex-col">
                            <span className={`font-bold font-heading text-xl md:text-2xl tracking-tight transition-colors ${isScrolled ? 'text-brand-dark dark:text-white' : 'text-brand-dark dark:text-white'
                                }`}>
                                Electrical Engineering
                            </span>
                            <span className={`text-xs md:text-sm font-medium ${isScrolled ? 'text-brand-blue dark:text-brand-cyan' : 'text-brand-blue dark:text-brand-cyan'
                                } tracking-wide`}>MNNIT Allahabad</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <div key={link.name} className="relative group">
                                <Link
                                    href={link.href}
                                    className={`flex items-center gap-1.5 text-sm font-semibold transition-colors py-2
                    ${isScrolled ? 'text-slate-700 hover:text-brand-blue dark:text-slate-200 dark:hover:text-brand-cyan' : 'text-slate-800 hover:text-brand-blue dark:text-slate-100'}
                  `}
                                >
                                    {link.name}
                                    {link.hasDropdown && <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-blue to-brand-cyan group-hover:w-full transition-all duration-300"></span>
                                </Link>
                                {/* Dropdown menus can be conditionally rendered here */}
                            </div>
                        ))}

                        <Link href="/contact" className="btn-primary py-2.5 px-6 text-sm">
                            Contact Us
                        </Link>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden p-2 text-slate-800 dark:text-white bg-slate-100/50 dark:bg-slate-800/50 rounded-lg backdrop-blur"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden"
                    >
                        <div className="p-4 flex flex-col gap-2">
                            {NAV_LINKS.map(link => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 font-medium dark:text-slate-200 transition-colors"
                                >
                                    <link.icon className="w-5 h-5 text-brand-blue dark:text-brand-cyan" />
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
