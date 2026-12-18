#!/usr/bin/env node
/*
 * inspect_element.js — part of the a11y-audit skill.
 * Extracts the REAL outerHTML and the computed CSS that matters (colors/background/font for contrast,
 * outline/box-shadow/border for focus) of one or more elements, after reproducing the state
 * (clicks, Tab path, focus, hover, 320px, 200%, text spacing), and saves a WORKING capture:
 *   RED outline   = affected component, GREEN = correct reference (optional).
 * The capture is headless (no tab strip / address bar), so it is NOT report evidence:
 * final evidence follows references/core/evidencia-captura.md (real incognito Chrome, URL visible).
 * HTML pasted in a report must then be formatted per standing-rules (formatter.org engine).
 * Contrast: compute with scripts/contrast.py from the extracted opaque colors; alpha/gradients → investigate.
 *
 * Usage:
 *   node inspect_element.js <url> --out shot.png --red "css1;;css2" [--green "css"]
 *        [--focus "css"] [--tab-to "css"] [--hover "css"] [--click "css1;;css2"]
 *        [--width 1280 --height 800] [--zoom 2] [--text-spacing] [--full] [--wait-ms 1500]
 *
 *   --click      selectors clicked in order before the shot (open menus/dialogs, accept cookies…)
 *   --focus      element.focus() before the shot (shows the focus indicator, or lack of it)
 *   --tab-to     press Tab until the element is focused (real keyboard path; max 300 presses)
 *   --hover      hover the element (1.4.13)
 *   --width 320  for reflow (1.4.10); --zoom 2 for 200% (1.4.4) (viewport halved)
 *   --text-spacing  inject the 1.4.12 text-spacing styles
 * Separate several selectors with ";;".
 */
const fs = require('fs');
const path = require('path');
const req = n => { for (const t of [n, path.join(__dirname, 'node_modules', n), path.join(process.cwd(), 'node_modules', n)]) { try { return require(t); } catch (e) {} } return null; };
const { chromium } = req('playwright') || {};
if (!chromium) { console.error('playwright not found'); process.exit(2); }

const argv = process.argv.slice(2);
const url = argv.find(a => /^https?:|^file:/.test(a));
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d; };
const flag = k => argv.includes('--' + k);
const list = k => (opt(k, '') || '').split(';;').map(s => s.trim()).filter(Boolean);
if (!url) { console.error('Usage: node inspect_element.js <url> --out shot.png --red "selector" [options]'); process.exit(1); }
const out = path.resolve(opt('out', 'inspect.png'));
const zoom = +opt('zoom', 1);
const W = Math.round(+opt('width', 1280) / zoom), H = Math.round(+opt('height', 800) / zoom);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: zoom > 1 ? zoom : 1 });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(+opt('wait-ms', 1500));
  for (const c of list('click')) { await page.locator(c).first().click({ timeout: 5000 }).catch(e => console.error('click failed: ' + c)); await page.waitForTimeout(700); }
  if (flag('text-spacing')) await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }' });
  const hover = opt('hover', null); if (hover) { await page.locator(hover).first().hover().catch(() => console.error('hover failed')); await page.waitForTimeout(500); }
  const tabTo = opt('tab-to', null);
  if (tabTo) {
    let ok = false;
    for (let i = 0; i < 300 && !ok; i++) { await page.keyboard.press('Tab'); ok = await page.evaluate(s => { const t = document.querySelector(s); return !!t && (document.activeElement === t || t.contains(document.activeElement)); }, tabTo); }
    console.error(ok ? 'tab-to: reached by keyboard' : 'tab-to: NOT reachable with Tab (2.1.1 candidate)');
  }
  const focus = opt('focus', null); if (focus) await page.locator(focus).first().focus().catch(() => console.error('focus failed'));

  const info = await page.evaluate(({ red, green }) => {
    const mark = (sel, color) => [...document.querySelectorAll(sel)].slice(0, 10).map(el => {
      const r = el.getBoundingClientRect();
      const d = document.createElement('div'); d.setAttribute('data-a11y-mark', '');
      Object.assign(d.style, { position: 'absolute', left: (r.left + scrollX - 4) + 'px', top: (r.top + scrollY - 4) + 'px', width: (r.width + 8) + 'px', height: (r.height + 8) + 'px', border: `3px solid ${color}`, zIndex: 2147483647, pointerEvents: 'none', boxSizing: 'border-box' });
      document.body.appendChild(d);
      const cs = getComputedStyle(el);
      let bg = 'no background found up the tree: browser default (usually white) — verify', n = el; while (n && n.nodeType === 1) { const c = getComputedStyle(n).backgroundColor; if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') { bg = c; break; } n = n.parentElement; }
      return { sel, html: el.outerHTML.slice(0, 1500), css: { color: cs.color, effectiveBackground: bg, backgroundImage: cs.backgroundImage !== 'none' ? cs.backgroundImage.slice(0, 80) : null, fontSize: cs.fontSize, fontWeight: cs.fontWeight, outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, outlineOffset: cs.outlineOffset, boxShadow: cs.boxShadow, border: cs.border }, rect: { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) } };
    });
    const res = { red: red.flatMap(s => mark(s, '#e00000')), green: green.flatMap(s => mark(s, '#00a000')) };
    const first = document.querySelector('[data-a11y-mark]'); if (first) first.scrollIntoView({ block: 'center' });
    const a = document.activeElement; res.focused = a && a !== document.body ? a.outerHTML.slice(0, 300) : null;
    return res;
  }, { red: list('red'), green: list('green') });
  if (!info.red.length && list('red').length) console.error('WARNING: no element matched --red');
  await page.waitForTimeout(150);
  await page.screenshot({ path: out, fullPage: flag('full') });
  await browser.close();
  console.log(JSON.stringify({ screenshot: out, ...info }, null, 2));
})().catch(e => { console.error(e); process.exit(1); });
