/* Loads content.json (edited from the admin page), applies it, then starts app.js.
   If the file is missing or slow, the built-in content is used. */
(() => {
  const P = window.P || '';
  let started = false;
  function start() {
    if (started) return; started = true;
    const C = window.CONTENT || {};
    if (Array.isArray(C.jobs) && C.jobs.length) window.JOBS_EN = C.jobs;
    if (Array.isArray(C.skills) && C.skills.length) window.SKILLS = C.skills;
    if (C.text && typeof C.text === 'object') {
      for (const [k, v] of Object.entries(C.text)) {
        if (typeof v !== 'string' || !v.trim()) continue;
        document.querySelectorAll('[data-i="' + CSS.escape(k) + '"]').forEach(el => {
          if (!el.children.length) el.textContent = v;
        });
      }
    }
    if (C.openToWork === false) { const o = document.getElementById('otw'); if (o) o.classList.add('hidden'); }
    const s = document.createElement('script');
    s.src = P + 'app.js';
    document.body.appendChild(s);
  }
  fetch(P + 'content.json', {cache: 'no-cache'})
    .then(r => r.ok ? r.json() : null)
    .then(c => { if (c && typeof c === 'object') window.CONTENT = c; })
    .catch(() => {})
    .finally(start);
  setTimeout(start, 2500);
})();
