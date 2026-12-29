#!/usr/bin/env node
/**
 * Zero-dependency validator for SKILL.md files inside ./skills/<name>/SKILL.md.
 * Checks YAML frontmatter fields, slug conventions, and required guidance sections.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = path.resolve(__dirname, '..', 'skills');

const REQUIRED_FIELDS = ['name', 'description', 'version', 'tags'];
const REQUIRED_HEADINGS = ['## When to Use', '## Workflow', '## Verification Checklist'];

export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    const key = trimmed.slice(0, colon).trim();
    let val = trimmed.slice(colon + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    } else if (val.startsWith('[') && val.endsWith(']')) {
      val = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    }
    meta[key] = val;
  }
  return { meta, body: match[2].trim() };
}

export function discoverSkills() {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  return fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({
      dirName: d.name,
      filePath: path.join(SKILLS_DIR, d.name, 'SKILL.md'),
    }))
    .sort((a, b) => a.dirName.localeCompare(b.dirName));
}

function validateAll() {
  const entries = discoverSkills();
  if (entries.length === 0) {
    console.error('❌ No skill directories found under skills/.');
    process.exit(1);
  }

  let errorCount = 0;
  for (const entry of entries) {
    const issues = [];
    if (!fs.existsSync(entry.filePath)) {
      issues.push('Missing SKILL.md');
    } else {
      const raw = fs.readFileSync(entry.filePath, 'utf8');
      const parsed = parseFrontmatter(raw);
      if (!parsed) {
        issues.push('Invalid or missing YAML frontmatter block (--- ... ---)');
      } else {
        const { meta, body } = parsed;
        for (const field of REQUIRED_FIELDS) {
          const val = meta[field];
          if (!val || (Array.isArray(val) && val.length === 0)) {
            issues.push(`Missing required frontmatter field: "${field}"`);
          }
        }
        if (meta.name && meta.name !== entry.dirName) {
          issues.push(`Frontmatter name "${meta.name}" must match directory "${entry.dirName}"`);
        }
        if (meta.name && !/^[a-z0-9][a-z0-9-]*$/.test(meta.name)) {
          issues.push(`Skill name "${meta.name}" must be lowercase kebab-case`);
        }
        if (typeof meta.description === 'string' && meta.description.length < 30) {
          issues.push('Description is too short (minimum 30 characters)');
        }
        for (const heading of REQUIRED_HEADINGS) {
          if (!body.includes(heading)) {
            issues.push(`Missing required section heading: "${heading}"`);
          }
        }
      }
    }

    if (issues.length > 0) {
      errorCount += issues.length;
      console.error(`❌ ${entry.dirName}`);
      for (const msg of issues) console.error(`   - ${msg}`);
    } else {
      console.log(`✅ ${entry.dirName} — valid`);
    }
  }

  console.log(`\nChecked ${entries.length} skill(s) with ${errorCount} issue(s).`);
  process.exit(errorCount > 0 ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  validateAll();
}
