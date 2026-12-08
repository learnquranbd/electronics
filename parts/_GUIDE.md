# Content markup guide (for writing parts/NN-*.html)

Each part file = a series of `<section class="page" id="...">` blocks. No `<html>`/`<head>`.
Page ids MUST match the sidebar in `_shell.html`. Run `./build.sh` to assemble `index.html`.

## Audience & voice
- Kids (10+) and non-engineer technicians in Bangladesh. Simple words, real-life analogies
  (water pipe, tank, gate, tap), local context (220V 50Hz, BD market names, ৳ prices "আনুমানিক").
- Written by an EEE engineer: technically correct, practical, safety-conscious.
- Every piece of text is bilingual: Bangla first, English second.

## Bilingual rule
- Running text: `<p><span class="bn">বাংলা লেখা</span><span class="en">English text</span></p>`
  (same for `li`, `td`, `.caption`, `.lead`, and text directly inside `.box`).
- Headings: `<h3>🔍 <span class="bn">এটা কী?</span><span class="en">What is it?</span></h3>`
- Never nest `.bn`/`.en` inside each other. Numbers/values/code can stay outside spans.
- Inside SVG: short English labels/values (e.g. "+9V", "1kΩ", "LED") — keep SVG text minimal.

## Building blocks (all styled in styles.css)
- Page head:
  ```html
  <section class="page" id="c-resistor">
    <div class="page-head">
      <div class="crumb"><span class="bn">প্যাসিভ উপাদান</span><span class="en">Passive components</span></div>
      <h2>🟫 <span class="bn">রেজিস্টর</span><span class="en">Resistor</span></h2>
      <p class="lead"><span class="bn">…</span><span class="en">…</span></p>
      <div class="tags"><span class="tag lvl1"><span class="bn">সহজ</span><span class="en">Beginner</span></span></div>
    </div>
  ```
  Tag classes: `lvl1` beginner, `lvl2` intermediate, `lvl3` advanced, `kids`, `time`, `cost`, `mains` (220V warning).
- Figures: `<div class="figure"><svg viewBox="0 0 W H" role="img" aria-label="…">…</svg><div class="caption"><span class="bn">…</span><span class="en">…</span></div></div>`
  Side-by-side: wrap several `.figure` in `<div class="fig-row">`.
- Cards: `<div class="card">`; grids `<div class="grid2">` / `<div class="grid3">`.
- Callouts: `<div class="box tip|pro|warn|danger|kid|note"><b>💡 <span class="bn">প্রো টিপ</span><span class="en">Pro tip</span></b><p>…</p></div>`
  - `pro` (purple) = Pro tip, `tip` (green) = good practice, `warn` (amber), `danger` (red, 220V/fire),
    `kid` (pink) = Kids corner, `note` (blue) = info, `new` (teal) = latest upgrades.
- Tables: `<div class="tbl-wrap"><table class="tbl">…</table></div>`
- Steps: `<ol class="steps"><li>…</li></ol>`; checklists `<ul class="check">`, don'ts `<ul class="check cross">`.
- Flow: `<div class="flow"><div class="node in">…<small>…</small></div><div class="arrow">→</div><div class="node cpu">…</div><div class="arrow">→</div><div class="node out">…</div></div>`
- Code: `<pre class="code"><code>…</code></pre>` with optional `<span class="c|k|n|f">` highlights. Escape `<`, `>`, `&`.
- Calculator: `<div class="tool"><h4>…</h4><div class="row"><label>…<input id="xx-…"></label>…</div><div class="result" id="xx-out"></div></div>`
  followed by an inline `<script>(function(){ … })();</script>` at the end of that page's section. Prefix every id
  with the page id to avoid clashes. No external libraries.
- Internal links: `<a href="#c-led" data-section="c-led">LED</a>` (router handles it).
- Do NOT add prev/next or "learned" buttons — script.js injects them.

## Standard section order
**Component page:** figure(s) (realistic drawing + schematic symbol) →
🔍 এটা কী? · What is it? → ⚙️ কীভাবে কাজ করে? · How it works (analogy + small diagram) →
🎯 সার্কিটে এর কাজ · Purpose in a circuit → 🏠 কোথায় ব্যবহার হয় · Where it's used →
📏 মান/প্রকারভেদ · Values & types (table) → 🩺 ভালো না নষ্ট — কীভাবে চেক করবেন · How to test / find faults
(multimeter steps, readings good vs bad) → 💡 প্রো টিপস → 👦 কিডস কর্নার (one tiny activity or fun fact).

**Mini project page:** tags (level, time, cost ৳, age) → 🎯 লক্ষ্য → 🧰 যা লাগবে (table: part, value, qty, ~৳) →
circuit diagram SVG (+ breadboard/wiring hint) → 🔧 ধাপে ধাপে → ⚙️ কীভাবে কাজ করছে →
🩺 কাজ না করলে (troubleshooting table) → 🚀 আরও উন্নত করুন → 💡 pro tip.

**Appliance fix page:** `box danger` (unplug, capacitor discharge) first → 🤒 লক্ষণ → 🧠 লক্ষণ-কারণ-চেক table →
inside-view SVG (block/wiring diagram) → 🔧 ধাপে ধাপে চেক (multimeter readings with expected values) →
🛒 পার্টস ও আনুমানিক খরচ → 💡 প্রো টিপস → 🚫 কখন মিস্ত্রি/প্রফেশনাল ডাকবেন.

## SVG drawing conventions
- Use `viewBox`, no fixed width/height. Keep each SVG under ~60 lines; simple shapes, clean lines.
- Colours: wire `#334155` (stroke-width 3), +ve/phase `#dc2626`, −ve/neutral `#111827`, earth `#16a34a`,
  copper `#b45309`, PCB `#15803d`, resistor body `#e7d3a8`, electrolytic cap `#1d4ed8`, ceramic cap `#f59e0b`,
  LED red `#ef4444`, glow `#fde047`, IC body `#1f2937`, metal `#94a3b8`. Labels `#0f172a` font-size 13–16.
- Schematic symbols drawn in standard (IEC/ANSI common) form; label values next to parts.
- Text inside SVG is English/numbers only.

## Accuracy rules
- Values must be real and safe: 9V battery + red LED → 470Ω–1kΩ; 5V → 220–330Ω; BC547 base resistor ~1k–10k;
  ceiling fan capacitor typically 2.25–3.5µF 440V AC (check old one's label); 7805 needs ≥7V in; 555 f ≈ 1.44/((R1+2R2)C).
- Any 220V content: tag `mains`, a `box danger`, "unplug first", and say kids must NOT do it without an adult.
- Prices: approximate BD Taka, mark "আনুমানিক / approx".

## Picture-based problem cards (appliance pages)
One card per common problem, inside `<div class="issue-grid">`:
```html
<div class="issue-card">
  <div class="issue-img">
    <img src="images/a-kettle-scale-0.jpg" alt="Limescale inside a kettle" loading="lazy">
    <small class="credit">📷 <a href="SOURCE_URL" target="_blank" rel="noopener">AUTHOR</a> · LICENCE · SITE</small>
    <!-- or, when no photo exists: an inline <svg viewBox="0 0 300 190">…</svg> illustration (no credit line) -->
  </div>
  <div class="issue-body">
    <span class="sev diy|care|pro"><span class="bn">নিজে পারবেন</span><span class="en">DIY</span></span>
    <h4><span class="bn">সমস্যা</span><span class="en">Problem</span></h4>
    <dl>
      <dt>🤒 <span class="bn">লক্ষণ</span><span class="en">Symptom</span></dt><dd><span class="bn">…</span><span class="en">…</span></dd>
      <dt>🧠 <span class="bn">কারণ</span><span class="en">Cause</span></dt><dd>…</dd>
      <dt>🔎 <span class="bn">চেক</span><span class="en">Check</span></dt><dd>…</dd>
      <dt>🔧 <span class="bn">সমাধান</span><span class="en">Fix</span></dt><dd>…</dd>
    </dl>
  </div>
</div>
```
`sev`: `diy` = নিজে পারবেন · DIY, `care` = সাবধানে / বড়দের সাথে · With care, `pro` = মিস্ত্রি ডাকুন · Call a pro.
Photo files + credits come from `parts/_issue_photos.json` — copy author/licence/site/source exactly.

## 🆕 Latest upgrades block (module pages)
Placed just before the page's 🩺 troubleshooting heading (or at the end if none):
`<h3>🆕 <span class="bn">নতুন সংস্করণ ও আপগ্রেড (২০২৬)</span><span class="en">Latest versions &amp; upgrades (2026)</span></h3>`
→ short intro `<p>` → `<div class="tbl-wrap"><table class="tbl upgrade-tbl">` with columns
পুরোনো/সাধারণ · Classic | নতুন আপগ্রেড · Upgrade | কী ভালো · What's better | ~৳ | কখন নেবেন · Pick it when
→ one `<div class="box new">` with buying/compatibility tips (fakes, 3.3V logic, USB-C, etc.).
