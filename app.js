/* ═══════════════════════════════════════════════
   Portfolio Renderer + Interactivity
   Reads from data.js (localStorage) on every load
   ═══════════════════════════════════════════════ */

/* ─── Load Data & Render Everything ─────────── */
const DATA = getPortfolioData();

function renderPortfolio() {
  renderProfile();
  renderAbout();
  renderSkills();
  renderProjects();
  renderCertifications();
  renderJourney();
  renderContact();
}

/* ─── Profile / Hero ─────────────────────────── */
function renderProfile() {
  const p = DATA.profile;
  // Name
  const nameEl = document.getElementById('hero-name');
  if (nameEl) nameEl.textContent = p.name;
  // Bio
  const bioEl = document.getElementById('hero-bio');
  if (bioEl) bioEl.textContent = p.bio;
  // Avatar
  const avatarEl = document.getElementById('avatar-img');
  if (avatarEl && p.avatar) avatarEl.src = p.avatar;
  // Footer tagline
  const ftag = document.getElementById('footer-tagline');
  if (ftag) ftag.textContent = p.taglines.join(' · ');
  const fname = document.getElementById('footer-name');
  if (fname) fname.textContent = `© 2026 ${p.name}`;
}

/* ─── About ──────────────────────────────────── */
function renderAbout() {
  const a = DATA.about;
  const textEl = document.getElementById('about-paragraphs');
  if (textEl) textEl.innerHTML = a.paragraphs.map(p => `<p>${p}</p>`).join('');

  const cardsEl = document.getElementById('about-cards');
  if (cardsEl) {
    cardsEl.innerHTML = a.cards.map(c => `
      <div class="info-card glass">
        <div class="info-icon">${c.icon}</div>
        <div><strong>${c.title}</strong><p>${c.value}</p></div>
      </div>`).join('');
  }
}

/* ─── Skills ─────────────────────────────────── */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;
  container.innerHTML = DATA.skills.map(group => `
    <div class="skill-group glass">
      <h3>${group.category}</h3>
      ${group.items.map(item => `
        <div class="skill-bar-wrap">
          <div class="skill-label"><span>${item.name}</span><span>${item.level}%</span></div>
          <div class="skill-track"><div class="skill-fill" data-fill="${item.level}"></div></div>
        </div>`).join('')}
    </div>`).join('');
  // Re-observe skill bars after render
  observeSkillBars();
}

/* ─── Projects ───────────────────────────────── */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = DATA.projects.map(p => `
    <div class="project-card glass">
      <div class="project-img-wrap">
        <div class="project-img-placeholder">
          ${p.image ? `<img src="${p.image}" alt="${p.title}" style="width:100%;height:140px;object-fit:cover;border-radius:8px;">` : `<span class="proj-icon">${p.icon || '📁'}</span>`}
        </div>
        <span class="project-badge">${p.status === 'coming-soon' ? 'Coming Soon' : 'Live'}</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        ${p.github
          ? `<a href="${p.github}" target="_blank" class="btn btn-ghost" style="opacity:1;cursor:pointer">View on GitHub →</a>`
          : `<button class="btn btn-ghost" disabled>GitHub (Soon)</button>`}
      </div>
    </div>`).join('');
}

/* ─── Certifications ─────────────────────────── */
function renderCertifications() {
  const tl = document.getElementById('cert-container');
  if (!tl) return;
  tl.innerHTML = DATA.certifications.map((c, i) => `
    <div class="cert-item">
      <div class="cert-dot ${i === 0 && c.status === 'active' ? 'pulse' : ''}"></div>
      <div class="cert-card glass">
        <div class="cert-icon">${c.icon}</div>
        <div>
          <h4>${c.title}</h4>
          <p>${c.description}</p>
          <span class="cert-status ${c.status}">${c.status === 'active' ? 'In Progress' : 'Planned'}</span>
        </div>
      </div>
    </div>`).join('');
}

/* ─── Journey ────────────────────────────────── */
function renderJourney() {
  const tl = document.getElementById('journey-container');
  if (!tl) return;
  tl.innerHTML = DATA.journey.map(j => `
    <div class="journey-item ${j.active ? 'active' : ''}">
      <div class="journey-marker"><span>${j.number}</span></div>
      <div class="journey-content glass">
        <div class="journey-phase">${j.phase}</div>
        <h3>${j.title}</h3>
        <p>${j.description}</p>
      </div>
    </div>`).join('');
}

/* ─── Contact ────────────────────────────────── */
function renderContact() {
  const c = DATA.contact;
  const gh = document.getElementById('github-link');
  const li = document.getElementById('linkedin-link');
  const em = document.getElementById('email-link');
  if (gh) gh.href = c.github;
  if (li) li.href = c.linkedin;
  if (em) em.href = `mailto:${c.email}`;
}

/* ─── Loader ─────────────────────────────────── */
window.addEventListener('load', () => {
  renderPortfolio();
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    startTyping();
    triggerHeroAnimations();
  }, 900);
});

/* ─── Dark / Light Mode ──────────────────────── */
const html = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ─── Scroll Progress Bar ────────────────────── */
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('scroll-progress').style.width = (scrollTop / docHeight * 100) + '%';
  document.getElementById('scroll-top').classList.toggle('visible', scrollTop > 400);
});

/* ─── Scroll To Top ──────────────────────────── */
document.getElementById('scroll-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── Hamburger Menu ─────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ─── Typing Animation ───────────────────────── */
let phraseIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function startTyping() {
  const phrases = DATA.profile.taglines;
  (function typeLoop() {
    const current = phrases[phraseIdx];
    typedEl.textContent = isDeleting
      ? current.substring(0, charIdx - 1)
      : current.substring(0, charIdx + 1);
    isDeleting ? charIdx-- : charIdx++;
    let delay = isDeleting ? 60 : 100;
    if (!isDeleting && charIdx === current.length) { delay = 1800; isDeleting = true; }
    else if (isDeleting && charIdx === 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; delay = 300; }
    setTimeout(typeLoop, delay);
  })();
}

/* ─── Scroll Reveal ──────────────────────────── */
function triggerHeroAnimations() {
  document.querySelectorAll('#hero .fade-up, #hero .fade-in-right').forEach(el => el.classList.add('visible'));
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up, .fade-in-right').forEach(el => {
  if (!el.closest('#hero')) revealObserver.observe(el);
});

/* ─── Animated Skill Bars ────────────────────── */
function observeSkillBars() {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-fill').forEach(bar => { bar.style.width = bar.getAttribute('data-fill') + '%'; });
        skillObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.skill-group').forEach(g => skillObserver.observe(g));
}

/* ─── Contact Form ───────────────────────────── */
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const success = document.getElementById('form-success');
  btn.textContent = 'Sending…'; btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message ✉️'; btn.disabled = false;
    success.classList.add('show'); e.target.reset();
    setTimeout(() => success.classList.remove('show'), 4000);
  }, 1400);
});

/* ─── Navbar Active Highlighting ────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(l => {
      l.style.color = l.getAttribute('href') === `#${e.target.id}` ? 'var(--accent)' : '';
    });
  });
}, { threshold: 0.4 });
sections.forEach(s => navObserver.observe(s));

/* ─── Avatar Error Fallback ──────────────────── */
const avatarImg = document.getElementById('avatar-img');
if (avatarImg) {
  avatarImg.addEventListener('error', () => {
    avatarImg.style.display = 'none';
    const f = document.createElement('div');
    f.style.cssText = 'width:300px;height:300px;border-radius:50%;background:linear-gradient(135deg,#0071e3,#5ac8fa);display:flex;align-items:center;justify-content:center;font-size:96px;position:relative;z-index:1;';
    f.textContent = '🤖';
    avatarImg.parentElement.appendChild(f);
  });
}
