(function() {
  'use strict';

  /* ---- LANGUAGE SWITCHER ---- */
  var currentLang = 'mk';

  window.setLang = function(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    // Sync all switcher buttons
    ['btnMK','btnMKm'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.classList.toggle('active', lang === 'mk');
    });
    ['btnEN','btnENm'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.classList.toggle('active', lang === 'en');
    });
    // Update page title & meta
    if (lang === 'mk') {
      document.title = 'Casual Corner — Бутик за машка мода, Тетово';
    } else {
      document.title = "Casual Corner — Men's Fashion Boutique, Tetovo";
    }
    try { localStorage.setItem('cc_lang', lang); } catch(e) {}
  };

  // Restore saved preference
  try {
    var saved = localStorage.getItem('cc_lang');
    if (saved === 'en') setLang('en');
  } catch(e) {}

  /* ---- NAV SCROLL ---- */
  var navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ---- HAMBURGER / MOBILE MENU ---- */
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  var mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
  var menuOpen = false;

  function toggleMenu(open) {
    menuOpen = open !== undefined ? open : !menuOpen;
    hamburger.classList.toggle('open', menuOpen);
    mobileMenu.classList.toggle('open', menuOpen);
    hamburger.setAttribute('aria-expanded', String(menuOpen));
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', function() { toggleMenu(); });
  mobileLinks.forEach(function(link) {
    link.addEventListener('click', function() { toggleMenu(false); });
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && menuOpen) toggleMenu(false);
  });

  /* ---- CAROUSEL ---- */
  var slides = document.querySelectorAll('.slide');
  var wrapper = document.getElementById('slidesWrapper');
  var dotsContainer = document.getElementById('carouselDots');
  var total = slides.length;
  var current = 0;
  var autoplayTimer = null;
  var isTransitioning = false;

  slides.forEach(function(_, i) {
    var btn = document.createElement('button');
    btn.className = 'dot' + (i === 0 ? ' active' : '');
    btn.setAttribute('aria-label', 'Слајд ' + (i + 1));
    btn.addEventListener('click', function() { goTo(i); });
    dotsContainer.appendChild(btn);
  });

  function getDots() { return dotsContainer.querySelectorAll('.dot'); }

  function goTo(index) {
    if (isTransitioning || index === current) return;
    isTransitioning = true;
    slides[current].classList.remove('active');
    getDots()[current].classList.remove('active');
    current = ((index % total) + total) % total;
    wrapper.style.transform = 'translateX(-' + (current * 100) + '%)';
    slides[current].classList.add('active');
    getDots()[current].classList.add('active');
    setTimeout(function() { isTransitioning = false; }, 980);
    resetAutoplay();
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(next, 5500);
  }
  resetAutoplay();

  document.getElementById('nextBtn').addEventListener('click', next);
  document.getElementById('prevBtn').addEventListener('click', prev);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });

  var touchStartX = 0, touchStartY = 0;
  var heroEl = document.getElementById('hero');
  heroEl.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  heroEl.addEventListener('touchend', function(e) {
    var dx = touchStartX - e.changedTouches[0].clientX;
    var dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 44) {
      dx > 0 ? next() : prev();
    }
  }, { passive: true });

  /* ---- SCROLL REVEAL ---- */
  var revealEls = document.querySelectorAll('.rv, .rv-l, .rv-r');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });
    revealEls.forEach(function(el) { obs.observe(el); });
  } else {
    revealEls.forEach(function(el) { el.classList.add('in'); });
  }

  /* ---- SMOOTH ANCHOR SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ---- PAUSE ON HIDDEN TAB ---- */
  document.addEventListener('visibilitychange', function() {
    if (document.hidden) clearInterval(autoplayTimer);
    else resetAutoplay();
  });

})();