/* =====================================================
   SALIM USMANI PORTFOLIO — script.js
   ===================================================== */

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Cursor scale on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .cert-row').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
    cursor.style.background = 'transparent';
    cursor.style.border = '1px solid var(--accent)';
    cursorTrail.style.transform = 'translate(-50%,-50%) scale(0.4)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = 'var(--accent)';
    cursor.style.border = 'none';
    cursorTrail.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

// ---- INTERSECTION OBSERVER ----
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

// Stat counters
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        animateCounter(num, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// Skill bar animation
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.classList.add('animated');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) skillObserver.observe(skillsGrid);

// General section reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.project-card, .cert-row, .exp-card, .about-grid').forEach(el => {
  el.classList.add('fade-hidden');
  revealObserver.observe(el);
});

// Inject fade-hidden styles
const style = document.createElement('style');
style.textContent = `
  .fade-hidden { opacity: 0; transform: translateY(28px); transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1); }
  .fade-hidden.visible { opacity: 1; transform: translateY(0); }
  .project-card.fade-hidden { transition-delay: calc(var(--i, 0) * 0.1s); }
`;
document.head.appendChild(style);

// Stagger project cards
document.querySelectorAll('.project-card').forEach((card, i) => {
  card.style.setProperty('--i', i);
});

// ---- NAVBAR SCROLL STATE ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.style.background = 'rgba(10,10,10,0.95)';
  } else {
    navbar.style.background = 'rgba(10,10,10,0.7)';
  }
});

// ---- SMOOTH ACTIVE NAV LINKS ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
});

// ---- HERO PARALLAX ----
const heroBgText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  if (heroBgText) {
    const y = window.scrollY;
    heroBgText.style.transform = `translateY(calc(-50% + ${y * 0.15}px))`;
  }
});

// ---- MAGNETIC BUTTONS ----
document.querySelectorAll('.btn-primary, .btn-ghost').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ---- TILT ON SKILL CARDS ----
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.3s';
  });
});

// ---- TYPING EFFECT FOR HERO TAG ----
const tagText = 'Data Analyst & ML Enthusiast';
const heroTagEl = document.querySelector('.hero-tag');
if (heroTagEl) {
  const tagSpan = document.createElement('span');
  heroTagEl.insertBefore(tagSpan, heroTagEl.querySelector('.tag-line').nextSibling);
  let i = 0;
  const typeInterval = setInterval(() => {
    if (i < tagText.length) {
      tagSpan.textContent += tagText[i];
      i++;
    } else {
      clearInterval(typeInterval);
    }
  }, 45);
  // Remove original text node
  heroTagEl.childNodes.forEach(node => {
    if (node.nodeType === 3 && node.textContent.trim()) node.remove();
  });
}

// ---- NOISE ANIMATION ----
let noiseOffset = 0;
const noiseEl = document.querySelector('.noise');
function animateNoise() {
  noiseOffset += 0.4;
  if (noiseEl) {
    noiseEl.style.backgroundPosition = `${noiseOffset}px ${noiseOffset * 0.7}px`;
  }
  requestAnimationFrame(animateNoise);
}
animateNoise();

console.log('%c Mohd Salim Usmani — Portfolio ', 'background: #c8f060; color: #0a0a0a; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 2px;');
console.log('%c Data Analyst | Power BI | Python | ML ', 'color: #c8f060; font-size: 12px;');
