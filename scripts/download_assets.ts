import * as fs from 'fs';
import * as path from 'path';

async function downloadImages() {
    console.log("Preparing to scrape and download image assets locally...");

    const publicAssetsDir = path.join(process.cwd(), 'public', 'assets');
    if (!fs.existsSync(publicAssetsDir)) {
        fs.mkdirSync(publicAssetsDir, { recursive: true });
    }

    // We will scan all generated json files for elements matching http(s)://eedmnnit.in/.../.*.(jpg|png|webp|jpeg)
    const dataFiles = ['faculty.json', 'academics.json', 'research.json', 'eed-home.json', 'people.json'];
    const imageUrls = new Set<string>();

    for (const file of dataFiles) {
        const filePath = path.join(process.cwd(), 'src', 'data', file);
        if (fs.existsSync(filePath)) {
            const rawContent = fs.readFileSync(filePath, 'utf8');

            // Regex to find all eedmnnit image links
            const matches = rawContent.match(/https?:\/\/(www\.)?eedmnnit\.in[^"'\s>]*?\.(jpg|jpeg|png|webp|gif)/gi);
            if (matches) {
                matches.forEach(url => imageUrls.add(url));
            }
        }
    }

    console.log(`Found ${imageUrls.size} unique images to download.`);

    // Download sequentially to avoid slamming the host
    let count = 0;
    for (const rawUrl of Array.from(imageUrls)) {
        try {
            // Some URLs might have query params appended like ?ver=1.0, strip them
            const url = rawUrl.split('?')[0];
            const filename = path.basename(url);
            const localPath = path.join(publicAssetsDir, filename);

            // Skip if we already downloaded it (useful for resuming)
            if (fs.existsSync(localPath)) {
                console.log(`[${++count}/${imageUrls.size}] Skipped existing: ${filename}`);
                continue;
            }

            console.log(`[${++count}/${imageUrls.size}] Downloading: ${filename}...`);
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const buffer = await response.arrayBuffer();
            fs.writeFileSync(localPath, Buffer.from(buffer));

        } catch (err: any) {
            console.error(`  - Failed to download ${rawUrl}: ${err.message}`);
        }
    }

    console.log("\nImage downloading complete. Now rewriting JSON files to point to local assets...");

    // Replace all URLs in the json files with local paths
    for (const file of dataFiles) {
        const filePath = path.join(process.cwd(), 'src', 'data', file);
        if (fs.existsSync(filePath)) {
            let fileContent = fs.readFileSync(filePath, 'utf8');
            let updatedCount = 0;

            for (const rawUrl of Array.from(imageUrls)) {
                // Ensure regex safely replaces only identical matches
                const escapedUrl = rawUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const regex = new RegExp(escapedUrl, 'g');

                const urlObj = rawUrl.split('?')[0];
                const filename = path.basename(urlObj);
                const newPath = `/assets/${filename}`;

                if (regex.test(fileContent)) {
                    fileContent = fileContent.replace(regex, newPath);
                    updatedCount++;
                }
            }

            if (updatedCount > 0) {
                fs.writeFileSync(filePath, fileContent);
                console.log(`Updated ${updatedCount} image paths in ${file}`);
            }
        }
    }
}

downloadImages();
