import React from 'react';
import Link from 'next/link';
import { Building, MessageSquare, Target, History, Calendar, Ribbon } from 'lucide-react';

const EED_HOME_LINKS = [
    {
        title: "Message from Head",
        slug: "message-from-head",
        icon: MessageSquare,
        description: "A welcome message and vision statement from the Head of the Electrical Engineering Department.",
        color: "text-brand-orange"
    },
    {
        title: "EED Vision / Mission",
        slug: "eed-vision-mission",
        icon: Target,
        description: "Our core objectives, mission, and long-term vision for shaping the future of Electrical Engineering.",
        color: "text-brand-blue"
    },
    {
        title: "History",
        slug: "history",
        icon: History,
        description: "Read about the rich legacy and historical milestones of the EE department since 1961.",
        color: "text-brand-cyan"
    },
    {
        title: "Events in EED",
        slug: "events-in-eed",
        icon: Calendar,
        description: "Stay updated on recent programs, workshops, conferences, and seminars organized by the department.",
        color: "text-purple-500"
    },
    {
        title: "Professional Activities",
        slug: "professional-activities",
        icon: Ribbon,
        description: "Explore student chapters, IEEE activities, and professional networking opportunities.",
        color: "text-green-500"
    }
];

export const metadata = {
    title: 'EED Home | Electrical Engineering Department',
}

export default function EEDHomeIndex() {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">

            {/* Header Banner */}
            <div className="bg-brand-blue py-16 mb-12 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-400 to-transparent"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 flex items-center gap-3">
                        <Building className="w-10 h-10 text-brand-cyan" /> Department Overview
                    </h1>
                    <p className="text-blue-100 text-lg max-w-2xl">
                        Learn more about the Electrical Engineering Department at MNNIT, our history, mission, and the people leading our vision.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {EED_HOME_LINKS.map((item, idx) => (
                        <Link
                            key={idx}
                            href={`/eed-home/${item.slug}`}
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
