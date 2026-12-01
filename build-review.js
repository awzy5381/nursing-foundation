'use strict';
// Create a local private-review candidate, never a deployment.
// Copy only the runtime allowlist; exclude source documents and pending visuals.
const fs = require('node:fs');
const path = require('node:path');
const files = ['index.html', 'style.css', 'content.js', 'app.js'];
const root = __dirname;
const dest = path.join(root, 'review-dist');
if (fs.existsSync(dest)) {
  throw new Error('review-dist already exists. Move or remove it explicitly before rebuilding.');
}
const content = require('./content.js');
if (content.lessons.length !== 201) throw new Error('Unexpected lesson count; review before packaging.');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const match = app.match(/const generatedVisuals=(\{[^\n]*\});/);
if (!match) throw new Error('Visual manifest missing; review packaging rules.');
if (Object.values(JSON.parse(match[1])).some(item => item.review !== 'pending')) {
  throw new Error('Visual status changed. Review asset inclusion rules before packaging.');
}
for (const file of files) {
  if (!fs.statSync(path.join(root, file)).isFile()) throw new Error('Missing runtime file: ' + file);
}
fs.mkdirSync(dest);
for (const file of files) fs.copyFileSync(path.join(root, file), path.join(dest, file));
console.log('Private review candidate created: review-dist (4 runtime files; no pending images).');
console.log('Not a clinical approval or a deployment. Use an authorized local or private review environment.');
