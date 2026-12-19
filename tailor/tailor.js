/* Resume Tailor: runs entirely in the browser. No data leaves the page unless you use AI rewrite,
   which sends the JD and resume straight from your browser to the provider you pick. */
(() => {
"use strict";
const $ = s => document.querySelector(s);
const MASTER = JSON.parse(JSON.stringify(window.RESUME));
const LS = k => "tailor." + k;

/* ---------- keyword dictionary ---------- */
// [display, pattern (regex source, matched case-insensitively on word boundaries), family]
const DICT = [
 ["Python","python","core"],["SQL","sql|t-sql|pl/sql","data"],["PostgreSQL","postgres(?:ql)?","data"],["MySQL","mysql","data"],
 ["NoSQL","nosql","data"],["MongoDB","mongo(?:db)?","data"],["Java","java(?!script)","sde"],["JavaScript","javascript|\\bjs\\b","web"],
 ["TypeScript","typescript","web"],["C++","c\\+\\+","sde"],["Go","golang","sde"],["Scala","scala","data"],["R","r programming|\\bR\\b(?= ?(?:,|/|and|or))","data"],
 ["Bash","bash|shell scripting","sde"],
 ["Data Pipelines","data pipelines?|pipelines?","data"],["ETL","etl|elt|extract,? transform","data"],["Data Engineering","data engineer(?:ing)?","data"],
 ["Data Collection","data collection|data acquisition","data"],["Data Transformation","data transformation|transform(?:ing)? data","data"],
 ["Data Integration","data integration|integrat(?:e|ing) data","data"],["Data Cleaning","data cleaning|data cleansing|clean(?:ing)? data","data"],
 ["Data Validation","data validation|validat(?:e|ing|ion)","data"],["Data Quality","data quality|quality assurance|\\bqa\\b","data"],
 ["Data Processing","data processing|process(?:ing)? data","data"],["Information Extraction","information extraction|data extraction|extract(?:ing|ion)?","data"],
 ["Data Modeling","data model(?:l)?ing|schema design","data"],["Data Warehousing","data warehous(?:e|ing)|\\bdwh\\b","data"],["Data Analysis","data analy(?:sis|tics)|analytics","data"],
 ["Web Scraping","web scraping|scrap(?:e|ing)|crawl(?:er|ing)","data"],["Data Annotation","annotation|labell?ing","data"],
 ["Apache Spark","spark|pyspark","data"],["Airflow","airflow","data"],["Kafka","kafka","data"],["dbt","\\bdbt\\b","data"],["Snowflake","snowflake","data"],
 ["Databricks","databricks","data"],["BigQuery","bigquery","data"],["Hadoop","hadoop","data"],["Pandas","pandas","data"],["NumPy","numpy","data"],
 ["Power BI","power ?bi","data"],["Tableau","tableau","data"],["Excel","excel","data"],["Grafana","grafana","data"],["Statistics","statistic(?:s|al)","ai"],
 ["Machine Learning","machine learning|\\bml\\b","ai"],["Deep Learning","deep learning","ai"],["NLP","nlp|natural language","ai"],
 ["Named Entity Recognition","named entity|\\bner\\b","ai"],["LLMs","llms?|large language models?","ai"],["Generative AI","generative ai|gen ?ai","ai"],
 ["Prompt Engineering","prompt engineering|prompting","ai"],["RAG","\\brag\\b|retrieval[- ]augmented","ai"],["LangChain","langchain","ai"],["LlamaIndex","llama ?index","ai"],
 ["Vector Databases","vector (?:db|database|store)s?|pinecone|faiss|chroma","ai"],["Embeddings","embeddings?","ai"],["Fine-tuning","fine[- ]?tun(?:e|ing|ed)","ai"],
 ["AI Agents","agents?|agentic","ai"],["OpenAI API","openai|gpt-?\\d","ai"],["Claude","claude|anthropic","ai"],
 ["Computer Vision","computer vision|\\bcv\\b|image processing","ai"],["OCR","\\bocr\\b|optical character","ai"],["LayoutLM","layoutlm","ai"],
 ["Document AI","document (?:ai|intelligence|understanding|processing)|\\bidp\\b","ai"],["Hugging Face","hugging ?face|transformers","ai"],
 ["spaCy","spacy","ai"],["scikit-learn","scikit|sklearn","ai"],["TensorFlow","tensorflow|keras","ai"],["PyTorch","pytorch|torch","ai"],
 ["Classification","classif(?:y|ication|ier)","ai"],["Regression","regression","ai"],["Sentiment Analysis","sentiment","ai"],["Pose Estimation","pose estimation","ai"],
 ["MLOps","mlops|model deployment|deploy(?:ing)? models","ai"],["Model Evaluation","model evaluation|evaluat(?:e|ion) models?|evals?","ai"],
 ["FastAPI","fastapi","web"],["Flask","flask","web"],["Django","django","web"],["REST APIs","restful|rest ?apis?|\\bapis?\\b","web"],["GraphQL","graphql","web"],
 ["Next.js","next\\.?js","web"],["React","react(?! native)(?:\\.?js)?","web"],["React Native","react native","web"],["Expo","\\bexpo\\b","web"],["Node.js","node\\.?js","web"],
 ["HTML/CSS","html|css","web"],["Full-Stack","full[- ]?stack","web"],["Microservices","microservices?","sde"],["System Design","system design|architecture","sde"],
 ["Data Structures & Algorithms","data structures|algorithms|\\bdsa\\b","sde"],["OOP","object[- ]oriented|\\boop\\b","sde"],["Unit Testing","unit test|testing|pytest","sde"],
 ["CI/CD","ci/?cd|continuous integration|github actions|jenkins","sde"],["Linux","linux|unix","sde"],
 ["Azure","azure","cloud"],["AWS","\\baws\\b|amazon web services|s3|lambda|sagemaker","cloud"],["GCP","\\bgcp\\b|google cloud|vertex","cloud"],
 ["Docker","docker|container","cloud"],["Kubernetes","kubernetes|k8s","cloud"],["Git","\\bgit\\b|github|gitlab|version control","cloud"],
 ["Cloudflare Workers","cloudflare","cloud"],["Vercel","vercel","cloud"],["Cloud","cloud","cloud"],
 ["Team Leadership","lead(?:ing|ership)? (?:a )?team|team lead|leadership|manag(?:e|ing) (?:a )?team","soft"],["Mentoring","mentor(?:ing|ship)?|coach|train(?:ing)? (?:interns|juniors)","soft"],
 ["Stakeholder Communication","stakeholders?|communication","soft"],["Project Coordination","coordinat(?:e|ion|ing)|project management","soft"],
 ["Problem Solving","problem[- ]solving","soft"],["Agile","agile|scrum|jira","soft"],["Research","research","ai"],["Documentation","documentation","soft"],
 ["Automation","automat(?:e|ion|ing)","core"],["Encryption","encrypt(?:ion|ed)|security","sde"]
].map(([k, p, f]) => ({ k, f, re: new RegExp("(?<![\\w+])(?:" + p + ")(?![\\w+])", "gi") }));

/* ---------- state ---------- */
const S = {
  mode: localStorage.getItem(LS("mode")) || "kw",
  tpl: localStorage.getItem(LS("tpl")) || "modern",
  ac: localStorage.getItem(LS("ac")) || "#1f6fb2",
  nb: +(localStorage.getItem(LS("nb")) || 3),
  np: +(localStorage.getItem(LS("np")) || 3),
  secs: JSON.parse(localStorage.getItem(LS("secs")) || '{"summary":1,"skills":1,"experience":1,"projects":1,"publications":1,"education":1,"certifications":1,"achievements":1}'),
  hidden: new Set(), autoOff: new Set(), skillCap: 99, extra: [], jdTerms: [], view: null
};
S.pref = { nb: S.nb, np: S.np };
const SECS = [["summary","Summary"],["skills","Skills"],["experience","Experience"],["projects","Projects"],["publications","Publications"],["education","Education"],["certifications","Certifications"],["achievements","Achievements"]];
const COLORS = ["#1f6fb2","#0f766e","#d95c00","#6d28d9","#be123c","#a37b2c","#0e7490","#1f2937"];
const TPLS = [["modern","Modern","Clean, accent top bar"],["executive","Executive","Dark header band"],["classic","Classic","Serif, black and white"],["elegant","Elegant","Serif, centred"],["minimal","Minimal","Airy and light"],["timeline","Timeline","Dots down your career"],["bold","Bold","Big name, solid labels"],["sidebar","Sidebar","Headings in a side rail"],["corporate","Corporate","Split header"],["tech","Tech","Monospace, for dev roles"]];
const MODELS = { gemini: "gemini-flash-latest", claude: "claude-sonnet-5-5" };

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const textOf = r => JSON.stringify([r.headline, r.summary, r.skills, r.experience, r.projects, r.publications, r.certifications, S.extra]);
function hits(text, terms) { let s = 0; const found = []; for (const t of terms) { t.re.lastIndex = 0; if (t.re.test(text)) { s += t.w; found.push(t.k); } } return { s, found }; }
function status(msg, err) { const el = $("#status"); el.textContent = msg || ""; el.className = "status" + (msg ? " on" : "") + (err ? " err" : ""); }

/* ---------- JD analysis ---------- */
function analyse(jd) {
  const terms = [];
  for (const d of DICT) {
    d.re.lastIndex = 0;
    const m = jd.match(d.re);
    if (m) terms.push({ ...d, n: m.length, w: Math.min(m.length, 3) + (/(must|required|requirement|mandatory|strong)/i.test(jd.slice(Math.max(0, jd.search(d.re) - 160), jd.search(d.re))) ? 1 : 0) });
  }
  // drop the generic terms when a specific one already covers them
  const has = k => terms.some(t => t.k === k);
  return terms.filter(t => !(t.k === "Cloud" && (has("Azure") || has("AWS") || has("GCP"))) && !(t.k === "Data Pipelines" && has("ETL") && t.n === 1))
              .sort((a, b) => b.w - a.w || b.n - a.n);
}
function familyOf(terms) {
  const f = { data: 0, ai: 0, web: 0, sde: 0, cloud: 0, soft: 0, core: 0 };
  terms.forEach(t => f[t.f] += t.w);
  return f;
}
function detectRole(jd) {
  const lines = jd.split(/\n/).map(l => l.trim()).filter(Boolean).slice(0, 12);
  for (const l of lines) { const m = l.match(/^(?:job\s*title|title|role|position)\s*[:\-–]\s*(.{3,70})$/i); if (m) return clean(m[1]); }
  const RW = /(engineer|developer|scientist|analyst|architect|consultant|lead|manager|specialist|intern|associate|programmer)\b/i;
  for (const l of lines) if (l.length <= 70 && RW.test(l) && !/[.!?]$/.test(l) && !/^(we|you|our|about|the)\b/i.test(l)) return clean(l);
  const m = jd.match(/(?:hiring|looking for|seeking)\s+(?:an?\s+)?((?:[A-Z][\w/&+.-]*\s){0,4}(?:Engineer|Developer|Scientist|Analyst|Architect|Lead|Specialist))/);
  return m ? clean(m[1]) : "";
  function clean(s) { return s.replace(/[*#|]+/g, "").replace(/\s*\(.*?\)\s*/g, " ").replace(/\s{2,}/g, " ").trim(); }
}
function detectCompany(jd) {
  const m = jd.match(/(?:^|\n)\s*(?:company|organization|employer)\s*[:\-–]\s*([^\n]{2,50})/i) || jd.match(/\bAt ([A-Z][\w&.-]+(?: [A-Z][\w&.-]+){0,2}),? we\b/) || jd.match(/\bJoin ([A-Z][\w&.-]+(?: [A-Z][\w&.-]+){0,2})\b/) || jd.match(/\babout ([A-Z][\w&.-]+(?: [A-Z][\w&.-]+){0,2})\s*\n/i);
  return m ? m[1].trim() : "";
}

/* ---------- keyword tailoring (no AI) ---------- */
function tailorKeywords(jd) {
  const terms = S.jdTerms;
  const fam = familyOf(terms);
  const r = JSON.parse(JSON.stringify(MASTER));
  const score = s => hits(s, terms).s;

  // skills: matched items first inside each group, groups by relevance; leadership last unless asked for
  r.skills.forEach(g => { g.items = g.items.map((x, i) => ({ x, i, s: score(x) })).sort((a, b) => b.s - a.s || a.i - b.i).map(o => o.x); const soft = /leader|deliver/i.test(g.group); g._s = score(g.group + " " + g.items.join(" ")) - (soft ? 0.5 : 0); if (soft && fam.soft < 4) g._drop = 1; });
  r.skills = r.skills.filter(g => !g._drop);
  r.skills.forEach(g => { if (g._s <= 0 && g.items.length > 6) g.items = g.items.slice(0, 6); });
  r.skills = r.skills.map((g, i) => ({ g, i })).sort((a, b) => b.g._s - a.g._s || a.i - b.i).map(o => o.g);

  // bullets: best matches first (experience stays in date order, as recruiters expect)
  r.experience.forEach(e => { e.bullets = e.bullets.map((b, i) => ({ b, i, s: score(b) })).sort((a, b) => b.s - a.s || a.i - b.i).map(o => o.b); e._s = score(e.role + " " + e.bullets.join(" ")); });
  r.projects.forEach(p => { p._s = score(p.name + " " + p.tech + " " + p.bullets.join(" ")); });
  r.projects = r.projects.map((p, i) => ({ p, i })).sort((a, b) => b.p._s - a.p._s || a.i - b.i).map(o => o.p);

  // headline + summary
  const role = $("#role").value.trim();
  const tech = fam.data + fam.ai + fam.web + fam.sde + fam.cloud;
  const lead = fam.ai >= fam.data && fam.ai >= fam.web + fam.sde ? "ai" : fam.data >= fam.web + fam.sde ? "data" : (fam.web + fam.sde) > 0 ? "sde" : "data";
  r.headline = role || { ai: "AI / ML Engineer", data: "Data Engineer", sde: "Software Engineer" }[lead];
  const resumeText = textOf(MASTER);
  const matched = terms.filter(t => { t.re.lastIndex = 0; return t.re.test(resumeText); }).map(t => t.k).filter(k => !["Cloud","Research","Automation","Documentation","Data Engineering"].includes(k) && DICT.find(d => d.k === k)?.f !== "soft");
  const top = matched.slice(0, 7);
  const OPEN = {
    ai: "AI Engineer with hands-on experience building machine learning, NLP and LLM-powered automation, from document intelligence (OCR, LayoutLM, NER) to production data pipelines.",
    data: "Data Engineer with hands-on experience building Python data pipelines that collect, extract, validate and transform data from PDFs, websites and business documents at scale.",
    sde: "Software engineer with hands-on experience shipping full-stack products and backend services, from REST APIs in FastAPI and Next.js to a cross-platform Expo app live on Android, iOS and the web."
  }[lead];
  const MID = top.length ? ` Skilled in ${listify(top)}.` : "";
  const END = {
    ai: " Fine-tuned spaCy and scikit-learn models for extraction and classification, and published two IEEE papers on machine learning for stock-market prediction.",
    data: " Built data quality checks across large datasets and led 20+ interns and validation associates as team lead at Geodisha.AI.",
    sde: " Also builds the data and AI side: document pipelines, NLP models and validation workflows, backed by two IEEE publications."
  }[lead];
  const lead2 = fam.soft >= 3 ? " Led 20+ interns and validation associates as team lead." : "";
  r.summary = OPEN + MID + END + (lead !== "data" ? lead2 : "") + " BS in Data Science and Applications, IIT Madras.";
  if (!tech) r.summary = MASTER.summary;
  return r;
}
const listify = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

/* ---------- AI tailoring ---------- */
function aiPrompt(jd) {
  const base = { headline: MASTER.headline, summary: MASTER.summary, skills: MASTER.skills, experience: MASTER.experience.map(e => ({ role: e.role, org: e.org, dates: e.dates, bullets: e.bullets })), projects: MASTER.projects.map(p => ({ name: p.name, tech: p.tech, bullets: p.bullets })), publications: MASTER.publications, certifications: MASTER.certifications, extra_skills_confirmed_by_candidate: S.extra };
  return `You are an expert technical resume writer and ATS specialist. Tailor the candidate's resume to the job description.

RULES (strict):
- Use ONLY facts present in the resume JSON. Never invent employers, titles, dates, metrics, tools, degrees or results. You may reword, merge, reorder and emphasise.
- Mirror the JD's exact wording for skills and tools the candidate genuinely has (so ATS keyword matching works).
- Bullets: start with a strong past-tense verb (present tense for the current role), one line or two, no first person, no buzzword filler. Keep any numbers that already exist.
- Keep the same number of experience entries and projects, in the same order. Each experience gets 3 to 5 bullets, most relevant first. Each project 1 to 2 bullets.
- Skills: regroup and reorder so the JD's priorities come first. Include only skills evidenced in the resume or listed in extra_skills_confirmed_by_candidate. Max 7 groups.
- Summary: 3 to 4 sentences, 55 to 80 words, aimed at this role.
- headline: a short professional title matching the role (e.g. the JD title if accurate for the candidate).

Return ONLY JSON, no markdown fence, in exactly this shape:
{"headline":"...","summary":"...","skills":[{"group":"...","items":["..."]}],"experience":[{"bullets":["..."]}],"projects":[{"bullets":["..."]}],"project_order":[0,1,2,3],"notes":"one sentence on the biggest gap between the JD and the resume"}

JOB DESCRIPTION:
"""${jd.slice(0, 12000)}"""

RESUME JSON:
${JSON.stringify(base)}`;
}
async function callAI(prompt) {
  const prov = $("#prov").value, key = $("#key").value.trim(), model = $("#model").value.trim() || MODELS[prov];
  if (!key) throw new Error("Paste your API key first, or switch to Keyword match.");
  let res, data, txt;
  if (prov === "gemini") {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, responseMimeType: "application/json" } })
    });
    data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error("Gemini: " + (data.error?.message || res.status));
    txt = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
  } else {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model, max_tokens: 4000, messages: [{ role: "user", content: prompt }] })
    });
    data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error("Claude: " + (data.error?.message || res.status));
    txt = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("");
  }
  const j = txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1);
  try { return JSON.parse(j); } catch { throw new Error("The AI reply wasn't valid JSON. Try again."); }
}
function mergeAI(a) {
  const r = JSON.parse(JSON.stringify(MASTER));
  if (a.headline) r.headline = String(a.headline);
  if (a.summary) r.summary = String(a.summary);
  if (Array.isArray(a.skills) && a.skills.length) r.skills = a.skills.filter(g => g && g.group && Array.isArray(g.items)).map(g => ({ group: String(g.group), items: g.items.map(String) }));
  if (Array.isArray(a.experience)) a.experience.forEach((e, i) => { if (r.experience[i] && Array.isArray(e?.bullets) && e.bullets.length) r.experience[i].bullets = e.bullets.map(String); });
  if (Array.isArray(a.projects)) a.projects.forEach((p, i) => { if (r.projects[i] && Array.isArray(p?.bullets) && p.bullets.length) r.projects[i].bullets = p.bullets.map(String); });
  const ord = a.project_order;
  if (Array.isArray(ord) && ord.length === r.projects.length && new Set(ord).size === ord.length && ord.every(n => r.projects[n])) r.projects = ord.map(n => r.projects[n]);
  r._notes = a.notes;
  return r;
}

/* ---------- render ---------- */
function mark(s) {
  s = String(s);
  if (!S.jdTerms.length) return esc(s);
  const rg = [];
  for (const t of S.jdTerms) { const re = new RegExp(t.re.source, "gi"); let m; while ((m = re.exec(s))) { if (!m[0]) { re.lastIndex++; continue; } rg.push([m.index, m.index + m[0].length]); } }
  if (!rg.length) return esc(s);
  rg.sort((a, b) => a[0] - b[0]);
  const mg = [rg[0].slice()];
  for (const r of rg.slice(1)) { const l = mg[mg.length - 1]; if (r[0] <= l[1]) l[1] = Math.max(l[1], r[1]); else mg.push(r.slice()); }
  let out = "", at = 0;
  for (const [a, b] of mg) { out += esc(s.slice(at, a)) + '<span class="hl">' + esc(s.slice(a, b)) + "</span>"; at = b; }
  return out + esc(s.slice(at));
}
const E = 'contenteditable="true" spellcheck="true"';
function hideBtn(id) { return `<button class="hide-btn" data-hide="${id}" title="Hide this from the resume" aria-label="Hide">×</button>`; }
function render() {
  const r = S.view || MASTER, c = r.contact, on = k => S.secs[k] && !S.hidden.has("sec:" + k) && !S.autoOff.has(k);
  const skills = r.skills.filter(g => S.view || !/leader|deliver/i.test(g.group)).map(g => ({ ...g, items: g.items.slice(0, S.skillCap) })); if (S.extra.length) skills.push({ group: "Additional", items: S.extra });
  let h = `<header class="r-hdr"><h1 class="r-name" ${E}>${esc(r.name)}</h1><div class="r-head" ${E}>${esc(r.headline)}</div>
  <div class="r-contact"><span ${E}>${esc(c.location)}</span>${c.phone ? `<span ${E}>${esc(c.phone)}</span>` : ""}<span><a href="mailto:${esc(c.email)}" ${E}>${esc(c.email)}</a></span><span><a href="https://${esc(c.linkedin)}" ${E}>${esc(c.linkedin)}</a></span><span><a href="https://${esc(c.github)}" ${E}>${esc(c.github)}</a></span></div></header>`;
  const sec = (k, title, body) => on(k) ? `<section class="r-sec" data-sec="${k}">${hideBtn("sec:" + k)}<h3>${title}</h3>${body}</section>` : "";
  h += sec("summary", "Summary", `<p class="r-sum" ${E}>${mark(r.summary)}</p>`);
  h += sec("skills", "Skills", `<div class="r-skills">${skills.map(g => `<div ${E}><b>${esc(g.group)}:</b> ${g.items.map(mark).join(", ")}</div>`).join("")}</div>`);
  h += sec("experience", "Experience", r.experience.map((e, i) => S.hidden.has("exp:" + i) ? "" : `<div class="r-item">${hideBtn("exp:" + i)}
    <div class="r-top"><span ${E}><b>${esc(e.role)}</b><span class="r-org"> · ${esc(e.org)}, ${esc(e.location)}</span></span><span class="d" ${E}>${esc(e.dates)}</span></div>
    <ul ${E}>${e.bullets.slice(0, e.tags.length === 1 && e.tags[0] === "lead" && !(S.view && S.jdTerms.some(t => t.f === "soft" && t.w > 1)) ? 1 : e._s !== undefined && e._s < 2 ? Math.max(1, S.nb - 1) : S.nb).map(b => `<li>${mark(b)}</li>`).join("")}</ul></div>`).join(""));
  const projs = r.projects.map((p, i) => ({ p, i })).filter(o => !S.hidden.has("prj:" + o.p.name)).slice(0, S.np);
  if (projs.length) h += sec("projects", "Projects", projs.map(({ p }) => `<div class="r-item">${hideBtn("prj:" + p.name)}
    <div class="r-top"><span><b ${E}>${esc(p.name)}</b> <span class="r-tech" ${E}>| ${mark(p.tech)}</span></span></div>
    <ul ${E}>${p.bullets.slice(0, S.nb >= 4 ? 2 : 1).map(b => `<li>${mark(b)}</li>`).join("")}</ul></div>`).join(""));
  h += sec("publications", "Publications", `<ul class="r-list" ${E}>${r.publications.map(p => `<li><b>${esc(p.title)}</b> · ${esc(p.venue)}</li>`).join("")}</ul>`);
  h += sec("education", "Education", r.education.map(e => `<div class="r-top r-edu"><span ${E}><b>${esc(e.degree)}</b>, ${esc(e.school)}</span><span class="d" ${E}>${esc(e.dates)}</span></div>`).join(""));
  const certs = on("certifications") ? `<section class="r-sec" data-sec="certifications">${hideBtn("sec:certifications")}<h3>Certifications</h3><p class="r-inl" ${E}>${r.certifications.map(mark).join('<i> · </i>')}</p></section>` : "";
  const ach = on("achievements") ? `<section class="r-sec" data-sec="achievements">${hideBtn("sec:achievements")}<h3>Achievements &amp; Languages</h3><p class="r-inl" ${E}>${r.achievements.map(esc).join('<i> · </i>')}<br><b>Languages:</b> ${esc(r.languages)}</p></section>` : "";
  h += certs + ach;
  const page = $("#page");
  page.className = "page " + S.tpl + ($("#hl").checked ? "" : " nohl");
  page.style.setProperty("--ac", S.tpl === "classic" ? "#111" : S.ac);
  page.innerHTML = h + '<div class="pagebreak" hidden><span>Page 2 starts here</span></div>';
  fit(); thumbs(h);
}
let thumbT;
function thumbs(h) {
  clearTimeout(thumbT);
  thumbT = setTimeout(() => {
    const k = 112 / $("#page").offsetWidth;
    $("#gallery").querySelectorAll(".tcard").forEach(b => {
      const id = b.dataset.tpl, box = b.querySelector(".tthumb");
      box.innerHTML = `<div class="page ${id} nohl" style="--ac:${id === "classic" ? "#111" : S.ac};transform:scale(${k})">${h.replace(/ contenteditable="true" spellcheck="true"/g, "")}</div>`;
      b.setAttribute("aria-checked", id === S.tpl);
    });
  }, 120);
}
function pickTpl(id) { S.tpl = id; localStorage.setItem(LS("tpl"), id); autoFit(); document.fonts?.ready.then(() => setTimeout(autoFit, 50)); }
function over() { const p = $("#page"); p.style.transform = "none"; const o = p.scrollHeight > p.offsetWidth * 297 / 210 + 2; fit(); return o; }
function autoFit() {
  // start from the layout you chose, then trim only as much as one page needs
  S.nb = S.pref.nb; S.np = S.pref.np; S.skillCap = 99; S.autoOff.clear(); render();
  let n = 0;
  while (over() && n < 10) {
    if (S.np > 2) S.np--; else if (S.nb > 3) S.nb--; else if (S.skillCap > 7) S.skillCap = 7; else if (S.nb > 2) S.nb--; else if (S.secs.achievements && !S.autoOff.has("achievements")) S.autoOff.add("achievements");
    else if (S.np > 1) S.np--; else if (S.secs.publications && !S.autoOff.has("publications")) S.autoOff.add("publications"); else break;
    n++; render();
  }
  ["nb", "np"].forEach(k => { $("#" + k).value = S[k]; $("#" + k + "v").textContent = S[k] + (S[k] < S.pref[k] ? " (trimmed to fit 1 page)" : ""); });
  document.querySelectorAll("[data-s]").forEach(cb => cb.checked = !!S.secs[cb.dataset.s] && !S.autoOff.has(cb.dataset.s));
  return n ? " Trimmed a little to fit one page (see Look & layout)." : "";
}
function fit() {
  const page = $("#page"), zoom = $("#zoom");
  page.style.transform = "none";
  const w = page.offsetWidth, avail = zoom.clientWidth, k = Math.min(1, avail / w);
  const A4 = w * 297 / 210, over = page.scrollHeight > A4 + 2;
  page.querySelector(".pagebreak").hidden = !over;
  const pages = over ? Math.ceil(page.scrollHeight / A4) : 1;
  const p = $("#pages"); p.textContent = over ? `${pages} pages · reduce bullets or hide items for 1 page` : "Fits on 1 page"; p.classList.toggle("warn", over);
  page.style.transform = `scale(${k})`; zoom.style.height = page.offsetHeight * k + "px";
}

/* ---------- report ---------- */
function report(extraNote) {
  const terms = S.jdTerms; if (!terms.length) { $("#results").hidden = true; return; }
  const text = textOf(S.view || MASTER);
  const hit = [], miss = [];
  terms.forEach(t => { t.re.lastIndex = 0; (t.re.test(text) ? hit : miss).push(t); });
  const tot = terms.reduce((a, t) => a + t.w, 0), got = hit.reduce((a, t) => a + t.w, 0);
  const pct = tot ? Math.round(got / tot * 100) : 0;
  $("#results").hidden = false;
  $("#ring").style.setProperty("--p", pct); $("#pct").textContent = pct + "%";
  $("#score-t").textContent = pct >= 75 ? "Strong match" : pct >= 50 ? "Good match" : pct >= 30 ? "Partial match" : "Weak match";
  $("#score-s").textContent = `${hit.length} of ${terms.length} JD keywords appear in your resume, weighted by how often the JD repeats them.` + (extraNote ? " " + extraNote : "");
  $("#hit").innerHTML = hit.map(t => `<span class="chip ok">${esc(t.k)}</span>`).join("") || '<span class="hint">None yet</span>';
  $("#miss").innerHTML = miss.map(t => `<button class="chip no" data-add="${esc(t.k)}" title="I have this skill: add it">${esc(t.k)}</button>`).join("") || '<span class="hint">Nothing missing. Nice.</span>';
}

/* ---------- actions ---------- */
async function tailor() {
  const jd = $("#jd").value.trim();
  if (jd.length < 40) { status("Paste a job description first (at least a few lines).", true); return; }
  localStorage.setItem(LS("jd"), jd);
  if (!$("#role").value.trim()) $("#role").value = detectRole(jd);
  if (!$("#company").value.trim()) $("#company").value = detectCompany(jd);
  S.jdTerms = analyse(jd); S.hidden.clear();
  if (S.mode === "kw") {
    S.view = tailorKeywords(jd); render(); report(); const t = autoFit(); status(`Tailored for ${$("#role").value || "this role"}.${t} Click any line to edit it, then download.`);
    return;
  }
  const go = $("#go"); go.disabled = true; status("Asking the AI to rewrite your resume for this JD… this takes 10 to 40 seconds.");
  try {
    const a = await callAI(aiPrompt(jd));
    S.view = mergeAI(a);
    if ($("#role").value.trim() && !a.headline) S.view.headline = $("#role").value.trim();
    render(); report(a.notes ? "Gap: " + a.notes : ""); autoFit();
    status("AI rewrite done. Check every line is true for you, edit anything, then download.");
  } catch (e) {
    status((e.message || "Something went wrong.") + (e instanceof TypeError ? " (Network error: check the key and model name.)" : ""), true);
  } finally { go.disabled = false; }
}
function setMode(m) {
  S.mode = m; localStorage.setItem(LS("mode"), m);
  $("#m-kw").setAttribute("aria-pressed", m === "kw"); $("#m-ai").setAttribute("aria-pressed", m === "ai");
  $("#ai").classList.toggle("on", m === "ai");
  $("#m-hint").textContent = m === "kw"
    ? "Reorders your skills, bullets and projects so the best matches to the JD come first, and writes a role-focused summary. Uses only facts from your resume."
    : "Rewrites your summary, skills and bullets in the JD's language using only facts from your resume. Your JD and resume go straight from this browser to the provider you choose.";
}
function setProv() {
  const p = $("#prov").value; localStorage.setItem(LS("prov"), p);
  $("#model").value = localStorage.getItem(LS("model." + p)) || MODELS[p];
  $("#key").value = localStorage.getItem(LS("key." + p)) || "";
  $("#remember").checked = !!localStorage.getItem(LS("key." + p));
  $("#key-hint").innerHTML = p === "gemini"
    ? 'Get a free key at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>. Free-tier requests may be used by Google to improve its models.'
    : 'Get a key at <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">Claude Console</a>. Paid per use, a tailoring costs a few cents.';
}
function saveKey() {
  const p = $("#prov").value;
  if ($("#remember").checked && $("#key").value.trim()) localStorage.setItem(LS("key." + p), $("#key").value.trim()); else localStorage.removeItem(LS("key." + p));
}
function download() {
  const co = $("#company").value.trim().replace(/[^\w]+/g, "_").replace(/^_|_$/g, "");
  const old = document.title; document.title = "Visist_Tallam_Resume" + (co ? "_" + co : "");
  const hl = $("#hl").checked; $("#page").classList.add("nohl");
  window.print();
  document.title = old; $("#page").classList.toggle("nohl", !hl);
}

/* ---------- wire up ---------- */
const theme = localStorage.getItem(LS("theme")); if (theme) document.documentElement.dataset.theme = theme;
$("#theme").onclick = () => { const d = document.documentElement, dark = d.dataset.theme ? d.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; d.dataset.theme = dark ? "light" : "dark"; localStorage.setItem(LS("theme"), d.dataset.theme); };
$("#m-kw").onclick = () => setMode("kw"); $("#m-ai").onclick = () => setMode("ai");
$("#prov").value = localStorage.getItem(LS("prov")) || "gemini"; $("#prov").onchange = setProv; setProv();
$("#model").onchange = () => localStorage.setItem(LS("model." + $("#prov").value), $("#model").value.trim());
$("#key").onchange = saveKey; $("#remember").onchange = saveKey;
$("#go").onclick = tailor;
$("#reset").onclick = () => { S.view = null; S.jdTerms = []; S.hidden.clear(); S.extra = []; $("#role").value = ""; $("#company").value = ""; autoFit(); report(); status("Back to your master resume."); };
$("#pdf").onclick = download;
$("#hl").onchange = () => $("#page").classList.toggle("nohl", !$("#hl").checked);
if (!TPLS.some(x => x[0] === S.tpl)) S.tpl = "modern";
$("#gallery").innerHTML = TPLS.map(([id, n, d]) => `<button class="tcard" role="radio" data-tpl="${id}" aria-checked="${id === S.tpl}"><div class="tthumb" inert></div><span>${n}</span><small>${d}</small></button>`).join("");
$("#gallery").onclick = e => { const b = e.target.closest(".tcard"); if (b) pickTpl(b.dataset.tpl); };
$("#sw").innerHTML = COLORS.map(c => `<button style="background:${c}" data-c="${c}" aria-label="Accent ${c}" aria-pressed="${c === S.ac}"></button>`).join("");
$("#sw").onclick = e => { const c = e.target.dataset?.c; if (!c) return; S.ac = c; localStorage.setItem(LS("ac"), c); $("#sw").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === c)); render(); };
const rng = (id, key) => { const el = $("#" + id); el.value = S[key]; $("#" + id + "v").textContent = S[key]; el.oninput = () => { S[key] = S.pref[key] = +el.value; $("#" + id + "v").textContent = el.value; localStorage.setItem(LS(key), el.value); render(); }; };
rng("nb", "nb"); rng("np", "np");
$("#secs").innerHTML = SECS.map(([k, n]) => `<label class="ck"><input type="checkbox" data-s="${k}" ${S.secs[k] ? "checked" : ""}> ${n}</label>`).join("");
$("#secs").onchange = e => { const k = e.target.dataset.s; S.secs[k] = e.target.checked ? 1 : 0; S.hidden.delete("sec:" + k); S.autoOff.delete(k); localStorage.setItem(LS("secs"), JSON.stringify(S.secs)); render(); };
$("#page").addEventListener("click", e => { const b = e.target.closest("[data-hide]"); if (!b) return; const id = b.dataset.hide; if (id.startsWith("sec:")) { const k = id.slice(4); S.secs[k] = 0; const cb = document.querySelector(`[data-s="${k}"]`); if (cb) cb.checked = false; } else S.hidden.add(id); render(); });
$("#miss").addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (!b) return; S.extra.push(b.dataset.add); render(); report(); });
$("#page").addEventListener("input", () => requestAnimationFrame(fit));
addEventListener("resize", fit);
$("#jd").value = localStorage.getItem(LS("jd")) || "";
setMode(S.mode);
render();
document.fonts?.ready.then(autoFit);
})();
