(function () {
  var root = document.querySelector('[data-hp-root]');
  if (!root) return;

  /* 1. Scroll-triggered subtle reveal */
  var reveals = Array.prototype.slice.call(root.querySelectorAll('.hp-reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.04 });

    reveals.forEach(function (el, idx) {
      if (idx === 0 || el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      } else {
        io.observe(el);
      }
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 2. Collapsible News Archive */
  var newsBtn = root.querySelector('[data-news-toggle]');
  var newsDrawer = document.getElementById('hp-news-archive');
  var newsLabel = root.querySelector('[data-news-toggle-label]');
  if (newsBtn && newsDrawer && newsLabel) {
    var defaultText = newsLabel.textContent;
    newsBtn.addEventListener('click', function () {
      var expanded = newsBtn.getAttribute('aria-expanded') === 'true';
      var next = !expanded;
      newsBtn.setAttribute('aria-expanded', String(next));
      newsDrawer.setAttribute('aria-hidden', String(!next));
      newsDrawer.classList.toggle('is-open', next);
      newsLabel.textContent = next ? 'Collapse updates' : defaultText;
    });
  }

  /* 3. Research Segmented Filter (By Thread / First-Author / Chronological) */
  var researchSection = root.querySelector('[data-research-section]');
  var filterBtns = Array.prototype.slice.call(root.querySelectorAll('[data-research-filter]'));
  var panelThreads = document.getElementById('research-panel-threads');
  var panelChrono = document.getElementById('research-panel-chronological');

  function activateFilter(mode) {
    if (!researchSection || !panelThreads || !panelChrono) return;
    researchSection.setAttribute('data-active-filter', mode);
    filterBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-research-filter') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    var showChrono = mode === 'chronological';
    panelThreads.hidden = showChrono;
    panelChrono.hidden = !showChrono;

    var activePanel = showChrono ? panelChrono : panelThreads;
    activePanel.classList.remove('is-switching');
    void activePanel.offsetWidth;
    activePanel.classList.add('is-switching');
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateFilter(btn.getAttribute('data-research-filter'));
    });
  });

  /* 4. Interactive Research Map Jump & Thread Spotlight */
  var mapCards = Array.prototype.slice.call(root.querySelectorAll('[data-thread-jump]'));
  mapCards.forEach(function (card) {
    card.addEventListener('click', function (event) {
      var threadId = card.getAttribute('data-thread-jump');
      var target = document.getElementById('thread-' + threadId);
      if (!target) return;
      event.preventDefault();
      if (researchSection && researchSection.getAttribute('data-active-filter') === 'chronological') {
        activateFilter('threads');
      }
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.classList.remove('is-spotlight');
      void target.offsetWidth;
      target.classList.add('is-spotlight');
      window.setTimeout(function () {
        target.classList.remove('is-spotlight');
      }, 1600);
    });
  });

  /* 5. Masthead Active Section Spy */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.masthead .visible-links a'));
  var trackedIds = [
    { id: 'about-me', match: '#about-me' },
    { id: 'news', match: '#-news' },
    { id: 'research', match: '#research' },
    { id: 'experience', match: '#experience' }
  ];

  function updateActiveNav() {
    var threshold = window.scrollY + 130;
    var activeMatch = '#about-me';
    trackedIds.forEach(function (item) {
      var el = document.getElementById(item.id);
      if (el && el.offsetTop <= threshold) {
        activeMatch = item.match;
      }
    });
    navLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var isHome = a.parentElement && a.parentElement.classList.contains('masthead__menu-home-item');
      a.classList.toggle('is-current', !isHome && href.indexOf(activeMatch) !== -1);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* 6. Colophon One-Click Copy Feedback (Peak-End Rule) */
  function copyText(value, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done).catch(function () { fallbackCopy(value, done); });
    } else {
      fallbackCopy(value, done);
    }
  }

  function fallbackCopy(value, done) {
    var input = document.createElement('textarea');
    input.value = value;
    input.readOnly = true;
    input.style.position = 'fixed';
    input.style.top = '-9999px';
    document.body.appendChild(input);
    input.select();
    try { document.execCommand('copy'); } catch (e) {}
    input.remove();
    done();
  }

  Array.prototype.slice.call(root.querySelectorAll('[data-copy-value]')).forEach(function (btn) {
    var labelEl = btn.querySelector('[data-copy-label]');
    var defaultLabel = btn.getAttribute('data-copy-default') || (labelEl ? labelEl.textContent : '');
    var timer;
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-copy-value');
      copyText(val, function () {
        window.clearTimeout(timer);
        btn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = 'Copied: ' + val;
        timer = window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = defaultLabel;
        }, 2200);
      });
    });
  });
}());
