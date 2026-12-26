/* Corpus Initiative site: county map, catalog filters, copy buttons. No libraries. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Background video: stays still for people who ask for reduced motion
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  $$('video.bgvid').forEach(v => { const set = () => { if (rm.matches) { v.removeAttribute('autoplay'); v.pause(); v.currentTime = 0; } else { v.play().catch(() => {}); } }; set(); rm.addEventListener?.('change', set); });

  // Share on LinkedIn (tools/charts.py). Its app drops suggested text, so phones get it on the clipboard instead.
  $$('[data-linkedin]').forEach(a => {
    const text = a.dataset.linkedin, phone = matchMedia('(pointer:coarse)').matches, how = $('#share-how');
    if (phone && how) how.textContent = 'The LinkedIn button copies a suggested text and opens LinkedIn with the link. Paste the text into your post. You can also copy the link or the citation, so the source is credited.';
    if (!phone) a.href = 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(text);
    else a.addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { a.textContent = 'Text copied, paste it in'; }, () => {});
    });
  });
  // The share animation plays only while it can be seen
  $$('.sharing video').forEach(v => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: .4 }).observe(v);
  });
  // Copy buttons: <button data-copy="#id">
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const src = $(b.dataset.copy); if (!src) return;
    const old = b.textContent;
    try { await navigator.clipboard.writeText(src.textContent.trim()); b.textContent = 'Copied'; }
    catch (e) { const r = document.createRange(); r.selectNodeContents(src); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, press copy'; }
    setTimeout(() => { b.textContent = old; }, 1800);
  }));

  // County maps on the home page: one drawing per state, one shown at a time
  const mapData = $('#map-data');
  if (mapData) {
    const D = JSON.parse(mapData.textContent);
    // colour ramp: deep navy (lowest county) through sky and cream to coral (highest county); square root so one outlier county does not flatten the rest
    const RAMP = [[0x22, 0x39, 0x5A], [0x3F, 0x78, 0xA8], [0x9C, 0xC6, 0xEA], [0xF6, 0xE6, 0xD4], [0xF2, 0x6B, 0x5B]];
    const mix = t => { t = Math.max(0, Math.min(1, t)) * (RAMP.length - 1); const i = Math.min(RAMP.length - 2, Math.floor(t)), f = t - i;
      return '#' + RAMP[i].map((c, k) => Math.round(c + (RAMP[i + 1][k] - c) * f).toString(16).padStart(2, '0')).join(''); };
    const tip = $('#maptip'), bars = $('#mapbars'), story = $('#mapstory'), link = $('#maplink');
    const fmt = v => (v >= 10 ? v.toFixed(0) : v.toFixed(1)) + '%';
    let S = D.states[0], g = D.groups[0].key;
    const mapOf = s => $(`.cmap[data-state="${s.key}"]`);
    const tell = ([title, text]) => { $('h3', story).textContent = title; $('p', story).textContent = text; };
    // Keep room for the longest story of any state, so the buttons do not jump when the text changes
    const fit = () => {
      story.style.minHeight = '';
      const tallest = Math.max(...D.states.flatMap(s => Object.values(s.story)).map(x => { tell(x); return story.offsetHeight; }));
      story.style.minHeight = tallest + 'px';
      tell(S.story[g]);
    };
    // Name the leading county, then the most populous ones, wherever a name fits without touching another
    const label = (svg, lead) => {
      const layer = $('g', svg), put = [], box = svg.viewBox.baseVal;
      // names stay 12px on screen however small the map is drawn
      const k = Math.max(1, box.width / svg.clientWidth, box.height / svg.clientHeight);
      svg.style.setProperty('--k', k);
      layer.textContent = '';
      [lead, ...S.counties.filter(c => c !== lead).sort((a, b) => b.pop - a.pop)].forEach(c => {
        const w = (c.name.length * 7 + 8) * k, [x, y] = c.at;
        if (put.length > 8 || (c !== lead && w > c.wide * 1.1) || put.some(p => Math.abs(p.x - x) < (p.w + w) / 2 && Math.abs(p.y - y) < 20 * k)) return;
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        t.setAttribute('x', Math.max(box.x + w / 2, Math.min(box.x + box.width - w / 2, x))); t.setAttribute('y', y + 4 * k); t.setAttribute('text-anchor', 'middle');
        t.textContent = c.name; layer.append(t); put.push({ x, y, w });
      });
    };
    const draw = () => {
      const grp = D.groups.find(x => x.key === g), svg = mapOf(S);
      const ranked = [...S.counties].sort((a, b) => b.share[g] - a.share[g]);
      const lead = ranked[0], top = lead.share[g], low = ranked[ranked.length - 1].share[g], span = top - low || 1;
      tell(S.story[g]);
      $$('.cmap').forEach(m => m.toggleAttribute('hidden', m !== svg));
      $$('path', svg).forEach(p => {
        const c = S.counties.find(x => x.fips === p.dataset.fips);
        p.style.fill = mix(Math.sqrt((c.share[g] - low) / span));
        p.classList.toggle('top', c === lead);
        p.classList.remove('on');
        $('title', p).textContent = `${c.name} County: ${fmt(c.share[g])} ${grp.label}`;
      });
      label(svg, lead);
      $('#mapmax').textContent = fmt(top); $('#mapmin').textContent = fmt(low);
      $('#mapstate').textContent = S.name;
      $('#maptracts').textContent = `${S.tracts} ${S.name}`;
      link.setAttribute('href', S.link[0]); link.textContent = S.link[1];
      $('#maphead').textContent = `${grp.label}: ${fmt(top)} of ${lead.name} County, ${fmt(S.state[g])} of ${S.name}.`;
      bars.innerHTML = '';
      ranked.slice(0, 5).forEach(c => {
        const row = document.createElement('div'); row.className = 'bar';
        const n = document.createElement('span'); n.textContent = c.name;
        const w = document.createElement('span'); const s = document.createElement('s'); s.style.width = (100 * c.share[g] / top) + '%'; w.append(s);
        const e = document.createElement('em'); e.textContent = fmt(c.share[g]);
        row.append(n, w, e); bars.append(row);
      });
      $$('.chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
      $$('.state').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === S.key)));
      tip.textContent = 'Point at or tap a county for its figure.';
    };
    $$('.chip').forEach(b => b.addEventListener('click', () => { g = b.dataset.g; draw(); }));
    $$('.state').forEach(b => b.addEventListener('click', () => { S = D.states.find(s => s.key === b.dataset.s); draw(); }));
    const show = p => {
      $$('.cmap path.on').forEach(x => x.classList.remove('on'));
      p.classList.add('on');
      const c = S.counties.find(x => x.fips === p.dataset.fips);
      const grp = D.groups.find(x => x.key === g);
      tip.textContent = `${c.name} County, ${S.name}: ${fmt(c.share[g])} ${grp.label}, of ${c.pop.toLocaleString('en-US')} residents (2020 Census).`;
    };
    $$('.cmap path').forEach(p => ['pointerenter', 'click', 'focus'].forEach(e => p.addEventListener(e, () => show(p))));
    draw(); fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    let width = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; draw(); fit(); } });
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
    // A link such as data.html?place=US-CO opens the catalog on that state, whatever was filtered before
    const asked = new URLSearchParams(location.search).get('place'), place = document.getElementById('place');
    if (asked && place && [...place.options].some(o => o.value === asked)) {
      ['q', 'layer', 'mode', 'group'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      place.value = asked;
    }
    const ids = new Set(['q', 'layer', 'mode', 'place', 'group']);
    ['input', 'change', 'keyup'].forEach(ev => document.addEventListener(ev, e => { if (e.target && ids.has(e.target.id)) run(); }, true));
    run();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFilters); else initFilters();
}

/* Hero "living field" (2026-12-22): a fine dot screen with slow sky, sand and coral auras.
   Drawn live: a small colour map is computed each frame, scaled up and masked by a dot pattern. */
(function () {
  const cv = document.getElementById('herofield');
  if (!cv) return;
  const ctx = cv.getContext('2d'), hero = cv.closest('.hero');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEP = 6;
  let W, H, dpr, gw, gh, low, lx, img, dots, buf, bx, raf = 0, t0 = 0, visible = true;
  const mouse = {x: .75, y: .5, on: false}, m = {x: .75, y: .5};
  const blobs = [{x:.8, y:.4, r:.27, sx:.00011, sy:.00017, h:1.15}, {x:.62, y:.72, r:.21, sx:.00016, sy:.00009, h:.85},
                 {x:.95, y:.18, r:.18, sx:.00008, sy:.00013, h:.75}, {x:.35, y:.85, r:.16, sx:.00013, sy:.0001, h:.6}];
  const mk = (w, h) => Object.assign(document.createElement('canvas'), {width: w, height: h});
  function setup() {
    const r = hero.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1); W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    cv.width = W * dpr; cv.height = H * dpr;
    gw = Math.ceil(W / STEP); gh = Math.ceil(H / STEP);
    low = mk(gw, gh); lx = low.getContext('2d'); img = lx.createImageData(gw, gh);
    const pc = mk(STEP * dpr, STEP * dpr), px = pc.getContext('2d');
    px.fillStyle = '#fff'; px.beginPath(); px.arc(STEP / 2 * dpr, STEP / 2 * dpr, 1.05 * dpr, 0, 6.283); px.fill();
    dots = mk(W * dpr, H * dpr); const dx = dots.getContext('2d'); dx.fillStyle = dx.createPattern(pc, 'repeat'); dx.fillRect(0, 0, W * dpr, H * dpr);
    buf = mk(W * dpr, H * dpr); bx = buf.getContext('2d');
  }
  function frame(t) {
    const d = img.data, ph = W < 760, asp = W / H;
    if (mouse.on) { m.x += (mouse.x - m.x) * .06; m.y += (mouse.y - m.y) * .06; }
    const bl = blobs.map((b, i) => ({x: (ph ? .6 : b.x * .85) + Math.sin(t * b.sx * 1.6 + i * 2) * .16, y: b.y + Math.cos(t * b.sy * 1.4 + i) * .2, r: b.r * (ph ? 1.5 : 1), h: b.h}));
    bl.push({x: m.x, y: m.y, r: .1, h: mouse.on ? .55 : 0});
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      const u = i / gw, v = j / gh; let e = 0;
      for (const b of bl) { const ex = (u - b.x) * asp, ey = v - b.y; e += b.h * Math.exp(-(ex * ex + ey * ey) / (b.r * b.r)); }
      e += .06 * Math.sin(u * 13 + t / 1300) * Math.sin(v * 9 - t / 1700);
      e = Math.max(0, Math.min(1.2, e));
      let c;
      if (e < .35) { const k = e / .35; c = [60 + 51 * k, 120 + 62 * k, 200 + 40 * k]; }
      else if (e < .7) { const k = (e - .35) / .35; c = [111 + 144 * k, 182 + 26 * k, 240 - 70 * k]; }
      else if (e < .95) { const k = (e - .7) / .25; c = [255, 208 - 98 * k, 170 - 80 * k]; }
      else { const k = Math.min(1, (e - .95) / .25); c = [255, 110 + 130 * k, 90 + 130 * k]; }
      const o = (j * gw + i) * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = Math.min(255, 340 * e ** 1.5) * (ph ? .38 : 1);
    }
    lx.putImageData(img, 0, 0);
    bx.globalCompositeOperation = 'source-over'; bx.clearRect(0, 0, W * dpr, H * dpr);
    bx.drawImage(low, 0, 0, W * dpr, H * dpr);
    bx.globalCompositeOperation = 'destination-in'; bx.drawImage(dots, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0A1524'; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = .22; ctx.filter = 'blur(40px)'; ctx.drawImage(low, 0, 0, W, H); ctx.filter = 'none'; ctx.globalAlpha = 1;
    ctx.drawImage(buf, 0, 0, W, H);
  }
  function loop(now) { frame(now - t0); raf = visible ? requestAnimationFrame(loop) : 0; }
  function start() {
    cancelAnimationFrame(raf); setup(); t0 = performance.now();
    if (still) { frame(9000); return; }
    raf = requestAnimationFrame(loop);
  }
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / r.width; mouse.y = (e.clientY - r.top) / r.height; mouse.on = true; });
  hero.addEventListener('pointerleave', () => { mouse.on = false; });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(start, 200); });
  // pause when the hero is scrolled out of view, to save battery
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !raf && !still) raf = requestAnimationFrame(loop); });
    io.observe(hero);
  }
  start();
})();

// Contact form: show the questions that fit the reason, then send without leaving the page.
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status'), button = form.querySelector('[type=submit]');
  const reason = () => form.querySelector('[name=Reason]:checked');
  function fit() {
    form.querySelectorAll('.part').forEach(p => { p.hidden = p.disabled = p.dataset.for !== reason().dataset.k; });
  }
  form.addEventListener('change', fit);
  addEventListener('pageshow', fit);
  fit();
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    data.set('subject', [reason().value, data.get('Organization') || data.get('name')].join(': '));
    [...data].forEach(([k, v]) => { if (v === '') data.delete(k); });
    button.disabled = true; button.textContent = 'Sending…'; status.textContent = '';
    try {
      const reply = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!reply.ok || !(await reply.json()).success) throw new Error('not sent');
      form.classList.add('sent');
      status.textContent = 'Thank you. Your message is on its way, and we will reply by email.';
      status.focus();
    } catch (err) {
      status.textContent = 'Your message was not sent. Your answers are still here, so please try again in a moment.';
    }
    button.disabled = false; button.textContent = 'Send message';
  });
})();
