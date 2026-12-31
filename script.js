/* ============================================================
   ✏️ CONTENT — edit everything about the site here.
   Add real screenshots with `img: "assets/yourfile.png"` on a project.
   ============================================================ */
const DATA = {
  expertise: {
    "Frontend Development": ["React.js","JavaScript (ES6+)","TypeScript","Next.js","HTML5","CSS3","Tailwind CSS","Vite","Responsive Web Design"],
    "Backend Development": ["Java","Spring Boot","Node.js","Express.js","RESTful APIs","Strapi","Backend Architecture","API Integration"],
    "Databases & ORM": ["PostgreSQL","MySQL","SQLite","Prisma ORM","Database Design","SQL"],
    "Tools & Deployment": ["Git & GitHub","Docker","Linux","cPanel","PM2","WordPress","Application Deployment","Server Configuration"],
    "Professional Capabilities": ["Full-Stack Applications","Corporate Websites","Enterprise Software","Banking System Integration","Business Process Automation","Database-Driven Apps","UI/UX Implementation","Technical Problem Solving"]
  },
  job: [
    ["Banking Middleware & Integrations", ["Developed backend middleware services using Java and Spring Boot.","Worked on Efoyta and E-Birr integration projects.","Contributed to backend services and API-based communication."]],
    ["Enterprise Business Applications", ["Related Party System supporting regulatory requirements.","IT and HR support applications.","Compliance ticketing system.","Invoice and receipt management system.","MIS file management solution."]],
    ["Corporate Web Development", ["Contributed to the development of corporate websites.","Worked on frontend and backend implementation.","Developed digital content and marketing materials.","Supported website maintenance and improvements."]]
  ],
  career: [
    { role:"Application Officer", co:"Wegagen Capital Investment Bank S.C.", when:"April 2025 — Present", logo:"assets/logo-wegagen-capital.png", cur:true,
      pts:["Developing and supporting digital solutions, corporate web platforms and business applications within investment banking."] },
    { role:"Software Engineer", co:"Wegagen Bank", when:"March 2023 — April 2025", logo:"assets/logo-wegagen-bank.jpg",
      pts:["Software development in banking and financial technology: middleware, integrations and enterprise applications.","Backend and management work on the bank's website."] },
    { role:"Assistant Lecturer", co:"Dire Dawa University", when:"March 2021 — March 2023", logo:"assets/logo-ddu.jpg",
      pts:["Taught and supported students in the university's academic programs, building a strong foundation in software and problem solving."] }
  ],
  projects: [
    { n:"01", title:"Wegagen Capital Corporate Website", cat:"Corporate Website", kind:"Professional project", status:["Live","live"],
      desc:"A corporate digital platform developed to establish and communicate the company's identity, services, and investment opportunities.",
      did:["Frontend and backend development.","Corporate information architecture.","Website interface implementation.","Digital marketing graphics and social media materials."],
      tech:["Web technologies","Frontend","Backend"], link:["Visit live website ↗","https://wegagencapital.com.et"] },
    { n:"02", title:"Wegagen Bank Website — Backend & Management", cat:"Corporate Website", kind:"Professional project", status:["Live","live"],
      desc:"Backend and content-management capabilities behind the Wegagen Bank public website.",
      did:["Backend development.","Website management and administration features."],
      tech:["Backend","CMS / Management"], link:["Visit live website ↗","https://wegagen.com/"] },
    { n:"02", title:"Create Wealth Global — Client Website", cat:"Corporate Website", kind:"Client project", status:["Live","live"],
      desc:"A professional personal-brand website built for a client — an entrepreneur and capital markets leader — presenting their profile and credibility online.",
      did:["Website design and development for a client.","Responsive, professional presentation of the client's brand."],
      tech:["Web development","Responsive design"], link:["Visit live website ↗","https://createwealthglobal.com/"] },
    { n:"02", title:"Banking Middleware & Digital Integrations", cat:"FinTech", kind:"Professional project", status:["Confidential case study","conf"],
      desc:"Backend middleware and integration solutions supporting digital banking services and communication between financial systems.",
      did:["Spring Boot middleware development.","API integration.","Backend service implementation.","Support for Efoyta and E-Birr integration projects."],
      tech:["Java","Spring Boot","REST APIs"] },
    { n:"03", title:"Enterprise Business Applications", cat:"Enterprise", kind:"Professional project", status:["Confidential case study","conf"],
      desc:"A collection of internal business applications developed to support organizational operations and improve business processes.",
      did:["Related Party System.","IT and HR Support Applications.","Compliance Ticketing System.","Invoice and Receipt Management System.","MIS File Management System."],
      tech:["Java","Spring Boot","WordPress","JavaScript","Databases"], warn:"Some implementations are internal and cannot be publicly demonstrated because of confidentiality." },
    { n:"04", title:"OCR Document Processing Application", cat:"Web Application", kind:"Web application", status:["Live","live"],
      desc:"A web-based document processing solution integrating frontend functionality with backend document extraction services.",
      did:["Frontend implementation.","Backend API integration.","Document extraction workflow.","Application communication and integration."],
      tech:["Frontend","REST APIs","Backend services"], link:["Open application ↗","https://front.ocr.wegagencapital.com.et"] },
    { n:"05", title:"Hotel Management System", cat:"Business Management", kind:"Independent project", status:["Independent project","ind"],
      desc:"A comprehensive hotel management application designed to organize hotel operations through an integrated digital platform.",
      did:["Administrative management.","Hotel operational workflows.","Database-driven application modules.","Structured management interfaces."],
      tech:["React","TypeScript","Express.js","Tailwind CSS","PostgreSQL"] },
    { n:"06", title:"Shopflow – Business Management Platform", cat:"Business Management", kind:"Independent project", status:["Independent project","ind"],
      desc:"A web-based business management platform designed to streamline sales, inventory, and daily operational activities.",
      did:["Product and inventory management.","Sales management.","Cashier operations.","Administrative management.","Role-based access control."],
      tech:["Next.js","Prisma ORM","PostgreSQL"] },
    { n:"07", title:"Let'sBid – Online Bidding Platform", cat:"Web Application", kind:"Product concept", status:["Concept · in planning","plan"],
      desc:"An online bidding platform designed to support transparent, competitive, real-time bidding through a web application.",
      did:["Planned: live bidding.","Planned: minimum bid increment management.","Planned: auction countdown management.","Planned: automatic auction closing.","Planned: winner identification and historical bidding records."],
      tech:["Modern web technologies","Backend services","Databases"] }
  ],
  services: [
    ["🧩","Custom Web Application Development","Developing tailored web applications that address specific business requirements and operational challenges."],
    ["🏢","Corporate Website Development","Building modern, responsive, and professional corporate websites that strengthen brand identity and online presence."],
    ["⚙️","Backend & API Development","Designing dependable backend services, REST APIs, and system integrations using Java, Spring Boot, and Node.js."],
    ["📦","Business Management Systems","Developing digital platforms for managing business operations, workflows, inventory, sales, and organizational processes."],
    ["🎨","Frontend Development","Creating responsive, intuitive, and user-friendly interfaces using React.js and modern frontend technologies."],
    ["🔗","System Integration & Automation","Connecting systems, automating business processes, and reducing repetitive manual operations."]
  ],
  steps: [
    ["Understand","Analyze the business problem and requirements."],
    ["Plan","Define the architecture, technologies, and implementation strategy."],
    ["Design","Create intuitive and professional user experiences."],
    ["Develop","Implement frontend, backend, databases, and integrations."],
    ["Test","Validate functionality, reliability, and performance."],
    ["Deploy","Deliver and deploy the solution."],
    ["Improve","Maintain, optimize, and enhance the application."]
  ],
  roles: ["Full-Stack Software Developer","React.js Specialist","Spring Boot Developer","Digital Solutions Engineer"],
  email: "adoniasandarge@gmail.com"
};

DATA.projects.forEach((p, i) => p.n = String(i + 1).padStart(2, "0"));
/* ============================ ENGINE ============================ */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const li = a => a.map(x => `<li>${x}</li>`).join("");
$("#year").textContent = new Date().getFullYear();

$("#expertiseGrid").innerHTML = Object.entries(DATA.expertise).map(([g, l]) =>
  `<div class="card reveal"><h3>${g}</h3><div class="pills">${l.map(t => `<span>${t}</span>`).join("")}</div></div>`).join("");
$("#timeline").innerHTML = DATA.career.map(c => `
  <div class="tl reveal"><div class="logo-box"><img src="${c.logo}" alt="${c.co} logo" loading="lazy"></div>
  <div class="card"><div class="when mono">${c.when}${c.cur ? ' <span class="status live">Current</span>' : ""}</div>
  <h3>${c.role}</h3><p class="co">${c.co}</p><ul class="dot">${li(c.pts)}</ul></div></div>`).join("");
$("#jobGrid").innerHTML = DATA.job.map(([h, l]) => `<div class="card"><h3>${h}</h3><ul class="dot">${li(l)}</ul></div>`).join("");
$("#serviceGrid").innerHTML = DATA.services.map(([i, h, d]) => `<div class="card reveal"><div class="ico">${i}</div><h3>${h}</h3><p>${d}</p></div>`).join("");
$("#steps").innerHTML = DATA.steps.map(([h, d]) => `<li class="reveal"><b>${h}</b><span>${d}</span></li>`).join("");

const cats = ["All", ...new Set(DATA.projects.map(p => p.cat))];
$("#filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("");
$("#projectGrid").innerHTML = DATA.projects.map(p => `
  <article class="project tilt reveal" data-cat="${p.cat}">
    <div class="shot">${p.img ? `<img src="${p.img}" alt="${p.title} screenshot" loading="lazy">` :
      `<div class="mock"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`}<span class="big">${p.n}</span></div>
    <div class="pbody">
      <div class="meta"><span class="cat">${p.cat} · ${p.kind}</span><span class="status ${p.status[1]}">${p.status[0]}</span></div>
      <h3>${p.title}</h3><p>${p.desc}</p>
      <h4>${p.title.startsWith("Let") ? "Planned functionality" : "My contributions"}</h4><ul class="dot">${li(p.did)}</ul>
      ${p.warn ? `<p class="warn">${p.warn}</p>` : ""}
      <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      ${p.link ? `<a class="plink" href="${p.link[1]}" target="_blank" rel="noopener">${p.link[0]}</a>` : ""}
    </div>
  </article>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
  $$(".project").forEach(p => p.classList.toggle("hide", b.dataset.c !== "All" && p.dataset.cat !== b.dataset.c));
});

// Typing
(() => { const el = $("#typed"); let r = 0, c = 0, del = false;
  (function tick() { const w = DATA.roles[r]; el.textContent = w.slice(0, c += del ? -1 : 1);
    let t = del ? 35 : 80;
    if (!del && c === w.length) { del = true; t = 1600; } else if (del && c === 0) { del = false; r = (r + 1) % DATA.roles.length; t = 350; }
    setTimeout(tick, t); })(); })();

// Reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

// Progress + active nav
const nav = $("#nav"), links = $$("#navLinks a:not(.hire)").filter(a => a.getAttribute("href").startsWith("#")), secs = links.map(a => $(a.getAttribute("href")));
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = scrollY / (h.scrollHeight - innerHeight) * 100 + "%";
  const y = scrollY + 140;
  links.forEach((a, i) => a.classList.toggle("active", secs[i].offsetTop <= y && secs[i].offsetTop + secs[i].offsetHeight > y));
}, { passive: true });
$("#burger").onclick = () => nav.classList.toggle("open");
$$("#navLinks a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Hero glow, tilt, magnetic
const hero = $("#home"), glow = $("#glow");
hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); glow.style.left = e.clientX - r.left + "px"; glow.style.top = e.clientY - r.top + "px"; });
document.addEventListener("pointermove", e => {
  const t = e.target.closest?.(".tilt");
  if (t) { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    t.style.transform = `perspective(900px) rotateX(${(.5 - y) * 8}deg) rotateY(${(x - .5) * 8}deg)`; }
  const m = e.target.closest?.(".magnetic");
  if (m) { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; }
});
document.addEventListener("pointerout", e => { const t = e.target.closest?.(".tilt, .magnetic"); if (t && !t.contains(e.relatedTarget)) t.style.transform = ""; });

// Form -> mailto
$("#form").addEventListener("submit", e => { e.preventDefault(); const d = new FormData(e.target);
  location.href = `mailto:${DATA.email}?subject=${encodeURIComponent("Portfolio inquiry from " + d.get("name"))}&body=${encodeURIComponent(d.get("message") + "\n\n— " + d.get("name") + " (" + d.get("email") + ")")}`; });

// Command palette
const pal = $("#palette"), inp = $("#palInput"), list = $("#palList");
const go = h => $(h).scrollIntoView();
const cmds = [["About","#about"],["Expertise","#expertise"],["Experience","#experience"],["Projects","#projects"],["Services","#services"],["Contact","#contact"]].map(([n, h]) => [n, () => go(h)])
  .concat([["Open GitHub", () => open("https://github.com/saducandy")], ["Open LinkedIn", () => open("https://linkedin.com/in/hielav")]]);
let sel = 0, shown = cmds;
const render = () => list.innerHTML = shown.map((c, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}">${c[0]}</li>`).join("");
const openPal = () => { pal.hidden = false; inp.value = ""; shown = cmds; sel = 0; render(); inp.focus(); };
const closePal = () => pal.hidden = true, run = i => { const c = shown[i]; if (c) { closePal(); c[1](); } };
inp.oninput = () => { shown = cmds.filter(c => c[0].toLowerCase().includes(inp.value.toLowerCase())); sel = 0; render(); };
list.onclick = e => { const l = e.target.closest("li"); if (l) run(+l.dataset.i); };
pal.onclick = e => { if (e.target === pal) closePal(); };
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPal(); }
  else if (!pal.hidden) {
    if (e.key === "Escape") closePal();
    if (e.key === "ArrowDown") { sel = (sel + 1) % shown.length; render(); }
    if (e.key === "ArrowUp") { sel = (sel - 1 + shown.length) % shown.length; render(); }
    if (e.key === "Enter") run(sel);
  }
});

// Hero particle network
const cv = $("#bg"), ctx = cv.getContext("2d"); let W, H, P = [], mouse = { x: -999, y: -999 };
const resize = () => { W = cv.width = hero.offsetWidth; H = cv.height = hero.offsetHeight;
  P = Array.from({ length: Math.min(100, Math.floor(W * H / 14000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 })); };
addEventListener("resize", resize); resize();
hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
(function frame() {
  ctx.clearRect(0, 0, W, H);
  for (const p of P) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
    const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy); if (d < 140) { p.x += dx / d * 1.6; p.y += dy / d * 1.6; }
    ctx.fillStyle = "rgba(147,197,253,.7)"; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill(); }
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
    const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
    if (d < 130) { ctx.strokeStyle = `rgba(214,168,79,${(1 - d / 130) * .28})`; ctx.beginPath(); ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[j].x, P[j].y); ctx.stroke(); } }
  requestAnimationFrame(frame);
})();
