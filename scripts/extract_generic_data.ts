import * as fs from 'fs';
import * as path from 'path';

function extractGenericPages() {
    console.log("Extracting generic pages from WordPress JSON export...");
    const wpDataPath = path.join(process.cwd(), '..', 'wp_data.json');
    const data = JSON.parse(fs.readFileSync(wpDataPath, 'utf8'));

    // Define the categories and their top-level slugs
    const categories: Record<string, any[]> = {
        'academics': [],
        'research': [],
        'eed-home': [],
        'people': []
    };

    // Filter by looking at the parent hierarchy, or by manual matching for simplicity
    const academicSlugs = ['mnnit-academic-calendar', 'academic-documents', 'academic-committees', 'ug-pg-labs-software-tools', 'lab-manuals', 'awards', 'medals', 'forms-for-students'];
    const researchSlugs = ['research-areas', 'for-research-students', 'funding', 'plagiarism', 'publications', 'consultancy', 'patents', 'recent-research-projects', 'teqip-iii'];
    const eedHomeSlugs = ['message-from-head', 'eed-vision-mission', 'history', 'events-in-eed', 'professional-activities'];
    const peopleSlugs = ['students', 'staff-members', 'retired-facultystaff', 'alumni'];

    data.forEach((p: any) => {
        if (!p.slug || !p.title || !p.content) return;

        const cleanPage = {
            id: p.id,
            slug: p.slug,
            title: p.title,
            content: p.content // Storing raw HTML since these are generic text-heavy pages
        };

        if (academicSlugs.includes(p.slug)) categories['academics'].push(cleanPage);
        else if (researchSlugs.includes(p.slug)) categories['research'].push(cleanPage);
        else if (eedHomeSlugs.includes(p.slug)) categories['eed-home'].push(cleanPage);
        else if (peopleSlugs.includes(p.slug)) categories['people'].push(cleanPage);
    });

    // Write to files
    for (const [category, pages] of Object.entries(categories)) {
        const outputPath = path.join(process.cwd(), 'src', 'data', `${category}.json`);
        // We write even if empty to ensure the file exists for the new build system
        fs.writeFileSync(outputPath, JSON.stringify(pages, null, 2));
        console.log(`Wrote ${pages.length} pages to ${category}.json`);
    }
}

extractGenericPages();
