const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };
const external = (text, href) => el("a", { className: "btn", textContent: text, href, target: "_blank", rel: "noopener" });
const todo = text => el("span", { className: "todo", textContent: "TODO: " + text });

// Skills (the list is doubled so the marquee loops without a gap)
function skillCard(s) {
  let level = todo("add level");
  if (typeof s.level === "number") {
    level = el("div", { className: "bar" }, el("span"));
    level.firstChild.style.width = Math.min(100, Math.max(0, s.level)) + "%";
    level.setAttribute("role", "img"); level.setAttribute("aria-label", `${s.name}: ${s.level}%`);
  }
  return el("li", {}, el("small", { textContent: s.group }), el("h3", { textContent: s.name }), level);
}
DATA.skills.forEach(s => $("#skilllist").append(skillCard(s)));
if (!calm) DATA.skills.forEach(s => { const c = skillCard(s); c.setAttribute("aria-hidden", "true"); $("#skilllist").append(c); });

// Projects
DATA.projects.forEach(p => {
  const cover = p.image ? el("img", { className: "cover", src: p.image, alt: p.title + " screenshot", loading: "lazy" })
                        : el("div", { className: "cover", textContent: "TODO: screenshot" });
  const card = el("article", { className: "project" }, el("div", { className: "clip" }, cover),
    el("div", { className: "body" }, el("h3", { textContent: p.title }), el("p", { textContent: p.text }),
      el("ul", { className: "tags" }, ...p.tags.map(t => el("li", { textContent: t }))),
      p.github ? external("View on GitHub", p.github) : todo("GitHub link")));
  card.dataset.type = p.type.join(" ");
  $("#projectlist").append(card);
});

// Certificates
(DATA.certificates || []).forEach(c => {
  const link = c.file || c.image;
  $("#certlist").append(el("article", { className: "cert" },
    c.image ? el("img", { src: c.image, alt: c.title + " certificate", loading: "lazy" }) : null,
    el("div", { className: "body" }, el("h3", { textContent: c.title }),
      el("p", { textContent: [c.issuer, c.year].filter(Boolean).join(", ") }),
      link ? external("View certificate", link) : null)));
});
if ((DATA.certificates || []).length) $("#certificates").hidden = $("#certlink").hidden = false;
$$("main section:not([hidden]) .mark > span:first-child").forEach((n, i) => n.textContent = "+0" + (i + 1));

// Links, CV, year
[["GitHub", DATA.links.github], ["LinkedIn", DATA.links.linkedin], ["Instagram", DATA.links.instagram]]
  .forEach(([name, url]) => $("#social").append(el("li", {}, url ? external(name, url) : todo(name + " link"))));
if (DATA.cv) Object.assign($("#cv"), { href: DATA.cv, download: "", textContent: "Download CV" }).removeAttribute("aria-disabled");
const year = 2027;
$(".year").textContent = year;
$$(".yr").forEach(n => n.textContent = "© " + year);
$(".yn").textContent = year;

// Photo stands in front of the letters A R S H only (cutout layer is clipped to those letters)
const front = $(".shot.front"), nameText = $(".name span").firstChild;
function frontClip() {
  const r = document.createRange(); r.setStart(nameText, 4); r.setEnd(nameText, 8);
  const a = r.getBoundingClientRect(), s = front.getBoundingClientRect();
  front.style.clipPath = `inset(${Math.max(0, a.top - s.top)}px ${Math.max(0, s.right - a.right)}px ${Math.max(0, s.bottom - a.bottom)}px ${Math.max(0, a.left - s.left)}px)`;
}
addEventListener("resize", frontClip); addEventListener("load", frontClip);
if (document.fonts) document.fonts.ready.then(frontClip);
frontClip();

// Menu
const menu = $("#menu"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) setMenu(false); };
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Projects scroll sideways on large screens
const section = $("#projects"), track = $("#projectlist");
let distance = 0;
function layout() {
  const on = !calm && innerWidth > 760 && innerHeight > 600;
  section.classList.toggle("horizontal", on);
  track.style.transform = ""; section.style.height = "";
  if (on) {
    distance = Math.max(0, track.scrollWidth - innerWidth + 120);
    section.style.height = Math.max(innerHeight, 640) + distance + "px";
  }
  onScroll();
}

// Words sharpen as you scroll
const paragraphs = [...$$(".sharpen")];
if (!calm) paragraphs.forEach(p => p.replaceChildren(...p.textContent.split(" ").flatMap(w => [el("span", { textContent: w }), " "])));

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${scrollY / Math.max(1, max)})`;
  $("header").classList.toggle("solid", scrollY > innerHeight * 0.6);
  $("#top").classList.toggle("show", scrollY > 600);
  if (section.classList.contains("horizontal")) {
    const moved = Math.min(distance, Math.max(0, -section.getBoundingClientRect().top));
    track.style.transform = `translateX(${-moved}px)`;
  }
  paragraphs.forEach(p => {
    const words = p.querySelectorAll("span");
    const amount = (innerHeight * 0.92 - p.getBoundingClientRect().top) / (innerHeight * 0.55) * words.length;
    words.forEach((w, i) => w.classList.toggle("on", i < amount || scrollY >= max - 2));
  });
  let current = "home";
  $$("main section").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
  $$("#nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}
$$(".filters button").forEach(b => b.onclick = () => {
  $$(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
  $$(".project").forEach(c => c.hidden = b.dataset.filter !== "all" && !c.dataset.type.split(" ").includes(b.dataset.filter));
  layout();
  if (section.classList.contains("horizontal")) scrollTo({ top: section.offsetTop });
});
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", layout);
addEventListener("load", layout);
layout();

// Contact form
$("#form").onsubmit = async e => {
  e.preventDefault();
  const form = e.target, d = new FormData(form), status = $("#status");
  if (!DATA.formEndpoint) {
    const body = `${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`;
    location.href = `mailto:sudhagaransudharshan@gmail.com?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open. Press send there to deliver the message.";
    return;
  }
  status.textContent = "Sending...";
  try {
    const r = await fetch(DATA.formEndpoint, { method: "POST", body: d, headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error();
    form.reset(); status.textContent = "Message sent. Thank you!";
  } catch { status.textContent = "Message not sent. Please email me directly instead."; }
};

// Animations
if (!calm) {
  // Opening sequence
  document.documentElement.classList.add("loading");
  const words = ["CURIOUS.", "BUILDING.", "LEARNING."];
  words.forEach((w, i) => setTimeout(() => $("#loader span").textContent = w, i * 600 + 250));
  setTimeout(() => document.documentElement.classList.remove("loading"), 2700);

  // Fade and sharpen into view
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
  $$(".rows li, .contact > *").forEach(n => io.observe(n));

  // Typing effect
  const roles = ["IT Student", "Aspiring Software Engineer"];
  let w = 0, i = roles[0].length, del = true;
  (function type() {
    i += del ? -1 : 1;
    $("#typed").textContent = roles[w].slice(0, i);
    let wait = del ? 45 : 85;
    if (!del && i === roles[w].length) { del = true; wait = 1600; }
    else if (del && i === 0) { del = false; w = (w + 1) % roles.length; wait = 300; }
    setTimeout(type, wait);
  })();

  // Particles
  const canvas = $("#particles"), ctx = canvas.getContext("2d");
  let dots = [];
  const size = () => {
    canvas.width = innerWidth; canvas.height = innerHeight;
    dots = Array.from({ length: Math.min(40, Math.floor(innerWidth / 30)) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, v: Math.random() * 0.3 + 0.05 }));
  };
  addEventListener("resize", size); size();
  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = "#fff";
    dots.forEach(p => { p.y -= p.v; if (p.y < 0) p.y = canvas.height; ctx.fillRect(p.x, p.y, 2, 2); });
    requestAnimationFrame(loop);
  })();

  // Cursor, hero parallax and magnetic buttons (mouse only)
  if (fine) {
    const cursor = $("#cursor"), mouse = { x: 0, y: 0 };
    let x = 0, y = 0;
    addEventListener("mousemove", e => {
      if (!cursor.classList.contains("on")) { x = e.clientX; y = e.clientY; cursor.classList.add("on"); }
      mouse.x = e.clientX; mouse.y = e.clientY;
      cursor.classList.toggle("big", !!e.target.closest("a,button"));
      $$(".shot").forEach(n => { n.style.setProperty("--px", (e.clientX / innerWidth - 0.5) * -24 + "px"); n.style.setProperty("--py", (e.clientY / innerHeight - 0.5) * -16 + "px"); });
    });
    (function follow() { x += (mouse.x - x) * 0.2; y += (mouse.y - y) * 0.2; cursor.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(follow); })();
    $$(".btn").forEach(b => {
      b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`; });
      b.addEventListener("mouseleave", () => b.style.translate = "");
    });
  }
}
