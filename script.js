(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const pages = Array.from(document.querySelectorAll('.page'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sidebar = document.getElementById('sidebar');
  const searchInput = document.getElementById('searchInput');
  const order = navLinks.map(l => l.dataset.section).filter(id => document.getElementById(id));

  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { return null; }
  }

  // ---------- Language ----------
  function setLang(lang) {
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'bn';
    document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    store('elx-lang', lang);
  }
  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang(store('elx-lang') || 'both');

  // ---------- Learned progress ----------
  let learned = {};
  try { learned = JSON.parse(store('elx-learned') || '{}') || {}; } catch (e) { learned = {}; }

  function updateProgress() {
    const total = order.length;
    const done = order.filter(id => learned[id]).length;
    const pct = total ? Math.round(done * 100 / total) : 0;
    const bar = document.querySelector('.progress-bar span');
    const txt = document.getElementById('progressText');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = done + ' / ' + total + ' (' + pct + '%)';
    navLinks.forEach(l => l.classList.toggle('done', !!learned[l.dataset.section]));
  }

  function linkLabel(id) {
    const l = navLinks.find(n => n.dataset.section === id);
    return l ? l.innerHTML : id;
  }

  // ---------- Per-page footer (learned button + prev/next) ----------
  pages.forEach(page => {
    const id = page.id;
    const i = order.indexOf(id);
    const foot = document.createElement('div');
    foot.className = 'page-foot';
    const btn = document.createElement('button');
    btn.className = 'learned-btn';
    const paint = () => {
      btn.classList.toggle('on', !!learned[id]);
      btn.innerHTML = learned[id]
        ? '✅ <span class="bn">শিখে ফেলেছি!</span><span class="en">Learned!</span>'
        : '☐ <span class="bn">এটা শিখেছি — চিহ্ন দিন</span><span class="en">Mark as learned</span>';
    };
    btn.addEventListener('click', () => {
      if (learned[id]) delete learned[id]; else learned[id] = 1;
      store('elx-learned', JSON.stringify(learned));
      paint(); updateProgress();
    });
    paint();
    foot.appendChild(btn);

    const pager = document.createElement('div');
    pager.className = 'pager';
    if (i > 0) {
      pager.insertAdjacentHTML('beforeend',
        '<a href="#' + order[i - 1] + '" data-section="' + order[i - 1] + '" class="prev"><small>← আগের · Previous</small>' + linkLabel(order[i - 1]) + '</a>');
    } else pager.insertAdjacentHTML('beforeend', '<span></span>');
    if (i >= 0 && i < order.length - 1) {
      pager.insertAdjacentHTML('beforeend',
        '<a href="#' + order[i + 1] + '" data-section="' + order[i + 1] + '" class="next"><small>পরের · Next →</small>' + linkLabel(order[i + 1]) + '</a>');
    }
    foot.appendChild(pager);
    page.appendChild(foot);
  });

  // ---------- Routing ----------
  function show(id) {
    if (!document.getElementById(id)) id = 'home';
    pages.forEach(p => p.classList.toggle('active', p.id === id));
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === id));
    const active = navLinks.find(l => l.dataset.section === id);
    if (active) {
      const g = active.closest('.nav-group');
      if (g) g.classList.remove('collapsed');
      // scroll only the sidebar (scrollIntoView would also move the page)
      const top = active.offsetTop - sidebar.clientHeight / 2;
      if (active.offsetTop < sidebar.scrollTop || active.offsetTop > sidebar.scrollTop + sidebar.clientHeight - 40) sidebar.scrollTop = top;
    }
    window.scrollTo(0, 0);
    // the browser's own #anchor jump can land after us — undo it
    setTimeout(() => window.scrollTo(0, 0), 0);
    if (window.innerWidth <= 900) sidebar.classList.remove('open');
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    const h = document.querySelector('#' + id + ' h2');
    if (h) document.title = h.textContent.trim().replace(/\s+/g, ' ') + ' — ইলেকট্রনিক্স শিখি';
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-section]');
    if (!a) return;
    e.preventDefault();
    show(a.dataset.section);
  });
  window.addEventListener('hashchange', () => show(location.hash.slice(1)));

  // ---------- Collapsible groups ----------
  document.querySelectorAll('.nav-title').forEach(t =>
    t.addEventListener('click', () => t.parentElement.classList.toggle('collapsed')));

  // ---------- Mobile menu ----------
  document.getElementById('menuToggle').addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelector('.main').addEventListener('click', e => {
    if (window.innerWidth <= 900 && !e.target.closest('#menuToggle')) sidebar.classList.remove('open');
  });

  // ---------- Search (titles + page text) ----------
  const pageText = {};
  pages.forEach(p => { pageText[p.id] = p.textContent.toLowerCase(); });
  searchInput.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    navLinks.forEach(link => {
      if (!q) { link.classList.remove('hidden'); return; }
      const hit = link.textContent.toLowerCase().includes(q) || (pageText[link.dataset.section] || '').includes(q);
      link.classList.toggle('hidden', !hit);
    });
    document.querySelectorAll('.nav-group').forEach(g => {
      const any = Array.from(g.querySelectorAll('.nav-link')).some(l => !l.classList.contains('hidden'));
      g.style.display = any ? '' : 'none';
      if (q) g.classList.remove('collapsed');
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); searchInput.focus(); }
    if (e.key === 'Escape' && document.activeElement === searchInput) { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); searchInput.blur(); }
  });

  updateProgress();
  show((location.hash || '#home').slice(1));
  window.addEventListener('load', () => setTimeout(() => window.scrollTo(0, 0), 0));
})();
