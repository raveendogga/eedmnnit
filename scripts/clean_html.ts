import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

function cleanHtmlData() {
    console.log("Cleaning up legacy HTML tables in JSON data...");

    const dataDirs = ['people.json', 'research.json', 'academics.json', 'eed-home.json'];

    dataDirs.forEach(file => {
        const jsonPath = path.join(process.cwd(), 'src', 'data', file);
        if (!fs.existsSync(jsonPath)) return;

        let data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

        data = data.map((page: any) => {
            if (!page.content) return page;

            const $ = cheerio.load(page.content);

            // Remove legacy styling and dimension attributes
            $('*').removeAttr('style');
            $('*').removeAttr('width');
            $('*').removeAttr('height');
            $('*').removeAttr('valign');
            $('*').removeAttr('border');
            $('*').removeAttr('cellspacing');
            $('*').removeAttr('cellpadding');

            // Clean up old typography formatting tags that conflict with Tailwind
            $('u').each((_, el) => {
                $(el).replaceWith($(el).html() || '');
            });

            // Process all tables to add proper structural tags
            $('table').each((_, table) => {
                const firstRow = $(table).find('tr').first();
                const tds = firstRow.find('td');

                // Convert first row <td> to <th> if no <th> exists
                if (tds.length > 0 && firstRow.find('th').length === 0) {
                    tds.each((__, td) => {
                        const th = $('<th/>').html($(td).html() || '');
                        $(td).replaceWith(th);
                    });
                }

                // Unwrap strong tags in headers (Tailwind prose-th is already bold)
                $(table).find('th strong').each((__, strong) => {
                    $(strong).replaceWith($(strong).html() || '');
                });

                // Unwrap strong tags in standard cells (so it doesn't look overwhelming)
                $(table).find('td strong').each((__, strong) => {
                    $(strong).replaceWith($(strong).html() || '');
                });

                // Unwrap <p> tags inside table cells for cleaner vertical padding
                $(table).find('td p, th p').each((__, p) => {
                    $(p).replaceWith($(p).html() || '');
                });

                // Ensure the table has <thead> and <tbody>
                if ($(table).find('thead').length === 0) {
                    const thead = $('<thead></thead>');
                    // We move the first row into thead
                    thead.append(firstRow);

                    if ($(table).find('tbody').length === 0) {
                        const tbody = $('<tbody></tbody>');
                        // Move remaining rows to tbody
                        $(table).children('tr').each((__, tr) => {
                            // Don't move thethead we just added
                            if (tr !== firstRow[0]) {
                                tbody.append(tr);
                            }
                        });

                        // Also find any stray rows directly inside table or inside an existing basic tbody
                        const existingTbodyRows = $(table).children('tbody').children('tr');
                        existingTbodyRows.each((__, tr) => {
                            if (tr !== firstRow[0]) tbody.append(tr);
                        });

                        $(table).empty().append(thead).append(tbody);
                    } else {
                        $(table).prepend(thead);
                    }
                }
            });

            page.content = $('body').html() || '';
            return page;
        });

        fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2));
        console.log(`Successfully cleaned HTML in ${file}`);
    });
}

cleanHtmlData();
