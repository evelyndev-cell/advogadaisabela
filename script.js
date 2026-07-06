/* ══════════════════════════════════════════════
   LOADING SCREEN
══════════════════════════════════════════════ */
(function initLoading() {
  const screen = document.getElementById('loading-screen');
  if (!screen) return;

  const done = () => {
    screen.classList.add('hidden');
    setTimeout(() => screen.remove(), 650);
    document.body.style.overflow = '';
  };

  document.body.style.overflow = 'hidden';

  // Hide after 1.8 s (matches progress bar animation) or on load
  const timer = setTimeout(done, 1800);
  window.addEventListener('load', () => { clearTimeout(timer); setTimeout(done, 400); }, { once: true });
})();


/* ══════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════ */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('nav-toggle');
  const mobile   = document.getElementById('nav-mobile');
  const mobileLinks = mobile ? mobile.querySelectorAll('a') : [];
  let menuOpen = false;

  // Scroll: add .scrolled class
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Toggle mobile menu
  const openMenu = () => {
    menuOpen = true;
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    mobile.classList.add('open');
    mobile.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  };

  const closeMenu = () => {
    menuOpen = false;
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    mobile.classList.remove('open');
    mobile.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  };

  if (toggle) {
    toggle.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
  }

  // Close on link click
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (menuOpen && !navbar.contains(e.target)) closeMenu();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) closeMenu();
  });
})();


/* ══════════════════════════════════════════════
   SMOOTH SCROLL
══════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navHeight = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ══════════════════════════════════════════════
   SCROLL REVEAL (Intersection Observer)
══════════════════════════════════════════════ */
(function initScrollReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);
      setTimeout(() => el.classList.add('revealed'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();


/* ══════════════════════════════════════════════
   PARALLAX (hero shapes)
══════════════════════════════════════════════ */
(function initParallax() {
  const shape1 = document.querySelector('.shape-1');
  const shape2 = document.querySelector('.shape-2');
  const leaf1  = document.querySelector('.shape-leaf-1');
  const leaf2  = document.querySelector('.shape-leaf-2');

  if (!shape1) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const factor = window.innerWidth < 768 ? 0 : 1;

      if (shape1) shape1.style.transform = `translateY(${y * 0.12 * factor}px)`;
      if (shape2) shape2.style.transform = `translateY(${y * -0.08 * factor}px)`;
      if (leaf1)  leaf1.style.transform  = `translateY(${y * 0.06 * factor}px) rotate(${y * 0.01}deg)`;
      if (leaf2)  leaf2.style.transform  = `translateY(${y * -0.05 * factor}px) rotate(${y * -0.008}deg)`;

      ticking = false;
    });
  }, { passive: true });
})();


/* ══════════════════════════════════════════════
   FAQ ACCORDION
══════════════════════════════════════════════ */
(function initAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn    = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      items.forEach(other => {
        if (other !== item && other.classList.contains('open')) {
          other.classList.remove('open');
          other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-a').setAttribute('aria-hidden', 'true');
        }
      });

      // Toggle current
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.setAttribute('aria-hidden', String(isOpen));
    });
  });
})();


/* ══════════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════════ */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ══════════════════════════════════════════════
   BUTTON RIPPLE
══════════════════════════════════════════════ */
(function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.cssText = [
        `width:${size}px`,
        `height:${size}px`,
        `top:${e.clientY - rect.top - size / 2}px`,
        `left:${e.clientX - rect.left - size / 2}px`,
      ].join(';');
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  });
})();


/* ══════════════════════════════════════════════
   LAZY IMAGES (native + observer fallback)
══════════════════════════════════════════════ */
(function initLazyImages() {
  // All images already use native loading="lazy" where appropriate.
  // This adds IntersectionObserver as a progressive enhancement fallback.
  if ('loading' in HTMLImageElement.prototype) return;

  const imgs = document.querySelectorAll('img[loading="lazy"]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      if (img.dataset.src) img.src = img.dataset.src;
      io.unobserve(img);
    });
  });
  imgs.forEach(img => io.observe(img));
})();


/* ══════════════════════════════════════════════
   ACTIVE NAV LINK (scroll spy)
══════════════════════════════════════════════ */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${id}`
        );
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();
