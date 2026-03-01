import React from 'react';
import Link from 'next/link';
import { Users, UserCheck, GraduationCap, History, UserCircle, Briefcase } from 'lucide-react';

const PEOPLE_LINKS = [
    {
        title: "Faculty-webpages",
        slug: "faculty-home-pages-intranet",
        icon: Users,
        description: "Meet our distinguished professors and faculty members driving academics and research.",
        color: "text-brand-orange"
    },
    {
        title: "Fac-Web-Pages",
        slug: "fac-web-pages",
        icon: UserCircle,
        description: "Faculty directory and institutional web pages.",
        color: "text-brand-blue"
    },
    {
        title: "Students",
        slug: "students",
        icon: GraduationCap,
        description: "Information regarding Ph.D., M.Tech., and B.Tech students in the department.",
        color: "text-green-500"
    },
    {
        title: "Staff Members",
        slug: "staff-members",
        icon: UserCheck,
        description: "The dedicated technical and administrative staff supporting the department operations.",
        color: "text-brand-cyan"
    },
    {
        title: "Retired Faculty/Staff",
        slug: "retired-faculty-staff",
        icon: History,
        description: "Honoring the legacy of our retired professors and staff who built the department.",
        color: "text-purple-500"
    },
    {
        title: "Alumni",
        slug: "alumni",
        icon: Briefcase,
        description: "Connect with our global network of electrical engineering alumni.",
        color: "text-yellow-500"
    }
];

export const metadata = {
    title: 'People | Electrical Engineering Department',
}

export default function PeopleIndex() {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">

            {/* Header Banner */}
            <div className="bg-brand-dark py-16 mb-12 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-purple-500 to-transparent"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 flex items-center gap-3">
                        <Users className="w-10 h-10 text-purple-400" /> People of EED
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl">
                        Meet the exceptional faculty, dedicated staff, and brilliant scholars who form the core of our department.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {PEOPLE_LINKS.map((item, idx) => (
                        <Link
                            key={idx}
                            href={`/people/${item.slug}`}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-lg border border-slate-100 dark:border-slate-700 transition-all duration-300 group flex items-start gap-4"
                        >
                            <div className={`p-3 rounded-lg bg-slate-50 dark:bg-slate-700 ${item.color} group-hover:scale-110 transition-transform`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-purple-500 transition-colors">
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
