{
document.documentElement.classList.add('js');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const DPR = Math.min(devicePixelRatio || 1, 2);
const HAS = !!(window.gsap && window.ScrollTrigger && window.Lenis);
const ANIM = HAS && !RM;
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ptr = { x: innerWidth * .5, y: innerHeight * .6, seen: false, down: false };
addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.seen = true; });
addEventListener('pointerdown', e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.down = true; setTimeout(() => ptr.down = false, 180); });

/* ------------------------------------------------ content ------------------------------------------------ */
const projects = [
  { y: 2026, n: 'Sama Matrimony', d: 'Private, founder-led matchmaking. Live next month', c: 'Web', img: 'cover-0.jpg', u: 'https://staging.samamatrimony.com/' },
  { y: 2026, n: 'Inspiring Seniors Foundation', d: 'The ISF app, website, CRM and AWS migration', c: 'Web', img: 'cover-1.jpg', u: 'https://inspiringseniors.org/' },
  { y: 2026, n: 'FirstDomino', d: 'Finds prescribing cascades in a medication graph', c: 'AI', img: 'cover-2.jpg', u: 'https://firstdomino-web.vercel.app' },
  { y: 2026, n: 'FluxGuardian', d: 'AI schema-governance GitHub App', c: 'AI', img: 'cover-3.jpg', u: 'https://github.com/AjaySingh-a/fluxguardian' },
  { y: 2026, n: 'FluxGuardian MCP', d: 'An MCP server for Claude Desktop, and a Slack bot', c: 'AI', img: 'cover-4.jpg', u: 'https://github.com/AjaySingh-a/fluxguardian' },
  { y: 2026, n: 'memdrive', d: 'Backs up Claude Code memory to Google Drive', c: 'Tools', img: 'cover-5.jpg', u: 'https://ajaysingh-a.github.io/memdrive/' },
  { y: 2026, n: 'AutoForge', d: 'A team of agents that plans, codes and reviews', c: 'AI', img: 'cover-6.jpg', u: 'https://github.com/AjaySingh-a/AutoForge' },
  { y: 2025, n: 'OOTER', d: 'Outdoor advertising marketplace app', c: 'Mobile', img: 'cover-7.jpg', u: 'https://ooterapp.in' },
  { y: 2025, n: 'Spur AI Chat', d: 'A support agent for an online shop', c: 'AI', img: 'cover-8.jpg', u: 'https://spur-ai-chat-bice.vercel.app' },
  { y: 2025, n: 'Kodeline', d: 'Site for a design and development studio', c: 'Web', img: 'cover-9.jpg', u: 'https://kodeline-five.vercel.app' },
  { y: 2024, n: 'Sachify', d: 'Fake news detector: TF-IDF, logistic regression, Django REST', c: 'AI', img: 'cover-10.jpg', u: 'https://fake-news-detector-gules.vercel.app' },
  { y: 2024, n: 'Capsool', d: 'Pharmacies bid to fill your prescription', c: 'Mobile', img: 'cover-11.jpg', u: 'https://github.com/AjaySingh-a/Capsool-PharmacyApp' },
  { y: 2024, n: 'CryptoForge', d: 'Live crypto prices in rupees', c: 'Web', img: 'cover-12.jpg', u: 'https://crypto-forge-umber.vercel.app/' }
];
const posts = [
  { k: 'AI', t: 'How FluxGuardian reviews a schema change in under ten seconds', r: '7 min', img: 'cover-3.jpg' },
  { k: 'Build log', t: 'Four days, one graph: building FirstDomino at Graph Hacks', r: '9 min', img: 'cover-2.jpg' },
  { k: 'AI', t: 'Turning a GitHub app into tools Claude can use', r: '6 min', img: 'cover-4.jpg' },
  { k: 'Backend', t: 'RBAC on day one for a marketplace that has to scale', r: '6 min', img: 'cover-7.jpg' },
  { k: 'Design', t: 'What building for people over sixty taught me about buttons', r: '8 min', img: 'cover-1.jpg' },
  { k: 'Build log', t: 'Backing up an AI\u2019s memory to Google Drive', r: '5 min', img: 'cover-5.jpg' }
];

function postRows(list) {
  return list.map(p => `<li><a href="#post-fluxguardian" data-go="post-fluxguardian" data-img="assets/${esc(p.img)}" data-tag="${esc(p.k)}"><span class="k">${esc(p.k)}</span><span class="t">${esc(p.t)}</span><span class="r">${esc(p.r)} <span class="arrow">→</span></span></a></li>`).join('');
}
function workRows(list) {
  return list.map(p => `<li><a href="${esc(p.u)}" data-img="assets/${esc(p.img)}" data-tag="${esc(p.c)}"><span class="k">${p.y}</span><span class="t">${esc(p.n)}</span><span class="d">${esc(p.d)}</span><span class="r">Open <span class="arrow">↗</span></span></a></li>`).join('');
}
$$('[data-posts]').forEach(ul => { ul.innerHTML = postRows(ul.dataset.posts === 'home' ? posts.slice(0, 4) : posts); });
const worklist = $('#worklist'); worklist.innerHTML = workRows(projects);
function chips(box, cats, onPick) {
  box.innerHTML = cats.map((c, i) => `<button type="button" class="${i ? '' : 'on'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', box).forEach(x => x.classList.toggle('on', x === b)); onPick(b.dataset.c); });
}
chips($('#workchips'), ['All', 'AI', 'Tools', 'Mobile', 'Web'], c => { worklist.innerHTML = workRows(c === 'All' ? projects : projects.filter(p => p.c === c)); peekReset(); });
const allPosts = $('[data-posts="all"]');
chips($('#postchips'), ['All', 'AI', 'Build log', 'Backend', 'Design'], c => { allPosts.innerHTML = postRows(c === 'All' ? posts : posts.filter(p => p.k === c)); peekReset(); });

/* ------------------------------------------------ words that warm up ------------------------------------------------ */
function split(el) {
  for (const n of [...el.childNodes]) {
    if (n.nodeType === 3) {
      if (!n.textContent.trim()) continue;
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) f.appendChild(document.createTextNode(part));
        else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; f.appendChild(s); }
      });
      n.replaceWith(f);
    } else if (n.nodeType === 1 && !/^(CODE|PRE|SMALL)$/.test(n.tagName) && !n.classList.contains('w')) split(n);
  }
}
$$('.hv').forEach(split);

/* ------------------------------------------------ the caterpillar ------------------------------------------------ */
const bug = (function () {
  const cv = $('#bug'), ctx = cv.getContext('2d');
  if (RM) { cv.remove(); return null; }
  if (FINE) document.documentElement.classList.add('bugmode');
  const N = 16, GAP = FINE ? 9.5 : 7.5, S = FINE ? 1.3 : 1;
  const segs = Array.from({ length: N }, (_, i) => ({ x: ptr.x - i * GAP, y: ptr.y }));
  let INK = '#121110', dark = false, fc = 0, travelled = 0, hover = 0, hoverT = 0, t = 0, wanderA = 0, tapAt = -99;
  const size = () => { cv.width = innerWidth * DPR; cv.height = innerHeight * DPR; };
  size(); addEventListener('resize', size);
  document.addEventListener('pointerover', e => { hoverT = e.target.closest('a,button,input,.tile.seen') ? 1 : 0; });
  document.addEventListener('pointerleave', () => { if (FINE) ptr.seen = false; });
  addEventListener('pointerdown', () => { if (!FINE) tapAt = t; });
  if (!FINE) { const hs = $('#hint span'); if (hs) hs.textContent = 'Tap anywhere. Something lives here.'; }
  function frame() {
    t += 1 / 60;
    let tx = ptr.x, ty = ptr.y;
    const tapping = !FINE && t - tapAt < 4;
    if (!tapping && (!FINE || !ptr.seen)) {
      wanderA += Math.sin(t * .7) * .04 + Math.cos(t * 1.3) * .03;
      const h = segs[0]; tx = h.x + Math.cos(wanderA) * 2.2; ty = h.y + Math.sin(wanderA) * 2.2;
      if (tx < 40 || tx > innerWidth - 40 || ty < 90 || ty > innerHeight - 40) wanderA += .12;
      tx = Math.max(20, Math.min(innerWidth - 20, tx)); ty = Math.max(20, Math.min(innerHeight - 20, ty));
    }
    const h = segs[0], k = FINE && ptr.seen ? .55 : (tapping ? .06 : 1);
    const nx = h.x + (tx - h.x) * k, ny = h.y + (ty - h.y) * k;
    travelled += Math.hypot(nx - h.x, ny - h.y); h.x = nx; h.y = ny;
    for (let i = 1; i < N; i++) {
      const a = segs[i - 1], b = segs[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      b.x = a.x + dx / d * GAP; b.y = a.y + dy / d * GAP;
    }
    hover += (hoverT - hover) * .15;
    if (++fc % 8 === 0) { const el = document.elementFromPoint(h.x, h.y); dark = !!(el && el.closest('.dark,.c1,.c2,.c4,.c5,.c6,.curtain,.win,.phone,.mini')); INK = dark ? '#efebe3' : '#121110'; }
    draw(); requestAnimationFrame(frame);
  }
  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
    const phase = travelled * .18; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 2; i < N - 1; i++) {
      const a = segs[i - 1], b = segs[i + 1], s = segs[i];
      let tx = a.x - b.x, ty = a.y - b.y; const d = Math.hypot(tx, ty) || 1; tx /= d; ty /= d;
      const nx = -ty, ny = tx, r = (6.5 - i * .22) * S;
      for (const side of [-1, 1]) {
        const sw = Math.sin(phase + i * 1.1 + (side > 0 ? Math.PI : 0));
        ctx.strokeStyle = INK; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + nx * side * (r + 5) + tx * sw * 4, s.y + ny * side * (r + 5) + ty * sw * 4);
        ctx.lineTo(s.x + nx * side * (r + 12) + tx * (sw * 6 - 2), s.y + ny * side * (r + 12) + ty * (sw * 6 - 2)); ctx.stroke();
      }
    }
    for (let i = N - 1; i >= 0; i--) {
      const s = segs[i], r = (i === 0 ? 8.5 : 7.2 - i * .28) * S * (i === 0 ? 1 + hover * .25 : 1);
      ctx.fillStyle = i === 0 ? (hover > .5 ? '#ff5418' : INK) : (i % 2 ? '#ff5418' : INK);
      ctx.beginPath(); ctx.arc(s.x, s.y, Math.max(r, 2.4), 0, Math.PI * 2); ctx.fill();
      if (i % 2 === 1) { ctx.fillStyle = '#ffffff40'; ctx.beginPath(); ctx.arc(s.x - r * .3, s.y - r * .3, r * .35, 0, Math.PI * 2); ctx.fill(); }
    }
    const h = segs[0], n1 = segs[1]; let fx = h.x - n1.x, fy = h.y - n1.y; const d = Math.hypot(fx, fy) || 1; fx /= d; fy /= d;
    const px = -fy, py = fx, wig = Math.sin(t * 9) * 2 * (1 - hover) + hover * 3;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    for (const side of [-1, 1]) {
      const bx = h.x + fx * 6 + px * side * 3, by = h.y + fy * 6 + py * side * 3;
      const ex = bx + fx * (16 + hover * 4) + px * side * (12 + wig * 1.5), ey = by + fy * (16 + hover * 4) + py * side * (12 + wig * 1.5);
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + fx * 10 + px * side * (6 + wig), by + fy * 10 + py * side * (6 + wig), ex, ey); ctx.stroke();
      ctx.fillStyle = '#ff5418'; ctx.beginPath(); ctx.arc(ex, ey, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(h.x + fx * 3 + px * side * 3.6, h.y + fy * 3 + py * side * 3.6, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark ? '#ff5418' : '#121110'; ctx.beginPath(); ctx.arc(h.x + fx * 3.8 + px * side * 3.6, h.y + fy * 3.8 + py * side * 3.6, 1.1, 0, Math.PI * 2); ctx.fill();
    }
    if (ptr.down) { ctx.strokeStyle = '#ff5418'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h.x, h.y, 18, 0, Math.PI * 2); ctx.stroke(); }
  }
  requestAnimationFrame(frame);
  return segs[0];
})();

/* ------------------------------------------------ name dust (home hero) ------------------------------------------------ */
const dust = (function () {
  const cv = $('#dust'), ctx = cv.getContext('2d');
  let W = 0, H = 0, parts = [], running = false, inView = true, fontReady = false;
  function build() {
    W = cv.clientWidth; H = cv.clientHeight; if (!W || !H || !fontReady) return;
    cv.width = W * DPR; cv.height = H * DPR;
    const off = document.createElement('canvas'); off.width = W; off.height = H; const o = off.getContext('2d');
    const narrow = W < 700, fs = narrow ? W * .26 : Math.min(W * .17, H * .36);
    o.fillStyle = '#000'; o.font = '800 ' + fs + 'px "Bricolage Grotesque"';
    const lines = narrow ? ['Ajay', 'Singh'] : ['Ajay Singh'], lh = fs * .86, top = narrow ? H * .2 : H * .5 - fs * .62;
    lines.forEach((l, i) => { const mw = o.measureText(l).width; o.fillText(l, narrow ? W * .045 : (W - mw) / 2, top + fs * .8 + i * lh); });
    const data = o.getImageData(0, 0, W, H).data, step = narrow ? 4 : Math.max(5, Math.round(W / 300)), old = parts; parts = [];
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) {
      const p = old[parts.length];
      parts.push({ hx: x, hy: y, x: p ? p.x : Math.random() * W, y: p ? p.y : H + Math.random() * H * .5, vx: 0, vy: 0, o: Math.random() < .07, r: step * .42 });
    }
    if (RM) { parts.forEach(p => { p.x = p.hx; p.y = p.hy; }); paint(); }
  }
  function paint() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#121110'; for (const p of parts) if (!p.o) ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    ctx.fillStyle = '#ff5418'; for (const p of parts) if (p.o) ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
  }
  function frame() {
    if (!inView || !W) { running = false; return; }
    const rect = cv.getBoundingClientRect(), hd = bug || ptr, mx = hd.x - rect.left, my = hd.y - rect.top, R = 110;
    for (const p of parts) {
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 5.5; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx += (p.hx - p.x) * .045; p.vy += (p.hy - p.y) * .045; p.vx *= .82; p.vy *= .82; p.x += p.vx; p.y += p.vy;
    }
    paint(); requestAnimationFrame(frame);
  }
  function start() { if (RM || running || !W) return; running = true; requestAnimationFrame(frame); }
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) start(); }).observe(cv);
  (document.fonts ? document.fonts.load('800 100px "Bricolage Grotesque"') : Promise.resolve()).then(() => { fontReady = true; build(); start(); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });
  return { mount() { build(); start(); } };
})();

/* ------------------------------------------------ peek reel (lists) ------------------------------------------------ */
const peek = $('#peek'), reel = $('#reel'), peekTag = $('#peektag');
let reelList = null, kx = 0, ky = 0, qx = 0, qy = 0, rot = 0;
function peekReset() { reelList = null; peek.classList.remove('on'); }
if (FINE) {
  addEventListener('pointermove', e => { kx = e.clientX; ky = e.clientY; });
  (function follow() {
    const w = peek.offsetWidth, h = peek.offsetHeight, vx = kx - qx;
    qx += (kx - qx) * .12; qy += (ky - qy) * .12; rot += (Math.max(-10, Math.min(10, vx * .06)) - rot) * .1;
    peek.style.transform = `translate(${qx + 36}px,${qy - h / 2}px) rotate(${rot}deg)`;
    requestAnimationFrame(follow);
  })();
  document.addEventListener('pointerover', e => {
    const row = e.target.closest('.peeklist a');
    if (!row) { if (!e.target.closest('.peeklist')) peek.classList.remove('on'); return; }
    const ul = row.closest('.peeklist'), rows = $$('a', ul), i = rows.indexOf(row);
    if (reelList !== ul || reel.children.length !== rows.length) {
      reelList = ul; reel.style.transition = 'none';
      reel.innerHTML = rows.map(r => `<img src="${r.dataset.img}" alt="">`).join('');
      reel.style.transform = `translateY(${-i * 100}%)`; reel.offsetHeight; reel.style.transition = '';
    }
    reel.style.transform = `translateY(${-i * 100}%)`; peekTag.textContent = row.dataset.tag || '';
    if (!peek.classList.contains('on')) { qx = kx; qy = ky; }
    peek.classList.add('on');
  });
}

/* ------------------------------------------------ dominoes, paced for reading ------------------------------------------------ */
const domino = (function () {
  const chapters = [
    ['2019', 'Kendriya Vidyalaya', 'Senior Secondary, 2019 \u2013 2021: PCM with Computer Science.'],
    ['2021', 'NIET, Noida', 'B.Tech in Computer Science, specialisation in Artificial Intelligence, 2021 \u2013 2025.'],
    ['2025', 'Adbook Communication', 'Software Developer, May 2025 \u2013 Jan 2026: the OOTER MVP backend in Spring Boot and PostgreSQL, with RBAC.'],
    ['2026', 'Inspiring Seniors Foundation', 'Software Engineer, Jan 2026 \u2013 now: the ISF app and website, Zoho, Razorpay and WATI, and the AWS migration.'],
    ['Next', 'Your team?', 'This one is still standing. Tap the orange domino.']
  ];
  const HOLD = 4.2; // seconds each chapter stays on screen
  const stage = $('#stage'), push = $('#push'), next = $('#next'), pause = $('#pause'), reset = $('#reset'), talk = $('#talk');
  const cy = $('#cy'), cw = $('#cw'), cd = $('#cd'), cc = $('#cc'), cm = $('#cm'), timer = $('#timer');
  const last = chapters.length - 1;
  const tiles = chapters.map((c, i) => {
    const el = document.createElement('button'); el.type = 'button'; el.className = 'tile' + (i === last ? ' last' : '');
    el.innerHTML = '<i></i><span class="ln"></span><i></i>'; el.setAttribute('aria-label', c[0] + ', ' + c[1]); stage.appendChild(el); return el;
  });
  const labels = chapters.map(c => { const s = document.createElement('span'); s.className = 'ylab'; s.textContent = c[0]; stage.appendChild(s); return s; });
  let H, Wd, G, lean, idx = -1, state = 'idle', hold = null, rot = tiles.map(() => 0);
  function setRot(i, deg, dur, ease) { rot[i] = deg; if (ANIM && dur) return gsap.to(tiles[i], { rotate: deg, duration: dur, ease }); tiles[i].style.transform = `rotate(${deg}deg)`; }
  function layout() {
    const sw = stage.clientWidth; if (!sw) return;
    H = Math.min(280, sw / 5.4); Wd = H * .16; G = H * .5; lean = Math.asin(G / H) * 180 / Math.PI;
    stage.style.setProperty('--sh', (H + 60) + 'px');
    const total = tiles.length * Wd + (tiles.length - 1) * G + H * .9, x0 = Math.max(0, (sw - total) / 2);
    tiles.forEach((t, i) => { const x = x0 + i * (Wd + G); Object.assign(t.style, { width: Wd + 'px', height: H + 'px', left: x + 'px', borderRadius: Math.max(4, Wd * .22) + 'px', padding: (Wd * .4) + 'px 0' }); labels[i].style.left = (x + Wd / 2) + 'px'; });
  }
  function show(i) {
    const c = chapters[i]; cy.textContent = c[0]; cw.textContent = c[1]; cd.textContent = c[2]; cc.textContent = (i + 1) + ' / ' + chapters.length;
    labels.forEach((l, j) => l.classList.toggle('on', j === i));
    if (ANIM) gsap.fromTo([cy, cw, cd], { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06, ease: 'expo.out' });
  }
  function fall(i) {
    tiles[i].classList.add('seen');
    if (!ANIM) { setRot(i, lean); if (i > 0) setRot(i - 1, lean + 9); return; }
    const tl = gsap.timeline();
    tl.to(tiles[i], { rotate: lean + 3, duration: .85, ease: 'power2.in' })
      .to(tiles[i], { rotate: lean, duration: .5, ease: 'elastic.out(1,.5)' });
    if (i > 0) tl.to(tiles[i - 1], { rotate: lean + 9, duration: .85, ease: 'power2.in' }, 0);
    if (i < last) tl.to(tiles[i + 1], { x: 2, duration: .07, yoyo: true, repeat: 1, ease: 'power1.inOut' }, .85);
  }
  function wait() {
    if (hold) hold.kill();
    if (!ANIM) { timer.style.transform = 'scaleX(0)'; return; }
    hold = gsap.fromTo(timer, { scaleX: 0 }, { scaleX: 1, duration: HOLD, ease: 'none', onComplete: step });
  }
  function step() {
    if (state === 'leaning' || state === 'down') return;
    if (idx >= last - 1) { // all six career dominoes are down: the last one waits for a tap
      if (hold) hold.kill(); timer.style.transform = 'scaleX(0)';
      state = 'leaning'; show(last); tiles[last].classList.add('ready', 'seen'); next.hidden = true; pause.hidden = true; reset.hidden = false;
      cm.textContent = ''; return;
    }
    idx++; state = 'playing'; pause.textContent = 'Pause'; fall(idx); show(idx); cm.textContent = ''; wait();
  }
  function go() {
    if (state !== 'idle') return; push.hidden = true; next.hidden = false; pause.hidden = !ANIM; step();
  }
  function togglePause() {
    if (!hold) return;
    if (state === 'paused') { state = 'playing'; hold.resume(); pause.textContent = 'Pause'; cm.textContent = ''; }
    else { state = 'paused'; hold.pause(); pause.textContent = 'Resume'; cm.textContent = 'Paused. Take your time.'; }
  }
  function revisit(i) {
    if (i === last) { if (state === 'leaning') finale(); return; }
    if (i > idx) return;
    show(i); if (hold && state === 'playing') { hold.pause(); state = 'paused'; pause.textContent = 'Resume'; }
    if (state !== 'leaning' && state !== 'down') cm.textContent = 'Press Next to carry on.';
  }
  function finale() {
    state = 'down'; tiles[last].classList.remove('ready');
    const end = () => { talk.hidden = false; cy.textContent = 'You'; cw.textContent = 'Your team.'; cd.textContent = 'Let\u2019s make this the next chapter.'; cc.textContent = chapters.length + ' / ' + chapters.length; if (ANIM) gsap.fromTo([cy, cw, cd], { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06, ease: 'expo.out' }); };
    if (!ANIM) { tiles.forEach((t, i) => setRot(i, i === last ? 90 : 76)); end(); return; }
    const tl = gsap.timeline({ onComplete: end });
    tl.to(tiles[last], { rotate: 90, duration: .7, ease: 'bounce.out' }, 0);
    for (let i = last - 1; i >= 0; i--) tl.to(tiles[i], { rotate: 76, duration: .45, ease: 'power2.in' }, .15 + (last - 1 - i) * .09);
    tl.to(stage, { y: 4, duration: .06, yoyo: true, repeat: 3 }, .6);
  }
  function standUp() {
    if (hold) hold.kill(); hold = null; timer.style.transform = 'scaleX(0)';
    state = 'idle'; idx = -1; talk.hidden = true; reset.hidden = true; next.hidden = true; pause.hidden = true; push.hidden = false; cm.textContent = '';
    tiles.forEach(t => t.classList.remove('seen', 'ready')); labels.forEach(l => l.classList.remove('on'));
    cy.textContent = '2019'; cw.textContent = 'Five chapters'; cd.textContent = 'From Kendriya Vidyalaya in 2019 to Inspiring Seniors Foundation in 2026. The last domino is still standing.'; cc.textContent = '0 / ' + chapters.length;
    if (!ANIM) { tiles.forEach((t, i) => setRot(i, 0)); return; }
    gsap.to([...tiles].reverse(), { rotate: 0, x: 0, duration: .7, ease: 'back.out(2)', stagger: .08 });
  }
  push.addEventListener('click', go);
  next.addEventListener('click', () => { if (state === 'paused' || state === 'playing') step(); });
  pause.addEventListener('click', togglePause);
  reset.addEventListener('click', standUp);
  tiles.forEach((t, i) => t.addEventListener('click', () => { if (i === 0 && state === 'idle') go(); else revisit(i); }));
  layout(); addEventListener('resize', layout);
  return { layout };
})();

/* ------------------------------------------------ contact bits ------------------------------------------------ */
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('asm16092003@gmail.com'); b.textContent = 'Copied'; }
  catch (err) { b.textContent = 'Select it beside me'; }
  setTimeout(() => b.textContent = 'Copy email', 2200);
});
$('#subform').addEventListener('submit', e => {
  e.preventDefault(); const v = $('#em').value.trim();
  $('#subok').textContent = 'Thanks. Sign-ups open when the blog goes live; ' + v + ' is not saved yet.';
});

/* ------------------------------------------------ router, curtain and motion ------------------------------------------------ */
const VIEWS = ['home', 'work', 'about', 'writing', 'post-fluxguardian'];
let current = null, lenis = null, ctx = null, cleanups = [];
if (ANIM) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('#curtain', { y: 0, yPercent: 100 });
  document.documentElement.classList.add('anim');
  lenis = new Lenis({ lerp: .09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
function scrollTop() { if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); }

function mount(name) {
  const view = $(`[data-view="${name}"]`);
  if (name === 'home') { dust.mount(); domino.layout(); }
  if (!ANIM) return;
  ctx = gsap.context(() => {
    const scope = [view, $('#contact')];
    scope.forEach(root => $$('.rv', root).forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } })));
    // reading: each word lights up as you scroll through the paragraph
    $$('.read', view).forEach(p => gsap.fromTo($$('.w', p), { opacity: .14 }, { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 48%', scrub: .6 } }));
    $$('.posts li', view).forEach((li, i) => gsap.from(li, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', delay: (i % 6) * .05, scrollTrigger: { trigger: li, start: 'top 94%' } }));
    const giant = $('.giant'); giant.classList.toggle('in', false);
    ScrollTrigger.create({ trigger: giant, start: 'top 98%', onEnter: () => giant.classList.add('in'), onLeaveBack: () => giant.classList.toggle('in', false) });
    $$('.phead h1, .about-top h1, .post-head h1', view).forEach(h => gsap.from($$('.w', h), { yPercent: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .06, delay: .35 }));

    if (name === 'home') {
      $$('.facts b', view).forEach(b => {
        const to = +b.dataset.to, pre = b.dataset.pre || '', suf = b.dataset.suf || '', o = { v: 0 };
        ScrollTrigger.create({ trigger: b, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.8, ease: 'expo.out', onUpdate: () => { b.textContent = pre + Math.round(o.v) + suf; } }) });
      });
      gsap.matchMedia().add('(min-width: 901px)', () => {
        const cards = $$('.card', view);
        cards.forEach((c, i) => {
          if (i === cards.length - 1) return;
          gsap.to($('.in', c), { scale: .9, opacity: 0, ease: 'power1.in', scrollTrigger: { trigger: cards[i + 1], start: 'top 92%', end: 'top 45%', scrub: true } });
        });
      });
      // marquee that leans with your scroll speed
      const line = $('#skewline'); if (!line.dataset.doubled) { line.innerHTML += line.innerHTML; line.dataset.doubled = 1; }
      let x = 0, skew = 0;
      const tick = () => {
        const v = lenis.velocity || 0; x -= 1.2 + Math.abs(v) * .35; const half = line.scrollWidth / 2; if (-x > half) x += half;
        skew += (Math.max(-14, Math.min(14, -v * .5)) - skew) * .12; line.style.transform = `translateX(${x}px) skewX(${skew}deg)`;
      };
      gsap.ticker.add(tick); cleanups.push(() => gsap.ticker.remove(tick));
    }
    if (name === 'about') gsap.fromTo('.city img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.city', start: 'top bottom', end: 'bottom top', scrub: true } });
    if (name === 'post-fluxguardian') gsap.fromTo('#progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: view, start: 'top top', end: 'bottom bottom', scrub: true } });
  });
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
function unmount() { cleanups.forEach(f => f()); cleanups = []; if (ctx) ctx.revert(); ctx = null; if (window.gsap) gsap.set('#progress', { scaleX: 0 }); peekReset(); }

function swap(name) {
  unmount();
  $$('.view').forEach(v => v.classList.toggle('on', v.dataset.view === name));
  $$('.bar nav a').forEach(a => a.classList.toggle('on', a.dataset.go === name || (name === 'post-fluxguardian' && a.dataset.go === 'writing')));
  current = name; scrollTop();
  const want = name === 'home' ? '' : '#' + name;
  if (location.hash !== want) { if (want) location.hash = name; else history.replaceState(null, '', location.pathname + location.search); }
  document.title = (name === 'home' ? 'Ajay Singh' : $(`[data-view="${name}"]`).dataset.title + ' — Ajay Singh');
  mount(name);
}
let busy = false;
function go(name) {
  if (!VIEWS.includes(name)) name = 'home';
  if (name === current) { if (lenis) lenis.scrollTo(0, { duration: 1.2 }); else scrollTop(); return; }
  if (!ANIM) { swap(name); return; }
  if (busy) return; busy = true;
  const word = $(`[data-view="${name}"]`).dataset.title;
  $('#curtainword').innerHTML = esc(name === 'home' ? 'Ajay Singh' : word) + '<span>.</span>';
  gsap.timeline({ onComplete: () => { busy = false; } })
    .set('#curtain', { yPercent: 100 })
    .to('#curtain', { yPercent: 0, duration: .65, ease: 'expo.inOut' })
    .from('#curtainword', { yPercent: 40, opacity: 0, duration: .5, ease: 'expo.out' }, .35)
    .add(() => swap(name))
    .to('#curtain', { yPercent: -100, duration: .75, ease: 'expo.inOut' }, '+=.15');
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-go]');
  if (a) { e.preventDefault(); go(a.dataset.go); return; }
  const s = e.target.closest('[data-scroll]');
  if (s) { e.preventDefault(); const el = document.getElementById(s.dataset.scroll); if (lenis) lenis.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView(); }
});
addEventListener('hashchange', () => { const n = location.hash.slice(1) || 'home'; if (n !== current) go(n); });

swap(VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home');
if (ANIM && current === 'home') {
  gsap.from('.hero-low > *', { y: 40, opacity: 0, duration: 1.2, stagger: .1, ease: 'expo.out', delay: .5 });
  gsap.from('.bar', { y: -40, opacity: 0, duration: 1, ease: 'expo.out', delay: .3 });
}
addEventListener('load', () => { if (ANIM) ScrollTrigger.refresh(); domino.layout(); });
}
