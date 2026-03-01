import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-brand-dark text-slate-300 pt-16 pb-8 border-t-4 border-brand-cyan">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    <div className="space-y-4">
                        <h3 className="text-2xl font-heading font-bold text-white mb-6">EE Department</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Serving EXCELLENCE in Electrical Engineering education, research and innovation since decades at Motilal Nehru National Institute of Technology Allahabad.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-brand-cyan" /> Location
                        </h4>
                        <address className="not-italic text-sm text-slate-400 space-y-2">
                            <p>Electrical Engineering Department</p>
                            <p>MNNIT Allahabad Campus</p>
                            <p>Teliarganj, Prayagraj</p>
                            <p>Uttar Pradesh, India - 211004</p>
                        </address>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="http://mnnit.ac.in" target="_blank" className="hover:text-brand-cyan transition-colors flex items-center gap-2">Institute Website <ExternalLink className="w-3 h-3" /></Link></li>
                            <li><Link href="/academics" className="hover:text-brand-cyan transition-colors">Academic Programs</Link></li>
                            <li><Link href="/research" className="hover:text-brand-cyan transition-colors">Research Labs</Link></li>
                            <li><Link href="/faculty" className="hover:text-brand-cyan transition-colors">Faculty Directory</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                                <span><strong className="block text-slate-200">HOD Office:</strong> +91-532-227-1400</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                                <a href="mailto:hodee@mnnit.ac.in" className="hover:text-white transition-colors">hodee@mnnit.ac.in</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-slate-700/50 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Electrical Engineering Department, MNNIT Allahabad. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Use</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
