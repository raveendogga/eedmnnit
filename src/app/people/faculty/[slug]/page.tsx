import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink, Mail, Phone, Leaf } from 'lucide-react';
import { getFacultyById } from '@/lib/facultyParser';
import Image from 'next/image'; // We'll try native img for simpler absolute proxying but keeping import

export default async function FacultyProfilePage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const profile = await getFacultyById(resolvedParams.slug);

    if (!profile) {
        notFound();
    }

    // Prepare dynamic navbar links based on available data
    const navItems = [];
    if (profile.bio) navItems.push({ id: 'about', title: 'Home' });
    if (profile.education) navItems.push({ id: 'education', title: 'Education' });

    // Check if Work Experience exists as an accordion, otherwise basic ones
    if (profile.accordions) {
        profile.accordions.forEach(acc => {
            // sanitize ID for HTML anchors
            const cleanId = acc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            navItems.push({ id: cleanId, title: acc.title });
        });
    }

    if (profile.contactInfo) navItems.push({ id: 'contact', title: 'Contact' });

    return (
        <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-rose-200">
            {/* Desktop Layout Wrapper: Split Pane */}
            <div className="flex flex-col lg:flex-row max-w-[1600px] mx-auto bg-white border-x border-slate-100 shadow-2xl min-h-screen relative">

                {/* 1. Sticky Left Sidebar Navigation */}
                <aside className="w-full lg:w-[280px] bg-slate-50/50 lg:border-r border-slate-200 lg:sticky lg:top-0 lg:h-screen overflow-y-auto hidden lg:flex flex-col z-20">
                    <div className="p-8 pt-12 flex flex-col gap-6">
                        {/* Fake Logo Icon matching Google Sites leaf theme loosely */}
                        <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center mb-4 shadow-sm">
                            <Leaf className="w-4 h-4" />
                        </div>

                        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Home</h2>

                        <nav className="flex flex-col gap-1 mt-6">
                            {navItems.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={`#${item.id}`}
                                    className="text-sm text-slate-600 font-medium py-3 px-4 rounded-lg hover:bg-slate-200/50 hover:text-slate-900 transition-colors"
                                >
                                    {item.title}
                                </a>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Mobile Sticky Nav (Simplistic) */}
                <div className="lg:hidden sticky top-0 bg-white border-b border-slate-200 z-50 p-4 flex gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
                    {navItems.map((item, idx) => (
                        <a key={idx} href={`#${item.id}`} className="text-sm font-semibold text-slate-600 hover:text-red-700">
                            {item.title}
                        </a>
                    ))}
                </div>

                {/* 2. Main Content Area */}
                <main className="flex-1 bg-white relative pb-24">

                    {/* Top Banner Replica */}
                    {/* It requires a light blue/geometric background, red titles, and image on right */}
                    <div className="relative w-full overflow-hidden bg-gradient-to-br from-blue-50/80 via-white to-slate-50 border-b border-slate-200 pb-12 pt-16 lg:pt-24 px-6 lg:px-16 lg:min-h-[450px] flex flex-col justify-center">

                        {/* Decorative Background Assets (Geometric abstract simulation) */}
                        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
                            <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[120%] bg-blue-400 rotate-12 transform origin-top-left mix-blend-multiply rounded-br-[100px] blur-sm"></div>
                            <div className="absolute -bottom-1/2 left-1/4 w-[40%] h-[100%] bg-sky-200 rotate-[-15deg] mix-blend-multiply blur-xl"></div>
                        </div>

                        {/* Banner Content Grid */}
                        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col-reverse lg:flex-row items-center lg:items-end justify-between gap-12">

                            {/* Text Info */}
                            <div className="flex-1 text-center lg:text-left space-y-6">
                                <h1 className="text-3xl lg:text-5xl font-extrabold text-[#be3030] tracking-tight pb-2">
                                    Welcome to My Page
                                </h1>

                                <div className="space-y-1">
                                    <h2 className="text-2xl font-bold text-slate-800">
                                        {profile.name}
                                    </h2>
                                    <p className="text-lg font-semibold text-slate-600 flex items-center justify-center lg:justify-start gap-2">
                                        <span className="text-[#be3030]">{profile.designation}</span>
                                    </p>

                                    {profile.qualification && (
                                        <p className="text-sm text-slate-600 mt-2 max-w-xl">{profile.qualification}</p>
                                    )}

                                    <div className="text-sm text-slate-600 mt-6 space-y-1">
                                        <p>Department of Electrical Engineering</p>
                                        <p className="font-medium text-slate-700">National Institute of Technology Allahabad</p>
                                        <p className="italic text-xs">(An Institute of National Importance, Govt. of India)</p>
                                        <p>Prayagraj, Uttar Pradesh, India – 211004</p>
                                    </div>

                                    <div className="mt-4 text-sm font-medium">
                                        {profile.phone && (
                                            <p className="flex items-center justify-center lg:justify-start gap-2">
                                                <span className="text-slate-800">Phone No:</span>
                                                <span className="text-blue-600 hover:underline">{profile.phone}</span>
                                            </p>
                                        )}
                                        {profile.email && (
                                            <p className="flex items-center justify-center lg:justify-start gap-2">
                                                <span className="text-slate-800">Email id:</span>
                                                <a href={`mailto:${profile.email}`} className="text-blue-600 hover:underline">{profile.email}</a>
                                            </p>
                                        )}
                                        {profile.profileLink && (
                                            <p className="flex items-center justify-center lg:justify-start gap-2">
                                                <span className="text-slate-800">Webpage:</span>
                                                <a href={profile.profileLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                                                    {profile.profileLink}
                                                </a>
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Hero Image */}
                            <div className="shrink-0 relative w-64 h-80 lg:w-[320px] lg:h-[400px]">
                                {/* Using pure img for external Next proxy bypassing */}
                                <img
                                    src={profile.image}
                                    alt={profile.name}
                                    className="w-full h-full object-cover object-top filter contrast-105 rounded-xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border-4 border-white/50 backdrop-blur-sm"
                                />
                            </div>

                        </div>
                    </div>

                    {/* Scrollable Content Regions */}
                    <div className="max-w-4xl mx-auto px-6 lg:px-16 pt-16 space-y-20">

                        {/* Redundant welcome title mirroring standard google sites body */}
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-extrabold text-[#7a114d]">
                                Welcome to my page
                            </h2>
                        </div>

                        {/* About Section */}
                        {profile.bio && (
                            <section id="about" className="scroll-mt-24">
                                <div
                                    className="prose prose-lg max-w-none text-slate-700
                                                prose-p:leading-relaxed prose-a:text-[#be3030] prose-a:no-underline hover:prose-a:underline
                                                prose-strong:text-slate-900"
                                    dangerouslySetInnerHTML={{ __html: profile.bio }}
                                />
                            </section>
                        )}

                        {/* Education Section */}
                        {profile.education && (
                            <section id="education" className="scroll-mt-24">
                                <h3 className="text-2xl font-bold text-[#be3030] mb-6 text-center lg:text-left border-b border-rose-100 pb-4">
                                    Education
                                </h3>
                                <div
                                    className="prose max-w-none text-slate-700
                                                prose-p:leading-relaxed prose-a:text-[#be3030] prose-a:no-underline hover:prose-a:underline
                                                prose-strong:text-slate-900"
                                    dangerouslySetInnerHTML={{ __html: profile.education }}
                                />
                            </section>
                        )}

                        {/* Dynamic Accordion Sections rendered sequentially */}
                        {profile.accordions && profile.accordions.map((acc, idx) => {
                            const sectionId = acc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

                            return (
                                <section key={idx} id={sectionId} className="scroll-mt-24">
                                    <h3 className="text-2xl font-bold text-[#be3030] mb-8 text-center lg:text-left border-b border-rose-100 pb-4">
                                        {acc.title}
                                    </h3>
                                    <div
                                        className="prose max-w-none text-slate-700
                                                    prose-p:leading-relaxed prose-a:text-[#be3030] prose-a:no-underline hover:prose-a:underline
                                                    prose-strong:text-slate-900
                                                    prose-li:my-1 prose-ul:my-4
                                                    
                                                    prose-table:w-full prose-table:border-collapse prose-table:my-6 prose-table:text-sm md:prose-table:text-base prose-table:bg-white prose-table:rounded-xl prose-table:overflow-hidden prose-table:shadow-sm prose-table:border prose-table:border-slate-200
                                                    prose-th:bg-blue-50 prose-th:text-blue-900 prose-th:font-semibold prose-th:p-4 prose-th:border-b prose-th:border-slate-200 prose-th:whitespace-nowrap prose-th:text-left
                                                    prose-td:p-4 prose-td:border-b prose-td:border-slate-100 prose-td:align-middle
                                                    [&_table]:!w-full [&_table]:!table-auto
                                                    [&_td[width]]:!w-auto [&_th[width]]:!w-auto
                                                    overflow-x-auto w-full block"
                                        dangerouslySetInnerHTML={{ __html: acc.content }}
                                    />
                                </section>
                            );
                        })}

                        {/* Contact Section */}
                        {profile.contactInfo && (
                            <section id="contact" className="scroll-mt-24">
                                <h3 className="text-2xl font-bold text-[#be3030] mb-6 text-center lg:text-left border-b border-rose-100 pb-4">
                                    Contact Details
                                </h3>
                                <div
                                    className="prose max-w-none text-slate-700
                                                prose-p:leading-relaxed prose-a:text-[#be3030] prose-a:no-underline hover:prose-a:underline
                                                prose-strong:text-slate-900"
                                    dangerouslySetInnerHTML={{ __html: profile.contactInfo }}
                                />
                            </section>
                        )}

                    </div>
                </main>
            </div>
        </div>
    );
}
