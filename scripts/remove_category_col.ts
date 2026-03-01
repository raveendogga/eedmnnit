import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

function removeCategoryColumn() {
    console.log("Removing 'Category' column from student tables...");

    const jsonPath = path.join(process.cwd(), 'src', 'data', 'people.json');
    if (!fs.existsSync(jsonPath)) return;

    let data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

    data = data.map((page: any) => {
        if (!page.content) return page;

        const $ = cheerio.load(page.content);
        let modified = false;

        $('table').each((_, table) => {
            let categoryIndex = -1;

            // Find the index of the "Category" header
            $(table).find('thead th').each((idx, th) => {
                if ($(th).text().trim().toLowerCase() === 'category') {
                    categoryIndex = idx;
                }
            });

            if (categoryIndex !== -1) {
                modified = true;
                // Remove the category header
                $(table).find('thead tr').each((_, tr) => {
                    $(tr).children('th').eq(categoryIndex).remove();
                });

                // Remove the corresponding standard data cells in the body
                $(table).find('tbody tr').each((_, tr) => {
                    $(tr).children('td').eq(categoryIndex).remove();
                });
            }
        });

        if (modified) {
            page.content = $('body').html() || '';
        }

        return page;
    });

    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2));
    console.log(`Successfully removed Category column and updated people.json`);
}

removeCategoryColumn();
