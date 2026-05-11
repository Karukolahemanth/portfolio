// ── Matrix Rain ──
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ</>{}[]#$%&';
const fontSize = 14;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(5,5,5,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff41';
    ctx.font = fontSize + 'px Share Tech Mono, monospace';
    drops.forEach((y, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(drawMatrix, 50);

// ── Mobile Menu ──
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');
menuToggle.addEventListener('click', () => navList.classList.toggle('active'));
document.querySelectorAll('.nav-list a').forEach(l => l.addEventListener('click', () => navList.classList.remove('active')));

// ── Scroll Progress ──
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
    progressBar.style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100 + '%';
});

// ── Back to Top ──
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 400));
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Scroll Reveal ──
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .section-title').forEach(el => observer.observe(el));

// ── Active Nav ──
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) cur = s.id; });
    document.querySelectorAll('.nav-list a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
});

// ── Typing Effect ──
const words = ['Karukola Hemanth', 'Frontend Developer', 'Web Enthusiast', 'Code Craftsman'];
let wi = 0, ci = 0, deleting = false;
const typedEl = document.querySelector('.typed-text');
function type() {
    const word = words[wi];
    typedEl.textContent = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
    if (!deleting && ci === word.length + 1) { deleting = true; setTimeout(type, 1800); return; }
    if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    setTimeout(type, deleting ? 55 : 95);
}
type();

// ── Counter Animation ──
function animateCounter(el) {
    const target = +el.dataset.target;
    let count = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
        count = Math.min(count + step, target);
        el.textContent = count + (target === 100 ? '' : '+');
        if (count >= target) clearInterval(t);
    }, 30);
}
const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(el => counterObs.observe(el));

// ── Hero Reveal ──
document.querySelectorAll('.hero .reveal-left, .hero .reveal-right').forEach(el => setTimeout(() => el.classList.add('visible'), 400));
