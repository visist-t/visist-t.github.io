/* Version 2: a brain of neurons that fires, becomes a neural network, then resolves into the name. */
{
const ease = t => t < .5 ? 4*t*t*t : 1 - (-2*t + 2) ** 3 / 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function fit(cv){
  const d = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect();
  cv.width = Math.max(1, r.width * d | 0); cv.height = Math.max(1, r.height * d | 0);
  const c = cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); return {c, w:r.width, h:r.height};
}
/* side-view brain: cerebrum, temporal lobe, cerebellum, brainstem (unit coords, ~[-.55,.55]) */
function inBrain(x, y){
  const e = (cx, cy, rx, ry) => ((x-cx)/rx)**2 + ((y-cy)/ry)**2 <= 1;
  const bump = .025 * Math.sin(x * 26) * (y < 0 ? 1 : 0);
  const cereb = ((x+.02)/.52)**2 + ((y+.04-bump)/.33)**2 <= 1 && !(y > .14 && x > .08);
  const temporal = e(-.1, .14, .32, .13);
  const cbl = e(.3, .22, .17, .1);
  const stem = x > .1 && x < .2 && y > .15 && y < .46 + (x - .1) * .2 && Math.abs(x - .15 + (y - .15) * .12) < .05;
  return cereb || temporal || cbl || stem;
}
function brainPoints(n){
  const P = [];
  while (P.length < n) { const x = Math.random() * 1.1 - .55, y = Math.random() * .95 - .4; if (inBrain(x, y)) P.push([x, y]); }
  return P;
}
const LAYERS = [5, 8, 8, 8, 3];
const BOXES = [[-.42,-.3,.36,.26,'frontal lobe · 0.98'],[.02,-.36,.4,.3,'pattern · 0.97'],[.16,.1,.3,.2,'memory · 0.95']];
const LOG = ['load weights        brain.ckpt  ok','detect regions      cortex      ok','forward pass        5 layers    ok','inference           visist_tallam  ready'];

window.V2I = async function(cv, api){
  const {c, w, h} = fit(cv);
  try { await Promise.race([document.fonts.load('700 120px Outfit'), new Promise(r => setTimeout(r, 700))]); } catch(e){}
  const fs = Math.min(w * .14, 150), off = document.createElement('canvas'); off.width = w | 0; off.height = h | 0;
  const o = off.getContext('2d'); o.fillStyle = '#fff'; o.font = `700 ${fs}px Outfit, system-ui, sans-serif`; o.textAlign = 'center'; o.textBaseline = 'middle';
  o.fillText('Visist Tallam', w/2, h/2);
  const gap = Math.max(3, Math.round(fs / 30)), data = o.getImageData(0, 0, off.width, off.height).data, T = [];
  for (let y = 0; y < off.height; y += gap) for (let x = 0; x < off.width; x += gap) if (data[(y * off.width + x) * 4 + 3] > 128) T.push([x, y]);
  T.sort(() => Math.random() - .5);
  const S = Math.min(w, h * 1.25) * .78, cx = w/2, cy = h/2 - h*.02;
  const B = brainPoints(T.length);
  // network node positions
  const NET = []; const lx = i => w * (.18 + .64 * i / (LAYERS.length - 1));
  LAYERS.forEach((n, li) => { for (let k = 0; k < n; k++) NET.push([lx(li), h/2 + (k - (n-1)/2) * Math.min(h * .085, 62), li]); });
  const K = Math.min(320, T.length); // neurons that get synapses
  const P = T.map((t, i) => {
    const b = B[i], nn = NET[i % NET.length];
    const ang = Math.random() * 6.28, r = (i < NET.length ? 0 : 6 + Math.random() * 16);
    return {sx: Math.random() * w, sy: Math.random() * h, bx: cx + b[0] * S, by: cy + b[1] * S, nx: nn[0] + Math.cos(ang) * r, ny: nn[1] + Math.sin(ang) * r, node: i < NET.length, tx: t[0], ty: t[1], act: 0, d: Math.random() * .25};
  });
  // synapses: 3 nearest neighbours among first K
  const SY = [];
  for (let i = 0; i < K; i++) {
    const a = P[i], ds = [];
    for (let j = 0; j < K; j++) if (j !== i) ds.push([(a.bx - P[j].bx) ** 2 + (a.by - P[j].by) ** 2, j]);
    ds.sort((p, q) => p[0] - q[0]); ds.slice(0, 3).forEach(([, j]) => { if (i < j) SY.push([i, j]); });
  }
  const adj = Array.from({length: K}, () => []); SY.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
  let sparks = []; // {a,b,t}
  const fire = i => { P[i].act = 1; adj[i].forEach(j => sparks.push({a:i, b:j, t:0})); };
  // gyri curves
  const G = Array.from({length: 12}, (_, g) => ({y: -.3 + g * .045, ph: Math.random() * 6, f: 9 + Math.random() * 6}));
  const T1 = .9, T2 = 3.2, T3 = 4.4, T4 = 5.7, END = 7;
  const t0 = performance.now(); let logN = 0, lastFire = 0, last = t0;
  c.fillStyle = '#060d18'; c.fillRect(0, 0, w, h);
  const frame = now => {
    if (api.isDone()) return;
    const t = (now - t0) / 1000, dt = Math.min(.05, (now - last) / 1000); last = now;
    c.fillStyle = 'rgba(6,13,24,.42)'; c.fillRect(0, 0, w, h);
    const nl = t < T1 ? 1 : t < T2 ? 2 : t < T4 ? 3 : 4;
    if (nl > logN) { logN = nl; api.log(LOG.slice(0, logN)); }
    // phase weights
    const kB = ease(clamp(t / T1, 0, 1));                 // scatter -> brain
    const kN = ease(clamp((t - T2) / (T3 - T2), 0, 1));   // brain -> network
    const kT = t < T4 - 1.3 ? 0 : 1;                      // network -> name (per particle below)
    // gyri
    if (t > .4 && t < T2 + .4) {
      const a = Math.min(1, (t - .4) * 1.5) * (t > T2 ? 1 - (t - T2) / .4 : 1);
      c.strokeStyle = `rgba(79,179,232,${.24 * a})`; c.lineWidth = 1.2;
      for (const g of G) { c.beginPath(); let on = false;
        for (let x = -.55; x <= .55; x += .01) { const y = g.y + Math.sin(x * g.f + g.ph) * .025; if (inBrain(x, y)) { const X = cx + x * S, Y = cy + y * S; on ? c.lineTo(X, Y) : c.moveTo(X, Y); on = true; } else on = false; }
        c.stroke(); }
    }
    // firing
    if (t > T1 * .6 && t < T3 && now - lastFire > 140) { lastFire = now; fire(Math.random() * K | 0); }
    // positions
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      let x = p.sx + (p.bx - p.sx) * kB, y = p.sy + (p.by - p.sy) * kB;
      x += (p.nx - x) * kN; y += (p.ny - y) * kN;
      if (t > T4 - 1.3) { const k = ease(clamp((t - (T4 - 1.3) - p.d) / 1.1, 0, 1)); x += (p.tx - x) * k; y += (p.ty - y) * k; p.k = k; } else p.k = 0;
      p.x = x; p.y = y; p.act = Math.max(0, p.act - dt * 1.6);
    }
    // synapses (brain phase)
    const sa = t < T2 ? Math.min(1, t / T1) : Math.max(0, 1 - (t - T2) / .6);
    if (sa > 0) { c.lineWidth = .7; c.strokeStyle = `rgba(79,179,232,${.18 * sa})`; c.beginPath();
      for (const [a, b] of SY) { c.moveTo(P[a].x, P[a].y); c.lineTo(P[b].x, P[b].y); } c.stroke(); }
    // network edges
    const na = t > T2 + .4 && t < T4 ? Math.min(1, (t - T2 - .4) * 1.5) * (t > T4 - 1.3 ? Math.max(0, 1 - (t - T4 + 1.3) * 1.2) : 1) : 0;
    if (na > 0) {
      c.lineWidth = .8; c.strokeStyle = `rgba(159,180,201,${.16 * na})`; c.beginPath();
      let off0 = 0;
      for (let l = 0; l < LAYERS.length - 1; l++) { const off1 = off0 + LAYERS[l];
        for (let a = 0; a < LAYERS[l]; a++) for (let b = 0; b < LAYERS[l+1]; b++) { const A = P[off0 + a], Bn = P[off1 + b]; c.moveTo(A.x, A.y); c.lineTo(Bn.x, Bn.y); }
        off0 = off1; }
      c.stroke();
      // forward pass pulses
      const ph = ((t - T3 + .2) * .9) % 1; off0 = 0;
      for (let l = 0; l < LAYERS.length - 1; l++) { const off1 = off0 + LAYERS[l], lt = ph * (LAYERS.length - 1) - l;
        if (lt > 0 && lt < 1) for (let a = 0; a < LAYERS[l]; a++) for (let b = 0; b < LAYERS[l+1]; b += 2) { const A = P[off0 + a], Bn = P[off1 + b];
          c.fillStyle = `rgba(255,122,26,${.9 * na})`; c.fillRect(A.x + (Bn.x - A.x) * lt - 1.5, A.y + (Bn.y - A.y) * lt - 1.5, 3, 3); }
        off0 = off1; }
    }
    // sparks
    sparks = sparks.filter(s => (s.t += dt * 3) < 1);
    for (const s of sparks) { const A = P[s.a], Bn = P[s.b]; c.fillStyle = '#ffb37a'; c.beginPath(); c.arc(A.x + (Bn.x - A.x) * s.t, A.y + (Bn.y - A.y) * s.t, 1.8, 0, 6.29); c.fill();
      if (s.t + dt * 3 >= 1 && Math.random() < .35 && P[s.b].act < .2) fire(s.b); }
    // particles
    for (const p of P) {
      let col, r;
      if (p.k >= 1) { col = Math.random() < .002 ? '#ff7a1a' : '#eaf4fc'; r = gap * .72; c.fillStyle = col; c.fillRect(p.x, p.y, r, r); continue; }
      if (p.node && na > .1) { c.fillStyle = '#4fb3e8'; c.beginPath(); c.arc(p.x, p.y, 4.5, 0, 6.29); c.fill(); c.fillStyle = '#060d18'; c.beginPath(); c.arc(p.x, p.y, 2, 0, 6.29); c.fill(); continue; }
      const a = p.act; col = a > .05 ? `rgba(255,${150 + 80 * (1 - a) | 0},${90 + 140 * (1 - a) | 0},${.5 + .5 * a})` : (p.k > 0 ? `rgba(234,244,252,${.5 + .5 * p.k})` : 'rgba(127,202,242,.75)');
      c.fillStyle = col; r = 1.6 + a * 2.2;
      c.fillRect(p.x - r/2, p.y - r/2, r, r);
    }
    // computer-vision boxes and scan line
    if (t > 1.3 && t < T2) {
      const sy = cy - S * .42 + ((t - 1.3) / (T2 - 1.3)) * S * .9;
      const gr = c.createLinearGradient(0, sy - 30, 0, sy); gr.addColorStop(0, 'rgba(79,179,232,0)'); gr.addColorStop(1, 'rgba(79,179,232,.35)');
      c.fillStyle = gr; c.fillRect(cx - S * .6, sy - 30, S * 1.2, 30); c.fillStyle = 'rgba(127,202,242,.9)'; c.fillRect(cx - S * .6, sy, S * 1.2, 1);
      BOXES.forEach((b, i) => {
        const st = 1.5 + i * .45; if (t < st) return;
        const x = cx + b[0] * S, y = cy + b[1] * S, bw = b[2] * S, bh = b[3] * S, L = Math.min(18, bw * .2), k = Math.min(1, (t - st) * 4);
        c.strokeStyle = i === 1 ? '#ff7a1a' : '#3ddc84'; c.lineWidth = 2; c.globalAlpha = k;
        c.beginPath();
        [[x, y, 1, 1], [x + bw, y, -1, 1], [x, y + bh, 1, -1], [x + bw, y + bh, -1, -1]].forEach(([X, Y, sx, sy2]) => { c.moveTo(X + sx * L, Y); c.lineTo(X, Y); c.lineTo(X, Y + sy2 * L); });
        c.stroke();
        c.font = '500 12px ui-monospace, Menlo, monospace'; const tw = c.measureText(b[4]).width + 10;
        c.fillStyle = c.strokeStyle; c.fillRect(x, y - 18, tw, 17); c.fillStyle = '#060d18'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(b[4], x + 5, y - 9);
        c.globalAlpha = 1;
      });
    }
    // layer labels
    if (na > .3) { c.fillStyle = `rgba(234,244,252,${.7 * na})`; c.font = '500 13px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      ['Input','Hidden','Hidden','Hidden','Output'].forEach((s, i) => c.fillText(s, lx(i), h/2 - (Math.max(...LAYERS)/2) * Math.min(h * .085, 62) - 14)); }
    if (t > T4) api.sub(true);
    if (t > END) return api.end();
    api.raf(requestAnimationFrame(frame));
  };
  api.raf(requestAnimationFrame(frame));
};

/* hero: a live neural network that classifies documents */
window.V2H = function(cv, RM){
  const L = [['PDF','Web','Gov','Invoice'],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0],['Clean data','Entities','Insights']];
  let size = null, run = false, mx = 0, my = 0, pulses = [], last = 0, acc = 0;
  const H = {};
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
  cv.parentElement.addEventListener('pointerleave', () => { mx = my = 0; });
  const pos = (li, k) => { const {w, h} = size, n = L[li].length;
    return [w * (.14 + .72 * li / (L.length - 1)) + mx * (li - 2) * 8, h * .47 + (k - (n - 1) / 2) * Math.min(h * .13, 64) + my * (li - 2) * 6]; };
  const draw = now => {
    if (!run) return;
    if (!size) size = fit(cv);
    const {c, w, h} = size, dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    c.clearRect(0, 0, w, h);
    c.fillStyle = 'rgba(159,180,201,.1)'; for (let x = 12; x < w; x += 22) for (let y = 12; y < h; y += 22) c.fillRect(x, y, 1.3, 1.3);
    c.lineWidth = 1;
    for (let l = 0; l < L.length - 1; l++) for (let a = 0; a < L[l].length; a++) for (let b = 0; b < L[l+1].length; b++) {
      const [x1, y1] = pos(l, a), [x2, y2] = pos(l + 1, b);
      c.strokeStyle = `rgba(79,179,232,${(a + b) % 3 ? .08 : .2})`; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
    acc += dt;
    if (acc > .55 && !RM) { acc = 0; const s = Math.random() * 4 | 0; H['0:' + s] = 1; L[1].forEach((_, b) => pulses.push({l:0, a:s, b, t:0})); }
    if (RM && !pulses.length) L[1].forEach((_, b) => pulses.push({l:0, a:1, b, t:.5}));
    const nx = [];
    for (const p of pulses) {
      p.t += RM ? 0 : dt * 1.3;
      if (p.t >= 1) { H[(p.l + 1) + ':' + p.b] = 1;
        if (p.l < L.length - 2 && Math.random() < .5) L[p.l + 2].forEach((_, b) => { if (Math.random() < .45) nx.push({l:p.l + 1, a:p.b, b, t:0}); });
        continue; }
      const [x1, y1] = pos(p.l, p.a), [x2, y2] = pos(p.l + 1, p.b);
      c.fillStyle = p.l >= 2 ? '#ff7a1a' : '#7fcaf2'; c.beginPath(); c.arc(x1 + (x2 - x1) * p.t, y1 + (y2 - y1) * p.t, 2.4, 0, 6.29); c.fill();
      nx.push(p);
    }
    pulses = nx.slice(-400);
    const fz = Math.max(11, Math.min(14, w / 36));
    L.forEach((col, li) => col.forEach((lab, k) => {
      const [x, y] = pos(li, k), key = li + ':' + k, hv = H[key] = Math.max(0, (H[key] || 0) - dt * 1.6);
      const cl = li === 0 ? '#8aa3bd' : li === L.length - 1 ? '#3ddc84' : li === 3 ? '#ff7a1a' : '#4fb3e8', isL = typeof lab === 'string';
      if (hv > 0) { c.fillStyle = cl; c.globalAlpha = .3 * hv; c.beginPath(); c.arc(x, y, 9 + 8 * hv, 0, 6.29); c.fill(); c.globalAlpha = 1; }
      c.fillStyle = '#13283f'; c.strokeStyle = cl; c.lineWidth = 2; c.beginPath(); c.arc(x, y, isL ? 7 : 5.5, 0, 6.29); c.fill(); c.stroke();
      if (isL) { c.fillStyle = '#eaf4fc'; c.font = `500 ${fz}px Inter, system-ui, sans-serif`; c.textBaseline = 'middle'; c.textAlign = 'center';
        const tw = c.measureText(lab).width; c.fillText(lab, Math.min(w - tw/2 - 4, Math.max(tw/2 + 4, x)), y - 18); }
    }));
    if (!RM) requestAnimationFrame(draw);
  };
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !run) { run = true; last = 0; requestAnimationFrame(draw); } else if (!v) run = false; }).observe(cv);
  new ResizeObserver(() => { size = null; if (RM) { run = true; requestAnimationFrame(t => { draw(t); run = false; }); } }).observe(cv);
};
}
