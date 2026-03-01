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
}

async function extractFaculty() {
    console.log("Extracting base faculty data from WordPress JSON export...");

    const wpDataPath = path.join(process.cwd(), '..', 'wp_data.json');
    if (!fs.existsSync(wpDataPath)) {
        console.error("Error: Could not find wp_data.json in the parent directory.");
        return;
    }

    const data = JSON.parse(fs.readFileSync(wpDataPath, 'utf8'));

    // Find the faculty page (slug: faculty-home-pages-intranet)
    const facultyPage = data.find((p: any) => p.slug === 'faculty-home-pages-intranet');

    if (!facultyPage || !facultyPage.content) {
        console.error("Error: Could not find the faculty page in wp_data.json");
        return;
    }

    const $ = cheerio.load(facultyPage.content);
    const facultyList: FacultyMember[] = [];

    // In the `faculty-home-pages-intranet` page, faculty members are typically formatted as:
    // <a href="profile_link"><img src="image_link" /></a>
    // <h3><a href="profile_link">Dr. Name</a></h3>

    let currentCategory = "Faculty Member";

    $('h2, h3').each((i, header) => {
        const headerText = $(header).text().trim();
        if ($(header).is('h2')) {
            currentCategory = headerText; // e.g., "Professors", "Associate Professors"
            return;
        }

        // If it's an h3, it's usually a faculty name
        const nameLink = $(header).find('a').first();
        const nameText = nameLink.text().trim() || headerText;

        if (!nameText || nameText.length < 3) return;

        // Create an ID/slug from the name
        const id = nameText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        if (!id) return;

        const profileLink = nameLink.attr('href') || '#';

        // Find the image representing this faculty
        // It usually precedes the h3 tag inside an anchor tag
        let image = '';
        const prevA = $(header).prevAll('a').first();
        const imgTag = prevA.find('img');

        if (imgTag.length > 0) {
            image = imgTag.attr('src') || '';
        }

        // Check if we can find their real page_id for later mapping
        let originalId = undefined;
        const pageIdMatch = profileLink.match(/page_id=(\d+)/);
        if (pageIdMatch) {
            originalId = parseInt(pageIdMatch[1], 10);
        }

        facultyList.push({
            id,
            originalId,
            name: nameText,
            designation: currentCategory,
            image,
            profileLink
        });
    });

    console.log(`Found ${facultyList.length} faculty members.`);

    // Write to our new centralized clean database
    const outputPath = path.join(process.cwd(), 'src', 'data', 'faculty.json');
    fs.writeFileSync(outputPath, JSON.stringify(facultyList, null, 2));

    console.log(`Successfully wrote extracted data to ${outputPath}`);
}

extractFaculty();
