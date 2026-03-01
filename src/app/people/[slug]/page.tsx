import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Users, Mail, Phone, ExternalLink, UserCircle } from 'lucide-react';
import * as fs from 'fs';
import * as path from 'path';
import { getAllFaculty } from '@/lib/facultyParser';

// Define the type for our WordPress data
interface WPPage {
    id: number;
    title: string;
    slug: string;
    type: string;
    content: string;
    excerpt?: string;
    date?: string;
}

// Function to fetch and filter WP JSON data statically
async function getPageData(slug: string): Promise<WPPage | null> {
    try {
        const jsonPath = path.join(process.cwd(), 'src', 'data', 'people.json');
        if (fs.existsSync(jsonPath)) {
            const fileData = fs.readFileSync(jsonPath, 'utf8');
            const data: WPPage[] = JSON.parse(fileData);
            const page = data.find(p => p.slug === slug);
            if (page) return page;
        }
    } catch (error) {
        console.error("Error reading wp_data.json:", error);
    }

    return null;
}

export default async function PeopleSubPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;

    // If this is the main faculty members page, we intercept it to render our beautiful parsed grid
    // We do this BEFORE checking people.json because this slug isn't in there
    if (resolvedParams.slug === 'page2-2' || resolvedParams.slug === 'faculty-home-pages-intranet' || resolvedParams.slug === 'fac-web-pages') {
        const facultyList = await getAllFaculty();

        return (
            <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">
                <div className="container mx-auto px-6 max-w-7xl">

                    {/* Breadcrumb Navigation */}
                    <Link
                        href="/people"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-brand-orange transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to People
                    </Link>

                    {/* Page Header */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 md:p-12 mb-12 border-t-4 border-t-purple-500">
                        <h1 className="text-3xl md:text-5xl font-heading font-bold text-slate-800 dark:text-white mb-6">
                            Faculty Members
                        </h1>
                        <p className="text-slate-600 dark:text-slate-300 max-w-3xl text-lg">
                            Our highly distinguished faculty members driving innovation and excellence in the Electrical Engineering department.
                        </p>
                    </div>

                    {/* Beautiful Faculty Grid View */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {facultyList.map((faculty) => (
                            <div key={faculty.id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">

                                <Link href={`/people/faculty/${faculty.id}`} className="block relative w-32 h-32 mb-4">
                                    <div className="w-full h-full rounded-full border-4 border-purple-500/20 group-hover:border-purple-500 transition-colors overflow-hidden mx-auto bg-slate-100 dark:bg-slate-700">
                                        <img
                                            src={faculty.image}
                                            alt={faculty.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </Link>

                                <Link href={`/people/faculty/${faculty.id}`}>
                                    <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                        {faculty.name}
                                    </h3>
                                </Link>

                                <span className="inline-block px-3 py-1 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-semibold rounded-full mb-4">
                                    {faculty.designation}
                                </span>

                                {faculty.specialization && (
                                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 h-10">
                                        {faculty.specialization}
                                    </p>
                                )}

                                <div className="mt-auto w-full pt-4 flex items-center justify-center gap-4 border-t border-slate-100 dark:border-slate-700">
                                    <Link
                                        href={`/people/faculty/${faculty.id}`}
                                        className="flex-1 bg-slate-50 hover:bg-slate-100 dark:bg-slate-700/50 dark:hover:bg-slate-700 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <UserCircle className="w-4 h-4" /> View Profile
                                    </Link>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>
            </div>
        );
    }

    const page = await getPageData(resolvedParams.slug);

    if (!page) {
        notFound();
    }

    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">
            <div className="container mx-auto px-6 max-w-5xl">

                {/* Breadcrumb Navigation */}
                <Link
                    href="/people"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-brand-orange transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to People
                </Link>

                {/* Page Header */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 md:p-12 mb-8 border-t-4 border-t-purple-500">
                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-slate-800 dark:text-white mb-6">
                        {page.title === 'page2-2' ? 'Faculty Members' : page.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 md:gap-8 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-6">
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-purple-500" />
                            <span>Department Members</span>
                        </div>
                    </div>
                </div>

                {/* Dynamic WP HTML Content Injection */}
                <article className="prose prose-slate dark:prose-invert prose-lg max-w-none bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 md:p-12 
          prose-headings:font-heading prose-headings:text-purple-600 dark:prose-headings:text-purple-400
          prose-p:text-slate-600 dark:prose-p:text-slate-300
          prose-table:w-full prose-table:border-collapse prose-table:my-8 prose-table:text-sm md:prose-table:text-base prose-table:bg-white dark:prose-table:bg-slate-800 prose-table:rounded-xl prose-table:overflow-hidden prose-table:shadow-sm prose-table:border prose-table:border-slate-200 dark:prose-table:border-slate-700
          prose-th:bg-purple-50 dark:prose-th:bg-slate-700/50 prose-th:text-purple-900 dark:prose-th:text-white prose-th:font-semibold prose-th:p-5 prose-th:border-b prose-th:border-slate-200 dark:prose-th:border-slate-700 prose-th:whitespace-nowrap
          prose-td:p-5 prose-td:border-b prose-td:border-slate-100 dark:prose-td:border-slate-700/50 prose-td:align-middle
          [&_table]:!w-full [&_table]:!table-auto
          [&_td[width]]:!w-auto [&_th[width]]:!w-auto
          [&_td:first-child]:whitespace-nowrap [&_td:nth-child(3)]:whitespace-nowrap [&_td:nth-child(4)]:whitespace-nowrap [&_td:last-child]:whitespace-nowrap
          [&_td_strong]:font-semibold [&_th_strong]:font-bold
          overflow-x-auto w-full block
          "
                >
                    {page.content ? (
                        <div dangerouslySetInnerHTML={{ __html: page.content }} />
                    ) : (
                        <p className="text-center text-slate-500 italic">No content uploaded yet.</p>
                    )}
                </article>
            </div>
        </div>
    );
}
