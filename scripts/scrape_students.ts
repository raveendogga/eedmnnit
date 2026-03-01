import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

async function scrapeStudentPages() {
    console.log("Scraping live student pages to build local JSON data...");

    // The URLs containing the student lists
    const studentPages = [
        { slug: 'phd-students', title: "PhD Students", url: 'https://eedmnnit.in/?page_id=2104' },
        { slug: 'mtech-students', title: "M.Tech Students", url: 'https://eedmnnit.in/?page_id=2959' },
        { slug: 'btech-students', title: "B.Tech Students", url: 'https://eedmnnit.in/?page_id=3043' }
    ];

    const peopleJsonPath = path.join(process.cwd(), 'src', 'data', 'people.json');
    let peopleData: any[] = [];

    if (fs.existsSync(peopleJsonPath)) {
        peopleData = JSON.parse(fs.readFileSync(peopleJsonPath, 'utf8'));
    }

    for (const page of studentPages) {
        try {
            console.log(`Fetching ${page.title}...`);
            const response = await fetch(page.url);

            if (!response.ok) {
                console.error(`Failed to fetch ${page.url}`);
                continue;
            }

            const html = await response.text();
            const $ = cheerio.load(html);

            // The content is usually wrapped in Elementor tags or `entry-content`
            let contentHtml = $('.entry-content').html() || '';

            // Clean up the HTML (remove Elementor specific wrapper elements while keeping structure)
            if (contentHtml) {
                // Strip inline styles
                const cleanHtml = contentHtml.replace(/style="[^"]*"/g, '');

                // See if this page is already in our JSON
                const existingIndex = peopleData.findIndex(p => p.slug === page.slug);
                const newEntry = {
                    id: page.url.split('=')[1],
                    slug: page.slug,
                    title: page.title,
                    content: cleanHtml
                };

                if (existingIndex >= 0) {
                    peopleData[existingIndex] = newEntry;
                } else {
                    peopleData.push(newEntry);
                }
                console.log(`Successfully extracted clean HTML for ${page.title}`);
            }

        } catch (error: any) {
            console.error(`Error scraping ${page.title}:`, error.message);
        }
    }

    // Now rewrite the main "students" directory page to point to our natively built pages rather than external eedmnnit links
    const studentsIndex = peopleData.findIndex(p => p.slug === 'students');
    if (studentsIndex >= 0) {
        peopleData[studentsIndex].content = `
            <h2>Our Students</h2>
            <ul>
                <li><strong><a href="/people/phd-students">PhD Students</a></strong></li>
                <li><strong><a href="/people/mtech-students">M.Tech. Students</a></strong></li>
                <li><strong><a href="/people/btech-students">B.Tech. Students</a></strong></li>
            </ul>
        `;
    }

    fs.writeFileSync(peopleJsonPath, JSON.stringify(peopleData, null, 2));
    console.log(`\nUpdated people.json successfully.`);
}

scrapeStudentPages();
