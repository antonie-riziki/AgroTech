import { readFileSync } from 'node:fs';

const files = ['index.html', 'src/blueprint.js', 'docs/agrotrace-blueprint.md'];
const content = files.map((file) => readFileSync(file, 'utf8')).join('\n');
const required = [
  'Product Requirements Document', 'System architecture', 'Database schema', 'Farmer platform workflow',
  'Aggregator platform workflow', 'API architecture', 'mobile UX flows', 'QR/DPP verification logic',
  'Storage quality monitoring logic', 'Rejection workflow logic', 'Logistics workflow', 'MVP roadmap',
  'Scalability strategy', 'Offline-first strategy', 'Security and fraud prevention', 'Post-harvest storage',
  'returned to the farmer at farmer cost', 'no payment or stock update occurs'
];
const missing = required.filter((term) => !content.toLowerCase().includes(term.toLowerCase()));
if (missing.length) {
  console.error(`Missing required terms: ${missing.join(', ')}`);
  process.exit(1);
}
console.log(`Content check passed for ${required.length} required deliverable markers.`);
