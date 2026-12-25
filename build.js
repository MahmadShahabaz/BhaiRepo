const { cpSync, mkdirSync } = require('node:fs');
const { dirname, join } = require('node:path');

const files = [
    'index.html', 'style.css', 'script.js', '3d_background.js',
    'project-viewer.css', 'project-viewer.js', 'robots.txt', 'sitemap.xml',
    'llms.txt', 'assets/projects', 'assets/certificates', 'portfolio_assets/Mahamad_Riyaz_Resume.pdf',
    'portfolio_assets/myphoto.png'
];

for (const file of files) {
    const target = join(__dirname, 'dist', file);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(join(__dirname, file), target, { recursive: true });
}
