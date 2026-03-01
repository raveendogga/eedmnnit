import React from 'react';
import Link from 'next/link';
import { Lightbulb, Database, FileSpreadsheet, Scale, BookOpenCheck, Briefcase, FileSignature } from 'lucide-react';

const RESEARCH_LINKS = [
    {
        title: "Research Areas",
        slug: "research-areas",
        icon: Lightbulb,
        description: "Explore our specialization domains including Power Systems, Control Systems, and Power Electronics.",
        color: "text-brand-orange"
    },
    {
        title: "For Research Students",
        slug: "for-research-students",
        icon: Database,
        description: "Resources, guidelines, and forms dedicated for Ph.D. and M.Tech research scholars.",
        color: "text-brand-blue"
    },
    {
        title: "Funding",
        slug: "funding",
        icon: FileSpreadsheet,
        description: "Details on sponsored projects, grants, and funding agencies backing our research.",
        color: "text-brand-cyan"
    },
    {
        title: "Plagiarism Policy",
        slug: "plagiarism",
        icon: Scale,
        description: "Institute guidelines and ethical policies regarding research publications and thesis submission.",
        color: "text-red-500"
    },
    {
        title: "Publications",
        slug: "publications",
        icon: BookOpenCheck,
        description: "A comprehensive list of journals, conference papers, and books published by our faculty and scholars.",
        color: "text-purple-500"
    },
    {
        title: "Consultancy",
        slug: "consultancy",
        icon: Briefcase,
        description: "Industrial consultancy projects and collaborations undertaken by the department.",
        color: "text-green-500"
    },
    {
        title: "Patents",
        slug: "patents",
        icon: FileSignature,
        description: "Granted and filed patents showcasing our commitment to original innovation.",
        color: "text-yellow-500"
    }
];

export const metadata = {
    title: 'Research | Electrical Engineering Department',
}

export default function ResearchIndex() {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">

            {/* Header Banner */}
            <div className="bg-brand-dark py-16 mb-12 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-brand-orange to-transparent"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 flex items-center gap-3">
                        <Lightbulb className="w-10 h-10 text-brand-orange" /> Research & Innovation
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl">
                        Driving technological advancements through cutting-edge research, sponsored projects, and industry collaborations.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {RESEARCH_LINKS.map((item, idx) => (
                        <Link
                            key={idx}
                            href={`/research/${item.slug}`}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-lg border border-slate-100 dark:border-slate-700 transition-all duration-300 group flex items-start gap-4"
                        >
                            <div className={`p-3 rounded-lg bg-slate-50 dark:bg-slate-700 ${item.color} group-hover:scale-110 transition-transform`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-brand-orange dark:group-hover:text-brand-orange transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </Link>
                    ))}

                </div>
            </div>
        </div>
    );
}
