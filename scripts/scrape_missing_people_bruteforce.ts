import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

interface PageData {
    id: string;
    slug: string;
    title: string;
    content: string;
}

async function scrapeMissingPeopleBruteForce() {
    console.log("Brute force crawling EED MNNIT for missing people pages...");

    const dbPath = path.join(process.cwd(), 'src', 'data', 'people.json');
    let peopleData: PageData[] = [];
    if (fs.existsSync(dbPath)) {
        peopleData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    }

    // Since WordPress permalinks can be tricky, let's try the most common permutations
    // based on how the old site was structured before it broke.
    const targets = [
        { id: '1841', slug: 'staff-members', title: 'Staff Members', urls: ['https://eedmnnit.in/?page_id=1841', 'https://eedmnnit.in/staff-members/', 'https://eedmnnit.in/staff/', 'https://eedmnnit.in/department-staff/'] },
        { id: '1850', slug: 'retired-faculty-staff', title: 'Retired Faculty / Staff', urls: ['https://eedmnnit.in/?page_id=1850', 'https://eedmnnit.in/retired-faculty-staff/', 'https://eedmnnit.in/retired-faculty/', 'https://eedmnnit.in/former-faculty/'] },
        { id: '1844', slug: 'alumni', title: 'Alumni', urls: ['https://eedmnnit.in/?page_id=1844', 'https://eedmnnit.in/alumni/', 'https://eedmnnit.in/our-alumni/'] }
    ];

    for (const target of targets) {
        let success = false;

        for (const url of target.urls) {
            if (success) break;

            console.log(`Trying ${target.title} at ${url}...`);
            try {
                const res = await fetch(url);
                if (!res.ok) {
                    // console.error(`  - HTTP Error: ${res.status}`);
                    continue;
                }

                const html = await res.text();
                const $ = cheerio.load(html);

                // Let's aggressively look for any real content, prioritizing tables
                let contentHtml = $('.elementor-widget-theme-post-content').html() ||
                    $('.entry-content').html() ||
                    $('.elementor-widget-container-table').html();

                // If we can't find a standard wrapper but we see tables, wrap them up
                if (!contentHtml && $('table').length > 0) {
                    let dump = '';
                    $('table').each((_, tbl) => {
                        dump += $.html(tbl) + '<br/>';
                    });
                    if (dump.length > 50) contentHtml = dump;
                }

                if (contentHtml && contentHtml.length > 50) { // arbitrary threshold to ensure not just an empty layout return
                    success = true;
                    // Quick clean
                    const $c = cheerio.load(contentHtml);
                    $c('*').removeAttr('style').removeAttr('width').removeAttr('height').removeAttr('valign').removeAttr('border').removeAttr('cellspacing').removeAttr('cellpadding');
                    $c('u, strong').each((_, el) => { $c(el).replaceWith($c(el).html() || ''); });

                    $c('table').each((_, table) => {
                        const firstRow = $c(table).find('tr').first();
                        const tds = firstRow.find('td');
                        if (tds.length > 0 && firstRow.find('th').length === 0) {
                            tds.each((__, td) => {
                                $c(td).replaceWith($c('<th/>').html($c(td).html() || ''));
                            });
                        }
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

                    // Update or push
                    const existingIdx = peopleData.findIndex(p => p.slug === target.slug);
                    if (existingIdx >= 0) {
                        peopleData[existingIdx].content = $c('body').html() || '';
                    } else {
                        peopleData.push({
                            id: target.id,
                            slug: target.slug,
                            title: target.title,
                            content: $c('body').html() || ''
                        });
                    }
                    console.log(`  -> Successfully extracted ${target.title} from ${url}`);
                }

            } catch (err: any) {
                // quiet
            }
        }

        if (!success) {
            console.log(`CRITICAL: All URL attempts failed for ${target.title}. The data might not exist on the live server anymore.`);
        }
    }

    fs.writeFileSync(dbPath, JSON.stringify(peopleData, null, 2));
    console.log(`Data merge complete.`);
}

scrapeMissingPeopleBruteForce();
