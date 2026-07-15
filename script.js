/* ════════════════════════════════════════════════════
   AKSHAY V H PORTFOLIO — INTERACTIVE JAVASCRIPT
   Neural Network Canvas · Scroll Animations · Typewriter
   3D Tilt · Custom Cursor · Stats Counter
   ════════════════════════════════════════════════════ */

'use strict';

// ── 1. LOADING BAR ──────────────────────────────────
(function initLoadingBar() {
  const bar = document.createElement('div');
  bar.id = 'loadingBar';
  document.body.prepend(bar);

  let w = 0;
  const interval = setInterval(() => {
    w += Math.random() * 18;
    if (w >= 90) { clearInterval(interval); w = 90; }
    bar.style.width = w + '%';
  }, 120);

  window.addEventListener('load', () => {
    clearInterval(interval);
    bar.style.width = '100%';
    bar.style.transition = 'width 0.3s ease, opacity 0.4s ease 0.5s';
    setTimeout(() => { bar.style.opacity = '0'; }, 500);
  });
})();

// ── 2. BACK TO TOP BUTTON ───────────────────────────
(function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 15l-6-6-6 6"/></svg>`;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ── 3. NAVIGATION SCROLL EFFECT ─────────────────────
(function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const hireMeBtn = document.getElementById('hireMeBtn');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // Hire Me → Contact
  if (hireMeBtn) {
    hireMeBtn.addEventListener('click', () => {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Active nav link highlighting
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(s => observer.observe(s));
})();

// ── 4. CUSTOM CURSOR ────────────────────────────────
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .project-card, .cert-card, .contact-item');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      follower.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      follower.classList.remove('hovered');
    });
  });
})();

// ── 5. NEURAL NETWORK CANVAS ────────────────────────
(function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, nodes = [], mouse = { x: -1000, y: -1000 };
  const NODE_COUNT = 80;
  const MAX_DIST = 160;
  const NODE_RADIUS = 2.5;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createNodes() {
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: NODE_RADIUS + Math.random() * 1.5,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02,
      });
    }
  }

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.addEventListener('mouseleave', () => { mouse.x = -1000; mouse.y = -1000; });

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.25;
          const gradient = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
          gradient.addColorStop(0, `rgba(0, 212, 255, ${alpha})`);
          gradient.addColorStop(1, `rgba(124, 58, 237, ${alpha})`);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = (1 - dist / MAX_DIST) * 1.2;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      // Mouse interaction: attract nearby nodes
      const dx = nodes[i].x - mouse.x;
      const dy = nodes[i].y - mouse.y;
      const mouseDist = Math.sqrt(dx * dx + dy * dy);
      if (mouseDist < 200) {
        const alpha = (1 - mouseDist / 200) * 0.6;
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();

        nodes[i].vx -= dx * 0.0002;
        nodes[i].vy -= dy * 0.0002;
      }
    }

    // Draw nodes
    nodes.forEach(node => {
      node.pulse += node.pulseSpeed;
      const pAlpha = 0.4 + Math.sin(node.pulse) * 0.3;
      const pRadius = node.r + Math.sin(node.pulse) * 0.8;

      // Outer glow
      const grd = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, pRadius * 4);
      grd.addColorStop(0, `rgba(0, 212, 255, ${pAlpha * 0.5})`);
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(node.x, node.y, pRadius * 4, 0, Math.PI * 2);
      ctx.fill();

      // Core dot
      ctx.fillStyle = `rgba(0, 212, 255, ${pAlpha})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, pRadius, 0, Math.PI * 2);
      ctx.fill();

      // Update position
      node.x += node.vx;
      node.y += node.vy;

      // Dampen & bounce
      node.vx *= 0.99;
      node.vy *= 0.99;
      if (node.x < 0 || node.x > W) { node.vx *= -1; node.x = Math.max(0, Math.min(W, node.x)); }
      if (node.y < 0 || node.y > H) { node.vy *= -1; node.y = Math.max(0, Math.min(H, node.y)); }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); createNodes(); }, { passive: true });
  resize();
  createNodes();
  draw();
})();

// ── 6. TYPEWRITER EFFECT ────────────────────────────
(function initTypewriter() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const words = [
    'intelligence',
    'predictions',
    'insights',
    'ML models',
    'the future',
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const currentWord = words[wordIndex];

    if (isPaused) {
      isPaused = false;
      setTimeout(type, 1600);
      return;
    }

    if (isDeleting) {
      el.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      isPaused = true;
      setTimeout(type, 0);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    const speed = isDeleting ? 60 : 100;
    setTimeout(type, speed + Math.random() * 40);
  }

  setTimeout(type, 800);
})();

// ── 7. SCROLL REVEAL ANIMATIONS ─────────────────────
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1,
  });

  revealEls.forEach(el => observer.observe(el));
})();

// ── 8. STATS COUNTER ANIMATION ──────────────────────
(function initStatsCounter() {
  const stats = document.querySelectorAll('.stat-num[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        animateNumber(entry.target, 0, target, 1500);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  function animateNumber(el, start, end, duration) {
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      el.textContent = Math.round(start + (end - start) * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  stats.forEach(s => observer.observe(s));
})();

// ── 9. SKILL BAR ANIMATIONS ─────────────────────────
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill, .accuracy-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetWidth = entry.target.dataset.width;
        setTimeout(() => {
          entry.target.style.width = targetWidth + '%';
        }, 200);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(b => observer.observe(b));
})();

// ── 10. 3D TILT EFFECT ON PROJECT CARDS ─────────────
(function initTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `translateY(-8px) scale(1.01) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'border-color 0.3s ease, box-shadow 0.3s ease';
    });
  });
})();

// ── 11. CONTACT FORM ────────────────────────────────
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate async send
    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.classList.add('visible');
    }, 1500);
  });
})();

// ── 12. SMOOTH SECTION TRANSITIONS (Apple-style) ────
(function initSmoothSections() {
  // Add perspective sections on scroll
  const sections = document.querySelectorAll('.section');
  const hero = document.querySelector('.hero');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = hero ? hero.offsetHeight : 0;

    if (scrollY < heroHeight && hero) {
      const progress = scrollY / heroHeight;
      const heroContent = hero.querySelector('.hero-content');
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
        heroContent.style.opacity = 1 - progress * 1.2;
      }
    }
  }, { passive: true });
})();

// ── 13. STAGGERED TIMELINE REVEAL ───────────────────
(function initTimelineReveal() {
  const items = document.querySelectorAll('.timeline-item');
  items.forEach((item, i) => {
    item.dataset.delay = i * 200;
  });
})();

// ── 14. ACTIVE NAV LINK STYLE ───────────────────────
(function addNavActiveStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active { color: var(--cyan) !important; }
    .nav-link.active::after { width: 100% !important; }
    .nav-hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
    .nav-hamburger.active span:nth-child(2) { opacity: 0; }
    .nav-hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
  `;
  document.head.appendChild(style);
})();

// ── 15. LINK ANIMATIONS CSS INJECT ──────────────────
(function injectAnimationsCSS() {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'animations.css';
  document.head.appendChild(link);
})();

// ── 16. ORBIT ANIMATION (JS-driven) ────────────────
(function initOrbit() {
  const orbitContainer = document.querySelector('.orbit-items');
  if (!orbitContainer) return;

  const items = orbitContainer.querySelectorAll('.orbit-item');
  const radius = 130;
  const total = items.length;
  let angle = 0;

  function positionItems() {
    items.forEach((item, i) => {
      const itemAngle = angle + (360 / total) * i;
      const rad = (itemAngle * Math.PI) / 180;
      const x = Math.cos(rad) * radius;
      const y = Math.sin(rad) * radius;
      item.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
    angle += 0.25;
    requestAnimationFrame(positionItems);
  }

  positionItems();
})();

// ── 17. FLOATING PARTICLES IN HERO ──────────────────
(function initHeroParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const colors = ['rgba(0,212,255,0.4)', 'rgba(124,58,237,0.4)', 'rgba(236,72,153,0.3)'];

  function createParticle() {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    const size = 3 + Math.random() * 6;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = 8 + Math.random() * 12;
    const left = Math.random() * 100;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      bottom: 0;
      animation-duration: ${duration}s;
      animation-delay: ${Math.random() * 8}s;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;

    hero.appendChild(p);
    setTimeout(() => p.remove(), (duration + 8) * 1000);
  }

  // Create particles periodically
  for (let i = 0; i < 12; i++) setTimeout(createParticle, i * 600);
  setInterval(createParticle, 2000);
})();

console.log('%c Akshay V H Portfolio 🚀 ', 'background: linear-gradient(135deg, #00d4ff, #7c3aed); color: white; padding: 8px 16px; border-radius: 8px; font-size: 14px; font-weight: bold;');
