/* ============================================================
   PORTFOLIO SCRIPT - rendering, loader, nav, reveal, contact form
============================================================ */

const pageType = document.body.dataset.page || "home";
const d = portfolioData;

const $ = (id) => document.getElementById(id);
const setText = (id, value) => { const el = $(id); if (el) el.textContent = value; };
const setHtml = (id, value) => { const el = $(id); if (el) el.innerHTML = value; };
const isLink = (url) => typeof url === "string" && url.startsWith("http");
const extAttrs = (url) => (isLink(url) ? ' target="_blank" rel="noreferrer"' : "");

const ICONS = {
  email: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6.12-6.12A19.79 19.79 0 0 1 2 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.28-1.25a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.68A2 2 0 0 1 22 16.92z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  location: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  cloud: '<path d="M3 15a4 4 0 0 0 4 4h9a5 5 0 1 0-.1-10 5 5 0 1 0-9.78 2.1A4 4 0 0 0 3 15z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
};
const icon = (type, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${ICONS[type] || ICONS.email}</svg>`;

/* ---------- Render ---------- */

function renderNav() {
  const resume = d.hero.secondaryCta.href;
  setHtml(
    "navActions",
    `<a href="${resume}" class="nav-resume"${extAttrs(resume)}>Resume<span class="nr-arrow">↗</span></a>`
  );
}

function renderHome() {
  if (pageType !== "home") return;

  setText("heroIntro", d.hero.intro);
  setText("heroName", d.hero.name);
  setText("heroDesc", d.hero.description);
  const resume = d.hero.secondaryCta;
  setHtml(
    "heroActions",
    `<a href="${d.hero.primaryCta.href}" class="btn-primary">${d.hero.primaryCta.label} →</a>
     <a href="${resume.href}" class="btn-ghost"${extAttrs(resume.href)}>${resume.label}</a>`
  );

  setText("aboutLabel", d.about.sectionLabel);
  setText("aboutTitle", d.about.title);
  setHtml("aboutParagraphs", d.about.paragraphs.map((p) => `<p>${p}</p>`).join(""));

  setText("skillsLabel", d.skills.sectionLabel);
  setText("skillsTitle", d.skills.title);
  setHtml(
    "skillsGrid",
    d.skills.categories
      .map((c) => `
        <div class="skill-cat reveal-up">
          <h3 class="skill-cat-title">${c.title}</h3>
          <div class="tags">${c.items.map((i) => `<span>${i}</span>`).join("")}</div>
        </div>`)
      .join("")
  );

  setText("projectsLabel", d.projects.sectionLabel);
  setText("projectsTitle", d.projects.title);
  setHtml(
    "projectsGrid",
    d.projects.items
      .map((p, i) => {
        const links = [
          isLink(p.liveUrl) ? `<a href="${p.liveUrl}" class="proj-link"${extAttrs(p.liveUrl)}>Play Store ↗</a>` : "",
          isLink(p.githubUrl) ? `<a href="${p.githubUrl}" class="proj-link"${extAttrs(p.githubUrl)}>GitHub ↗</a>` : "",
        ].join("");
        return `
        <article class="proj-row reveal-up${i % 2 ? " reverse" : ""}">
          <div class="proj-visual"><div class="proj-tile">${icon(p.icon, 64)}</div></div>
          <div class="proj-body">
            <div class="proj-meta"><span class="proj-num">${String(i + 1).padStart(2, "0")}</span>${p.badge ? `<span class="proj-chip">${p.badge}</span>` : ""}</div>
            <h3 class="proj-title">${p.title}</h3>
            <p class="proj-desc">${p.description}</p>
            ${p.highlights ? `<ul class="bullets">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
            <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
            ${links ? `<div class="proj-links">${links}</div>` : ""}
          </div>
        </article>`;
      })
      .join("")
  );

  setText("experienceLabel", d.experience.sectionLabel);
  setText("experienceTitle", d.experience.title);
  setHtml(
    "timeline",
    d.experience.items
      .map((x) => `
        <div class="tl-item reveal-up">
          <div class="tl-dot"></div>
          <div class="tl-card">
            <div class="tl-date">${x.date}</div>
            <h3 class="tl-title">${x.title}</h3>
            <div class="tl-company">${x.company} • ${x.meta}</div>
            <p>${x.description}</p>
            ${x.bullets ? `<ul class="bullets">${x.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
            <div class="tags">${x.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          </div>
        </div>`)
      .join("")
  );
}

function renderContact() {
  if (pageType !== "contact") return;
  const c = d.contact;

  setText("contactLabel", c.sectionLabel);
  setText("contactTitle", c.title);
  setText("contactSubtitle", c.subtitle);
  setText("contactInfoTitle", c.infoTitle);
  setText("contactInfoSubtitle", c.infoSubtitle);
  setText("successTitle", c.successTitle);
  setText("successMessage", c.successMessage);
  setHtml(
    "contactMethods",
    c.methods
      .map((m) => {
        const tag = m.href ? "a" : "div";
        const href = m.href ? ` href="${m.href}"${extAttrs(m.href)}` : "";
        return `<${tag}${href} class="contact-method">
            <div class="cm-icon">${icon(m.type)}</div>
            <div><div class="cm-label">${m.label}</div><div class="cm-value">${m.value}</div></div>
          </${tag}>`;
      })
      .join("")
  );
  setHtml("type", c.inquiryOptions.map((o) => `<option value="${o.value}">${o.label}</option>`).join(""));
}

function renderFooter() {
  const email = d.contact.methods.find((m) => m.type === "email");
  setHtml(
    "footerHero",
    `<p class="footer-kicker">${d.footer.kicker}</p>
     <h2 class="footer-big">${d.footer.headline}</h2>
     ${email ? `<a class="footer-mail" href="${email.href}">${email.value} ↗</a>` : ""}`
  );
  setHtml("footerLinks", d.footer.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join(""));
  setHtml(
    "footerSocial",
    d.footer.socials
      .map((s) => `<a href="${s.href}" aria-label="${s.label}" class="social-icon"${extAttrs(s.href)}>${icon(s.type)}</a>`)
      .join("")
  );
  setText("footerCopyright", d.footer.copyright);
}

/* ---------- Behaviour ---------- */

function initNavbar() {
  const nav = $("navbar");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveal() {
  const els = document.querySelectorAll(".reveal-up");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
    })
  );
}

function initContactForm() {
  const form = $("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    $("submitBtn").disabled = true;
    setText("btnText", "Sending...");
    form.submit();
  });

  ["name", "email", "message"].forEach((id) => $(id) && $(id).addEventListener("input", () => clearError(id)));
}

function validateForm() {
  const checks = [
    ["name", (v) => v.length >= 2, "Please enter your name"],
    ["email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Please enter a valid email"],
    ["message", (v) => v.length >= 10, "Message should be at least 10 characters"],
  ];
  let valid = true;
  checks.forEach(([id, ok, msg]) => {
    clearError(id);
    const field = $(id);
    if (field && !ok(field.value.trim())) {
      field.classList.add("error");
      setText(`${id}Err`, msg);
      valid = false;
    }
  });
  return valid;
}

function clearError(id) {
  const field = $(id);
  if (field) field.classList.remove("error");
  setText(`${id}Err`, "");
}

/* ---------- Boot ---------- */

function initPage() {
  initNavbar();
  initReveal();
  initSmoothScroll();
  initContactForm();
}

function runLoader() {
  const loader = $("loader");
  const site = $("site");
  const bar = $("loaderBar");
  const pct = $("loaderPercent");
  if (!loader) return initPage();

  let progress = 0;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearInterval(timer);
    bar.style.width = "100%";
    pct.textContent = "100%";
    site.classList.remove("hidden");
    loader.classList.add("slide-out");
    setTimeout(() => {
      loader.style.display = "none";
      initPage();
    }, 600);
  };
  const timer = setInterval(() => {
    progress += Math.random() * 8 + 4;
    if (progress >= 100) return finish();
    bar.style.width = `${progress}%`;
    pct.textContent = `${Math.floor(progress)}%`;
  }, 60);
  setTimeout(finish, 2500);
}

try {
  document.querySelectorAll("[data-brand-logo]").forEach((el) => (el.textContent = d.brand.logo));
  document.title = pageType === "contact" ? d.meta.contactTitle : d.meta.homeTitle;
  renderNav();
  renderHome();
  renderContact();
  renderFooter();
} catch (error) {
  console.error("Portfolio render failed:", error);
}
runLoader();
