// Build the web app and publish it to Surge.
// Usage:  npm run deploy            (uses the domain below)
//         npm run deploy -- my-name.surge.sh
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, renameSync, writeFileSync, copyFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DOMAIN = process.argv[2] || 'client-medical-preview.surge.sh';
const run = (c) => execSync(c, { stdio: 'inherit' });

rmSync('dist', { recursive: true, force: true });
run('npx expo export --platform web');

// Surge silently skips any folder named "node_modules". Expo puts some assets there,
// which is what makes icons/fonts disappear. Rename it and patch every reference.
const nm = join('dist', 'assets', 'node_modules');
if (existsSync(nm)) {
  renameSync(nm, join('dist', 'assets', 'vendor'));
  const patch = (dir) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) patch(p);
      else if (/\.(js|html|css|json)$/.test(f)) {
        const t = readFileSync(p, 'utf8');
        if (t.includes('assets/node_modules')) writeFileSync(p, t.split('assets/node_modules').join('assets/vendor'));
      }
    }
  };
  patch('dist');
}

// Single-page app: unknown paths should serve the app.
copyFileSync(join('dist', 'index.html'), join('dist', '200.html'));
copyFileSync(join('dist', 'index.html'), join('dist', '404.html'));

run(`npx surge dist ${DOMAIN}`);
