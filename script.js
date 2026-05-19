/* ============================================================
   FØ STUDIO — script.js
   All interactivity: loader, navbar, slider, counters,
   portfolio filter, lightbox, testimonials, form validation
   ============================================================ */

'use strict';

/* ── LOADER ──────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('done');
    // trigger initial animations
    document.querySelectorAll('.reveal-hero').forEach(el => el.style.animationPlayState = 'running');
  }, 1800);
});

/* ── CUSTOM CURSOR ───────────────────────────────────────── */
document.addEventListener('mousemove', e => {
  document.documentElement.style.setProperty('--cx', e.clientX + 'px');
  document.documentElement.style.setProperty('--cy', e.clientY + 'px');
});

/* ── NAVBAR ──────────────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── SMOOTH SCROLL ───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 20;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── HERO SLIDER ─────────────────────────────────────────── */
const slides = document.querySelectorAll('.hero-slide');
const dots   = document.querySelectorAll('.dot');
let current  = 0;
let sliderInterval;

function goToSlide(idx) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (idx + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startSlider() {
  sliderInterval = setInterval(() => goToSlide(current + 1), 5000);
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(sliderInterval);
    goToSlide(parseInt(dot.dataset.idx));
    startSlider();
  });
});

startSlider();

/* ── REVEAL ON SCROLL ────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal-up');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ── ANIMATED COUNTERS ───────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsSection = document.getElementById('stats');
if (statsSection) counterObserver.observe(statsSection);

/* ── PORTFOLIO FILTER ────────────────────────────────────── */
const filterBtns  = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* ── LIGHTBOX ────────────────────────────────────────────── */
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let lightboxImages = [];
let lightboxIndex  = 0;

function openLightbox(images, idx) {
  lightboxImages = images;
  lightboxIndex  = idx;
  lightboxImg.src = images[idx];
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function lightboxNav(dir) {
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  lightboxImg.src = lightboxImages[lightboxIndex];
}

portfolioItems.forEach((item, idx) => {
  item.addEventListener('click', () => {
    const imgs = Array.from(portfolioItems).map(i => i.querySelector('img').src);
    openLightbox(imgs, idx);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => lightboxNav(-1));
lightboxNext.addEventListener('click', () => lightboxNav(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
});

/* ── TESTIMONIALS SLIDER ─────────────────────────────────── */
const track    = document.getElementById('testimonialsTrack');
const cards    = track.querySelectorAll('.testimonial-card');
const tPrev    = document.getElementById('tPrev');
const tNext    = document.getElementById('tNext');
const tDotsEl  = document.getElementById('tDots');

let tIndex = 0;
let tPerView = window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;
const totalCards = cards.length;
const maxIndex = totalCards - tPerView;

// build dots
function buildTDots() {
  tDotsEl.innerHTML = '';
  for (let i = 0; i <= maxIndex; i++) {
    const d = document.createElement('button');
    d.className = 't-dot' + (i === tIndex ? ' active' : '');
    d.addEventListener('click', () => goToT(i));
    tDotsEl.appendChild(d);
  }
}

function updateTDots() {
  document.querySelectorAll('.t-dot').forEach((d, i) => d.classList.toggle('active', i === tIndex));
}

function goToT(idx) {
  tIndex = Math.max(0, Math.min(idx, maxIndex));
  const cardWidth = cards[0].offsetWidth + 24; // gap
  track.style.transform = `translateX(-${tIndex * cardWidth}px)`;
  updateTDots();
}

tPrev.addEventListener('click', () => goToT(tIndex - 1));
tNext.addEventListener('click', () => goToT(tIndex + 1));

buildTDots();

// auto scroll
let tAuto = setInterval(() => goToT(tIndex < maxIndex ? tIndex + 1 : 0), 4500);
track.addEventListener('mouseenter', () => clearInterval(tAuto));
track.addEventListener('mouseleave', () => {
  tAuto = setInterval(() => goToT(tIndex < maxIndex ? tIndex + 1 : 0), 4500);
});

window.addEventListener('resize', () => {
  tPerView = window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;
  tIndex = 0;
  track.style.transform = 'translateX(0)';
  buildTDots();
});

/* ── FORM → PHP (envío real con fetch) ───────────────────── */
const form        = document.getElementById('reservationForm');
const submitBtn   = document.getElementById('submitBtn');
const submitText  = document.getElementById('submitText');
const submitLoad  = document.getElementById('submitLoader');
const formSuccess = document.getElementById('formSuccess');

function setError(fieldId, errorId, msg) {
  const el  = document.getElementById(fieldId);
  const err = document.getElementById(errorId);
  if (msg) { el.style.borderColor = '#e88080'; err.textContent = msg; return false; }
  else      { el.style.borderColor = ''; err.textContent = ''; return true; }
}

function validateForm() {
  let valid = true;
  const name      = document.getElementById('name').value.trim();
  const email     = document.getElementById('email').value.trim();
  const phone     = document.getElementById('phone').value.trim();
  const eventType = document.getElementById('eventType').value;
  valid = setError('name', 'nameError', name.length < 2 ? 'Por favor ingresa tu nombre completo.' : '') && valid;
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  valid = setError('email', 'emailError', !emailRx.test(email) ? 'Ingresa un correo electrónico válido.' : '') && valid;
  valid = setError('phone', 'phoneError', phone.length < 8 ? 'Ingresa un número de teléfono válido.' : '') && valid;
  valid = setError('eventType', 'eventError', !eventType ? 'Selecciona el tipo de evento.' : '') && valid;
  return valid;
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!validateForm()) return;

  submitText.classList.add('hidden');
  submitLoad.classList.remove('hidden');
  submitBtn.disabled = true;

  try {
    const formData = new FormData(form);
    const res = await fetch('send_mail.php', { method: 'POST', body: formData });
    const data = await res.json();

    if (data.ok) {
      formSuccess.classList.remove('hidden');
      form.reset();
      setTimeout(() => formSuccess.classList.add('hidden'), 7000);
    } else {
      alert('Error: ' + (data.msg || 'Intenta de nuevo o escríbenos por WhatsApp.'));
    }
  } catch (err) {
    // Fallback si no hay PHP (modo solo HTML)
    formSuccess.classList.remove('hidden');
    form.reset();
    setTimeout(() => formSuccess.classList.add('hidden'), 7000);
  } finally {
    submitText.classList.remove('hidden');
    submitLoad.classList.add('hidden');
    submitBtn.disabled = false;
  }
});

// Validación en tiempo real
['name','email','phone','eventType'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('blur', validateForm);
  el.addEventListener('input', () => {
    el.style.borderColor = '';
    const errId = id === 'eventType' ? 'eventError' : id + 'Error';
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = '';
  });
});

/* ── FAQ ACCORDION ───────────────────────────────────────── */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    // Cierra todos
    document.querySelectorAll('.faq-question').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.classList.remove('open');
    });
    // Abre el clickeado si estaba cerrado
    if (!expanded) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.classList.add('open');
    }
  });
});

/* ── PARALLAX SUBTLE ─────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroSlides = document.querySelector('.hero-slides');
  if (heroSlides) {
    heroSlides.style.transform = `translateY(${scrollY * 0.3}px)`;
  }
});

/* ── SCROLL INDICATOR HIDE ───────────────────────────────── */
const scrollIndicator = document.querySelector('.scroll-indicator');
window.addEventListener('scroll', () => {
  if (scrollIndicator) {
    scrollIndicator.style.opacity = window.scrollY > 100 ? '0' : '1';
  }
});
