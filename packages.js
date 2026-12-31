const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const li = a => a.map(x => `<li>${x}</li>`).join("");
$("#year").textContent = new Date().getFullYear();

/* ✏️ Edit the offer here */
const INCLUDED = [
  ["🎨", "Design & Layout", ["Modern, professional custom design", "Your logo, colors and brand style", "Fully responsive: phone, tablet, desktop", "Works in all major browsers"]],
  ["📄", "Standard Website Pages", ["Home page", "About your business", "Services / products", "Contact page and similar standard pages"]],
  ["📞", "Contact & Communication", ["Click-to-call phone button", "Email link", "WhatsApp / Telegram chat buttons", "Google Maps location embedded", "Social media links"]],
  ["🖼️", "Content & Media", ["Image gallery", "Embedded YouTube / video", "Testimonials section", "FAQ section", "Clean typography and icons"]],
  ["✨", "Look & Feel", ["Smooth scrolling and tasteful animations", "Fast loading, optimized images", "Favicon (browser tab icon)", "Easy-to-read, mobile-first layout"]],
  ["🔍", "Be Found on Google", ["Search-engine (SEO) basics: titles & descriptions", "Social share previews (WhatsApp, Facebook)", "Sitemap for Google", "Google Analytics connection (optional)"]],
  ["🌐", "Hosting & Domain", ["Hosting on my server — no cost to you", "Domain name — no cost to you", "Free HTTPS security (SSL padlock)", "Site set up, tested and launched for you"]],
  ["🤝", "Service", ["Free discussion of your requirements", "Revisions until the content is right", "Walkthrough after launch", "Honest advice on what you actually need"]]
];
$("#incGrid").innerHTML = INCLUDED.map(([i, h, l]) => `<div class="card reveal"><div class="ico">${i}</div><h3>${h}</h3><ul class="dot">${li(l)}</ul></div>`).join("");

const STEPS = [
  ["Talk", "You tell me about your business and what you need. Free, no obligation."],
  ["Agree", "I confirm what is included and the price in writing. Extras are agreed before they start."],
  ["Provide", "You send your logo, text and photos (I can help organize them)."],
  ["Build", "I design and build your website and show it to you."],
  ["Review", "You check it. I make corrections until you are happy."],
  ["Launch", "Your website goes live on my hosting with your domain and HTTPS."],
  ["Support", "Monthly support keeps it online and looked after."]
];
$("#steps").innerHTML = STEPS.map(([h, d]) => `<li class="reveal"><b>${h}</b><span>${d}</span></li>`).join("");

const FAQ = [
  ["Why is it only 1,000 ETB? Is this a scam?", "No. The price is low because the package is a static website (no database or back-end), and I host it myself so you pay no server or domain costs. You can verify me: my portfolio is at portfolio.hielav.com, I work in the banking sector, and I've built live websites you can open right now."],
  ["Are there hidden costs?", "No. The package price and the monthly support fee are the only costs. If you want something outside the package, I will quote it and you decide — nothing is added without your agreement."],
  ["What does 'static website' mean?", "A website that shows information — pages, photos, videos, maps, contact buttons — without a database or login system behind it. It loads fast, is very secure, and is perfect for most small businesses that need an online presence."],
  ["What if I want a contact form, online shop or admin panel?", "Those need a back-end, so they are extras. Tell me what you need and I'll give you a fair price before starting."],
  ["Do I own my website?", "You get a complete website built for your business. Ask me about hosting and handover options and I will explain clearly."],
  ["What does the 100 ETB monthly support cover?", "Keeping your site online on my hosting, the HTTPS certificate, help if something stops working, and small content updates."],
  ["Can I see examples of your work?", "Yes — visit portfolio.hielav.com, or open the live websites listed above."]
];
$("#faqList").innerHTML = FAQ.map(([q, a]) => `<details class="reveal"><summary>${q}</summary><p>${a}</p></details>`).join("");

// reveal, progress, nav
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));
addEventListener("scroll", () => { const h = document.documentElement; $("#progress").style.width = scrollY / (h.scrollHeight - innerHeight) * 100 + "%"; }, { passive: true });
$("#burger").onclick = () => $("#nav").classList.toggle("open");
$$("#navLinks a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));
document.addEventListener("pointermove", e => { const m = e.target.closest?.(".magnetic"); if (m) { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; } });
document.addEventListener("pointerout", e => { const t = e.target.closest?.(".magnetic"); if (t && !t.contains(e.relatedTarget)) t.style.transform = ""; });

addEventListener("beforeprint", () => $$("details").forEach(d => d.open = true));
