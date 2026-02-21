/* ============================================
   REAPERS OF HELL MC — main.js
   ============================================ */

// --- PARTICLES ---
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.45 + 0.05
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(204,0,0,${p.opacity})`;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
    requestAnimationFrame(draw);
  }

  draw();
})();

// --- SCROLL REVEAL ---
(function initReveal() {
  const selectors = ['.reveal', '.reveal-left', '.reveal-right'];
  const elements = document.querySelectorAll(selectors.join(','));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08 });

  elements.forEach(el => observer.observe(el));
})();

// --- NAV SCROLL EFFECT ---
(function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Burger menu
  const burger = document.querySelector('.nav-burger');
  const navLinks = document.querySelector('.nav-links');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage) a.classList.add('active');
  });
})();

// --- COUNT UP UTILITY ---
function countUp(el, target, suffix = '') {
  if (!el) return;
  let count = 0;
  const duration = 1200;
  const step = target / (duration / 30);

  const interval = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = Math.floor(count) + suffix;
    if (count >= target) {
      el.textContent = target + suffix;
      clearInterval(interval);
    }
  }, 30);
}

// Expose for individual pages
window.countUp = countUp;

// --- CURSOR TRAIL (subtle) ---
(function initCursorTrail() {
  if (window.matchMedia('(hover: none)').matches) return; // skip touch

  const dots = [];
  const DOT_COUNT = 6;

  for (let i = 0; i < DOT_COUNT; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed;
      width: ${4 - i * 0.4}px;
      height: ${4 - i * 0.4}px;
      background: rgba(204,0,0,${0.5 - i * 0.07});
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      transition: transform 0.05s;
      transform: translate(-50%,-50%);
    `;
    document.body.appendChild(dot);
    dots.push({ el: dot, x: 0, y: 0 });
  }

  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateDots() {
    dots[0].x = mouseX;
    dots[0].y = mouseY;

    for (let i = 1; i < dots.length; i++) {
      dots[i].x += (dots[i-1].x - dots[i].x) * 0.4;
      dots[i].y += (dots[i-1].y - dots[i].y) * 0.4;
    }

    dots.forEach(d => {
      d.el.style.left = d.x + 'px';
      d.el.style.top = d.y + 'px';
    });

    requestAnimationFrame(animateDots);
  }

  animateDots();
})();

// --- FLICKER EFFECT on neon elements ---
(function initFlicker() {
  const neons = document.querySelectorAll('.neon-text, .nav-logo');
  neons.forEach(el => {
    el.style.animation = 'flicker 6s infinite';
    el.style.animationDelay = Math.random() * 4 + 's';
  });
})();