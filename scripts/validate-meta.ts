// Validates every components/*/<name>.meta.json against schema/component.schema.json,
// plus the rules a schema cannot express. Exits 1 on any problem.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Ajv2020 } from 'ajv/dist/2020.js';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const readJson = (path: string): unknown => JSON.parse(readFileSync(path, 'utf8'));

const ajv = new Ajv2020({ allErrors: true, strict: true });
const validate = ajv.compile(readJson(join(ROOT, 'schema/component.schema.json')) as object);

interface Meta {
  name: string;
  variants: Record<string, { values: string[]; default: string }>;
  files: Record<string, string>;
  tokens: string[];
}

const errors: string[] = [];
const componentsDir = join(ROOT, 'components');
const names = readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

for (const folder of names) {
  const metaPath = join(componentsDir, folder, `${folder}.meta.json`);
  if (!existsSync(metaPath)) {
    errors.push(`${folder}: missing ${folder}.meta.json`);
    continue;
  }
  const meta = readJson(metaPath);
  if (!validate(meta)) {
    for (const e of validate.errors ?? []) errors.push(`${folder}: ${e.instancePath || '/'} ${e.message}`);
    continue;
  }
  const m = meta as Meta;
  if (m.name !== folder) errors.push(`${folder}: name "${m.name}" does not match the folder name`);
  for (const [attr, v] of Object.entries(m.variants)) {
    if (!v.values.includes(v.default))
      errors.push(`${folder}: ${attr} default "${v.default}" is not one of its values`);
  }
  for (const [kind, file] of Object.entries(m.files)) {
    if (!existsSync(join(componentsDir, folder, file)))
      errors.push(`${folder}: files.${kind} "${file}" does not exist`);
  }
  const prefix = `--dod-${m.name}-`;
  for (const token of m.tokens) {
    if (!token.startsWith(prefix)) errors.push(`${folder}: Component token ${token} must start with ${prefix}`);
  }
}

if (errors.length) {
  console.error(`Component metadata is invalid:\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`Component metadata is valid (${names.length} Component${names.length === 1 ? '' : 's'}).`);
