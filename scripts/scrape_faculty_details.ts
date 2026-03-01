import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

interface FacultyMember {
    id: string;
    originalId?: number;
    name: string;
    designation: string;
    image: string;
    profileLink: string;
    education?: string;
    contactInfo?: string;
    bio?: string;
    accordions?: { title: string; content: string }[];
}

async function scrapeDetails() {
    console.log("Scraping comprehensive faculty data from live profiles...");

    const dbPath = path.join(process.cwd(), 'src', 'data', 'faculty.json');
    if (!fs.existsSync(dbPath)) {
        console.error("Error: Run extract_wp_data.ts first to generate faculty.json");
        return;
    }

    // Since we originally saved to faculty.json with some data, we need the original links.
    const facultyList: FacultyMember[] = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

    for (let i = 0; i < facultyList.length; i++) {
        const doc = facultyList[i];
        if (!doc.profileLink || doc.profileLink === '#') {
            console.log(`Skipping ${doc.name}, no valid profile link found.`);
            continue;
        }

        console.log(`[${i + 1}/${facultyList.length}] Scraping ${doc.name} from ${doc.profileLink}...`);

        try {
            const res = await fetch(doc.profileLink);
            if (!res.ok) {
                console.error(`  - HTTP Error: ${res.status}`);
                continue;
            }
            const html = await res.text();
            const $ = cheerio.load(html);

            doc.accordions = [];

            // In Elementor, tab titles and contents are typically grouped or linked via data-tab
            $('.elementor-tab-title').each((_, el) => {
                let title = $(el).text().trim();
                const tabId = $(el).attr('data-tab');

                // Clean up title if it explicitly says "Toggle Content" in the DOM for some reason
                title = title.replace(/Toggle Content/gi, '').trim();
                if (!title) return;

                let content = '';

                // Usually content is inside .elementor-tab-content with the same data-tab inside the same widget
                const parentWidget = $(el).closest('.elementor-widget-tabs, .elementor-widget-accordion, .elementor-widget-toggle');

                if (parentWidget.length > 0) {
                    content = parentWidget.find(`.elementor-tab-content[data-tab="${tabId}"]`).html() || '';
                } else {
                    // Fallback
                    const siblingContent = $(el).next('.elementor-tab-content');
                    if (siblingContent.length > 0) {
                        content = siblingContent.html() || '';
                    } else {
                        content = $(`div.elementor-tab-content[data-tab="${tabId}"]`).html() || '';
                    }
                }

                if (title && content) {
                    const lowerTitle = title.toLowerCase();
                    // Some common fields map directly
                    if (lowerTitle.includes('education') && !doc.education) {
                        doc.education = content.trim();
                    } else if ((lowerTitle.includes('contact') || lowerTitle.includes('email')) && !doc.contactInfo) {
                        doc.contactInfo = content.trim();
                    } else if ((lowerTitle.includes('bio') || lowerTitle.includes('about')) && !doc.bio) {
                        doc.bio = content.trim();
                    } else {
                        // Everything else gets queued as an accordion
                        if (!doc.accordions!.find(a => a.title === title)) {
                            doc.accordions!.push({ title, content: content.trim() });
                        }
                    }
                }
            });

            // Quick pause to not hammer the server
            await new Promise(r => setTimeout(r, 500));

        } catch (err: any) {
            console.error(`  - Failed to fetch: ${err.message}`);
        }
    }

    // Write enriched data back
    fs.writeFileSync(dbPath, JSON.stringify(facultyList, null, 2));
    console.log(`Successfully enriched faculty data and saved to ${dbPath}`);
}

scrapeDetails();
