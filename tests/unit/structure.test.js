import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

const root = process.cwd();

test('todas las referencias locales de HTML y README existen', async () => {
  const html = await readFile(join(root, 'docs/index.html'), 'utf8');
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  const refs = [
    ...Array.from(html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g), (m) => resolve(root, 'docs', m[1])),
    ...Array.from(readme.matchAll(/src="(assets\/[^"]+)"/g), (m) => resolve(root, m[1])),
  ];
  assert.ok(refs.length >= 8);
  await Promise.all(refs.map((path) => access(path)));
});

test('los módulos JavaScript tienen imports locales resolubles', async () => {
  async function visit(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await visit(path);
      else if (entry.name.endsWith('.js')) {
        const source = await readFile(path, 'utf8');
        for (const match of source.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
          await access(resolve(dirname(path), match[1]));
        }
      }
    }
  }
  await visit(join(root, 'docs/js'));
});

test('el perfil conserva los recursos SVG y el portafolio conserva sus anclas', async () => {
  const html = await readFile(join(root, 'docs/index.html'), 'utf8');
  for (const id of ['scene', 'mindset-code', 'replay-code', 'identidad', 'principios', 'stack']) {
    assert.ok(html.includes('id="' + id + '"'), 'Falta ID: ' + id);
  }
  for (const name of ['blue-core.svg', 'mindset-terminal.svg']) {
    const svg = await readFile(join(root, 'assets/profile', name), 'utf8');
    assert.ok(svg.includes('<svg') && svg.includes('<animate'));
  }
});
