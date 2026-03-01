import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, User, CalendarDays } from 'lucide-react';
import * as fs from 'fs';
import * as path from 'path';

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
    const jsonPath = path.join(process.cwd(), 'src', 'data', 'academics.json');

    try {
        if (fs.existsSync(jsonPath)) {
            const fileData = fs.readFileSync(jsonPath, 'utf8');
            const data: WPPage[] = JSON.parse(fileData);

            const page = data.find(p => p.slug === slug);
            if (page) return page;
        }
    } catch (error) {
        console.error("Error reading academics.json:", error);
    }

    return null;
}

export default async function AcademicPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const page = await getPageData(resolvedParams.slug);

    if (!page) {
        // If not found in JSON, show 404
        notFound();
    }

    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-16">
            <div className="container mx-auto px-6 max-w-4xl">

                {/* Breadcrumb Navigation */}
                <Link
                    href="/academics"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue dark:text-brand-cyan hover:text-brand-orange transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Academics
                </Link>

                {/* Page Header */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 md:p-12 mb-8">
                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-slate-800 dark:text-white mb-6">
                        {page.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 md:gap-8 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-6">
                        <div className="flex items-center gap-2">
                            <CalendarDays className="w-4 h-4" />
                            <span>Published: {page.date || 'Recent'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>Dept. Admin</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>Official Document</span>
                        </div>
                    </div>
                </div>

                {/* Dynamic WP HTML Content Injection */}
                <article className="prose prose-slate dark:prose-invert prose-lg max-w-none bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 md:p-12 
          prose-headings:font-heading prose-headings:text-brand-blue dark:prose-headings:text-brand-cyan
          prose-a:text-brand-blue dark:prose-a:text-brand-cyan prose-a:no-underline hover:prose-a:underline
          prose-img:rounded-xl prose-img:shadow-md
          prose-table:w-full prose-table:border-collapse prose-table:my-8 prose-table:text-sm md:prose-table:text-base prose-table:bg-white dark:prose-table:bg-slate-800 prose-table:rounded-xl prose-table:overflow-hidden prose-table:shadow-sm prose-table:border prose-table:border-slate-200 dark:prose-table:border-slate-700
          prose-th:bg-brand-blue/10 dark:prose-th:bg-slate-700/50 prose-th:text-brand-blue dark:prose-th:text-brand-cyan prose-th:font-semibold prose-th:p-5 prose-th:border-b prose-th:border-slate-200 dark:prose-th:border-slate-700
          prose-td:p-5 prose-td:border-b prose-td:border-slate-100 dark:prose-td:border-slate-700/50 prose-td:align-middle
          [&_table]:!w-full [&_table]:!table-auto
          [&_td[width]]:!w-auto [&_th[width]]:!w-auto
          [&_td_strong]:font-semibold [&_th_strong]:font-bold
          overflow-x-auto w-full block"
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
