import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const web = fileURLToPath(new URL('..', import.meta.url));
const source = path.resolve(web, '../deploy/standalone');
const output = path.join(web, 'public/install');
mkdirSync(output, { recursive: true });
execFileSync('sh', [path.join(source, 'bin/package.sh')], { cwd: source, stdio: 'inherit' });
for (const name of ['compose.yml', '.env.example', 'version.json', 'README.md', 'FRESH_VPS_CHECKLIST.md', 'VALIDATION.md']) {
  copyFileSync(path.join(source, name), path.join(output, name));
}
const manifest = JSON.parse(readFileSync(path.join(source, 'version.json'), 'utf8'));
const archive = `democracyroutes-standalone-${manifest.bundle_version}.zip`;
copyFileSync(path.join(source, 'dist', archive), path.join(output, archive));
copyFileSync(path.join(source, 'dist', `${archive}.sha256`), path.join(output, `${archive}.sha256`));
