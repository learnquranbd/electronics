# ইলেকট্রনিক্স শিখি · Learn Electronics

Static bilingual (বাংলা + English) electronics helpbook for kids and non-engineer
technicians: basics, components, equipment, fault checking, mini projects,
conditional control, home-appliance fixes. Sidebar navigation, inline SVG graphics.

## Structure

- `index.html` — GENERATED. Do not edit by hand; run `./build.sh`.
- `parts/_shell.html` — head, sidebar nav (page list + order), top bar, footer.
- `parts/NN-*.html` — page content; each `<section class="page" id="…">` must match a sidebar `data-section`.
- `parts/_GUIDE.md` — markup, bilingual and SVG conventions for writing pages.
- `styles.css` — theme, bilingual display rules (`body[data-lang]`), components.
- `images/` — real photos (Wikimedia Commons). `images/photos.json` maps page id → photos; `build.sh` inserts them under each page heading. Credits in `images/CREDITS.md` — keep author + licence when adding photos.
- `parts/_links.json` — Bangladeshi shop/blog links; `build.sh` adds a "Where to find it in Bangladesh" box to each page (group defaults by id prefix + page-specific product links). Link only — never copy shop/blog photos (copyrighted).
- `script.js` — routing (hash), language toggle, search, "learned" progress, prev/next pager.

## Notes

- Open `index.html` directly in a browser; no server or build tools needed beyond `./build.sh` (python3).
- Language and progress are saved in localStorage.
- Any 220V content must carry the `mains` tag and a danger box.
