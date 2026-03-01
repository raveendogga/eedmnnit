import React from 'react';
import Link from 'next/link';
import { BookOpen, Calendar, FileText, Download, Beaker } from 'lucide-react';

const ACADEMIC_LINKS = [
    {
        title: "MNNIT Academic Calendar",
        slug: "mnnit-academic-calendar",
        icon: Calendar,
        description: "View the official academic calendar for the current and upcoming semesters.",
        color: "text-brand-orange"
    },
    {
        title: "Academic Documents",
        slug: "academic-documents",
        icon: FileText,
        description: "Access ordinances, syllabus, grading policies, and other official academic documents.",
        color: "text-brand-blue"
    },
    {
        title: "Academic Committees",
        slug: "academic-committees",
        icon: BookOpen,
        description: "Information regarding DMPC, DDPC, SUGC, DUGC and other departmental committees.",
        color: "text-brand-cyan"
    },
    {
        title: "UG / PG Labs & Software",
        slug: "labs",
        icon: Beaker,
        description: "Details of available laboratories and software tools for Undergraduates and Postgraduates.",
        color: "text-purple-500"
    },
    {
        title: "Forms for Students",
        slug: "forms",
        icon: Download,
        description: "Download essential forms for registration, leave, scholarship, and other administrative tasks.",
        color: "text-green-500"
    }
];

export const metadata = {
    title: 'Academics | EE Department',
}

export default function AcademicsIndex() {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">

            {/* Header Banner */}
            <div className="bg-brand-dark py-16 mb-12 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-brand-cyan to-transparent"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Academics</h1>
                    <p className="text-slate-300 text-lg max-w-2xl">
                        Explore our comprehensive curriculum, academic policies, calendars, and essential resources for MNNIT Electrical Engineering students.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {ACADEMIC_LINKS.map((item, idx) => (
                        <Link
                            key={idx}
                            href={`/academics/${item.slug}`}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-lg border border-slate-100 dark:border-slate-700 transition-all duration-300 group flex items-start gap-4"
                        >
                            <div className={`p-3 rounded-lg bg-slate-50 dark:bg-slate-700 ${item.color} group-hover:scale-110 transition-transform`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-brand-blue dark:group-hover:text-brand-cyan transition-colors">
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
