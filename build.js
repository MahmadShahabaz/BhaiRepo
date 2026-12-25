const { cpSync, existsSync, mkdirSync, rmSync } = require('node:fs');
const { dirname, join } = require('node:path');

const files = [
    'index.html', 'style.css', 'script.js', '3d_background.js',
    'project-viewer.css', 'project-viewer.js', 'robots.txt', 'sitemap.xml',
    'llms.txt', 'assets/projects', 'portfolio_assets/Mahamad_Riyaz_Resume.pdf',
    'portfolio_assets/myphoto.png'
];

// Private scans are available only in local previews, never in Vercel builds.
for (const name of ['adca', 'tally-erp-9']) {
    for (const suffix of ['.jpeg', '-thumb.webp']) {
        const file = `portfolio_assets/certificates/${name}${suffix}`;
        if (!process.env.VERCEL && existsSync(join(__dirname, file))) {
            files.push(file);
        } else {
            rmSync(join(__dirname, 'dist', file), { force: true });
        }
    }
}

for (const file of files) {
    const target = join(__dirname, 'dist', file);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(join(__dirname, file), target, { recursive: true });
}
