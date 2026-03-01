import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

interface PageData {
    id: string;
    slug: string;
    title: string;
    content: string;
}

const targets = [
    { db: 'academics.json', id: '2913', slug: 'academics-overview', title: 'Academics', url: 'https://eedmnnit.in/?page_id=2913' },
    { db: 'academics.json', id: '2911', slug: 'ug-pg-labs-software-tools', title: 'UG /PG Labs & Software Tools', url: 'https://eedmnnit.in/?page_id=2911' },
    { db: 'research.json', id: '3074', slug: 'awards', title: 'Awards', url: 'https://eedmnnit.in/?page_id=3074' },
    { db: 'research.json', id: '2916', slug: 'research-areas', title: 'Research Areas', url: 'https://eedmnnit.in/?page_id=2916' },
    { db: 'people.json', id: '2965', slug: 'retired-faculty-staff', title: 'Retired Faculty/Staff', url: 'https://eedmnnit.in/?page_id=2965' },
    { db: 'research.json', id: '2921', slug: 'conferences', title: 'Conferences', url: 'https://eedmnnit.in/?page_id=2921' },
    { db: 'research.json', id: '3053', slug: 'workshops', title: 'Workshops', url: 'https://eedmnnit.in/?page_id=3053' },
    { db: 'research.json', id: '3055', slug: 'short-term-courses', title: 'Short Term Courses', url: 'https://eedmnnit.in/?page_id=3055' },
    { db: 'research.json', id: '2115', slug: 'event-reports', title: 'Event Reports', url: 'https://eedmnnit.in/?page_id=2115' },
    // Ignore faculty-webpages as we already have a dedicated native route for them
];

async function scrapeMissingPages() {
    console.log("Scraping 9 newly discovered missing pages...");

    const dbPath = path.join(process.cwd(), 'src', 'data');

    // Group targets by DB
    const dbMap: Record<string, typeof targets> = {};
    targets.forEach(t => {
        if (!dbMap[t.db]) dbMap[t.db] = [];
        dbMap[t.db].push(t);
    });

    for (const [dbFilename, dbTargets] of Object.entries(dbMap)) {
        const fullDbPath = path.join(dbPath, dbFilename);
        let existingData: PageData[] = [];

        if (fs.existsSync(fullDbPath)) {
            existingData = JSON.parse(fs.readFileSync(fullDbPath, 'utf8'));
        }

        for (const target of dbTargets) {
            console.log(`Scraping ${target.title} from ${target.url}...`);

            try {
                const res = await fetch(target.url);
                if (!res.ok) {
                    console.error(`  - HTTP Error: ${res.status}`);
                    continue;
                }

                const html = await res.text();
                const $ = cheerio.load(html);

                // Elementor extraction hierarchy
                let contentHtml = $('.elementor-element-d3fa7ff .elementor-widget-container').html() ||
                    $('.elementor-widget-theme-post-content').html() ||
                    $('.entry-content').html();

                if (!contentHtml) {
                    // Try targeting core tables if standard container is missing
                    let fallback = '';
                    $('table').each((_, tbl) => { fallback += $.html(tbl) + '<br/>'; });
                    if (fallback.length > 50) contentHtml = fallback;
                }

                if (contentHtml) {
                    const $c = cheerio.load(contentHtml);

                    // Universal Tailwind Sanitization Suite
                    $c('*').removeAttr('style').removeAttr('width').removeAttr('height').removeAttr('valign').removeAttr('border').removeAttr('cellspacing').removeAttr('cellpadding');
                    $c('u').each((_, el) => { $c(el).replaceWith($c(el).html() || ''); });

                    $c('table').each((_, table) => {
                        const firstRow = $c(table).find('tr').first();
                        const tds = firstRow.find('td');
                        if (tds.length > 0 && firstRow.find('th').length === 0) {
                            tds.each((__, td) => {
                                $c(td).replaceWith($c('<th/>').html($c(td).html() || ''));
                            });
                        }
                        $c(table).find('th strong, td strong').each((__, strong) => {
                            $c(strong).replaceWith($c(strong).html() || '');
                        });

                        if ($c(table).find('thead').length === 0) {
                            const thead = $c('<thead></thead>').append(firstRow);
                            if ($c(table).find('tbody').length === 0) {
                                const tbody = $c('<tbody></tbody>');
                                $c(table).children('tr').each((__, tr) => { if (tr !== firstRow[0]) tbody.append(tr); });
                                $c(table).empty().append(thead).append(tbody);
                            } else {
                                $c(table).prepend(thead);
                            }
                        }
                    });

                    const finalHtml = $c('body').html() || '';

                    // Upsert logic
                    const idx = existingData.findIndex(p => p.slug === target.slug);
                    if (idx >= 0) {
                        existingData[idx].content = finalHtml;
                    } else {
                        existingData.push({
                            id: target.id,
                            slug: target.slug,
                            title: target.title,
                            content: finalHtml
                        });
                    }
                    console.log(`  - Success! Injected heavily sanitized HTML.`);
                } else {
                    console.log(`  - Failed. Could not find recognizable distinct content chunk.`);
                }

            } catch (e: any) {
                console.error(`  - Exploded on fetch: ${e.message}`);
            }
        }

        // Save back batch to this DB file
        fs.writeFileSync(fullDbPath, JSON.stringify(existingData, null, 2));
        console.log(`Synced ${dbFilename} with new pages.`);
    }
}

scrapeMissingPages();
