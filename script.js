document.addEventListener('DOMContentLoaded', function () {

  // Intro splash video
  var introSplash = document.getElementById('introSplash');
  var introVideo = document.getElementById('introVideo');
  var introSkip = document.getElementById('introSkip');

  if (introSplash) {
    var seen = false;
    try { seen = sessionStorage.getItem('introSeen') === '1'; } catch (e) {}

    if (seen) {
      introSplash.classList.add('hidden');
      introSplash.remove();
    } else {
      document.body.classList.add('intro-active');

      function endIntro() {
        introSplash.classList.add('hidden');
        document.body.classList.remove('intro-active');
        try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
        setTimeout(function () {
          if (introSplash.parentNode) introSplash.parentNode.removeChild(introSplash);
        }, 800);
      }

      if (introVideo) {
        introVideo.addEventListener('ended', endIntro);
        // fallback in case autoplay/video fails to load
        setTimeout(endIntro, 8000);
        introVideo.play().catch(endIntro);
      } else {
        setTimeout(endIntro, 2000);
      }

      if (introSkip) {
        introSkip.addEventListener('click', endIntro);
      }
    }
  }

  var navbar = document.getElementById('navbar');
  var navLinks = document.getElementById('navLinks');
  var navPill = document.getElementById('navPill');
  var toggle = document.getElementById('navToggle');
  var linkEls = navLinks ? navLinks.querySelectorAll('a[data-section]') : [];
  var sections = Array.prototype.slice.call(linkEls).map(function (a) {
    return document.getElementById(a.getAttribute('data-section'));
  }).filter(Boolean);

  // Mobile nav toggle
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      toggle.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
      });
    });
  }

  // Navbar scrolled state + scroll progress bar
  var progress = document.getElementById('scrollProgress');
  function onScroll() {
    var scrollTop = window.scrollY;
    if (navbar) {
      if (scrollTop > 20) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progress) progress.style.width = pct + '%';

    updateActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active link + moving pill highlight
  function updateActiveLink() {
    if (!sections.length) return;
    var scrollPos = window.scrollY + window.innerHeight * 0.35;
    var current = null;
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) current = sec;
    });
    linkEls.forEach(function (a) { a.classList.remove('active-link'); });
    if (current) {
      var activeLink = navLinks.querySelector('a[data-section="' + current.id + '"]');
      if (activeLink) {
        activeLink.classList.add('active-link');
        movePill(activeLink);
      }
    } else if (navPill) {
      navPill.style.opacity = '0';
    }
  }

  function movePill(el) {
    if (!navPill || !navLinks) return;
    if (window.innerWidth <= 760) { navPill.style.opacity = '0'; return; }
    var linkRect = el.getBoundingClientRect();
    var parentRect = navLinks.getBoundingClientRect();
    navPill.style.left = (linkRect.left - parentRect.left) + 'px';
    navPill.style.width = linkRect.width + 'px';
    navPill.style.opacity = '1';
  }

  window.addEventListener('resize', function () {
    var active = navLinks ? navLinks.querySelector('a.active-link') : null;
    if (active) movePill(active);
  });

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.reveal');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function (el) { observer.observe(el); });

  // Animated counters
  var counters = document.querySelectorAll('.stat-num');
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(function (el) { counterObserver.observe(el); });

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1400;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progressRatio = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progressRatio, 3);
      var value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progressRatio < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  // Magnetic buttons
  var magneticEls = document.querySelectorAll('.btn, .nav-cta, .aff-logo, .contact-link');
  magneticEls.forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var rect = el.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = 'translate(' + (x * 0.12) + 'px,' + (y * 0.28) + 'px)';
    });
    el.addEventListener('mouseleave', function () {
      el.style.transform = '';
    });
  });

  // Cursor-follow glow on cards
  var glowCards = document.querySelectorAll('.card, .cert-chips span');
  glowCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
    });
  });

  // Parallax glow orbs in hero
  var glow1 = document.querySelector('.glow-1');
  var glow2 = document.querySelector('.glow-2');
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (glow1) glow1.style.transform = 'translateY(' + (y * 0.15) + 'px)';
    if (glow2) glow2.style.transform = 'translateY(' + (y * -0.1) + 'px)';
  }, { passive: true });
});
