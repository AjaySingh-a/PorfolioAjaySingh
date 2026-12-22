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
    if (++fc % 8 === 0) { const el = document.elementFromPoint(h.x, h.y); dark = !!(el && el.closest('.dark,.c1,.c2,.c4,.c5,.c6,.curtain,.win,.phone,.mini,.board')); INK = dark ? '#efebe3' : '#121110'; }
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

/* ------------------------------------------------ game: squash the bugs ------------------------------------------------ */
const game = (function () {
  const board = $('#board'); if (!board) return { layout() {} };
  const cv = $('#gcv'), g = cv.getContext('2d'), over = $('#gover');
  const CODE = [
    ['c', '// fluxguardian/src/review.ts'],
    ['', '<k>export async function</k> reviewMigration(pr) {'],
    ['', '  <k>const</k> diff = <k>await</k> github.getDiff(pr.number);'],
    ['', '  <k>const</k> changes = parseSchema(diff);'],
    ['', '  <k>for</k> (<k>const</k> change <k>of</k> changes) {'],
    ['', '    <k>const</k> risk = <k>await</k> scoreRisk(change);'],
    ['', '    <k>if</k> (risk.level === <s>\'high\'</s>) {'],
    ['', '      <k>await</k> slack.alert(pr.author, risk.reason);'],
    ['', '      <k>return</k> plan.threeStep(change);'],
    ['', '    }'],
    ['', '  }'],
    ['', '  <k>await</k> checks.pass(pr, <s>`safe to merge`</s>);'],
    ['', '  <k>return</k> { ok: <k>true</k> };'],
    ['', '}']
  ];
  $('#gcode').innerHTML = CODE.map((l, i) => `<div class="ln${l[0] ? ' c' : ''}"><i>${i + 1}</i><span>${l[1].replace(/<k>/g, '<b class="k">').replace(/<\/k>/g, '</b>').replace(/<s>/g, '<b class="s">').replace(/<\/s>/g, '</b>')}</span></div>`).join('');
  const lines = $$('#gcode .ln');
  const hud = { s: $('#gs'), c: $('#gc'), l: $$('#gl i'), b: $('#gb') };
  let W = 0, H = 0, lanes = [], PROD = 46;
  let best = +(store.get('as-bugs-best') || 0); hud.b.textContent = best;

  const S = { mode: 'demo', score: 0, lives: 3, combo: 1, lastEat: -9, t: 0, spawnIn: 1, leafIn: 8, slowUntil: -9, bugs: [], fx: [], leaf: null };
  const cat = { segs: [], len: 10, tx: 0, ty: 0 };
  const keys = {};
  let visible = false, raf = 0, last = 0;

  function layout() {
    const r = board.getBoundingClientRect(); if (!r.width) return;
    W = r.width; H = r.height; PROD = innerWidth <= 900 ? 30 : 46;
    cv.width = W * DPR; cv.height = H * DPR;
    lanes = lines.slice(1).map(el => { const q = el.getBoundingClientRect(); return q.top - r.top + q.height / 2; });
    if (!cat.segs.length) { cat.tx = W * .5; cat.ty = H * .5; for (let i = 0; i < 40; i++) cat.segs.push({ x: W * .5 - i * 9, y: H * .5 }); }
  }
  new ResizeObserver(layout).observe(board);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); else if (S.mode === 'play') pause(); }, { threshold: .15 }).observe(board);
  document.addEventListener('visibilitychange', () => { if (document.hidden && S.mode === 'play') pause(); });

  // steering: mouse goes where you point; a finger steers from just above it so you can see the head
  function aim(e) {
    const r = board.getBoundingClientRect();
    cat.tx = e.clientX - r.left; cat.ty = e.clientY - r.top - (e.pointerType === 'touch' ? 56 : 0);
  }
  board.addEventListener('pointermove', e => { if (S.mode === 'play') aim(e); });
  board.addEventListener('pointerdown', e => { if (S.mode === 'play') { aim(e); board.setPointerCapture?.(e.pointerId); } });
  board.addEventListener('pointerenter', () => { if (S.mode === 'play') document.documentElement.classList.add('gaming'); });
  board.addEventListener('pointerleave', () => { if (FINE) document.documentElement.classList.remove('gaming'); });
  board.addEventListener('keydown', e => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) && S.mode === 'play') { keys[e.key] = 1; e.preventDefault(); }
    if ((e.key === 'Enter' || e.key === ' ') && S.mode !== 'play') { e.preventDefault(); start(); }
  });
  board.addEventListener('keyup', e => { delete keys[e.key]; });

  function setLives() { hud.l.forEach((el, i) => el.classList.toggle('gone', i >= S.lives)); }
  function bump(el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); setTimeout(() => el.classList.remove('bump'), 350); }
  function laneFlash(li, cls) { const el = lines[li + 1]; if (!el) return; el.classList.remove('fail', 'pass'); el.classList.add(cls); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove(cls), cls === 'pass' ? 700 : 1100); }

  function start() {
    Object.assign(S, { mode: 'play', score: 0, lives: 3, combo: 1, lastEat: -9, t: 0, spawnIn: .6, leafIn: 9, slowUntil: -9, bugs: [], fx: [], leaf: null });
    cat.len = 10; hud.s.textContent = '0'; hud.c.textContent = '×1'; setLives();
    over.classList.add('off'); board.classList.add('playing'); board.focus({ preventScroll: true });
    const hr = $('.hud').getBoundingClientRect(); if (hr.top < 70 || board.getBoundingClientRect().bottom > innerHeight) { const y = scrollY + hr.top - 80; if (lenis) lenis.scrollTo(y, { duration: .8, force: true }); else scrollTo(0, y); }
    if (!FINE) document.documentElement.classList.add('gaming');
    const r = board.getBoundingClientRect(); if (ptr.x > r.left && ptr.x < r.right && ptr.y > r.top && ptr.y < r.bottom) { cat.tx = ptr.x - r.left; cat.ty = ptr.y - r.top; document.documentElement.classList.add('gaming'); }
    kick();
  }
  function pause() {
    S.mode = 'paused'; board.classList.remove('playing'); document.documentElement.classList.remove('gaming');
    show('Paused.', `${S.score} tests green so far, ${S.lives} ${S.lives === 1 ? 'deploy' : 'deploys'} left.`, 'Keep hunting', false);
  }
  function resume() { S.mode = 'play'; over.classList.add('off'); board.classList.add('playing'); if (!FINE) document.documentElement.classList.add('gaming'); kick(); }
  function end() {
    S.mode = 'over'; board.classList.remove('playing'); document.documentElement.classList.remove('gaming');
    const s = S.score, record = s > best;
    if (record) { best = s; store.set('as-bugs-best', s); hud.b.textContent = s; bump(hud.b); }
    const [title, line] =
      s >= 181 ? ['181 green.', 'That is the whole FluxGuardian suite. You review like you are on the team already. Say hello?'] :
      s >= 90 ? ['Senior energy.', `${s} tests green. You stopped most of it before production. ${181 - s} more and you match FluxGuardian.`] :
      s >= 30 ? ['Shipped on a Friday.', `${s} tests green, and a few bugs got through. Bold. Try for ${s >= 60 ? 90 : 60}.`] :
                ['Rolled back.', `${s} tests green. Production is on fire, but you found the logs. The combo is the trick: eat bugs back to back.`];
    show(title, (record && s > 0 ? 'New best! ' : '') + line, 'Play again', true);
  }
  function show(title, msg, cta, done) {
    $('#gt').textContent = title; $('#gm').textContent = msg; $('#gstart').textContent = cta;
    $('#gshare').hidden = !done || S.score === 0; $('#ghire').hidden = !done; $('#gshare').textContent = 'Share my score';
    over.classList.remove('off');
  }
  $('#gstart').addEventListener('click', () => (S.mode === 'paused' ? resume() : start()));
  $('#gshare').addEventListener('click', async () => {
    const text = `I turned ${S.score} tests green squashing bugs on Ajay Singh's portfolio. Beat me:`, url = 'https://porfolio-ajay-singh.vercel.app/#play';
    try {
      if (navigator.share && !FINE) { await navigator.share({ text, url }); return; }
      await navigator.clipboard.writeText(text + ' ' + url); $('#gshare').textContent = 'Copied. Paste it anywhere';
    } catch (e) { $('#gshare').textContent = 'Could not copy'; }
  });

  function spawn() {
    const d = Math.min(1, S.t / 100), li = Math.floor(Math.random() * lanes.length);
    const fast = S.mode === 'play' && Math.random() < .12 + d * .22;
    const cross = (fast ? .55 : 1) * (9.5 - d * 5.2) * (W / 1100) ** .35;
    S.bugs.push({ li, x: -18, y: lanes[li], v: (W - PROD) / cross, ph: Math.random() * 6, fast, r: fast ? 10 : 12.5, dead: 0 });
    if (S.mode === 'play') laneFlash(li, 'fail');
  }
  function eat(b) {
    b.dead = 1;
    const quick = S.t - S.lastEat < 1.4; S.combo = quick ? Math.min(S.combo + 1, 5) : 1; S.lastEat = S.t;
    const pts = (b.fast ? 2 : 1) * S.combo;
    S.score += pts; cat.len = Math.min(cat.len + 1, 40);
    hud.s.textContent = S.score; bump(hud.s); hud.c.textContent = '×' + S.combo; if (quick) bump(hud.c);
    laneFlash(b.li, 'pass');
    burst(b.x, b.y, '#c9d6b4', 10); S.fx.push({ k: 'txt', x: b.x, y: b.y - 14, s: '+' + pts + (S.combo > 1 ? '  ×' + S.combo : ''), a: 1 });
  }

  function burst(x, y, col, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, sp = 60 + Math.random() * 160; S.fx.push({ k: 'dot', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, a: 1, col }); } }

  function step(dt) {
    S.t += dt;
    const playing = S.mode === 'play', demo = S.mode !== 'play';
    // where the head wants to go: the player, or in demo mode the nearest bug
    if (demo) {
      let near = null, nd = 1e9; S.bugs.forEach(b => { const d = Math.hypot(b.x - cat.segs[0].x, b.y - cat.segs[0].y); if (!b.dead && d < nd) { nd = d; near = b; } });
      if (near) { cat.tx = near.x + 30; cat.ty = near.y; }
    } else {
      const kx = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0), ky = (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0);
      if (kx || ky) { cat.tx = cat.segs[0].x + kx * 60; cat.ty = cat.segs[0].y + ky * 60; }
    }
    cat.tx = Math.max(12, Math.min(W - 12, cat.tx)); cat.ty = Math.max(12, Math.min(H - 12, cat.ty));
    const h = cat.segs[0], k = demo ? .06 : (FINE ? .32 : .25);
    let mx = (cat.tx - h.x) * k, my = (cat.ty - h.y) * k; const m = Math.hypot(mx, my), cap = demo ? 4 : 26;
    if (m > cap) { mx = mx / m * cap; my = my / m * cap; }
    h.x += mx; h.y += my;
    for (let i = 1; i < cat.segs.length; i++) { const a = cat.segs[i - 1], b = cat.segs[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; b.x = a.x + dx / d * 9; b.y = a.y + dy / d * 9; }

    // spawning gets quicker as the round goes on
    S.spawnIn -= dt;
    if (S.spawnIn <= 0) { spawn(); const d = Math.min(1, S.t / 100); S.spawnIn = playing ? (1.25 - d * .8) * (.7 + Math.random() * .6) : 1.6; }
    if (playing) {
      S.leafIn -= dt;
      if (S.leafIn <= 0 && !S.leaf) { S.leaf = { x: 60 + Math.random() * (W - PROD - 120), y: lanes[Math.floor(Math.random() * lanes.length)], life: 5 }; S.leafIn = 11 + Math.random() * 6; }
      if (S.leaf) {
        S.leaf.life -= dt;
        if (Math.hypot(S.leaf.x - h.x, S.leaf.y - h.y) < 30) { S.slowUntil = S.t + 4; S.score += 5; hud.s.textContent = S.score; bump(hud.s); burst(S.leaf.x, S.leaf.y, '#c9d6b4', 16); S.fx.push({ k: 'txt', x: S.leaf.x, y: S.leaf.y - 16, s: '+5  code review: bugs slowed', a: 1 }); S.leaf = null; }
        else if (S.leaf.life <= 0) S.leaf = null;
      }
    }
    const slow = S.t < S.slowUntil ? .45 : 1;
    S.bugs.forEach(b => {
      if (b.dead) return;
      b.x += b.v * dt * slow; b.ph += dt * (b.fast ? 18 : 12); b.y = lanes[b.li] + Math.sin(b.ph * .35) * 4;
      if (Math.hypot(b.x - h.x, b.y - h.y) < b.r + (playing ? 17 : 12)) { if (playing) eat(b); else { b.dead = 1; burst(b.x, b.y, '#c9d6b4', 6); } return; }
      if (b.x > W - PROD + 6) {
        b.dead = 1;
        if (playing) {
          S.lives--; setLives(); S.combo = 1; hud.c.textContent = '×1';
          board.classList.remove('hit'); void board.offsetWidth; board.classList.add('hit');
          burst(W - PROD, b.y, '#ff5418', 14); S.fx.push({ k: 'txt', x: W - PROD - 150, y: b.y - 16, s: 'bug in production', a: 1 });
          if (S.lives <= 0) end();
        }
      }
    });
    S.bugs = S.bugs.filter(b => !b.dead);
    S.fx.forEach(f => { f.a -= dt * (f.k === 'txt' ? .9 : 2.2); if (f.k === 'dot') { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .92; f.vy *= .92; } else f.y -= 26 * dt; });
    S.fx = S.fx.filter(f => f.a > 0);
  }

  function drawBug(b) {
    const leg = Math.sin(b.ph) * 2.6, c = b.fast ? '#7b8cff' : '#ff5418', dk = b.fast ? '#3a4bd0' : '#b83a0c', r = b.r;
    g.save(); g.translate(b.x, b.y);
    g.strokeStyle = '#efebe3'; g.lineWidth = 1.5; g.lineCap = 'round';
    for (const s of [-1, 1]) for (let j = 0; j < 3; j++) {
      const ox = -r * .55 + j * r * .55, sw = (j % 2 ? leg : -leg);
      g.beginPath(); g.moveTo(ox, s * r * .45); g.lineTo(ox - 3 + sw, s * (r * .95)); g.lineTo(ox - 7 + sw, s * (r * 1.25)); g.stroke();
    }
    g.beginPath(); g.moveTo(r * 1.25, -2); g.quadraticCurveTo(r * 1.7, -4, r * 2, -8 - leg * .5); g.moveTo(r * 1.25, 2); g.quadraticCurveTo(r * 1.7, 4, r * 2, 8 + leg * .5); g.stroke();
    g.fillStyle = dk; g.beginPath(); g.arc(r * .95, 0, r * .48, 0, 6.29); g.fill();
    g.fillStyle = c; g.beginPath(); g.ellipse(-r * .1, 0, r, r * .78, 0, 0, 6.29); g.fill();
    g.strokeStyle = dk; g.lineWidth = 1.6; g.beginPath(); g.moveTo(r * .85, 0); g.lineTo(-r * 1.05, 0); g.stroke();
    g.fillStyle = dk; for (const [sx, sy] of [[-.35, -.38], [.2, -.32], [-.35, .38], [.2, .32]]) { g.beginPath(); g.arc(sx * r, sy * r, r * .14, 0, 6.29); g.fill(); }
    g.fillStyle = '#ffffff55'; g.beginPath(); g.ellipse(-r * .3, -r * .35, r * .35, r * .16, -.3, 0, 6.29); g.fill();
    g.restore();
  }
  function drawLeaf(l) {
    const p = 1 + Math.sin(S.t * 6) * .08, a = Math.min(1, l.life * 2);
    g.save(); g.translate(l.x, l.y); g.rotate(-.5); g.scale(p, p); g.globalAlpha = a;
    g.fillStyle = '#c9d6b4'; g.beginPath(); g.moveTo(-16, 0); g.quadraticCurveTo(0, -14, 16, 0); g.quadraticCurveTo(0, 14, -16, 0); g.fill();
    g.strokeStyle = '#121110'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.stroke();
    g.restore();
  }
  function drawCat() {
    const segs = cat.segs, n = cat.len, slow = S.t < S.slowUntil;
    g.lineCap = 'round';
    for (let i = 2; i < n - 1; i++) {
      const a = segs[i - 1], b = segs[i + 1], s = segs[i]; let tx = a.x - b.x, ty = a.y - b.y; const d = Math.hypot(tx, ty) || 1; tx /= d; ty /= d;
      const r = Math.max(3, 7.4 - i * .12);
      for (const side of [-1, 1]) { const sw = Math.sin(S.t * 14 + i * 1.1 + (side > 0 ? 3.14 : 0)); g.strokeStyle = '#efebe3'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x - ty * side * (r + 8) + tx * sw * 4, s.y + tx * side * (r + 8) + ty * sw * 4); g.stroke(); }
    }
    for (let i = n - 1; i >= 0; i--) {
      const s = segs[i], r = i === 0 ? 10 : Math.max(3.2, 8 - i * .12);
      g.fillStyle = i === 0 ? '#efebe3' : (i % 2 ? (slow ? '#c9d6b4' : '#ff5418') : '#efebe3');
      g.beginPath(); g.arc(s.x, s.y, r, 0, 6.29); g.fill();
    }
    const h = segs[0], n1 = segs[1]; let fx = h.x - n1.x, fy = h.y - n1.y; const d = Math.hypot(fx, fy) || 1; fx /= d; fy /= d;
    for (const side of [-1, 1]) {
      const px = -fy * side, py = fx * side;
      g.strokeStyle = '#efebe3'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(h.x + fx * 7 + px * 3, h.y + fy * 7 + py * 3); g.quadraticCurveTo(h.x + fx * 16 + px * 8, h.y + fy * 16 + py * 8, h.x + fx * 22 + px * 14, h.y + fy * 22 + py * 14); g.stroke();
      g.fillStyle = '#ff5418'; g.beginPath(); g.arc(h.x + fx * 22 + px * 14, h.y + fy * 22 + py * 14, 2.4, 0, 6.29); g.fill();
      g.fillStyle = '#121110'; g.beginPath(); g.arc(h.x + fx * 4 + px * 4.2, h.y + fy * 4 + py * 4.2, 1.8, 0, 6.29); g.fill();
    }
  }
  function draw() {
    g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H);
    if (S.leaf) drawLeaf(S.leaf);
    S.bugs.forEach(drawBug);
    drawCat();
    S.fx.forEach(f => {
      g.globalAlpha = Math.max(0, f.a);
      if (f.k === 'dot') { g.fillStyle = f.col; g.beginPath(); g.arc(f.x, f.y, 2.6, 0, 6.29); g.fill(); }
      else { g.fillStyle = '#efebe3'; g.font = '700 17px "Bricolage Grotesque", system-ui, sans-serif'; g.fillText(f.s, f.x, f.y); }
    });
    g.globalAlpha = 1;
  }
  function loop(now) {
    raf = 0;
    if (!visible || document.hidden || current !== 'home') { last = 0; return; }
    const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60; last = now;
    if (S.mode !== 'paused' && !(RM && S.mode !== 'play')) step(dt);
    draw();
    raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && W) { last = 0; raf = requestAnimationFrame(loop); } }
  return { layout() { layout(); kick(); } };
})();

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
  if (name === 'home') { dust.mount(); domino.layout(); game.layout(); }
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
    if (name === 'home') ScrollTrigger.create({ trigger: '#play', start: 'top 40px', end: 'bottom 40px', toggleClass: { targets: '.bar', className: 'on-orange' } });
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
function toPlay(instant) { const el = $('#play'); if (!el) return; const y = scrollY + el.getBoundingClientRect().top; if (lenis) { lenis.resize(); lenis.scrollTo(y, instant ? { immediate: true, force: true } : { duration: 1.6, force: true }); } else scrollTo(0, y); }
document.addEventListener('click', e => {
  const p = e.target.closest('[data-play]');
  if (p) { e.preventDefault(); if (current === 'home') toPlay(); else { go('home'); setTimeout(toPlay, ANIM ? 1700 : 60); } return; }
  const a = e.target.closest('[data-go]');
  if (a) { e.preventDefault(); go(a.dataset.go); return; }
  const s = e.target.closest('[data-scroll]');
  if (s) { e.preventDefault(); const el = document.getElementById(s.dataset.scroll); if (lenis) lenis.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView(); }
});
addEventListener('hashchange', () => { const n = location.hash.slice(1) || 'home'; if (n === 'play') { if (current === 'home') toPlay(); else { go('home'); setTimeout(toPlay, ANIM ? 1700 : 60); } return; } if (n !== current) go(n); });

const wantPlay = location.hash === '#play';
swap(VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home');
if (ANIM && current === 'home') {
  gsap.from('.hero-low > *', { y: 40, opacity: 0, duration: 1.2, stagger: .1, ease: 'expo.out', delay: .5 });
  gsap.from('.bar', { y: -40, opacity: 0, duration: 1, ease: 'expo.out', delay: .3 });
}
if (wantPlay) { history.replaceState(null, '', location.pathname + '#play'); addEventListener('load', () => { setTimeout(() => toPlay(true), 200); setTimeout(() => toPlay(true), 900); }); }
addEventListener('load', () => { if (ANIM) ScrollTrigger.refresh(); domino.layout(); });
}
