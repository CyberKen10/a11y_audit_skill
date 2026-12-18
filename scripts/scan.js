#!/usr/bin/env node
/*
 * scan.js — automated evidence collection for a WCAG 2.2 A/AA page audit.
 *
 * Usage:
 *   node scan.js <url> [--out DIR] [--max-tabs 200] [--width 1280] [--height 800]
 *                [--wait-ms 2000] [--click-selector "#onetrust-accept-btn-handler"]
 *                [--exclude "header, footer, #chatbot"] [--include "main"]
 *                [--no-focus-shots]
 *
 * Produces in DIR (default ./a11y-scan-<host>-<timestamp>):
 *   results.json            everything below, machine readable
 *   summary.md              human-readable overview for Claude to triage
 *   aria-snapshot.yaml      accessibility tree (role "name" [state]) exposed by Chromium
 *   at-tree-reading.txt     tree flattened in reading order — NOT an NVDA announcement (never quote it as one)
 *   shots/page.png          full page at desktop width
 *   shots/axe-*.png         each axe violation node outlined in red
 *   shots/focus-*.png       each Tab stop (viewport) with the focused element
 *   shots/reflow-320.png    viewport 320 CSS px (1.4.10)
 *   shots/zoom-200.png      200% zoom emulation (1.4.4)
 *   shots/text-spacing.png  text-spacing bookmarklet styles applied (1.4.12)
 *
 * Part of the a11y-audit skill (references/workflows/testing.md). Output = CANDIDATES and working material.
 * Screenshots here are working captures, NOT report evidence (see references/core/evidencia-captura.md).
 * Nothing here replaces NVDA / manual testing.
 */
const fs = require('fs');
const path = require('path');

function resolveDep(name) {
  const tries = [name, path.join(__dirname, 'node_modules', name), path.join(process.cwd(), 'node_modules', name)];
  for (const t of tries) { try { return require(t); } catch (e) { /* next */ } }
  return null;
}
const playwright = resolveDep('playwright');
if (!playwright) { console.error('playwright not found. Install it (npm i playwright) or run where it is available.'); process.exit(2); }
let axeSource = null;
for (const p of ['axe-core/axe.min.js']) {
  for (const base of [undefined, path.join(__dirname, 'node_modules'), path.join(process.cwd(), 'node_modules')]) {
    try { axeSource = fs.readFileSync(require.resolve(p, base ? { paths: [base] } : undefined), 'utf8'); break; } catch (e) { /* next */ }
  }
}
if (!axeSource) { console.error('axe-core not found. Run: npm i axe-core   (in the scripts folder or cwd)'); process.exit(2); }

// ---------- args ----------
const argv = process.argv.slice(2);
const url = argv.find(a => /^https?:|^file:/.test(a));
if (!url) { console.error('Usage: node scan.js <url> [options]'); process.exit(1); }
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d; };
const flag = k => argv.includes('--' + k);
const W = +opt('width', 1280), H = +opt('height', 800);
const MAX_TABS = +opt('max-tabs', 200);
const WAIT = +opt('wait-ms', 2000);
const CLICK = opt('click-selector', null);
const EXCLUDE = opt('exclude', null);
const INCLUDE = opt('include', null);
const host = (() => { try { return new URL(url).host.replace(/[^a-z0-9.-]/gi, '_') || 'local'; } catch { return 'page'; } })();
const OUT = path.resolve(opt('out', `a11y-scan-${host}-${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}`));
const SHOTS = path.join(OUT, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });

const results = { url, scannedAt: new Date().toISOString(), viewport: { width: W, height: H }, scope: { include: INCLUDE, exclude: EXCLUDE }, errors: [] };
const safe = async (label, fn) => { try { return await fn(); } catch (e) { results.errors.push(`${label}: ${e.message.split('\n')[0]}`); return null; } };

async function gotoReady(page) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(WAIT);
  if (CLICK) { await page.locator(CLICK).first().click({ timeout: 5000 }).catch(() => results.errors.push(`click-selector not clicked: ${CLICK}`)); await page.waitForTimeout(800); }
}

// Draw a red outline overlay around an element (working capture only).
async function markAndShoot(page, selector, file) {
  return page.evaluate(sel => {
    document.querySelectorAll('[data-a11y-mark]').forEach(n => n.remove());
    let el; try { el = document.querySelector(sel); } catch { return false; }
    if (!el) return false;
    el.scrollIntoView({ block: 'center', inline: 'center' });
    const r = el.getBoundingClientRect();
    const d = document.createElement('div');
    d.setAttribute('data-a11y-mark', '');
    Object.assign(d.style, { position: 'fixed', left: (r.left - 4) + 'px', top: (r.top - 4) + 'px', width: (r.width + 8) + 'px', height: (r.height + 8) + 'px',
      border: '3px solid #e00000', zIndex: 2147483647, pointerEvents: 'none', boxSizing: 'border-box' });
    document.documentElement.appendChild(d);
    return true;
  }, selector).then(async ok => {
    if (ok) { await page.screenshot({ path: file }); await page.evaluate(() => document.querySelectorAll('[data-a11y-mark]').forEach(n => n.remove())); }
    return ok;
  });
}

(async () => {
  const browser = await playwright.chromium.launch();
  const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, locale: 'en-US' });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('pageerror', e => consoleErrors.push(String(e.message).slice(0, 200)));
  await gotoReady(page);
  results.finalUrl = page.url();

  // ---------- page basics: 2.4.2, 3.1.1, 3.1.2, landmarks, headings, images, links, forms ----------
  results.page = await safe('page-info', () => page.evaluate(() => {
    const vis = el => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && (r.width > 0 || r.height > 0); };
    const txt = el => (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 140);
    const cssPath = el => { if (el.id && /^[A-Za-z][\w-]*$/.test(el.id)) return '#' + el.id; const parts = []; while (el && el.nodeType === 1 && parts.length < 6) { let p = el.tagName.toLowerCase(); if (el.id && /^[A-Za-z][\w-]*$/.test(el.id)) { parts.unshift('#' + el.id); break; } const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.tagName === el.tagName) : []; if (sib.length > 1) p += `:nth-of-type(${sib.indexOf(el) + 1})`; parts.unshift(p); el = el.parentElement; } return parts.join(' > '); };
    const labelOf = el => {
      if (el.getAttribute('aria-labelledby')) return el.getAttribute('aria-labelledby').split(/\s+/).map(id => { const n = document.getElementById(id); return n ? txt(n) : ''; }).join(' ').trim();
      if (el.getAttribute('aria-label')) return el.getAttribute('aria-label').trim();
      if (el.labels && el.labels.length) return [...el.labels].map(txt).join(' ');
      if (el.getAttribute('title')) return '(title) ' + el.getAttribute('title');
      if (el.getAttribute('placeholder')) return '(placeholder only) ' + el.getAttribute('placeholder');
      return '';
    };
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]')].map(h => ({ level: h.getAttribute('aria-level') || h.tagName.replace(/\D/g, '') || '?', text: txt(h), visible: vis(h), sel: cssPath(h) }));
    const landmarks = [...document.querySelectorAll('header,nav,main,aside,footer,form[aria-label],form[aria-labelledby],section[aria-label],section[aria-labelledby],[role=banner],[role=navigation],[role=main],[role=complementary],[role=contentinfo],[role=search],[role=region],[role=form]')]
      .map(l => ({ tag: l.tagName.toLowerCase(), role: l.getAttribute('role') || '', name: l.getAttribute('aria-label') || (l.getAttribute('aria-labelledby') ? txt(document.getElementById(l.getAttribute('aria-labelledby')) || document.body).slice(0, 60) : ''), sel: cssPath(l) }));
    const images = [...document.querySelectorAll('img,svg,[role=img],input[type=image],area')].filter(vis).slice(0, 300).map(i => ({
      tag: i.tagName.toLowerCase(), sel: cssPath(i), alt: i.getAttribute('alt'), ariaLabel: i.getAttribute('aria-label'), ariaHidden: i.closest('[aria-hidden=true]') ? true : false,
      role: i.getAttribute('role'), title: i.querySelector ? (i.querySelector('title') ? i.querySelector('title').textContent.trim() : null) : null,
      src: (i.getAttribute('src') || '').slice(0, 120), inLinkOrButton: !!i.closest('a,button,[role=button],[role=link]'), w: Math.round(i.getBoundingClientRect().width), h: Math.round(i.getBoundingClientRect().height) }));
    const links = [...document.querySelectorAll('a[href],[role=link]')].filter(vis).slice(0, 600).map(a => ({ text: txt(a), name: labelOf(a) || txt(a) || (a.querySelector('img[alt]') ? '(img alt) ' + a.querySelector('img[alt]').alt : ''), href: (a.getAttribute('href') || '').slice(0, 120), target: a.getAttribute('target'), sel: cssPath(a) }));
    const controls = [...document.querySelectorAll('input:not([type=hidden]),select,textarea,button,[role=button],[role=checkbox],[role=radio],[role=switch],[role=combobox],[role=textbox],[role=slider],[role=tab],[role=menuitem],[role=option],[contenteditable=true]')].filter(vis).slice(0, 400).map(c => ({
      tag: c.tagName.toLowerCase(), type: c.getAttribute('type'), role: c.getAttribute('role'), name: labelOf(c) || (['button'].includes(c.tagName.toLowerCase()) || c.getAttribute('role') ? txt(c) : '') || (c.value && c.type === 'submit' ? c.value : ''),
      visibleText: txt(c), required: c.required || c.getAttribute('aria-required') === 'true', autocomplete: c.getAttribute('autocomplete'), ariaInvalid: c.getAttribute('aria-invalid'), describedby: c.getAttribute('aria-describedby'),
      expanded: c.getAttribute('aria-expanded'), pressed: c.getAttribute('aria-pressed'), checked: c.getAttribute('aria-checked'), disabled: c.disabled || c.getAttribute('aria-disabled') === 'true', sel: cssPath(c) }));
    // Clickable things that are not keyboard focusable (candidates for 2.1.1 / 4.1.2)
    const focusable = el => el.tabIndex >= 0 && !el.disabled;
    const clickables = [...document.querySelectorAll('div,span,li,img,svg,i,p,td')].filter(el => {
      if (!vis(el)) return false;
      const handler = el.hasAttribute('onclick') || el.hasAttribute('ng-click') || el.hasAttribute('@click') || el.hasAttribute('v-on:click');
      const pointer = getComputedStyle(el).cursor === 'pointer' && !(el.parentElement && getComputedStyle(el.parentElement).cursor === 'pointer');
      return (handler || pointer) && !focusable(el) && !el.closest('a[href],button,input,select,textarea,label,summary,[tabindex]:not([tabindex="-1"])');
    }).slice(0, 80).map(el => ({ sel: cssPath(el), text: txt(el).slice(0, 80), role: el.getAttribute('role') }));
    const langParts = [...document.querySelectorAll('[lang]')].filter(e => e !== document.documentElement).slice(0, 30).map(e => ({ lang: e.getAttribute('lang'), sel: cssPath(e), text: txt(e).slice(0, 60) }));
    const media = [...document.querySelectorAll('video,audio,iframe')].map(m => ({ tag: m.tagName.toLowerCase(), sel: cssPath(m), src: (m.getAttribute('src') || '').slice(0, 120), title: m.getAttribute('title'), autoplay: m.autoplay || /autoplay=1/.test(m.getAttribute('src') || ''), tracks: m.querySelectorAll ? m.querySelectorAll('track').length : 0, controls: m.controls }));
    const live = [...document.querySelectorAll('[aria-live],[role=alert],[role=status],[role=log],[role=marquee],[role=timer]')].map(l => ({ sel: cssPath(l), role: l.getAttribute('role'), live: l.getAttribute('aria-live'), text: txt(l).slice(0, 80) }));
    const dialogs = [...document.querySelectorAll('dialog,[role=dialog],[role=alertdialog]')].map(d => ({ sel: cssPath(d), open: vis(d), modal: d.getAttribute('aria-modal'), name: labelOf(d) }));
    const skip = [...document.querySelectorAll('a[href^="#"]')].slice(0, 5).map(a => ({ text: txt(a), href: a.getAttribute('href'), targetExists: !!document.getElementById(a.getAttribute('href').slice(1)) }));
    const autoAnim = [...document.querySelectorAll('*')].filter(e => { const s = getComputedStyle(e); return s.animationName !== 'none' && s.animationIterationCount === 'infinite' && vis(e); }).slice(0, 20).map(e => ({ sel: cssPath(e) }));
    return { title: document.title, htmlLang: document.documentElement.getAttribute('lang'), langParts, headings, landmarks, images, links, controls, clickables, media, live, dialogs, firstInPageLinks: skip, infiniteAnimations: autoAnim,
      metaViewport: (document.querySelector('meta[name=viewport]') || {}).content || null };
  }));

  // ---------- accessibility tree (screen reader view) ----------
  await safe('aria-snapshot', async () => {
    const snap = await page.locator(INCLUDE || 'body').first().ariaSnapshot();
    fs.writeFileSync(path.join(OUT, 'aria-snapshot.yaml'), snap);
    results.ariaSnapshotFile = 'aria-snapshot.yaml';
    fs.writeFileSync(path.join(OUT, 'at-tree-reading.txt'), toSpeech(snap));
    results.atTreeReadingFile = 'at-tree-reading.txt';
  });

  await safe('page-shot', () => page.screenshot({ path: path.join(SHOTS, 'page.png'), fullPage: true }));

  // ---------- axe-core ----------
  results.axe = await safe('axe', async () => {
    await page.addScriptTag({ content: axeSource });
    const ctx = {};
    if (INCLUDE) ctx.include = INCLUDE.split(',').map(s => s.trim());
    if (EXCLUDE) ctx.exclude = EXCLUDE.split(',').map(s => s.trim());
    const r = await page.evaluate(async ({ ctx }) => {
      const res = await window.axe.run(Object.keys(ctx).length ? ctx : document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }, resultTypes: ['violations', 'incomplete'] });
      const map = arr => arr.map(v => ({ id: v.id, impact: v.impact, tags: v.tags.filter(t => /^wcag\d|best-practice/.test(t)), help: v.help, helpUrl: v.helpUrl, description: v.description,
        nodes: v.nodes.slice(0, 25).map(n => ({ target: n.target.join(' '), html: n.html.slice(0, 400), summary: (n.failureSummary || '').slice(0, 500),
          data: n.any.concat(n.all, n.none).map(c => c.data).filter(Boolean)[0] || null })), nodeCount: v.nodes.length }));
      return { version: window.axe.version, violations: map(res.violations), incomplete: map(res.incomplete) };
    }, { ctx });
    let i = 0;
    for (const v of r.violations) for (const n of v.nodes.slice(0, 3)) {
      const f = path.join(SHOTS, `axe-${String(++i).padStart(3, '0')}-${v.id}.png`);
      if (await markAndShoot(page, n.target, f).catch(() => false)) n.screenshot = path.relative(OUT, f);
    }
    return r;
  });

  // ---------- keyboard walk: 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11, 3.2.1 ----------
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
  const startUrl = page.url();
  const stops = [];
  const seen = new Map();
  for (let i = 0; i < MAX_TABS; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(120);
    if (page.url() !== startUrl) { stops.push({ i, contextChange: `URL changed on focus to ${page.url()}` }); break; }
    const info = await page.evaluate(() => {
      let el = document.activeElement;
      while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement;
      if (!el || el === document.body || el === document.documentElement) return { body: true };
      const txt = (el.innerText || el.value || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      // covered? (2.4.11 Focus Not Obscured)
      const cx = Math.min(Math.max(r.left + r.width / 2, 0), innerWidth - 1), cy = Math.min(Math.max(r.top + r.height / 2, 0), innerHeight - 1);
      const topEl = document.elementFromPoint(cx, cy);
      const covered = topEl && !(el === topEl || el.contains(topEl) || topEl.contains(el)) ? (topEl.tagName.toLowerCase() + (topEl.id ? '#' + topEl.id : '') + (topEl.className && typeof topEl.className === 'string' ? '.' + topEl.className.trim().split(/\s+/).slice(0, 2).join('.') : '')) : null;
      const id = el.id ? '#' + el.id : '';
      let sel = el.tagName.toLowerCase() + id;
      if (!id) { const parts = []; let n = el; while (n && n.nodeType === 1 && parts.length < 6) { let p = n.tagName.toLowerCase(); if (n.id && /^[A-Za-z][\w-]*$/.test(n.id)) { parts.unshift('#' + n.id); break; } const sib = n.parentElement ? [...n.parentElement.children].filter(c => c.tagName === n.tagName) : []; if (sib.length > 1) p += `:nth-of-type(${sib.indexOf(n) + 1})`; parts.unshift(p); n = n.parentElement; } sel = parts.join(' > '); }
      return { tag: el.tagName.toLowerCase(), role: el.getAttribute('role'), ariaLabel: el.getAttribute('aria-label'), text: txt, sel,
        rect: { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) },
        offscreen: r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth || r.width === 0 || r.height === 0,
        hiddenFromAT: !!el.closest('[aria-hidden=true]'),
        outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, boxShadow: cs.boxShadow, covered,
        focusVisibleMatches: el.matches(':focus-visible') };
    });
    if (info.body) { stops.push({ i, body: true }); if (i > 0) break; else continue; }
    // Visible focus indicator: compare a crop focused vs blurred
    let indicatorDiff = null;
    if (!info.offscreen && info.rect.w > 0 && info.rect.h > 0) {
      const pad = 6;
      const clip = { x: Math.max(info.rect.x - pad, 0), y: Math.max(info.rect.y - pad, 0), width: Math.min(info.rect.w + pad * 2, W), height: Math.min(info.rect.h + pad * 2, H) };
      if (clip.width > 1 && clip.height > 1 && clip.x + clip.width <= W && clip.y + clip.height <= H) {
        const a = await page.screenshot({ clip }).catch(() => null);
        if (!flag('no-focus-shots')) await page.screenshot({ path: path.join(SHOTS, `focus-${String(i + 1).padStart(3, '0')}.png`) }).catch(() => {});
        await page.evaluate(() => { const e = document.activeElement; e && e.blur && e.blur(); });
        await page.waitForTimeout(60);
        const b = await page.screenshot({ clip }).catch(() => null);
        indicatorDiff = a && b ? (Buffer.compare(a, b) === 0 ? 'none-detected' : 'changes') : null;
        // restore focus
        await page.evaluate(sel => { try { const e = document.querySelector(sel); e && e.focus({ preventScroll: true }); } catch {} }, info.sel);
      }
    }
    info.i = i + 1; info.indicator = indicatorDiff;
    if (!flag('no-focus-shots')) info.screenshot = `shots/focus-${String(i + 1).padStart(3, '0')}.png`;
    stops.push(info);
    const k = info.sel;
    seen.set(k, (seen.get(k) || 0) + 1);
    // trap heuristic: revisiting a small set many times before reaching the end
    if (seen.get(k) >= 3) { info.possibleTrap = true; break; }
  }
  results.keyboard = { stops, totalStops: stops.filter(s => s.sel).length, reachedEnd: stops.some(s => s.body) };

  // ---------- 1.4.10 Reflow (320 CSS px) ----------
  results.reflow = await safe('reflow', async () => {
    await page.setViewportSize({ width: 320, height: 256 });
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => {
      const sw = document.documentElement.scrollWidth, cw = document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.right > innerWidth + 2 && s.position !== 'fixed' && r.width > 0 && s.visibility !== 'hidden' && !e.closest('table,pre,code,[role=grid],[role=table],svg,canvas,video,iframe'); })
        .slice(0, 15).map(e => (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '')) + ` right=${Math.round(e.getBoundingClientRect().right)}`);
      return { scrollWidth: sw, clientWidth: cw, horizontalScroll: sw > cw + 2, overflowingElements: wide };
    });
    await page.screenshot({ path: path.join(SHOTS, 'reflow-320.png'), fullPage: true });
    r.screenshot = 'shots/reflow-320.png';
    await page.setViewportSize({ width: W, height: H });
    return r;
  });

  // ---------- 1.4.12 Text Spacing ----------
  results.textSpacing = await safe('text-spacing', async () => {
    await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }' });
    await page.waitForTimeout(600);
    const clipped = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(e => {
      const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false;
      const hid = /(hidden|clip)/.test(s.overflow + s.overflowX + s.overflowY) || s.textOverflow === 'ellipsis' || +s.webkitLineClamp > 0;
      return hid && e.innerText && e.innerText.trim().length > 2 && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2) && e.clientHeight > 0;
    }).slice(0, 25).map(e => ({ el: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''), text: e.innerText.replace(/\s+/g, ' ').trim().slice(0, 60) })));
    await page.screenshot({ path: path.join(SHOTS, 'text-spacing.png'), fullPage: true });
    return { possiblyClipped: clipped, screenshot: 'shots/text-spacing.png' };
  });

  // ---------- 1.4.4 Resize 200% (fresh load, zoom emulated via CSS zoom on root) ----------
  results.zoom200 = await safe('zoom-200', async () => {
    const p2 = await context.newPage();
    await p2.setViewportSize({ width: W, height: H });
    await p2.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await p2.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await p2.waitForTimeout(WAIT);
    if (CLICK) await p2.locator(CLICK).first().click({ timeout: 5000 }).catch(() => {});
    // Chromium page zoom ≈ halving the CSS viewport while keeping the window size.
    await p2.setViewportSize({ width: Math.round(W / 2), height: Math.round(H / 2) });
    await p2.waitForTimeout(800);
    const r = await p2.evaluate(() => ({ horizontalScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
      clipped: [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); return /(hidden|clip)/.test(s.overflow) && e.innerText && e.innerText.trim() && e.scrollHeight > e.clientHeight + 2 && e.clientHeight > 0; }).slice(0, 15).map(e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ': ' + e.innerText.replace(/\s+/g, ' ').trim().slice(0, 50)) }));
    await p2.screenshot({ path: path.join(SHOTS, 'zoom-200.png'), fullPage: true });
    await p2.close();
    r.note = 'Emulated as a 640x400 CSS viewport (Chromium 200% zoom of a 1280x800 window). Verify real browser zoom manually if layout differs.';
    r.screenshot = 'shots/zoom-200.png';
    return r;
  });

  results.consoleErrors = consoleErrors.slice(0, 20);
  await browser.close();

  // ---------- write outputs ----------
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
  fs.writeFileSync(path.join(OUT, 'summary.md'), summarize(results));
  console.log(`Scan complete → ${OUT}`);
  console.log(`  summary.md, results.json, aria-snapshot.yaml, shots/ (${fs.readdirSync(SHOTS).length} images)`);
  if (results.errors.length) console.log('  errors: ' + results.errors.join(' | '));
})().catch(e => { console.error(e); process.exit(1); });

// Flatten Playwright's aria snapshot into reading order with NVDA-like role words. NOT real NVDA output.
function toSpeech(yaml) {
  const roleWords = { link: 'link', button: 'button', textbox: 'edit', searchbox: 'search edit', checkbox: 'check box', radio: 'radio button', combobox: 'combo box',
    listbox: 'list box', option: 'option', switch: 'toggle button', slider: 'slider', spinbutton: 'spin button', tab: 'tab', tablist: 'tab control', tabpanel: 'property page',
    img: 'graphic', navigation: 'navigation landmark', main: 'main landmark', banner: 'banner landmark', contentinfo: 'content info landmark', complementary: 'complementary landmark',
    search: 'search landmark', region: 'region', form: 'form landmark', dialog: 'dialog', alertdialog: 'alert dialog', alert: 'alert', table: 'table', grid: 'grid', row: 'row',
    cell: 'cell', columnheader: 'column header', rowheader: 'row header', list: 'list', menu: 'menu', menubar: 'menu bar', menuitem: 'menu item', menuitemcheckbox: 'check menu item',
    menuitemradio: 'radio menu item', progressbar: 'progress bar', separator: 'separator', tree: 'tree view', treeitem: 'tree view item', article: 'article', figure: 'figure', group: 'grouping', status: '', log: '' };
  const out = [];
  for (const raw of yaml.split('\n')) {
    const line = raw.replace(/^\s*-\s*/, '').replace(/:\s*$/, '');
    if (!line || line.startsWith('/url') || line.startsWith('/')) continue;
    const m = line.match(/^([a-z]+)(?:\s+"((?:[^"\\]|\\.)*)")?((?:\s*\[[^\]]+\])*)(?::\s*(.*))?$/i);
    if (!m) { out.push(line); continue; }
    const [, role, name = '', attrs = '', inline = ''] = m;
    if (role === 'text' || role === 'paragraph') { if (inline) out.push(inline.replace(/^"|"$/g, '')); continue; }
    if (role === 'listitem') { if (inline) out.push(inline.replace(/^"|"$/g, '')); continue; }
    const a = {}; (attrs.match(/\[[^\]]+\]/g) || []).forEach(t => { const [k, v] = t.slice(1, -1).split('='); a[k.trim()] = v === undefined ? true : v.trim(); });
    let word = role === 'heading' ? `heading level ${a.level || '?'}` : (roleWords[role] !== undefined ? roleWords[role] : role);
    const states = [];
    if ('checked' in a) states.push(a.checked === 'false' ? 'not checked' : a.checked === 'mixed' ? 'half checked' : 'checked');
    if ('expanded' in a) states.push(a.expanded === 'false' ? 'collapsed' : 'expanded');
    if ('pressed' in a) states.push(a.pressed === 'false' ? 'not pressed' : 'pressed');
    if ('selected' in a) states.push('selected');
    if ('disabled' in a) states.push('unavailable');
    const parts = [word, ...states, name].filter(Boolean);
    if (inline) parts.push(inline.replace(/^"|"$/g, ''));
    if (['link', 'button', 'graphic', 'edit', 'combo box'].includes(word) && !name && !inline) parts.push('<<NO ACCESSIBLE NAME>>');
    out.push(parts.join(', '));
  }
  return '# Accessibility tree in reading order (Chromium), with NVDA-like role words.\n# THIS IS NOT AN NVDA ANNOUNCEMENT. Never quote it as "announced" in an issue: it only shows WHERE to test with NVDA + Speech Viewer.\n# The auditor provides the real announcement (references/core/evidencia-captura.md).\n\n' + out.join('\n') + '\n';
}

function summarize(r) {
  const L = [];
  const p = r.page || {};
  L.push(`# Automated scan — ${r.url}`, '', `Scanned ${r.scannedAt} · viewport ${r.viewport.width}x${r.viewport.height}` + (r.scope.include || r.scope.exclude ? ` · scope include=${r.scope.include || '-'} exclude=${r.scope.exclude || '-'}` : ''), '');
  L.push('> Candidates only (testing automatizado). Verify each one, check the live Wiki and references/checkpoints/ before listing it.', '> Screenshots are working captures, not report evidence. Accessibility-tree data is not an NVDA announcement.', '');
  L.push('## Page', `- Title (2.4.2): ${JSON.stringify(p.title)}`, `- html lang (3.1.1): ${JSON.stringify(p.htmlLang)}`, `- meta viewport: ${JSON.stringify(p.metaViewport)}`,
    `- Landmarks: ${(p.landmarks || []).map(l => (l.role || l.tag) + (l.name ? `("${l.name}")` : '')).join(', ') || 'NONE'}`,
    `- First in-page links (skip link, 2.4.1): ${JSON.stringify(p.firstInPageLinks || [])}`, '');
  L.push('## Headings outline (1.3.1 / 2.4.6)');
  (p.headings || []).forEach(h => L.push(`${'  '.repeat(Math.max(+h.level - 1, 0))}- h${h.level}: ${h.text || '(EMPTY)'}${h.visible ? '' : ' [not visible]'}`));
  if (!(p.headings || []).length) L.push('- NO HEADINGS');
  L.push('');
  if (r.axe) {
    L.push(`## axe-core ${r.axe.version} violations (${r.axe.violations.length} rules)`);
    r.axe.violations.forEach(v => { L.push(`### ${v.id} — ${v.impact} — ${v.tags.join(', ')} — ${v.nodeCount} node(s)`, v.help + ` (${v.helpUrl})`); v.nodes.slice(0, 6).forEach(n => L.push(`- \`${n.target}\` ${n.screenshot ? `[${n.screenshot}]` : ''}\n  \`${n.html.replace(/`/g, "'").slice(0, 200)}\`${n.data && n.data.contrastRatio ? `\n  contrast ${n.data.contrastRatio}:1 fg ${n.data.fgColor} bg ${n.data.bgColor} size ${n.data.fontSize} weight ${n.data.fontWeight} expected ${n.data.expectedContrastRatio}` : ''}`)); L.push(''); });
    L.push(`## axe-core needs review (${r.axe.incomplete.length} rules)`); r.axe.incomplete.forEach(v => L.push(`- ${v.id} (${v.nodeCount}): ${v.help}`)); L.push('');
  }
  const imgs = (p.images || []);
  const noAlt = imgs.filter(i => i.tag === 'img' && i.alt === null && !i.ariaHidden);
  L.push('## Images (1.1.1)', `- ${imgs.length} visible images; ${noAlt.length} <img> without alt attribute; ${imgs.filter(i => i.alt === '').length} with alt="" (decorative — verify)`);
  imgs.filter(i => i.alt !== null || i.ariaLabel).slice(0, 60).forEach(i => L.push(`  - ${i.tag} alt=${JSON.stringify(i.alt)}${i.ariaLabel ? ' aria-label=' + JSON.stringify(i.ariaLabel) : ''}${i.inLinkOrButton ? ' [inside link/button]' : ''} \`${i.sel}\``));
  noAlt.slice(0, 30).forEach(i => L.push(`  - MISSING alt: \`${i.sel}\` src=${i.src}`));
  L.push('');
  const links = p.links || [];
  const counts = {}; links.forEach(l => { const k = (l.name || '').toLowerCase(); counts[k] = (counts[k] || 0) + 1; });
  L.push('## Links (2.4.4 / 4.1.2)', `- ${links.length} visible links. Empty name: ${links.filter(l => !l.name).length}. target=_blank: ${links.filter(l => l.target === '_blank').length}`);
  links.filter(l => !l.name).slice(0, 25).forEach(l => L.push(`  - EMPTY NAME \`${l.sel}\` href=${l.href}`));
  Object.entries(counts).filter(([k, c]) => c > 1 && /^(read more|learn more|more|click here|here|ver más|leer más|details|view|see more)$/i.test(k)).forEach(([k, c]) => L.push(`  - Ambiguous text "${k}" ×${c}`));
  L.push('');
  const ctr = p.controls || [];
  L.push('## Form controls & buttons (4.1.2 / 3.3.2 / 1.3.5 / 2.5.3)');
  ctr.forEach(c => L.push(`- ${c.role || c.tag}${c.type ? '[' + c.type + ']' : ''} name=${JSON.stringify(c.name)}${c.visibleText && c.name && !c.name.toLowerCase().includes(c.visibleText.toLowerCase().slice(0, 20)) ? ' visible=' + JSON.stringify(c.visibleText) + ' (check 2.5.3)' : ''}${c.required ? ' required' : ''}${c.autocomplete ? ' autocomplete=' + c.autocomplete : ''}${c.expanded !== null ? ' aria-expanded=' + c.expanded : ''}${c.disabled ? ' disabled' : ''} \`${c.sel}\``));
  L.push('');
  L.push('## Clickable but not keyboard-focusable (2.1.1 candidates)'); (p.clickables || []).forEach(c => L.push(`- \`${c.sel}\` "${c.text}"${c.role ? ' role=' + c.role : ''}`)); if (!(p.clickables || []).length) L.push('- none detected'); L.push('');
  const k = r.keyboard || { stops: [] };
  L.push(`## Keyboard walk (2.1.1 / 2.1.2 / 2.4.3 / 2.4.7 / 2.4.11) — ${k.totalStops} stops, reached end: ${k.reachedEnd}`);
  k.stops.forEach(s => {
    if (s.body) return L.push(`- ${s.i + 1}: (focus returned to document/body)`);
    if (s.contextChange) return L.push(`- ${s.i + 1}: CONTEXT CHANGE ON FOCUS → ${s.contextChange} (3.2.1)`);
    const flags = [s.indicator === 'none-detected' ? 'NO VISIBLE FOCUS CHANGE' : '', s.offscreen ? 'OFFSCREEN/ZERO-SIZE' : '', s.covered ? 'COVERED BY ' + s.covered : '', s.hiddenFromAT ? 'FOCUSABLE INSIDE aria-hidden' : '', s.possibleTrap ? 'POSSIBLE TRAP/LOOP' : ''].filter(Boolean).join(' · ');
    L.push(`- ${s.i}: ${s.role || s.tag} "${s.ariaLabel || s.text}" \`${s.sel}\`${flags ? ' — **' + flags + '**' : ''} [${s.screenshot || ''}]`);
  });
  L.push('');
  if (r.reflow) { L.push('## Reflow 320px (1.4.10)', `- horizontal scroll: ${r.reflow.horizontalScroll} (scrollWidth ${r.reflow.scrollWidth} / ${r.reflow.clientWidth})`); r.reflow.overflowingElements.forEach(e => L.push(`  - ${e}`)); L.push(`- screenshot: ${r.reflow.screenshot}`, ''); }
  if (r.zoom200) { L.push('## Resize 200% (1.4.4)', `- horizontal scroll: ${r.zoom200.horizontalScroll}`); r.zoom200.clipped.forEach(e => L.push(`  - clipped: ${e}`)); L.push(`- screenshot: ${r.zoom200.screenshot}`, ''); }
  if (r.textSpacing) { L.push('## Text spacing (1.4.12)'); r.textSpacing.possiblyClipped.forEach(e => L.push(`- possibly clipped: ${e.el} "${e.text}"`)); if (!r.textSpacing.possiblyClipped.length) L.push('- no clipping detected'); L.push(`- screenshot: ${r.textSpacing.screenshot}`, ''); }
  L.push('## Other signals');
  L.push(`- Live regions (4.1.3): ${JSON.stringify(p.live || [])}`, `- Dialogs: ${JSON.stringify(p.dialogs || [])}`, `- Media (1.2.x / 1.4.2): ${JSON.stringify(p.media || [])}`, `- Infinite animations (2.2.2): ${JSON.stringify(p.infiniteAnimations || [])}`, `- lang on parts (3.1.2): ${JSON.stringify(p.langParts || [])}`);
  if (r.errors.length) L.push('', '## Scan errors', ...r.errors.map(e => '- ' + e));
  return L.join('\n') + '\n';
}
