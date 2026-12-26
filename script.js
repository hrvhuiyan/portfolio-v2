(function () {
  'use strict';

  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');
  var navLinks = nav ? nav.querySelectorAll('.nav-link') : [];

  function closeMenu() {
    if (!menuToggle || !nav) return;
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function (event) {
    if (!nav || !menuToggle) return;
    if (nav.classList.contains('open') && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  var sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  var year = document.getElementById('year');

(function () {
  'use strict';
  document.querySelectorAll('.grid').forEach(function (grid) {
    grid.querySelectorAll('.reveal').forEach(function (item, index) {
      item.style.setProperty('--reveal-delay', (index % 3) * 0.12 + 's');
    });
  });
  var header = document.querySelector('.site-header');
  if (!header) return;
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
  if (year) year.textContent = new Date().getFullYear();
})();

(function () {
  'use strict';
  document.querySelectorAll('#skills .card').forEach(function (card) {
    card.querySelectorAll('.tags li').forEach(function (tag, i) { tag.style.setProperty('--i', i); });
  });
  var el = document.getElementById('role-text');
  if (!el) return;
  var roles = ['Odoo ERP & IT Support', 'Data Analyst', 'Business Intelligence Analyst'];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = roles[0]; return; }
  var r = 0, c = roles[0].length, deleting = true;
  function tick() {
    var word = roles[r];
    el.textContent = word.slice(0, c);
    var delay = deleting ? 45 : 85;
    if (!deleting && c === word.length) { deleting = true; delay = 1600; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
    c += deleting ? -1 : 1;
    if (c < 0) c = 0;
    setTimeout(tick, delay);
  }
  setTimeout(tick, 1600);
})();

(function () {
  'use strict';
  /* Hero buttons: last clicked stays full colour, others return to outline */ var heroButtons = document.querySelectorAll('.hero-actions .btn'); heroButtons.forEach(function (btn) { btn.addEventListener('click', function () { heroButtons.forEach(function (other) { other.classList.remove('btn-active'); }); btn.classList.add('btn-active'); }); }); var form = document.getElementById('message-form');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('msg-name').value.trim();
    var email = document.getElementById('msg-email').value.trim();
    var message = document.getElementById('msg-text').value.trim();
    if (!message) { document.getElementById('msg-text').focus(); return; }
    var text = 'Hello Harun, I am ' + (name || 'a visitor') + '. ' + message;
    if (email) text += ' (My email: ' + email + ')';
    window.open('https://wa.me/8801608720925?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
})();
