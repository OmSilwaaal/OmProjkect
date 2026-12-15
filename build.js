const fs = require('fs');
const path = require('path');

// Rebuilds the cursor-deck image list (TRAIL_IMAGES) in index.html from pictures_moving/.
// The Portfolio wheel (PW_WORK) and the Capstone media are written by hand in index.html,
// because each ALdehyde project carries its own title, kind and video.
const IMAGE_EXTS = /\.(jpg|jpeg|png|webp|gif|avif)$/i;
const TRAIL_DIR = path.join(__dirname, 'pictures_moving');
const INDEX_HTML = path.join(__dirname, 'index.html');

const trailFiles = fs.readdirSync(TRAIL_DIR)
  .filter(f => IMAGE_EXTS.test(f) && !f.startsWith('.'))
  .sort();

const trailPaths = trailFiles
  .map(f => `'pictures_moving/${encodeURIComponent(f)}'`)
  .join(',\n  ');

const newTrail = `[\n  ${trailPaths}\n]`;

let html = fs.readFileSync(INDEX_HTML, 'utf8');

// Match only the real (unindented) TRAIL_IMAGES declaration, not the comment example
const R_TRAIL = /^const TRAIL_IMAGES\s*=\s*\[[\s\S]*?\n\];/m;
if (!R_TRAIL.test(html)) { console.error('ERROR: TRAIL_IMAGES not found in index.html'); process.exit(1); }

fs.writeFileSync(INDEX_HTML, html.replace(R_TRAIL, `const TRAIL_IMAGES = ${newTrail};`));
console.log(`✓ ${trailFiles.length} trail images written`);
