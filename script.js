/* ============================================================
   PRATHIBHA R — GAMIFIED PORTFOLIO  |  script.js
   ============================================================ */

'use strict';

/* ========== CUSTOM CURSOR & BUBBLE CANVAS ========== */
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
const canvas     = document.getElementById('bubble-canvas');
const ctx        = canvas.getContext('2d');

let mouseX = -999, mouseY = -999;
let dotX   = -999, dotY   = -999;
let ringX  = -999, ringY  = -999;
const bubbles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Spawn a bubble with slight randomisation
  if (Math.random() < 0.35) spawnBubble(mouseX, mouseY);
});

document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity  = '0';
  cursorRing.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
  cursorDot.style.opacity  = '1';
  cursorRing.style.opacity = '0.6';
});

// Colour palette for bubbles
const bubbleColors = [
  'rgba(57,255,20,',
  'rgba(0,229,255,',
  'rgba(191,90,242,',
  'rgba(255,45,120,',
  'rgba(255,215,0,',
];

function spawnBubble(x, y) {
  const color  = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
  const radius = 3 + Math.random() * 8;
  const vx     = (Math.random() - 0.5) * 1.5;
  const vy     = -(0.5 + Math.random() * 1.5);
  bubbles.push({ x, y, radius, color, vx, vy, alpha: 0.7 + Math.random() * 0.3, life: 1 });
}

function animateCursor() {
  // Lerp dot
  dotX += (mouseX - dotX) * 0.18;
  dotY += (mouseY - dotY) * 0.18;
  cursorDot.style.left = dotX + 'px';
  cursorDot.style.top  = dotY + 'px';

  // Lerp ring (slower)
  ringX += (mouseX - ringX) * 0.08;
  ringY += (mouseY - ringY) * 0.08;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';

  // Draw bubbles
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.x     += b.vx;
    b.y     += b.vy;
    b.life  -= 0.018;
    b.alpha  = b.life * 0.8;
    b.radius *= 0.995;

    if (b.life <= 0 || b.radius < 0.5) {
      bubbles.splice(i, 1);
      continue;
    }

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = b.color + b.alpha + ')';
    ctx.shadowColor = b.color + '0.8)';
    ctx.shadowBlur  = 6;
    ctx.fill();
    ctx.closePath();
  }

  requestAnimationFrame(animateCursor);
}

animateCursor();

// Cursor scale on hover
document.querySelectorAll('a, button, .skill-badge, .project-card, .achievement-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width  = '56px';
    cursorRing.style.height = '56px';
    cursorRing.style.borderColor = 'var(--neon-cyan)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width  = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'var(--neon-green)';
  });
});

/* ========== TYPEWRITER EFFECT ========== */
const phrases = [
  'ISE Student @ VVCE',
  'IoT Enthusiast',
  'Problem Solver',
  'Hackathon Winner 🏆',
  'Code Explorer',
];

let phraseIdx   = 0;
let charIdx     = 0;
let deleting    = false;
let typePause   = false;
const typeEl    = document.getElementById('typewriter');
const TYPE_SPEED  = 75;
const DELETE_SPEED = 40;
const PAUSE_AFTER  = 1800;

function typeWriter() {
  const current = phrases[phraseIdx];

  if (typePause) {
    setTimeout(() => { typePause = false; typeWriter(); }, PAUSE_AFTER);
    return;
  }

  if (!deleting) {
    typeEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) { deleting = true; typePause = true; }
    setTimeout(typeWriter, TYPE_SPEED);
  } else {
    typeEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
    setTimeout(typeWriter, DELETE_SPEED);
  }
}

setTimeout(typeWriter, 800);

/* ========== NAVBAR: STICKY + ACTIVE LINK ========== */
const navbar    = document.getElementById('navbar');
const navItems  = document.querySelectorAll('.nav-item');
const sections  = document.querySelectorAll('section[id]');

function updatenavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Highlight active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });

  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === '#' + current) {
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updatenavbar, { passive: true });
updatenavbar();

/* ========== HAMBURGER / MOBILE NAV ========== */
const hamburger        = document.getElementById('hamburger');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const mobileNavLinks   = document.querySelectorAll('.mobile-nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNavOverlay.classList.toggle('open');
  document.body.style.overflow = mobileNavOverlay.classList.contains('open') ? 'hidden' : '';
});

mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNavOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ========== SCROLL REVEAL ========== */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // Stagger children
      setTimeout(() => {
        entry.target.classList.add('visible');
        triggerSkillBars(entry.target);
        triggerGPABar(entry.target);
        triggerStatBars(entry.target);
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// Stagger sibling reveals (grid children)
['about-grid', 'skills-grid', 'projects-grid', 'achievements-grid'].forEach(cls => {
  const grid = document.querySelector('.' + cls);
  if (!grid) return;
  const children = grid.querySelectorAll('.reveal');
  children.forEach((child, i) => {
    child.style.transitionDelay = (i * 0.12) + 's';
  });
});

/* ========== SKILL BARS ANIMATION ========== */
function triggerSkillBars(el) {
  const fills = el.querySelectorAll('.badge-fill');
  fills.forEach((fill, i) => {
    const target = fill.style.getPropertyValue('--target');
    if (target) {
      setTimeout(() => {
        fill.style.width = target;
      }, i * 120);
    }
  });
}

/* ========== GPA BAR ========== */
function triggerGPABar(el) {
  const gpa = el.querySelector('.gpa-fill');
  if (gpa) setTimeout(() => { gpa.style.width = '74%'; }, 300);
}

/* ========== HERO STAT BARS ========== */
function triggerStatBars(el) {
  const fills = el.querySelectorAll('.stat-fill');
  // Already animated via CSS, but trigger class
  fills.forEach(f => f.style.opacity = '1');
}

/* ========== PIXEL PARTICLES (Hero) ========== */
function createPixelParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const colors = ['#39ff14', '#00e5ff', '#bf5af2', '#ff2d78', '#ffd700'];

  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.classList.add('pixel-particle');

    const color    = colors[Math.floor(Math.random() * colors.length)];
    const left     = Math.random() * 100;
    const delay    = Math.random() * 8;
    const duration = 6 + Math.random() * 10;
    const size     = 2 + Math.random() * 4;

    p.style.cssText = `
      left: ${left}%;
      bottom: -10px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 6px ${color};
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
    `;

    container.appendChild(p);
  }
}

createPixelParticles();

/* ========== PROJECT DETAIL TOGGLE ========== */
function toggleDetail(detailId, btnId) {
  const detail = document.getElementById(detailId);
  const btn    = document.getElementById(btnId);
  if (!detail || !btn) return;

  const isOpen = detail.classList.contains('open');
  detail.classList.toggle('open');
  btn.innerHTML = isOpen
    ? '<i class="fa fa-chevron-down"></i> READ MORE'
    : '<i class="fa fa-chevron-up"></i> SHOW LESS';
}

// Expose for onclick
window.toggleDetail = toggleDetail;

/* ========== CONTACT FORM VALIDATION ========== */
const contactForm = document.getElementById('contact-form');

function validateField(id, errorId, msg) {
  const el = document.getElementById(id);
  const err = document.getElementById(errorId);
  if (!el || !err) return true;

  if (!el.value.trim()) {
    err.textContent = '⚠ ' + msg;
    el.style.borderColor = 'var(--neon-pink)';
    return false;
  }

  if (id === 'contact-email-input') {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(el.value.trim())) {
      err.textContent = '⚠ Enter a valid email address.';
      el.style.borderColor = 'var(--neon-pink)';
      return false;
    }
  }

  err.textContent = '';
  el.style.borderColor = 'var(--neon-green)';
  return true;
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const v1 = validateField('contact-name', 'name-error', 'Name is required.');
  const v2 = validateField('contact-email-input', 'email-error', 'Email is required.');
  const v3 = validateField('contact-message', 'message-error', 'Message cannot be empty.');

  if (v1 && v2 && v3) {
    const btn = document.getElementById('contact-submit-btn');
    const successEl = document.getElementById('form-success');

    btn.disabled = true;
    btn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i> TRANSMITTING...';
    btn.style.opacity = '0.7';

    // Simulate send delay
    setTimeout(() => {
      contactForm.reset();
      btn.disabled = false;
      btn.innerHTML = '<i class="fa fa-paper-plane"></i> TRANSMIT MESSAGE';
      btn.style.opacity = '';
      successEl.style.display = 'flex';

      // Clear all border colours
      ['contact-name','contact-email-input','contact-message'].forEach(fid => {
        const f = document.getElementById(fid);
        if (f) f.style.borderColor = '';
      });

      setTimeout(() => { successEl.style.display = 'none'; }, 5000);
    }, 1500);
  }
});

// Real-time inline validation
['contact-name','contact-email-input','contact-message'].forEach(fid => {
  const el = document.getElementById(fid);
  if (!el) return;
  el.addEventListener('input', () => {
    el.style.borderColor = el.value.trim() ? 'var(--neon-green)' : '';
  });
});

/* ========== SMOOTH SCROLL FOR ALL ANCHOR LINKS ========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ========== RESUME DOWNLOAD NOTICE ========== */
const resumeBtn = document.getElementById('resume-download-btn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Show a neon toast since no actual PDF is linked
    showToast('📄 Resume coming soon! Contact me directly.', 'neon-cyan');
  });
}

function showToast(message, colorClass) {
  const existing = document.querySelector('.neon-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'neon-toast';
  toast.innerHTML = message;

  const colorMap = {
    'neon-green':  { bg: 'rgba(57,255,20,0.12)',  border: 'rgba(57,255,20,0.4)',  text: '#39ff14' },
    'neon-cyan':   { bg: 'rgba(0,229,255,0.12)',   border: 'rgba(0,229,255,0.4)',  text: '#00e5ff' },
    'neon-purple': { bg: 'rgba(191,90,242,0.12)',  border: 'rgba(191,90,242,0.4)', text: '#bf5af2' },
  };

  const c = colorMap[colorClass] || colorMap['neon-green'];

  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: ${c.bg};
    border: 1px solid ${c.border};
    color: ${c.text};
    padding: 0.8rem 1.8rem;
    border-radius: 40px;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 1px;
    box-shadow: 0 0 20px ${c.border};
    z-index: 9999;
    transition: transform 0.4s ease, opacity 0.4s ease;
    opacity: 0;
    backdrop-filter: blur(10px);
  `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.transform = 'translateX(-50%) translateY(0)';
      toast.style.opacity   = '1';
    });
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    toast.style.opacity   = '0';
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

/* ========== ACHIEVEMENT CARD CLICK EFFECT ========== */
document.querySelectorAll('.achievement-card').forEach(card => {
  card.addEventListener('click', () => {
    card.style.animation = 'none';
    card.offsetHeight; // reflow
    card.style.animation = '';
    // Spawn burst
    for (let i = 0; i < 8; i++) {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width / 2;
      const cy     = rect.top  + rect.height / 2;
      spawnBubble(cx + (Math.random() - 0.5) * 60, cy + (Math.random() - 0.5) * 40);
    }
  });
});

/* ========== STAR RATING ANIMATION ON SKILL HOVER ========== */
document.querySelectorAll('.skill-badge').forEach(badge => {
  badge.addEventListener('mouseenter', () => {
    const icon = badge.querySelector('.badge-icon');
    if (icon) {
      icon.style.boxShadow = '0 0 18px currentColor';
    }
  });
  badge.addEventListener('mouseleave', () => {
    const icon = badge.querySelector('.badge-icon');
    if (icon) {
      icon.style.boxShadow = '';
    }
  });
});

/* ========== SECTION TITLE FLICKER ========== */
const sectionTitles = document.querySelectorAll('.section-title');

const flickerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.style.animation = 'none';
      el.style.opacity = '0';

      setTimeout(() => {
        el.style.transition = 'opacity 0.1s';
        el.style.opacity = '1';
        setTimeout(() => { el.style.opacity = '0.4'; }, 100);
        setTimeout(() => { el.style.opacity = '1'; }, 200);
        setTimeout(() => { el.style.opacity = '0.7'; }, 300);
        setTimeout(() => { el.style.opacity = '1'; el.style.transition = ''; }, 400);
      }, 100);

      flickerObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

sectionTitles.forEach(t => flickerObserver.observe(t));

/* ========== FOOTER YEAR ========== */
const footerCopy = document.querySelector('.footer-copy');
if (footerCopy) {
  footerCopy.innerHTML = footerCopy.innerHTML.replace('2025', new Date().getFullYear());
}

/* ========== KEYBOARD ACCESSIBILITY ========== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('open');
    mobileNavOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ========== CONSOLE EASTER EGG ========== */
console.log(
  '%c🎮 PRATHIBHA R — PORTFOLIO v1.0 🎮\n%c> Player One has entered the game.\n> Curious learner. Builder. Winner.',
  'color:#39ff14; font-family:monospace; font-size:1rem; font-weight:bold;',
  'color:#00e5ff; font-family:monospace; font-size:0.85rem;'
);
