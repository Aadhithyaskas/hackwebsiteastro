// ── STARFIELD ──
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');

let W, H, stars = [], shootingStars = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// Generate stars
function initStars(n = 280) {
  stars = [];
  for (let i = 0; i < n; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.2,
      base: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.015 + 0.003,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.8 ? '#bf7fff' : Math.random() > 0.6 ? '#ff9fff' : '#ffffff'
    });
  }
}
initStars();

function spawnShootingStar() {
  if (shootingStars.length >= 3) return;
  shootingStars.push({
    x: Math.random() * W * 0.8,
    y: Math.random() * H * 0.4,
    vx: (Math.random() * 4 + 2),
    vy: (Math.random() * 2 + 1),
    len: Math.random() * 120 + 60,
    life: 1,
    fade: Math.random() * 0.015 + 0.01
  });
}
setInterval(spawnShootingStar, 2800);

let t = 0;
function animateStars() {
  t += 0.016;
  ctx.clearRect(0, 0, W, H);

  // Draw stars
  for (const s of stars) {
    const alpha = s.base + Math.sin(t * s.speed * 60 + s.phase) * 0.4;
    const glow = s.r > 1.2;
    if (glow) {
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
      g.addColorStop(0, s.color.replace(')', `,${Math.min(alpha,1)})`).replace('rgb', 'rgba').replace('#ffffff', 'rgba(255,255,255,').replace('#bf7fff','rgba(191,127,255,').replace('#ff9fff','rgba(255,159,255,'));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${Math.min(alpha, 1)})`;
    ctx.fill();
  }

  // Draw shooting stars
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.len * (ss.vx / 5), ss.y - ss.len * (ss.vy / 3));
    grad.addColorStop(0, `rgba(255,255,255,${ss.life})`);
    grad.addColorStop(0.3, `rgba(191,127,255,${ss.life * 0.6})`);
    grad.addColorStop(1, 'rgba(108,0,255,0)');
    ctx.beginPath();
    ctx.moveTo(ss.x, ss.y);
    ctx.lineTo(ss.x - ss.len * (ss.vx / 5), ss.y - ss.len * (ss.vy / 3));
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ss.x += ss.vx;
    ss.y += ss.vy;
    ss.life -= ss.fade;
    if (ss.life <= 0) shootingStars.splice(i, 1);
  }

  requestAnimationFrame(animateStars);
}
animateStars();

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const signinModal = document.getElementById('signinModal');
const signinClose = document.getElementById('signinClose');
const signInForm = document.getElementById('signinForm');
const signInButtons = [
  document.getElementById('desktopSignIn'),
  document.getElementById('mobileSignIn')
].filter(Boolean);

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

signInButtons.forEach(button => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    signinModal.classList.add('open');
    signinModal.setAttribute('aria-hidden', 'false');
  });
});

signinClose.addEventListener('click', () => {
  signinModal.classList.remove('open');
  signinModal.setAttribute('aria-hidden', 'true');
});
signinModal.addEventListener('click', (event) => {
  if (event.target === signinModal) {
    signinModal.classList.remove('open');
    signinModal.setAttribute('aria-hidden', 'true');
  }
});

signInForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Sign in is not configured yet.');
  signinModal.classList.remove('open');
  signinModal.setAttribute('aria-hidden', 'true');
});

// ── COUNTDOWN ──
function updateCountdown() {
  const target = new Date('2025-07-04T23:59:59').getTime();
  const now = Date.now();
  let diff = Math.max(0, Math.floor((target - now) / 1000));
  const h = Math.floor(diff / 3600);
  diff %= 3600;
  const m = Math.floor(diff / 60);
  const s = diff % 60;
  document.getElementById('cd-h').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-m').textContent = String(m).padStart(2, '0');
  document.getElementById('cd-s').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
reveals.forEach(r => io.observe(r));

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ── CHALLENGE ITEMS ──
document.querySelectorAll('.challenge-item').forEach(item => {
  item.addEventListener('click', () => {
    item.style.borderColor = 'var(--purple-bright)';
    setTimeout(() => item.style.borderColor = '', 600);
  });
});
