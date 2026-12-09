/* ============================================================
   ✏️  EDIT YOUR DETAILS HERE — everything on the site comes from this object
   ============================================================ */
const ME = {
  name: "Your Name",
  initials: "YN",
  roles: ["Full-Stack Developer", "Backend Architect", "Frontend Craftsman", "Problem Solver"],
  tagline: "I design, build and ship fast, scalable web applications — from pixel-perfect interfaces to robust APIs and cloud infrastructure.",
  about1: "I'm a professional full-stack software developer who loves turning complex problems into clean, reliable products. I care about performance, accessibility and maintainable code.",
  about2: "When I'm not coding you'll find me exploring new technologies, contributing to open source, and mentoring other developers.",
  stats: [["5+", "Years experience"], ["30+", "Projects shipped"], ["15+", "Happy clients"]],
  email: "you@example.com",
  contactText: "I'm open to new opportunities and interesting projects. Have an idea or a question? My inbox is always open.",
  socials: [
    ["GitHub", "https://github.com/saducandy"],
    ["LinkedIn", "https://linkedin.com/in/your-handle"],
    ["Email", "mailto:you@example.com"]
  ],
  skills: {
    "Frontend": [["JavaScript / TypeScript", 92], ["React / Next.js", 90], ["HTML & CSS", 95]],
    "Backend": [["Node.js / Express", 90], ["Python / Django", 80], ["REST & GraphQL", 88]],
    "Data & DevOps": [["PostgreSQL / MongoDB", 85], ["Docker / CI-CD", 80], ["AWS / Cloud", 75]]
  },
  tech: ["TypeScript","React","Next.js","Node.js","Express","NestJS","Python","Django","PostgreSQL","MongoDB","Redis","GraphQL","Docker","Kubernetes","AWS","Git","Tailwind","Jest"],
  projects: [
    { title: "SaaS Dashboard", icon: "📊", cat: "Web App", desc: "Real-time analytics platform with role-based access, charts and subscription billing.", tags: ["React","Node","PostgreSQL"], demo: "#", code: "#" },
    { title: "E-Commerce Platform", icon: "🛒", cat: "Web App", desc: "Headless storefront with cart, payments, inventory and an admin back-office.", tags: ["Next.js","Stripe","MongoDB"], demo: "#", code: "#" },
    { title: "Realtime Chat API", icon: "💬", cat: "Backend", desc: "Scalable WebSocket service handling thousands of concurrent connections.", tags: ["Node","Redis","Docker"], demo: "#", code: "#" },
    { title: "Task Manager Mobile", icon: "📱", cat: "Mobile", desc: "Cross-platform productivity app with offline sync and push notifications.", tags: ["React Native","GraphQL"], demo: "#", code: "#" },
    { title: "CI/CD Toolkit", icon: "⚙️", cat: "DevOps", desc: "Pipeline templates that cut deployment time by 70% across teams.", tags: ["GitHub Actions","Docker","AWS"], demo: "#", code: "#" },
    { title: "AI Notes Assistant", icon: "🧠", cat: "Web App", desc: "Smart note-taking tool with semantic search and automatic summaries.", tags: ["Python","FastAPI","React"], demo: "#", code: "#" }
  ],
  experience: [
    { role: "Senior Full-Stack Developer", co: "Company Name", when: "2022 — Present", pts: ["Lead development of core product features used by 100k+ users.", "Introduced automated testing and CI/CD, reducing production bugs by 40%.", "Mentor a team of 4 junior developers."] },
    { role: "Full-Stack Developer", co: "Another Company", when: "2020 — 2022", pts: ["Built and maintained REST and GraphQL APIs in Node.js.", "Migrated a legacy monolith to microservices on AWS.", "Collaborated closely with designers to ship polished UIs."] },
    { role: "Junior Developer", co: "First Company", when: "2018 — 2020", pts: ["Developed responsive websites and internal tools.", "Learned best practices in code review, Agile and version control."] }
  ]
};

/* ============================ ENGINE ============================ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Bind text
$$("[data-bind]").forEach(el => el.textContent = ME[el.dataset.bind]);
document.title = `${ME.name} — Full-Stack Developer`;
$("#year").textContent = new Date().getFullYear();
$("#heroSocials").innerHTML = ME.socials.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");
$("#stats").innerHTML = ME.stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

// Skills
$("#skillGrid").innerHTML = Object.entries(ME.skills).map(([g, list]) => `
  <div class="skill-card reveal"><h3>${g}</h3>${list.map(([n, v]) =>
  `<div class="bar"><div><span>${n}</span><span>${v}%</span></div><div class="track"><div class="fill" data-w="${v}"></div></div></div>`).join("")}</div>`).join("");
const items = ME.tech.map(t => `<span>${t}</span>`).join("");
$("#marquee").innerHTML = `<div class="marquee-track">${items}${items}</div>`;

// Projects + filters
const cats = ["All", ...new Set(ME.projects.map(p => p.cat))];
$("#filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("");
$("#projectGrid").innerHTML = ME.projects.map(p => `
  <article class="project tilt reveal" data-cat="${p.cat}">
    <div class="ico">${p.icon}</div><h3>${p.title}</h3><p>${p.desc}</p>
    <div class="tags">${p.tags.map(t => `<span>#${t}</span>`).join("")}</div>
    <div class="links"><a href="${p.demo}">Live demo ↗</a><a href="${p.code}">Source ↗</a></div>
  </article>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
  $$(".project").forEach(p => p.classList.toggle("hide", b.dataset.c !== "All" && p.dataset.cat !== b.dataset.c));
});

// Timeline
$("#timeline").innerHTML = ME.experience.map(j => `
  <div class="job reveal"><h3>${j.role} <span>@ ${j.co}</span></h3><div class="when">${j.when}</div>
  <ul>${j.pts.map(p => `<li>${p}</li>`).join("")}</ul></div>`).join("");

// Code card
$("#codeBlock").innerHTML =
`<span class="k">const</span> <span class="f">developer</span> = {
  name: <span class="s">"${ME.name}"</span>,
  role: <span class="s">"${ME.roles[0]}"</span>,
  stack: [<span class="s">"${ME.tech.slice(0, 4).join('", "')}"</span>],
  coffee: <span class="k">true</span>,
  <span class="f">hireMe</span>() {
    <span class="k">return</span> <span class="s">"Let's build something great"</span>;
  }
};`;

// Typing effect
(() => {
  const el = $("#typed"); let r = 0, c = 0, del = false;
  (function tick() {
    const w = ME.roles[r];
    el.textContent = w.slice(0, c += del ? -1 : 1);
    let t = del ? 40 : 85;
    if (!del && c === w.length) { del = true; t = 1500; }
    else if (del && c === 0) { del = false; r = (r + 1) % ME.roles.length; t = 400; }
    setTimeout(tick, t);
  })();
})();

// Scroll reveal + skill bars
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$(".fill", e.target).forEach(f => f.style.width = f.dataset.w + "%");
  io.unobserve(e.target);
}), { threshold: .15 });
$$(".reveal").forEach(el => io.observe(el));

// Progress bar, nav state, active link
const nav = $("#nav"), links = $$("#navLinks a"), secs = links.map(a => $(a.getAttribute("href")));
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (scrollY / (h.scrollHeight - innerHeight) * 100) + "%";
  const y = scrollY + 140;
  links.forEach((a, i) => a.classList.toggle("active", secs[i].offsetTop <= y && secs[i].offsetTop + secs[i].offsetHeight > y));
}, { passive: true });
$("#burger").onclick = () => nav.classList.toggle("open");
links.forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Theme
const root = document.documentElement;
const setTheme = t => { root.dataset.theme = t; localStorage.setItem("theme", t); };
setTheme(localStorage.getItem("theme") || "dark");
const toggleTheme = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");
$("#theme").onclick = toggleTheme;

// Cursor glow, tilt, spotlight, magnetic buttons
const glow = $("#glow");
addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
document.addEventListener("pointermove", e => {
  const t = e.target.closest?.(".tilt");
  if (t) {
    const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    t.style.transform = `perspective(900px) rotateX(${(.5 - y) * 12}deg) rotateY(${(x - .5) * 12}deg) translateZ(0)`;
    t.style.setProperty("--mx", x * 100 + "%"); t.style.setProperty("--my", y * 100 + "%");
  }
  const m = e.target.closest?.(".magnetic");
  if (m) { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; }
});
document.addEventListener("pointerout", e => {
  const t = e.target.closest?.(".tilt, .magnetic");
  if (t && !t.contains(e.relatedTarget)) t.style.transform = "";
});

// Contact form -> mailto
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = `mailto:${ME.email}?subject=${encodeURIComponent("Portfolio inquiry from " + d.get("name"))}&body=${encodeURIComponent(d.get("message") + "\n\n— " + d.get("name") + " (" + d.get("email") + ")")}`;
});

// Command palette
const pal = $("#palette"), inp = $("#palInput"), list = $("#palList");
const cmds = [["About", () => go("#about")], ["Skills", () => go("#skills")], ["Projects", () => go("#projects")],
  ["Experience", () => go("#experience")], ["Contact", () => go("#contact")], ["Toggle theme", toggleTheme],
  ["Confetti 🎉", () => burst()]];
const go = h => $(h).scrollIntoView();
let sel = 0, shown = cmds;
const render = () => list.innerHTML = shown.map((c, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}">${c[0]}</li>`).join("");
const openPal = () => { pal.hidden = false; inp.value = ""; shown = cmds; sel = 0; render(); inp.focus(); };
const closePal = () => pal.hidden = true;
const run = i => { const c = shown[i]; if (c) { closePal(); c[1](); } };
inp.oninput = () => { shown = cmds.filter(c => c[0].toLowerCase().includes(inp.value.toLowerCase())); sel = 0; render(); };
list.onclick = e => { const li = e.target.closest("li"); if (li) run(+li.dataset.i); };
pal.onclick = e => { if (e.target === pal) closePal(); };
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPal(); }
  else if (e.key === "~" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) openPal();
  else if (!pal.hidden) {
    if (e.key === "Escape") closePal();
    if (e.key === "ArrowDown") { sel = (sel + 1) % shown.length; render(); }
    if (e.key === "ArrowUp") { sel = (sel - 1 + shown.length) % shown.length; render(); }
    if (e.key === "Enter") run(sel);
  }
});

/* ===== Canvas: interactive particle network ===== */
const cv = $("#bg"), ctx = cv.getContext("2d");
let W, H, P = [], mouse = { x: -999, y: -999 }, parts = [];
const resize = () => {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  P = Array.from({ length: Math.min(110, Math.floor(W * H / 14000)) }, () =>
    ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 }));
};
addEventListener("resize", resize); resize();
addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
function frame() {
  ctx.clearRect(0, 0, W, H);
  const light = root.dataset.theme === "light", rgb = light ? "90,70,200" : "140,120,255";
  for (const p of P) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
    const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
    if (d < 140) { p.x += dx / d * 1.6; p.y += dy / d * 1.6; }
    ctx.fillStyle = `rgba(${rgb},.7)`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
  }
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
    const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
    if (d < 130) { ctx.strokeStyle = `rgba(${rgb},${(1 - d / 130) * .3})`; ctx.beginPath(); ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[j].x, P[j].y); ctx.stroke(); }
    }
  for (let i = parts.length - 1; i >= 0; i--) {
    const q = parts[i]; q.x += q.vx; q.y += q.vy; q.vy += .12; q.life--;
    ctx.fillStyle = q.c; ctx.fillRect(q.x, q.y, 6, 6);
    if (q.life < 0) parts.splice(i, 1);
  }
  requestAnimationFrame(frame);
}
function burst() {
  for (let i = 0; i < 160; i++) parts.push({ x: W / 2, y: H / 2, vx: (Math.random() - .5) * 18, vy: Math.random() * -16,
    life: 90 + Math.random() * 40, c: ["#7c5cff", "#00e0c6", "#ff5c9d", "#ffc857"][i % 4] });
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) frame();
addEventListener("click", e => { if (e.target.closest("#logo")) burst(); });
