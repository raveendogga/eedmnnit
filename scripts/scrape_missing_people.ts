import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

interface PageData {
    id: string;
    slug: string;
    title: string;
    content: string;
}

async function scrapeMissingPeople() {
    console.log("Scraping missing people pages...");

    const dbPath = path.join(process.cwd(), 'src', 'data', 'people.json');
    let peopleData: PageData[] = [];
    if (fs.existsSync(dbPath)) {
        peopleData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    }

    const targets = [
        { id: '1841', slug: 'staff-members', title: 'Staff Members', url: 'https://eedmnnit.in/people/staff-members/' },
        { id: '1850', slug: 'retired-faculty-staff', title: 'Retired Faculty / Staff', url: 'https://eedmnnit.in/people/retired-faculty-staff/' },
        { id: '1844', slug: 'alumni', title: 'Alumni', url: 'https://eedmnnit.in/people/alumni/' }
    ];

    for (const target of targets) {
        console.log(`Scraping ${target.title} from ${target.url}...`);

        try {
            const res = await fetch(target.url);
            if (!res.ok) {
                console.error(`  - HTTP Error: ${res.status}`);
                continue;
            }

            const html = await res.text();
            const $ = cheerio.load(html);

            // Extract the main content area from the WordPress layout
            let contentHtml = $('.elementor-element-d3fa7ff .elementor-widget-container').html();

            if (!contentHtml) {
                // Fallback targeted scraping
                contentHtml = $('article .entry-content').html() || '';
            }

            if (contentHtml) {
                // Quick cleanup of the HTML (same logic as clean_html.ts to ensure Tailwind works)
                const $c = cheerio.load(contentHtml);
                $c('*').removeAttr('style').removeAttr('width').removeAttr('height').removeAttr('valign').removeAttr('border').removeAttr('cellspacing').removeAttr('cellpadding');

                $c('u').each((_, el) => { $c(el).replaceWith($c(el).html() || ''); });
                $c('p > img').each((_, img) => {
                    // strip out broken WP images if they exist in basic tables
                    $c(img).remove();
                });

                $c('table').each((_, table) => {
                    const firstRow = $c(table).find('tr').first();
                    const tds = firstRow.find('td');
                    if (tds.length > 0 && firstRow.find('th').length === 0) {
                        tds.each((__, td) => {
                            const th = $c('<th/>').html($c(td).html() || '');
                            $c(td).replaceWith(th);
                        });
                    }
                    $c(table).find('th strong, td strong').each((__, strong) => {
                        $c(strong).replaceWith($c(strong).html() || '');
                    });

                    if ($c(table).find('thead').length === 0) {
                        const thead = $c('<thead></thead>');
                        thead.append(firstRow);
                        if ($c(table).find('tbody').length === 0) {
                            const tbody = $c('<tbody></tbody>');
                            $c(table).children('tr').each((__, tr) => {
                                if (tr !== firstRow[0]) tbody.append(tr);
                            });
                            $c(table).empty().append(thead).append(tbody);
                        } else {
                            $c(table).prepend(thead);
                        }
                    }
                });

                // Update or push to peopleData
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
                console.log(`  - Success!`);
            } else {
                console.log(`  - Failed to locate content container.`);
            }

        } catch (err: any) {
            console.error(`  - Failed to fetch: ${err.message}`);
        }
    }

    fs.writeFileSync(dbPath, JSON.stringify(peopleData, null, 2));
    console.log(`Updated people.json with missing pages.`);
}

scrapeMissingPeople();
