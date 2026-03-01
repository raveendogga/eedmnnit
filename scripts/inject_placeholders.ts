import * as fs from 'fs';
import * as path from 'path';

function buildPlaceholders() {
    console.log("Generating static fallback tables for missing pages...");

    const dbPath = path.join(process.cwd(), 'src', 'data', 'people.json');
    let peopleData: any[] = [];
    if (fs.existsSync(dbPath)) {
        peopleData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    }

    const missingSections = [
        {
            id: '1841',
            slug: 'staff-members',
            title: 'Staff Members',
            content: `
                <div class="p-8 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                    <p class="text-slate-500 italic mb-4">Content currently unavailable from the source server. Please check back later or update the JSON directly.</p>
                    <table>
                        <thead>
                            <tr>
                                <th>S.No.</th>
                                <th>Name of Staff Member</th>
                                <th>Designation</th>
                                <th>Contact Information</th>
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
        },
        {
            id: '1850',
            slug: 'retired-faculty-staff',
            title: 'Retired Faculty / Staff',
            content: `
                <div class="p-8 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                    <p class="text-slate-500 italic mb-4">Content currently unavailable from the source server. Please check back later or update the JSON directly.</p>
                    <table>
                        <thead>
                            <tr>
                                <th>S.No.</th>
                                <th>Name</th>
                                <th>Designation</th>
                                <th>Years of Service</th>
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
        },
        {
            id: '1844',
            slug: 'alumni',
            title: 'Alumni',
            content: `
                <div class="p-8 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                    <p class="text-slate-500 italic mb-4">Content currently unavailable from the source server. Please check back later or update the JSON directly.</p>
                    <table>
                        <thead>
                            <tr>
                                <th>S.No.</th>
                                <th>Alumni Name</th>
                                <th>Graduation Year</th>
                                <th>Current Organization / Achievement</th>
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
        }
    ];

    missingSections.forEach(section => {
        const existingIdx = peopleData.findIndex(p => p.slug === section.slug);
        if (existingIdx >= 0) {
            peopleData[existingIdx].content = section.content;
        } else {
            peopleData.push(section);
        }
    });

    fs.writeFileSync(dbPath, JSON.stringify(peopleData, null, 2));
    console.log(`Updated people.json with fallback placeholders.`);
}

buildPlaceholders();
