/**
 * Kürzt das Astryx-Stylesheet auf die Komponenten, die das Formular wirklich benutzt.
 * Nach jedem Astryx-Update ausführen: npm run astryx:css
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const dist = resolve('node_modules/@astryxdesign/core/dist');
const entries = [
  'theme',
  'i18n',
  'TextInput',
  'TextArea',
  'DateInput',
  'TimeInput',
  'Selector',
  'SegmentedControl',
  'Button',
];
const seen = new Set();
const queue = entries.map((name) => resolve(dist, name, 'index.js'));
while (queue.length) {
  const file = queue.pop();
  if (seen.has(file) || !existsSync(file)) continue;
  seen.add(file);
  const source = readFileSync(file, 'utf8');
  for (const [, path] of source.matchAll(/(?:from|import)\s*\(?\s*["'](\.[^"']+)["']/g)) {
    const target = resolve(dirname(file), path);
    queue.push(target, `${target}.js`, resolve(target, 'index.js'));
  }
}
const used = new Set();
for (const file of seen)
  for (const [name] of readFileSync(file, 'utf8').matchAll(/\bx[0-9a-z]{4,}(?:-B)?\b/g))
    used.add(name);

const css = readFileSync(resolve(dist, 'astryx.css'), 'utf8');
const kept = css.split('\n').filter((line) => {
  const classes = [
    ...line
      .split('{')
      .slice(0, -1)
      .join('{')
      .matchAll(/\.(x[0-9a-z]+)/g),
  ];
  return !classes.length || classes.some(([, name]) => used.has(name));
});
writeFileSync(
  'src/theme/astryx.css',
  `/* Erzeugt mit "npm run astryx:css". Nicht von Hand ändern. */\n${kept.join('\n')}`,
);
console.log(
  `${seen.size} Dateien, ${Math.round(css.length / 1024)} KB auf ${Math.round(kept.join('\n').length / 1024)} KB`,
);
