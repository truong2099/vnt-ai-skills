#!/usr/bin/env node
/**
 * Lists all skills in ./skills/ as a human-readable catalog or JSON (--json).
 */
import fs from 'node:fs';
import { discoverSkills, parseFrontmatter } from './validate-skills.mjs';

const asJson = process.argv.includes('--json');
const catalog = [];

for (const entry of discoverSkills()) {
  if (!fs.existsSync(entry.filePath)) continue;
  const parsed = parseFrontmatter(fs.readFileSync(entry.filePath, 'utf8'));
  if (!parsed) continue;
  catalog.push({
    name: parsed.meta.name || entry.dirName,
    version: parsed.meta.version || '1.0.0',
    tags: Array.isArray(parsed.meta.tags) ? parsed.meta.tags : [],
    description: parsed.meta.description || '',
    path: `skills/${entry.dirName}/SKILL.md`,
  });
}

if (asJson) {
  console.log(JSON.stringify(catalog, null, 2));
} else {
  console.log(`\nVNT AI Skills Catalog (${catalog.length} skills)\n${'='.repeat(56)}`);
  for (const s of catalog) {
    console.log(`• ${s.name} (v${s.version}) [${s.tags.join(', ')}]`);
    console.log(`  ${s.description}`);
    console.log(`  -> ${s.path}\n`);
  }
}
