/**
 * Prüft die laufende Website im Browser: alle Seiten in mehreren Breiten, Barrierefreiheit,
 * Formular per WhatsApp und E-Mail, Tastatur, reduzierte Bewegung und Betrieb ohne JavaScript.
 * Start: QA_BASE_URL=http://localhost:3000 npm run test:browser
 */
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const basis = (process.env.QA_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const breiten = [320, 390, 768, 1100, 1440, 1920];
const seiten = [
  '/',
  '/leistungen',
  '/taxifahrten',
  '/geschaeftsfahrten',
  '/kinderfahrten',
  '/kurierfahrten',
  '/krankenfahrten',
  '/flughafentransfer',
  '/fahrt-anfragen',
  '/fahrpreis',
  '/taxi-moelln',
  '/taxi-gadebusch',
  '/kontakt',
  '/impressum',
  '/datenschutz',
  '/gibt-es-nicht',
];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const fehler = [];
let anzahl = 0;
async function pruefe(name, lauf) {
  anzahl++;
  try {
    await lauf();
  } catch (error) {
    fehler.push(`${name}: ${error.message}`);
  }
}
async function oeffne(pfad, optionen = {}) {
  const kontext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    ...optionen,
  });
  const seite = await kontext.newPage();
  const probleme = [];
  seite.on('pageerror', (error) => probleme.push(error.message));
  seite.on('console', (meldung) => {
    if (meldung.type() === 'error' && !/404/.test(meldung.text())) probleme.push(meldung.text());
  });
  seite.on('request', (anfrage) => {
    if (/^https?:/.test(anfrage.url()) && !anfrage.url().startsWith(basis))
      probleme.push(`fremde Anfrage: ${anfrage.url()}`);
  });
  await seite.goto(basis + pfad, { waitUntil: 'networkidle' });
  return { seite, probleme, zu: () => kontext.close() };
}

const morgen = new Date(Date.now() + 3 * 86400000);
const tag = [
  String(morgen.getDate()).padStart(2, '0'),
  String(morgen.getMonth() + 1).padStart(2, '0'),
  morgen.getFullYear(),
].join('.');

async function fuelle(seite) {
  const chat = seite.locator('.chat');
  const weiter = () => chat.getByRole('button', { name: 'Weiter', exact: true }).click();
  await weiter();
  await chat.getByText('Bitte geben Sie Ihren Namen ein.').waitFor();
  await chat.getByLabel('Ihr Name').fill('Test Person');
  await seite.keyboard.press('Enter');
  await chat.getByLabel('Abholort').fill('Markt 1, Ratzeburg');
  await weiter();
  await chat.getByLabel('Ziel').fill('Hamburg Hauptbahnhof');
  await weiter();
  await chat.getByLabel('Tag', { exact: true }).fill(tag);
  await seite.keyboard.press('Tab');
  await chat.getByLabel('Abholzeit').fill('14:30');
  await seite.keyboard.press('Tab');
  await weiter();
  await chat.getByRole('radio', { name: '3', exact: true }).click();
  await weiter();
  return chat;
}

const aufgaben = [
  ...seiten.map(
    (pfad) => () =>
      pruefe(`Seite ${pfad}`, async () => {
        const { seite, probleme, zu } = await oeffne(pfad, { reducedMotion: 'reduce' });
        for (const width of breiten) {
          await seite.setViewportSize({ width, height: 800 });
          await seite.waitForTimeout(80);
          const zuBreit = await seite.evaluate(() => {
            const rand = document.documentElement.clientWidth;
            return [...document.querySelectorAll('main *, header *, footer *')]
              .filter((e) => {
                const r = e.getBoundingClientRect();
                return (
                  r.width > 1 &&
                  (r.right > rand + 1 || r.left < -1) &&
                  !e.closest('.visually-hidden, .stadt__bild, .autos')
                );
              })
              .map((e) => `${e.tagName}.${e.className?.baseVal ?? e.className}`)
              .slice(0, 3);
          });
          if (zuBreit.length) fehler.push(`${pfad} ${width}px ragt hinaus: ${zuBreit}`);
          if (width === 390 || width === 1440) {
            const axe = await new AxeBuilder({ page: seite })
              .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
              .analyze();
            for (const v of axe.violations)
              fehler.push(
                `${pfad} ${width}px axe ${v.id}: ${v.nodes.map((n) => n.target).slice(0, 3)}`,
              );
          }
        }
        assert.equal(await seite.locator('h1').count(), 1, 'genau eine h1');
        assert.deepEqual(probleme, []);
        await zu();
      }),
  ),
  ...[390, 1280].map(
    (width) => () =>
      pruefe(`WhatsApp-Formular ${width}px`, async () => {
        const { seite, probleme, zu } = await oeffne('/', { viewport: { width, height: 800 } });
        await seite.evaluate(() => {
          document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href*="wa.me"], a[href^="mailto:"]');
            if (link) e.preventDefault();
          });
        });
        const chat = await fuelle(seite);
        const senden = chat.getByRole('link', { name: 'In WhatsApp senden' });
        const url = new URL(await senden.getAttribute('href'));
        assert.equal(url.origin + url.pathname, 'https://wa.me/491739189239');
        const text = url.searchParams.get('text');
        for (const teil of [
          'Name: Test Person',
          'Start: Markt 1, Ratzeburg',
          'Ziel: Hamburg Hauptbahnhof',
          `Datum: ${tag}`,
          'Uhrzeit: 14:30',
          'Personen: 3',
        ])
          assert.ok(text.includes(teil), `fehlt: ${teil}`);
        const axe = await new AxeBuilder({ page: seite }).include('.chat').analyze();
        assert.deepEqual(
          axe.violations.map((v) => v.id),
          [],
        );
        await senden.click();
        await chat.getByText('Bitte senden Sie die Nachricht jetzt noch ab').waitFor();

        await chat.getByRole('button', { name: 'Lieber per E-Mail' }).click();
        await chat.getByRole('link', { name: 'E-Mail öffnen' }).click();
        await chat.getByText('Ihre Telefonnummer ein').waitFor();
        await chat.getByLabel('Telefon für Rückfragen').fill('04541 123456');
        const mail = await chat.getByRole('link', { name: 'E-Mail öffnen' }).getAttribute('href');
        assert.ok(mail.startsWith('mailto:info@inseltaxi-ratzeburg.de?'));
        assert.ok(decodeURIComponent(mail).includes('Telefon: 04541 123456'));

        await chat.getByRole('button', { name: 'Zurück' }).click();
        await chat.getByRole('button', { name: /^Nach Hamburg/ }).click();
        assert.equal(await chat.getByLabel('Ziel').inputValue(), 'Hamburg Hauptbahnhof');
        assert.deepEqual(probleme, []);
        await zu();
      }),
  ),
  () =>
    pruefe('Wegweiser trägt Ziel ein', async () => {
      const { seite, zu } = await oeffne('/');
      await seite
        .locator('.wegweiser')
        .getByRole('link', { name: /Frankfurt/ })
        .click();
      await seite.waitForURL(/fahrt-anfragen\?ziel=Frankfurt/);
      const chat = seite.locator('.chat');
      await chat.getByLabel('Ihr Name').fill('Test');
      await seite.keyboard.press('Enter');
      await chat.getByLabel('Abholort').fill('Markt 1');
      await seite.keyboard.press('Enter');
      await seite.waitForTimeout(100);
      assert.equal(await chat.getByLabel('Ziel').inputValue(), 'Frankfurt');
      await zu();
    }),
  () =>
    pruefe('Kontakt sofort sichtbar', async () => {
      for (const [width, height] of [
        [390, 740],
        [1280, 800],
      ]) {
        const { seite, zu } = await oeffne('/', { viewport: { width, height } });
        const hero = seite.locator('.hero');
        for (const link of [
          hero.getByRole('link', { name: 'Per WhatsApp anfragen' }),
          hero.getByRole('link', { name: /04541 802080/ }),
        ]) {
          const b = await link.boundingBox();
          const unten = width < 720 ? height - 80 : height;
          assert.ok(b.y + b.height <= unten, `Knopf unter dem Rand bei ${width}px`);
        }
        await seite.evaluate(() => scrollTo({ top: 2500, behavior: 'instant' }));
        assert.equal(await seite.locator('.schnell').isVisible(), width < 720);
        await zu();
      }
    }),
  () =>
    pruefe('Handymenü mit Tastatur', async () => {
      const { seite, zu } = await oeffne('/', { viewport: { width: 390, height: 800 } });
      const schalter = seite.getByRole('button', { name: 'Menü', exact: true });
      await schalter.focus();
      await seite.keyboard.press('Enter');
      assert.ok(await seite.locator('#hauptmenue').isVisible());
      await seite.keyboard.press('Escape');
      assert.ok(!(await seite.locator('#hauptmenue').isVisible()));
      await zu();
    }),
  () =>
    pruefe('Animation: wechselt, hält an, steht bei reduzierter Bewegung', async () => {
      const a = await oeffne('/');
      const ziel = a.seite.locator('.stadt .schild--ziel strong');
      assert.equal(await ziel.textContent(), 'Berlin');
      await a.seite.waitForTimeout(6500);
      assert.equal(await ziel.textContent(), 'Köln');
      await a.seite.locator('.stadt').getByRole('button', { name: 'Animation anhalten' }).click();
      await a.seite.waitForTimeout(6500);
      assert.equal(await ziel.textContent(), 'Köln');
      await a.zu();
      const b = await oeffne('/', { reducedMotion: 'reduce' });
      await b.seite.waitForTimeout(6500);
      assert.equal(await b.seite.locator('.stadt .schild--ziel strong').textContent(), 'Berlin');
      await b.zu();
    }),
  () =>
    pruefe('ohne JavaScript', async () => {
      const { seite, zu } = await oeffne('/', { javaScriptEnabled: false });
      assert.ok(await seite.locator('.ohne-js').isVisible());
      assert.ok(!(await seite.locator('.chat').isVisible()));
      await zu();
    }),
];
const reihe = [...aufgaben];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (reihe.length) await reihe.shift()();
  }),
);
await browser.close();
console.log(`${anzahl} Prüfungen, ${fehler.length} Befunde`);
if (fehler.length) {
  console.error(fehler.join('\n'));
  process.exit(1);
}
