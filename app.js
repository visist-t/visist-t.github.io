{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
root.classList.add('js');

/* ---------- static content (overridable from content.json) ---------- */
const C = window.CONTENT || {};
const CERTS = C.certs || [["CCAF","Anthropic Claude Certified Architect, Foundations"],["AI-102","Microsoft Azure AI Engineer Associate"],["DP-100","Microsoft Azure Data Scientist Associate"],["AI-900","Microsoft Azure AI Fundamentals"],["AZ-900","Microsoft Azure Fundamentals"],["TF","TensorFlow Developer Certificate"],["DL","Deep Learning Specialization, Coursera"]];
const ACH = C.ach || [["Google","Selected for Google ML Bootcamp India"],["IEEE","Conference author, 2 publications"],["AWS","AWS Machine Learning Scholar"],["JEE","JEE Main 96+ percentile, JEE Advanced rank ~3,000"],["Fabric","Microsoft Fabric Hackathon 2026, Special Mention"],["WISER","Phase 2, Amaravati Quantum Valley program"],["Fencing","State-level bronze medalist"]];
const ICONS = ['<path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/>','<path d="M4 6h10l6 6-6 6H4"/><path d="M4 12h12"/>','<path d="M5 12l4 4 10-10"/>','<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>','<rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/>','<path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-1 9z"/>','<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(-60 12 12)"/>'];
$('#certs').innerHTML = CERTS.map(c => `<div class="ci"><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('');
$('#ach').innerHTML = ACH.map(c => `<div class="ci a"><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('');
const YEARS = C.years || [
  ['2022', [['Google ML Bootcamp India, selected',1],['TensorFlow Developer Certificate',1],['Microsoft Azure Fundamentals (AZ-900)'],['Deep Learning Specialization, Coursera']]],
  ['2023', [['Microsoft Azure AI Fundamentals (AI-900)'],['B.Sc. Computer Science, Yogi Vemana University']]],
  ['2024', [['Microsoft Azure Data Scientist Associate (DP-100)'],['AI Data Engineer intern, MindGraph'],['IIT Madras regional coordinator, AP & Telangana',1]]],
  ['2025', [['Microsoft Azure AI Engineer Associate (AI-102)'],['AI Engineer intern, Ominaya: TradeFlow AI'],['WISER Amaravati Quantum Valley: one of 3,000 learners picked for Phase 2',1]]],
  ['2026', [['Full-time AI Data Engineer & team lead at GeoDisha, training 17+ interns',1],['Microsoft Fabric Hackathon: Special Mention, 30 finalists from 300+ teams',1],['Anthropic Claude Certified Architect, Foundations'],['DevFest Hyderabad: attendee and Logitech-team volunteer'],['Launched Yaad Karo; building AlignIQ',1],['BS Data Science, IIT Madras']]]
];
const P = window.P || '';
const POSTS = C.posts || [
  ['From intern to team lead at GeoDisha','Moved into a full-time role and took ownership: guiding a team of interns on data collection, extraction and intelligence, and turning ideas into execution together.','3,042 impressions','img/g/geo-team.webp','The GeoDisha data team'],
  ['Microsoft Fabric Hackathon 2026','Team Fabric Innovators used Microsoft Fabric and Ontology for cinema-advertising audience targeting, and earned a Special Mention among 30 finalists from 300+ teams.','2,291 impressions','img/g/fab-team.webp','Team Fabric Innovators'],
  ['DevFest Hyderabad 2026','Attended and volunteered with the Logitech team at one of India\'s largest developer festivals, with 3,000+ attendees and a Google keynote.','LinkedIn post','img/g/devfest.webp','At DevFest Hyderabad'],
  ['Five years, five certifications','AZ-900 in 2022 to Anthropic\u2019s Claude Certified Architect in 2026: cloud, then ML, then AI engineering, then agentic AI architecture. Also selected for WISER Phase 2 in quantum computing.','508 impressions',null,null,[['2022','AZ-900 Azure Fundamentals'],['2023','AI-900 Azure AI Fundamentals'],['2024','DP-100 Azure Data Scientist'],['2025','AI-102 Azure AI Engineer'],['2026','Claude Certified Architect']]]
];
const GAL = C.gallery || [['geo-lead.webp','Leading the GeoDisha intern team','w'],['geo-desk.webp','Data collection and extraction sprint'],['fab-mentor.webp','Fabric Hackathon with mentors'],['fab-room.webp','Hackathon floor, Microsoft Hyderabad'],['fab-group.webp','30 finalist teams, Fabric Hackathon']];
$('#gal').innerHTML = GAL.map(([f,c,w]) => `<figure class="rv${w?' w':''}"><img src="${P}img/g/${f}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join('');
$('#posts').innerHTML = POSTS.map(([h,p,n,im,alt,st]) => `<article class="post card tilt rv">${im?`<img src="${P+im}" alt="${esc(alt)}" loading="lazy">`:''}<div class="m"><i>in</i>LinkedIn post</div><h3>${esc(h)}</h3><p>${esc(p)}</p>${st?`<div class="st">${st.map(([y,t])=>`<div><b>${y}</b>${esc(t)}</div>`).join('')}</div>`:''}<span class="n">${esc(n)}</span></article>`).join('');
const mqItems = C.marquee || ["Python","SQL","PostgreSQL","ETL","Data pipelines","spaCy","scikit-learn","TensorFlow","LayoutLM","Hugging Face","OCR","NLP","LLMs","FastAPI","Flask","Next.js","Azure","Docker","Git","Grafana"];
$('#mq').innerHTML = [...mqItems, ...mqItems].map(s => `<span>${esc(s)}</span>`).join('');

/* ---------- i18n ---------- */
const EN = {};
$$('[data-i]').forEach(el => { if (!(el.dataset.i in EN)) EN[el.dataset.i] = el.textContent; });
let lang = 'en';
const tr = k => (T[lang] && T[lang][k]) || EN[k];
const sel = $('#lang');
sel.innerHTML = LANGS.map(l => `<option value="${l[0]}">${esc(l[1])}</option>`).join('');

function renderJobs(){
  const J = T[lang] && T[lang].jobs;
  $('#tl').innerHTML = '<i class="fill" id="tlf"></i>' + JOBS_EN.map((j,i) => {
    const t = !C.jobsEdited && J && J[i], role = t ? t[0] : j.role, b = t ? t[1] : j.b;
    return `<div class="job rv in${j.now?' now':''}"><div><div class="when">${esc(j.when)}</div><div class="co">${esc(j.co)}</div><div class="where">${esc(j.where)}</div></div>
    <div class="jr"><h3>${esc(role)}</h3><ul>${b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`;
  }).join('');
}
function renderSkills(){
  const G = (!C.skillsEdited && T[lang] && T[lang].groups) || SKILLS.map(s=>s[0]);
  $('#sg').innerHTML = SKILLS.map((s,i) => `<div class="sk rv in"><h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${ICONS[i % ICONS.length]}</svg>${esc(G[i])}</h3><div class="chips">${s[1].map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div></div>`).join('');
}
const GLY = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789{}[]<>/=+#';
function scramble(el, text){
  if (RM) { el.textContent = text; return; }
  const pool = (text.replace(/\s/g,'') || GLY) + GLY;
  const chars = [...text]; let f = 0; const N = 18;
  const step = () => {
    f++;
    el.textContent = chars.map((c,i) => c === ' ' || f > N * i / chars.length + 6 ? c : pool[(Math.random()*pool.length)|0]).join('');
    if (f < N + 8) requestAnimationFrame(step); else el.textContent = text;
  };
  step();
}
let typeTimer;
function typeLead(){
  const el = $('#typed'), txt = tr('lead');
  clearInterval(typeTimer);
  if (RM) { el.textContent = txt; return; }
  const ch = [...txt]; let i = 0;
  el.textContent = '';
  typeTimer = setInterval(() => { i += 2; el.textContent = ch.slice(0,i).join(''); if (i >= ch.length) clearInterval(typeTimer); }, 16);
}
function setLang(l, anim){
  lang = T[l] || l === 'en' ? l : 'en';
  root.lang = lang;
  $('#langname').textContent = LANGS.find(x => x[0] === lang)[2];
  sel.value = lang;
  $$('[data-i]').forEach(el => {
    const k = el.dataset.i; if (k === 'lead') return;
    const v = tr(k);
    if (anim && el.tagName === 'H2') scramble(el, v); else el.textContent = v;
  });
  renderJobs(); renderSkills();
  if (anim) typeLead(); else $('#typed').textContent = tr('lead');
  store.set('vt-lang', lang);
}
sel.addEventListener('change', () => setLang(sel.value, true));
const saved = store.get('vt-lang');
const nav0 = (navigator.language || 'en').slice(0,2);
setLang(saved || (LANGS.some(l => l[0] === nav0) ? nav0 : 'en'), false);

/* greeting carousel */
let gi = 0;
setInterval(() => {
  if (RM || document.hidden) return;
  const w = $('#wave'); w.classList.add('out');
  setTimeout(() => { gi = (gi + 1) % LANGS.length; w.textContent = LANGS[gi][3]; w.classList.remove('out'); }, 350);
}, 2200);

/* ---------- theme ---------- */
const mqDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.mode ? root.dataset.mode === 'dark' : root.dataset.theme ? root.dataset.theme === 'dark' : mqDark.matches;
const tSaved = store.get('vt-theme'); if (tSaved === 'dark' || tSaved === 'light') root.dataset.mode = tSaved;
function themeIcon(){ const d = isDark(); root.classList.toggle('is-dark', d); $('#sun').style.display = d ? '' : 'none'; $('#moon').style.display = d ? 'none' : ''; }
themeIcon(); mqDark.addEventListener('change', themeIcon);
new MutationObserver(themeIcon).observe(root, {attributes:true, attributeFilter:['data-theme','data-mode']});
$('#theme').addEventListener('click', e => {
  const next = isDark() ? 'light' : 'dark';
  const apply = () => { root.dataset.mode = next; store.set('vt-theme', next); themeIcon(); };
  if (!document.startViewTransition || RM) return apply();
  const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width/2, y = r.top + r.height/2;
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => {
    root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`]}, {duration:650, easing:'cubic-bezier(.7,0,.2,1)', pseudoElement:'::view-transition-new(root)'});
  }).catch(()=>{});
});

/* ---------- header, nav, progress ---------- */
$('#burger').addEventListener('click', () => $('#hdr').classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => $('#hdr').classList.remove('open')));
const secs = ['about','experience','projects','journey','beyond','skills','contact'].map(id => document.getElementById(id));
function onScroll(){
  const h = document.documentElement.scrollHeight - innerHeight;
  $('#prog').style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  let cur = null; for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id;
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  const tl = $('#tl'), f = $('#tlf');
  if (tl && f) { const r = tl.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height)); f.style.setProperty('--p', p); }
}
addEventListener('scroll', onScroll, {passive:true}); addEventListener('resize', onScroll); onScroll();

/* reveal */
if ('IntersectionObserver' in window && !RM) {
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
  $$('.rv:not(.in)').forEach(el => rio.observe(el));
} else $$('.rv').forEach(el => el.classList.add('in'));

/* counters */
function countUp(){
  $$('[data-n]').forEach(el => {
    const n = +el.dataset.n, s = el.dataset.s || ''; if (RM) return;
    const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400), v = Math.round(n * (1 - (1 - k) ** 3)); el.textContent = v + s; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* pointer effects */
if (FINE && !RM) {
  const glow = $('#glow');
  addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, {passive:true});
  $$('.mag').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .25}px,${(e.clientY - r.top - r.height/2) * .35}px)`; });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });
  $$('.tilt').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg)`; c.style.setProperty('--mx', x*100 + '%'); c.style.setProperty('--my', y*100 + '%'); });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });
}

/* resume download */
let dl = null;
window.claude?.use?.('downloads').then(d => { dl = d; }).catch(() => {});
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 2600); };
$$('[data-dl]').forEach(a => a.addEventListener('click', async e => {
  if (!dl) return;
  e.preventDefault();
  try {
    const blob = await (await fetch(a.getAttribute('href'))).blob();
    await dl.save({filename:a.getAttribute('href').split('/').pop(), data:blob});
  } catch (err) {
    if (err && err.code === 'declined') return;
    if (err && err.code === 'host_unavailable') return toast('Open this page in a browser to save the resume.');
    window.open(a.getAttribute('href'), '_blank', 'noopener');
  }
}));

/* ---------- canvas helpers ---------- */
function fit(cv){
  const d = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect();
  cv.width = Math.max(1, r.width * d | 0); cv.height = Math.max(1, r.height * d | 0);
  const c = cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); return {c, w:r.width, h:r.height};
}
const ease = t => t < .5 ? 4*t*t*t : 1 - (-2*t + 2) ** 3 / 2;
function lerpC(a, b, t){ const p = s => [1,3,5].map(i => parseInt(s.slice(i,i+2),16)); const A = p(a), B = p(b); return `rgb(${A.map((v,i) => v + (B[i]-v)*t | 0).join(',')})`; }

/* ---------- intro ---------- */
const intro = $('#intro'), icv = $('#ic');
let introRaf = 0, introDone = false;
const GATE = ['Extract','Validate','Transform','Load'];
const GC = ['#5d7894','#4fb3e8','#ff7a1a','#ffd2ad','#eaf4fc'];
const TOK = ['PDF','{ }','SQL','₹','</>','JSON','0x1F','NER','OCR','CSV','null','⟶'];
const LOG = ['extract    pdf · web · gov       ok','validate   schema · nulls · dupes ok','transform  ner · ocr → json      ok','load       visist_tallam         ready'];
function endIntro(){
  if (introDone) return; introDone = true;
  intro.classList.add('gone');
  setTimeout(() => { cancelAnimationFrame(introRaf); intro.style.display = 'none'; }, 1000);
  const nm = $('#name');
  if (!RM) { let k = 0; nm.innerHTML = 'Visist Tallam'.split(' ').map(w => `<span>${[...w].map(c => `<span style="animation:rise .8s ${(k++)*.04}s cubic-bezier(.2,.8,.2,1) both">${c}</span>`).join('')}</span>`).join(' '); }
  countUp(); typeLead();
}
const st = document.createElement('style'); st.textContent = '@keyframes rise{from{opacity:0;transform:translateY(.5em) rotate(6deg)}to{opacity:1;transform:none}}'; document.head.append(st);

async function runIntro(){
  if (RM) { intro.style.display = 'none'; introDone = true; return; }
  introDone = false; intro.style.display = ''; intro.classList.remove('gone');
  $('#isub').classList.remove('on'); $('#ilog').innerHTML = '';
  if (window.V2I) return window.V2I(icv, {log: L => { $('#ilog').innerHTML = L.map(l => esc(l).replace(/(ok|ready)$/, '<b>$1</b>')).join('\n'); }, sub: on => $('#isub').classList.toggle('on', on), end: endIntro, isDone: () => introDone, raf: r => { introRaf = r; }});
  const {c, w, h} = fit(icv);
  try { await Promise.race([document.fonts.load('700 120px Outfit'), new Promise(r => setTimeout(r, 700))]); } catch(e){}
  // target points from the name
  const fs = Math.min(w * .14, 150), off = document.createElement('canvas'); off.width = w | 0; off.height = h | 0;
  const o = off.getContext('2d'); o.fillStyle = '#fff'; o.font = `700 ${fs}px Outfit, system-ui, sans-serif`; o.textAlign = 'center'; o.textBaseline = 'middle';
  o.fillText('Visist Tallam', w/2, h/2);
  const gap = Math.max(3, Math.round(fs / 30)), data = o.getImageData(0, 0, off.width, off.height).data, T = [];
  for (let y = 0; y < off.height; y += gap) for (let x = 0; x < off.width; x += gap) if (data[(y * off.width + x) * 4 + 3] > 128) T.push([x, y]);
  const P = T.map(([tx,ty], i) => ({tx, ty, x0: -Math.random() * w * .7 - 20, v: w * (.45 + Math.random() * .35), lane: (Math.random() * 9 | 0) - 4, ph: Math.random() * 6.28, tok: i % 22 === 0 ? TOK[(i/22|0) % TOK.length] : null, d: (tx / w) * .35 + Math.random() * .15}));
  const gx = [.2,.4,.6,.8].map(f => f * w), t0 = performance.now(), S1 = 1.9, S2 = 1.25;
  let logN = 0;
  c.fillStyle = '#0b1726'; c.fillRect(0,0,w,h);
  const frame = now => {
    const t = (now - t0) / 1000;
    c.fillStyle = t < S1 ? 'rgba(11,23,38,.32)' : 'rgba(11,23,38,.45)'; c.fillRect(0,0,w,h);
    // grid
    c.strokeStyle = 'rgba(79,179,232,.06)'; c.lineWidth = 1; c.beginPath();
    const go = (t * 40) % 40; for (let x = -go; x < w; x += 40) { c.moveTo(x,0); c.lineTo(x,h); } for (let y = 0; y < h; y += 40) { c.moveTo(0,y); c.lineTo(w,y); } c.stroke();
    // gates
    const ga = t < S1 ? 1 : Math.max(0, 1 - (t - S1) * 1.5);
    if (ga > 0) gx.forEach((x, i) => {
      const g = c.createLinearGradient(0, h*.2, 0, h*.8); g.addColorStop(0,'rgba(79,179,232,0)'); g.addColorStop(.5, `rgba(${i>1?'255,122,26':'79,179,232'},${.55*ga})`); g.addColorStop(1,'rgba(79,179,232,0)');
      c.fillStyle = g; c.fillRect(x - 1, h*.2, 2, h*.6);
      c.fillStyle = `rgba(234,244,252,${.75*ga})`; c.font = '500 13px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.fillText(GATE[i], x, h*.2 - 12);
    });
    const nl = Math.min(4, Math.floor(t / (S1 / 4)) + (t > .3 ? 1 : 0));
    if (nl > logN) { logN = nl; $('#ilog').innerHTML = LOG.slice(0, logN).map(l => esc(l).replace(/(ok|ready)$/, '<b>$1</b>')).join('\n'); }
    for (const p of P) {
      let x, y, col;
      const fx = p.x0 + p.v * Math.min(t, S1);
      const wx = ((fx % (w * 1.15)) + w * 1.15) % (w * 1.15) - w * .1;
      const passes = Math.floor(fx / (w * 1.15)) * 4 + gx.filter(g => wx > g).length;
      const fy = h/2 + p.lane * h * .07 + Math.sin(wx * .012 + p.ph) * 10;
      const gi2 = Math.min(4, Math.max(0, passes));
      if (t < S1) { x = wx; y = fy; col = GC[gi2]; }
      else {
        const k = ease(Math.min(1, Math.max(0, (t - S1 - p.d) / S2)));
        x = wx + (p.tx - wx) * k; y = fy + (p.ty - fy) * k; col = k >= 1 ? (t > S1 + S2 + .6 && Math.random() < .004 ? '#ff7a1a' : '#eaf4fc') : lerpC(GC[gi2], '#eaf4fc', k);
        if (k > .02) p.tok = null;
      }
      c.fillStyle = col;
      if (p.tok) { c.font = '500 12px ui-monospace, Menlo, monospace'; c.textAlign = 'left'; c.fillText(p.tok, x, y); }
      else c.fillRect(x, y, gap * .72, gap * .72);
    }
    if (t > S1 + S2 * .8) $('#isub').classList.add('on');
    if (t > S1 + S2 + 1.5) return endIntro();
    introRaf = requestAnimationFrame(frame);
  };
  introRaf = requestAnimationFrame(frame);
}
$('#skip').addEventListener('click', endIntro);
intro.addEventListener('click', e => { if (e.target !== $('#skip')) endIntro(); });
addEventListener('keydown', e => { if (!introDone && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) endIntro(); });
$('#replay').addEventListener('click', () => { scrollTo({top:0}); runIntro(); });
runIntro();

/* ---------- hero pipeline ---------- */
const pc = $('#pc');
const N = [
  {id:'pdf', x:.12, y:.12, l:['PDFs'], k:0},{id:'inv', x:.12, y:.34, l:['Invoices'], k:0},{id:'web', x:.12, y:.56, l:['Websites'], k:0},{id:'gov', x:.12, y:.78, l:['Gov data'], k:0},
  {id:'ocr', x:.38, y:.23, l:['OCR ·','LayoutLM'], k:1},{id:'etl', x:.38, y:.67, l:['Scrapers ·','ETL'], k:1},
  {id:'ner', x:.62, y:.45, l:['NER ·','Validate'], k:2},
  {id:'pg', x:.87, y:.17, l:['PostgreSQL'], k:3},{id:'api', x:.87, y:.45, l:['JSON APIs'], k:3},{id:'bi', x:.87, y:.73, l:['Dashboards'], k:3}
];
const byId = Object.fromEntries(N.map(n => [n.id, n]));
const E = [['pdf','ocr'],['inv','ocr'],['web','etl'],['gov','etl'],['ocr','ner'],['etl','ner'],['ner','pg'],['ner','api'],['ner','bi']].map(([a,b]) => ({a:byId[a], b:byId[b]}));
const out = id => E.filter(e => e.a.id === id);
const KC = ['#8aa3bd','#4fb3e8','#ff7a1a','#3ddc84'];
let PK = [], pcRun = false, pcSize = null, mx = 0, my = 0, last = 0, spawnT = 0;
pc.parentElement.addEventListener('pointermove', e => { const r = pc.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
pc.parentElement.addEventListener('pointerleave', () => { mx = my = 0; });
function pos(n, w, h){ const d = n.k - 1.5, hb = (n.bw || 0) / 2 + 6; return [Math.min(w - hb, Math.max(hb, (w < 480 && n.k === 2 ? .56 : n.x) * w)) + mx * d * 10, n.y * h + my * d * 8]; }
function bez(e, t, w, h){
  const [x1,y1] = pos(e.a,w,h), [x2,y2] = pos(e.b,w,h), cx = (x1 + x2) / 2, u = 1 - t;
  return [u*u*u*x1 + 3*u*u*t*cx + 3*u*t*t*cx + t*t*t*x2, u*u*u*y1 + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*y2];
}
function drawPipe(now){
  if (!pcRun) return;
  if (!pcSize) pcSize = fit(pc);
  const {c, w, h} = pcSize, dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
  c.clearRect(0,0,w,h);
  // dot grid
  c.fillStyle = 'rgba(159,180,201,.12)';
  for (let x = 12; x < w; x += 22) for (let y = 12; y < h; y += 22) c.fillRect(x, y, 1.4, 1.4);
  // edges
  c.lineWidth = 1.5;
  for (const e of E) {
    c.strokeStyle = 'rgba(79,179,232,.22)'; c.beginPath();
    for (let i = 0; i <= 24; i++) { const [x,y] = bez(e, i/24, w, h); i ? c.lineTo(x,y) : c.moveTo(x,y); }
    c.stroke();
  }
  // spawn
  spawnT += dt;
  while (spawnT > .11) { spawnT -= .11; const src = N.filter(n => n.k === 0)[Math.random()*4|0]; const e = out(src.id)[0]; PK.push({e, t:0, s:.45 + Math.random() * .35, k:0}); }
  // packets
  const nx = [];
  for (const p of PK) {
    p.t += p.s * dt;
    if (p.t >= 1) { p.e.b.hit = 1; const o = out(p.e.b.id); if (o.length) nx.push({e:o[Math.random()*o.length|0], t:0, s:p.s, k:p.e.b.k}); continue; }
    const [x,y] = bez(p.e, p.t, w, h);
    c.fillStyle = KC[p.k]; c.shadowColor = KC[p.k]; c.shadowBlur = 8;
    if (p.k === 0) c.fillRect(x-2.5, y-3.5, 5, 7); else { c.beginPath(); c.arc(x, y, p.k === 2 ? 3.2 : 2.6, 0, 6.29); c.fill(); }
    c.shadowBlur = 0;
    nx.push(p);
  }
  PK = nx.slice(-260);
  // nodes
  const fsz = Math.max(10.5, Math.min(14, w / 34));
  for (const n of N) {
    c.font = `500 ${fsz}px Inter, system-ui, sans-serif`;
    n.bw = Math.max(...n.l.map(s => c.measureText(s).width)) + 30;
    const [x,y] = pos(n,w,h), bw = n.bw, bh = n.l.length > 1 ? fsz * 3.1 : fsz * 2.3;
    n.hit = Math.max(0, (n.hit || 0) - dt * 2.2);
    const accent = KC[n.k];
    c.fillStyle = '#13283f'; c.strokeStyle = n.hit > 0 ? accent : '#21405f'; c.lineWidth = 1 + n.hit * 1.5;
    if (n.hit > 0) { c.shadowColor = accent; c.shadowBlur = 18 * n.hit; }
    c.beginPath(); c.roundRect(x - bw/2, y - bh/2, bw, bh, 10); c.fill(); c.stroke(); c.shadowBlur = 0;
    c.fillStyle = accent; c.beginPath(); c.arc(x - bw/2 + 11, y - bh/2 + 11, 3, 0, 6.29); c.fill();
    c.fillStyle = '#eaf4fc'; c.font = `500 ${fsz}px Inter, system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    n.l.forEach((s, i) => c.fillText(s, x + 4, y + (i - (n.l.length - 1) / 2) * fsz * 1.2));
  }
  if (!RM) requestAnimationFrame(drawPipe);
}
if (RM) E.forEach(e => { for (let i = 0; i < 4; i++) PK.push({e, t:Math.random(), s:0, k:e.a.k}); });
const pio = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !pcRun) { pcRun = true; last = 0; requestAnimationFrame(drawPipe); } else if (!v) pcRun = false; });
if (window.V2H) { pc.setAttribute('aria-label', 'Animated neural network: PDFs, websites, government data and invoices flow through hidden layers into clean data, entities and insights.'); window.V2H(pc, RM); }
else { pio.observe(pc);
const pro = new ResizeObserver(() => { pcSize = null; if (RM) { pcRun = true; requestAnimationFrame(t => { drawPipe(t); pcRun = false; }); } }); pro.observe(pc); }


/* ---------- contact waves ---------- */
const cc = $('#cc'); let ccRun = false, ccSize = null;
function drawWaves(now){
  if (!ccRun) return;
  if (!ccSize) ccSize = fit(cc);
  const {c, w, h} = ccSize, t = now / 1000; c.clearRect(0,0,w,h);
  for (let r = 0; r < 14; r++) {
    const col = r % 3 === 0 ? '255,122,26' : '79,179,232';
    for (let x = 0; x < w; x += 14) {
      const y = h * .25 + r * h * .05 + Math.sin(x * .008 + t * .9 + r * .45) * 26 + Math.sin(x * .02 - t * .6) * 8;
      c.fillStyle = `rgba(${col},${.08 + .25 * (0.5 + 0.5 * Math.sin(x * .01 + t + r))})`; c.fillRect(x, y, 2.2, 2.2);
    }
  }
  if (!RM) requestAnimationFrame(drawWaves);
}
const cio = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !ccRun) { ccRun = true; requestAnimationFrame(drawWaves); } else if (!v) ccRun = false; });
cio.observe(cc);
const cro = new ResizeObserver(() => { ccSize = null; }); cro.observe(cc);
}
