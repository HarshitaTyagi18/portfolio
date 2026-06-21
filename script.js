// ===== DATA =====
const SKILLS = [
  { name: 'Flutter & Dart', level: 72 },
  { name: 'Firebase', level: 88 },
  { name: 'REST APIs', level: 85 },
  { name: 'State Management (Bloc/Provider)', level: 82 },
  { name: 'Android / iOS Build', level: 78 },
  { name: 'Git & GitHub', level: 90 },
  { name: 'SQL / NoSQL', level: 75 },
  { name: 'DSA & OOP', level: 85 },
];
const PROJECTS = [
  { title: 'Playground App', desc: 'Cross-platform social play experience built in Flutter with realtime Firebase sync.', tech: ['Flutter','Firebase','Provider'], link: 'https://github.com/HarshitaTyagi18/playground-quiz-and-product-application-' },
  { title: 'Event Management', desc: 'Full-stack platform for event scheduling, RSVPs, and analytics dashboards.', tech: ['Flutter','Node.js','MongoDB'], link: 'https://github.com/HarshitaTyagi18/Event-App' },
  { title: 'ViewSys Cloud', desc: 'Cloud-based monitoring system with responsive dashboards and live metrics.', tech: ['Flutter Web','REST','Charts'], link: 'https://github.com/unbaiq/viewsyscloudapp' },
];
const EXPERIENCE = [
  { role: 'Flutter Developer Intern', org: 'Unbaiq', when: 'Feb 2026 – Present', desc: 'Building production Flutter screens with state management, REST integrations, and Firebase auth. Shipped responsive UI components for the Playground App.' },
  { role: 'CyberSecurity Intern', org: 'Ordnance Factory', when: '2023', desc: 'Worked on internal tooling and process automation; gained exposure to cybersecurity for defence area.' },
];

// ===== ANALYTICS =====
function trackEvent(name, props = {}) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...props });
    if (window.gtag) window.gtag('event', name, props);
    if (window.plausible) window.plausible(name, { props });
    const key = 'portfolio_analytics';
    const log = JSON.parse(localStorage.getItem(key) || '[]');
    log.push({ name, props, t: Date.now() });
    localStorage.setItem(key, JSON.stringify(log.slice(-100)));
    console.log('[analytics]', name, props);
  } catch (e) {}
}

// ===== RENDER =====
const skillsGrid = document.getElementById('skillsGrid');
SKILLS.forEach(s => {
  const el = document.createElement('div');
  el.className = 'skill reveal';
  el.innerHTML = `<div class="skill-head"><span>${s.name}</span></div><div class="bar"><i data-level="${s.level}"></i></div>`;
  skillsGrid.appendChild(el);
});

const projectsGrid = document.getElementById('projectsGrid');
PROJECTS.forEach(p => {
  const el = document.createElement('article');
  el.className = 'project reveal';
  el.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p><div class="tech">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div><a href="${p.link}" class="project-link">View project →</a>`;
  projectsGrid.appendChild(el);
});

const timeline = document.getElementById('timeline');
EXPERIENCE.forEach(e => {
  const el = document.createElement('div');
  el.className = 't-item reveal';
  el.innerHTML = `<h3>${e.role}</h3><div class="meta">${e.org} · ${e.when}</div><p>${e.desc}</p>`;
  timeline.appendChild(el);
});

document.getElementById('year').textContent = new Date().getFullYear();

// ===== TYPEWRITER =====
const phrases = ['Flutter Developer', 'Mobile App Engineer', 'Computer Science Engineer', 'Cross-Platform Builder'];
const typedEl = document.getElementById('typed');
let pi = 0, ci = 0, deleting = false;
function tick() {
  const cur = phrases[pi];
  typedEl.textContent = cur.slice(0, ci);
  if (!deleting && ci < cur.length) { ci++; setTimeout(tick, 90); }
  else if (deleting && ci > 0) { ci--; setTimeout(tick, 40); }
  else { deleting = !deleting; if (!deleting) pi = (pi + 1) % phrases.length; setTimeout(tick, deleting ? 1500 : 400); }
}
tick();

// ===== SCROLL PROGRESS + NAV =====
const progress = document.getElementById('scrollProgress');
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  progress.style.width = pct + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 8);
});

// ===== REVEAL ON SCROLL =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      en.target.querySelectorAll('.bar > i').forEach(b => { b.style.width = b.dataset.level + '%'; });
      en.target.querySelectorAll('.count').forEach(c => animateCount(c));
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .card, .stat, .skill, .project, .t-item, .stats').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});

// ===== COUNT-UP =====
function animateCount(el) {
  const target = +el.dataset.count;
  if (!target) return;
  const start = performance.now();
  const dur = 1200;
  function step(t) {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = Math.floor(p * target);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ===== THEME =====
const themeBtn = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if (saved) document.documentElement.dataset.theme = saved;
themeBtn.textContent = document.documentElement.dataset.theme === 'light' ? '☀️' : '🌙';
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  themeBtn.textContent = next === 'light' ? '☀️' : '🌙';
});

// ===== MOBILE MENU =====
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.addEventListener('click', e => { if (e.target.tagName === 'A') navLinks.classList.remove('open'); });

// ===== RESUME =====
document.getElementById('resumeBtn').addEventListener('click', () => {
  trackEvent('resume_download', { file: 'Harshita-Tyagi-Resume.pdf', location: 'hero' });
  showToast('Resume downloading…', 'success');
});

// ===== CONTACT FORM (FormSubmit) =====
const RECIPIENT = 'harshitatya1803@gmail.com';
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const email = String(fd.get('email') || '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'Please enter a valid email.'; status.className = 'form-status error'; return;
  }
  submitBtn.disabled = true; submitBtn.textContent = 'Sending…';
  status.textContent = ''; status.className = 'form-status';
  try {
    const res = await fetch('https://formsubmit.co/ajax/' + RECIPIENT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: fd.get('name'),
        email,
        subject: fd.get('subject') || 'Portfolio contact',
        message: fd.get('message'),
        _subject: 'Portfolio: ' + (fd.get('subject') || 'New message'),
        _template: 'table',
        _captcha: 'false',
      }),
    });
    if (!res.ok) throw new Error('Failed');
    trackEvent('contact_form_submit', { email });
    status.textContent = 'Message sent! Harshita will reply soon.'; status.className = 'form-status success';
    showToast('Message sent successfully!', 'success');
    form.reset();
  } catch {
    status.textContent = "Couldn't send. Email " + RECIPIENT + ' directly.';
    status.className = 'form-status error';
    showToast("Couldn't send. Try email directly.", 'error');
  } finally {
    submitBtn.disabled = false; submitBtn.textContent = '✉ Send Message';
  }
});

// ===== TOAST =====
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg, type = '') {
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = 'toast ' + type; }, 3000);
}
