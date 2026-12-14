const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const oldAssetsDir = path.join(distDir, 'assets', 'node_modules');
const newAssetsDir = path.join(distDir, 'assets', 'vendor');

if (fs.existsSync(oldAssetsDir)) {
  if (fs.existsSync(newAssetsDir)) {
    fs.rmSync(newAssetsDir, { recursive: true, force: true });
  }
  fs.renameSync(oldAssetsDir, newAssetsDir);
  console.log('Renamed dist/assets/node_modules -> dist/assets/vendor');
} else if (fs.existsSync(newAssetsDir)) {
  console.log('dist/assets/vendor already exists');
} else {
  console.warn('Warning: neither assets/node_modules nor assets/vendor found in dist');
}

function rewriteDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vercel' || entry.name === 'vendor') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      rewriteDir(full);
    } else if (/\.(js|html|css)$/i.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('/assets/node_modules/')) {
        const updated = content.split('/assets/node_modules/').join('/assets/vendor/');
        fs.writeFileSync(full, updated, 'utf8');
        console.log('Updated asset URLs in:', path.relative(distDir, full));
      }
    }
  }
}

rewriteDir(distDir);
console.log('Done fixing dist font and vendor asset paths.');
