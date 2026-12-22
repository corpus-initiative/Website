/* Corpus Initiative site: county map, catalog filters, copy buttons. No libraries. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Background video: stays still for people who ask for reduced motion
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  $$('video.bgvid').forEach(v => { const set = () => { if (rm.matches) { v.removeAttribute('autoplay'); v.pause(); v.currentTime = 0; } else { v.play().catch(() => {}); } }; set(); rm.addEventListener?.('change', set); });

  // Copy buttons: <button data-copy="#id">
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const src = $(b.dataset.copy); if (!src) return;
    const old = b.textContent;
    try { await navigator.clipboard.writeText(src.textContent.trim()); b.textContent = 'Copied'; }
    catch (e) { const r = document.createRange(); r.selectNodeContents(src); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, press copy'; }
    setTimeout(() => { b.textContent = old; }, 1800);
  }));

  // County map on the home page
  const mapData = $('#map-data');
  const svg = $('#utmap');
  if (mapData && svg) {
    const D = JSON.parse(mapData.textContent);
    const lo = [0xE6, 0xF0, 0xFA], hi = [0x2F, 0x4E, 0x66];
    const mix = t => '#' + lo.map((c, i) => Math.round(c + (hi[i] - c) * t).toString(16).padStart(2, '0')).join('');
    const tip = $('#maptip'), bars = $('#mapbars'), max = $('#mapmax'), head = $('#maphead');
    const fmt = v => (v >= 10 ? v.toFixed(0) : v.toFixed(1)) + '%';
    let g = D.groups[0].key;
    const story = $('#mapstory');
    const tell = grp => { $('h2', story).textContent = grp.title; $('p', story).textContent = grp.text; };
    // Keep room for the longest story, so the buttons do not jump when the text changes
    const fit = () => {
      story.style.minHeight = '';
      const tallest = Math.max(...D.groups.map(x => { tell(x); return story.offsetHeight; }));
      story.style.minHeight = tallest + 'px';
      tell(D.groups.find(x => x.key === g));
    };
    const draw = () => {
      const grp = D.groups.find(x => x.key === g);
      tell(grp);
      const vals = D.counties.map(c => c.share[g]);
      const top = Math.max(...vals);
      $$('path', svg).forEach(p => {
        const c = D.counties.find(x => x.fips === p.dataset.fips);
        const v = c ? c.share[g] : 0;
        p.style.fill = mix(Math.sqrt(v / top));
        p.querySelector('title').textContent = `${c.name} County: ${fmt(v)} ${grp.label}`;
      });
      max.textContent = fmt(top);
      const ranked = [...D.counties].sort((a, b) => b.share[g] - a.share[g]);
      const lead = ranked[0];
      head.textContent = `${grp.label}: ${fmt(lead.share[g])} of ${lead.name} County, ${fmt(D.state[g])} of Utah.`;
      bars.innerHTML = '';
      ranked.slice(0, 5).forEach(c => {
        const row = document.createElement('div'); row.className = 'bar';
        const n = document.createElement('span'); n.textContent = c.name;
        const w = document.createElement('span'); const s = document.createElement('s'); s.style.width = (100 * c.share[g] / top) + '%'; w.append(s);
        const e = document.createElement('em'); e.textContent = fmt(c.share[g]);
        row.append(n, w, e); bars.append(row);
      });
      $$('.chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
      tip.textContent = 'Point at or tap a county for its figure.';
    };
    $$('.chip').forEach(b => b.addEventListener('click', () => { g = b.dataset.g; draw(); }));
    const show = p => {
      $$('path.on', svg).forEach(x => x.classList.remove('on'));
      p.classList.add('on');
      const c = D.counties.find(x => x.fips === p.dataset.fips);
      const grp = D.groups.find(x => x.key === g);
      tip.textContent = `${c.name} County: ${fmt(c.share[g])} ${grp.label}, of ${c.pop.toLocaleString('en-US')} residents (2020 Census).`;
    };
    $$('path', svg).forEach(p => { p.addEventListener('pointerenter', () => show(p)); p.addEventListener('click', () => show(p)); p.addEventListener('focus', () => show(p)); });
    draw(); fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    let width = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; fit(); } });
  }

  // Catalog filters on the data page. Looks the controls up fresh on every change and hides cards
  // with both the hidden attribute and an inline style, so it keeps working inside embedded previews.
  const initFilters = () => {
    if (!$('#catalog')) return;
    const v = id => { const el = document.getElementById(id); return el ? el.value : ''; };
    const run = () => {
      const list = $('#catalog'); if (!list) return;
      const t = v('q').trim().toLowerCase(), l = v('layer'), m = v('mode'), pl = v('place'), gr = v('group');
      const cards = $$('.card', list);
      let n = 0;
      cards.forEach(c => {
        const d = c.dataset;
        const ok = (!t || (d.text || '').includes(t)) && (!l || (d.layers || '').split(' ').includes(l)) && (!m || d.mode === m)
          && (!pl || d.place === pl) && (!gr || (d.groups || '').split(' ').includes(gr));
        c.hidden = !ok; c.style.display = ok ? '' : 'none'; if (ok) n++;
      });
      const count = $('#count'), empty = $('#empty');
      if (count) count.textContent = `${n} of ${cards.length} datasets`;
      if (empty) { empty.hidden = n > 0; empty.style.display = n > 0 ? 'none' : ''; }
      try { sessionStorage.setItem('ci-filter2', JSON.stringify([v('q'), l, m, pl, gr])); } catch (e) {}
    };
    try {
      const s = JSON.parse(sessionStorage.getItem('ci-filter2') || 'null');
      if (s) ['q', 'layer', 'mode', 'place', 'group'].forEach((id, k) => { const el = document.getElementById(id); if (el && s[k] != null) el.value = s[k]; });
    } catch (e) {}
    const ids = new Set(['q', 'layer', 'mode', 'place', 'group']);
    ['input', 'change', 'keyup'].forEach(ev => document.addEventListener(ev, e => { if (e.target && ids.has(e.target.id)) run(); }, true));
    run();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFilters); else initFilters();
}
