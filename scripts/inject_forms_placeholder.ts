import * as fs from 'fs';
import * as path from 'path';

function buildFormsPlaceholder() {
    console.log("Generating static fallback for missing Forms page...");

    const dbPath = path.join(process.cwd(), 'src', 'data', 'academics.json');
    let academicsData: any[] = [];
    if (fs.existsSync(dbPath)) {
        academicsData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    }

    const formsSection = {
        id: 'forms_missing_9999',
        slug: 'forms',
        title: 'Forms & Downloads',
        content: `
            <div class="p-8 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                <p class="text-slate-500 italic mb-4">The Forms and Downloads are currently unavailable from the source server. Please check back later or update the JSON directly.</p>
                <table>
                    <thead>
                        <tr>
                            <th>S.No.</th>
                            <th>Form Title</th>
                            <th>Description</th>
                            <th>Download Link</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1.</td>
                            <td>[Data Pending Migration]</td>
                            <td>-</td>
                            <td>-</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `
    };

    const existingIdx = academicsData.findIndex(p => p.slug === formsSection.slug);
    if (existingIdx >= 0) {
        academicsData[existingIdx].content = formsSection.content;
    } else {
        academicsData.push(formsSection);
    }

    fs.writeFileSync(dbPath, JSON.stringify(academicsData, null, 2));
    console.log(`Updated academics.json with Forms placeholder.`);
}

buildFormsPlaceholder();
