import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

async function auditSite() {
    console.log("Auditing live eedmnnit.in navigation...");

    try {
        const res = await fetch('https://eedmnnit.in/');
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);

        const html = await res.text();
        const $ = cheerio.load(html);

        // Find all links in the main navigation menu
        const menuLinks: { title: string, url: string }[] = [];
        $('nav a, .elementor-nav-menu a').each((_, el) => {
            const title = $(el).text().trim();
            const url = $(el).attr('href');
            if (title && url && url.startsWith('http')) {
                // Deduplicate links
                if (!menuLinks.find(m => m.url === url)) {
                    menuLinks.push({ title, url });
                }
            }
        });

        console.log(`Found ${menuLinks.length} links in the main navigation.`);

        // Load our local databases
        const dbPath = path.join(process.cwd(), 'src', 'data');
        const dbs = ['academics.json', 'eed-home.json', 'people.json', 'research.json', 'faculty.json'];

        let localTitles: string[] = [];
        let localSlugs: string[] = [];

        dbs.forEach(db => {
            const fp = path.join(dbPath, db);
            if (fs.existsSync(fp)) {
                const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
                data.forEach((item: any) => {
                    if (item.title) localTitles.push(item.title.toLowerCase().trim());
                    if (item.name) localTitles.push(item.name.toLowerCase().trim()); // faculty
                    if (item.slug) localSlugs.push(item.slug.toLowerCase().trim());
                });
            }
        });

        console.log("\n--- Audit Results: Missing Pages ---");

        const missing = [];
        for (const link of menuLinks) {
            const lowerTitle = link.title.toLowerCase();

            // Try to extract a slug from the URL to check
            let urlSlug = '';
            try {
                const urlObj = new URL(link.url);
                // /some-path/ -> some-path
                const parts = urlObj.pathname.split('/').filter(p => p);
                if (parts.length > 0) urlSlug = parts[parts.length - 1].toLowerCase();
            } catch (e) { }

            let found = false;

            // Exact title match
            if (localTitles.includes(lowerTitle)) found = true;
            // Slug match
            if (urlSlug && localSlugs.includes(urlSlug)) found = true;
            // Fuzzy title match
            if (!found && localTitles.some(t => t.includes(lowerTitle) || lowerTitle.includes(t))) found = true;

            // Ignore external sites or anchors #
            if (!link.url.includes('eedmnnit.in')) found = true;
            if (link.url.includes('#')) found = true;

            // Ignore home link
            if (lowerTitle === 'home' || lowerTitle === 'eed home') found = true;

            if (!found) {
                missing.push(link);
            }
        }

        if (missing.length === 0) {
            console.log("SUCCESS! All navigation links appear to be accounted for in the local JSON databases.");
        } else {
            missing.forEach(m => {
                console.log(`Missing: [${m.title}] -> ${m.url}`);
            });
        }

    } catch (err: any) {
        console.error("Audit failed:", err.message);
    }
}

auditSite();
