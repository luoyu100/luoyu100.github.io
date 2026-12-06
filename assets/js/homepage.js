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

  /* 3. Research Segmented Filter (By Cluster / Representative / Chronological) */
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

  function jumpToPaper(paperId) {
    if (!paperId) return;
    var target = document.getElementById('paper-' + paperId);
    if (!target) return;
    if (researchSection) {
      var currentFilter = researchSection.getAttribute('data-active-filter');
      var isRep = target.getAttribute('data-representative') === 'true';
      if (currentFilter === 'chronological' || (currentFilter === 'representative' && !isRep)) {
        activateFilter('threads');
      }
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.remove('is-card-spotlight');
    void target.offsetWidth;
    target.classList.add('is-card-spotlight');
    window.setTimeout(function () {
      target.classList.remove('is-card-spotlight');
    }, 1800);
  }

  /* 4. Interactive Research Galaxy / Star-Cluster Observatory */
  var dataScript = root.querySelector('[data-hp-galaxy-data]');
  var canvas = root.querySelector('[data-galaxy-canvas]');
  var stage = root.querySelector('[data-galaxy-stage]');
  if (dataScript && canvas && stage && canvas.getContext) {
    var galaxyData = null;
    try { galaxyData = JSON.parse(dataScript.textContent); } catch (e) {}
    if (galaxyData && galaxyData.papers && galaxyData.threads) {
      initGalaxy(galaxyData, canvas, stage);
    }
  }

  function hexToRgb(hex) {
    var clean = (hex || '#4fd1b5').replace('#', '');
    var num = parseInt(clean, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function initGalaxy(data, cvs, container) {
    var ctx = cvs.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = 0;
    var height = 0;

    var clusterMap = {};
    data.threads.forEach(function (t) {
      clusterMap[t.id] = {
        id: t.id,
        roman: t.roman,
        shortTitle: t.short_title,
        color: t.color,
        rgb: hexToRgb(t.color),
        cx: t.cx,
        cy: t.cy,
        stars: []
      };
    });
    clusterMap['outer-belt'] = {
      id: 'outer-belt',
      roman: 'COLLABORATIONS',
      shortTitle: 'Collaborations',
      color: '#9db1ba',
      rgb: hexToRgb('#9db1ba'),
      cx: 0.78,
      cy: 0.79,
      stars: []
    };

    var stars = data.papers.map(function (p) {
      var cid = clusterMap[p.thread] ? p.thread : 'outer-belt';
      var star = {
        id: p.id,
        short: p.short,
        title: p.title,
        venue: p.venue,
        role: p.role || '',
        representative: Boolean(p.representative),
        hook: p.hook || '',
        clusterId: cid,
        gx: p.gx,
        gy: p.gy,
        order: p.order_in_cluster || 99,
        x: 0,
        y: 0
      };
      clusterMap[cid].stars.push(star);
      return star;
    });

    Object.keys(clusterMap).forEach(function (k) {
      clusterMap[k].stars.sort(function (a, b) { return a.order - b.order; });
    });

    /* Deterministic background field stars */
    var bgStars = [];
    var seed = 4217;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    for (var i = 0; i < 96; i++) {
      bgStars.push({
        u: rand(),
        v: rand(),
        r: 0.55 + rand() * 1.15,
        alpha: 0.14 + rand() * 0.42,
        speed: 0.6 + rand() * 1.6,
        phase: rand() * Math.PI * 2,
        depth: 0.3 + rand() * 0.7
      });
    }

    var activeCluster = 'all';
    var hoveredStar = null;
    var selectedStar = stars.find(function (s) { return s.id === 'pos'; }) || stars[0];
    var pointerX = 0.5;
    var pointerY = 0.5;
    var targetPX = 0.5;
    var targetPY = 0.5;
    var isVisible = true;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var dockVenue = root.querySelector('[data-dock-venue]');
    var dockRole = root.querySelector('[data-dock-role]');
    var dockTitle = root.querySelector('[data-dock-title]');
    var dockHook = root.querySelector('[data-dock-hook]');
    var dockJump = root.querySelector('[data-dock-jump]');

    function updateDock(star) {
      if (!star) return;
      if (dockVenue) dockVenue.textContent = star.venue;
      if (dockRole) {
        if (star.representative) {
          dockRole.textContent = '✦ Representative' + (star.role ? ' · ' + star.role : '');
        } else {
          dockRole.textContent = star.role || 'Co-authored';
        }
      }
      if (dockTitle) dockTitle.textContent = star.title;
      if (dockHook) dockHook.textContent = star.hook;
      if (dockJump) dockJump.setAttribute('href', '#paper-' + star.id);
    }
    updateDock(selectedStar);

    if (dockJump) {
      dockJump.addEventListener('click', function (e) {
        var current = hoveredStar || selectedStar;
        if (current) {
          e.preventDefault();
          jumpToPaper(current.id);
        }
      });
    }

    var clusterBtns = Array.prototype.slice.call(root.querySelectorAll('[data-galaxy-cluster]'));
    clusterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCluster = btn.getAttribute('data-galaxy-cluster') || 'all';
        clusterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        if (activeCluster !== 'all' && clusterMap[activeCluster]) {
          var rep = clusterMap[activeCluster].stars.find(function (s) { return s.representative; }) || clusterMap[activeCluster].stars[0];
          if (rep) {
            selectedStar = rep;
            updateDock(rep);
          }
        }
        if (reducedMotion) renderFrame(0);
      });
    });

    function resize() {
      var rect = container.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(220, Math.floor(rect.height));
      cvs.width = Math.floor(width * dpr);
      cvs.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) renderFrame(0);
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(container);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();

    function pickStar(mx, my) {
      var best = null;
      var bestDist = 30;
      stars.forEach(function (s) {
        var dx = mx - s.x;
        var dy = my - s.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < bestDist) {
          bestDist = dist;
          best = s;
        }
      });
      return best;
    }

    cvs.addEventListener('mousemove', function (e) {
      var rect = cvs.getBoundingClientRect();
      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;
      targetPX = mx / Math.max(1, width);
      targetPY = my / Math.max(1, height);
      var hit = pickStar(mx, my);
      if (hit !== hoveredStar) {
        hoveredStar = hit;
        cvs.style.cursor = hit ? 'pointer' : 'crosshair';
        if (hit) {
          selectedStar = hit;
          updateDock(hit);
        }
        if (reducedMotion) renderFrame(0);
      }
    });

    cvs.addEventListener('mouseleave', function () {
      hoveredStar = null;
      targetPX = 0.5;
      targetPY = 0.5;
      cvs.style.cursor = 'crosshair';
      if (reducedMotion) renderFrame(0);
    });

    cvs.addEventListener('click', function (e) {
      var rect = cvs.getBoundingClientRect();
      var hit = pickStar(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) {
        selectedStar = hit;
        updateDock(hit);
        jumpToPaper(hit.id);
      }
    });

    function drawQuadPoint(p0x, p0y, cx, cy, p1x, p1y, t) {
      var inv = 1 - t;
      return {
        x: inv * inv * p0x + 2 * inv * t * cx + t * t * p1x,
        y: inv * inv * p0y + 2 * inv * t * cy + t * t * p1y
      };
    }

    function renderFrame(ts) {
      if (!width || !height) return;
      var t = ts * 0.001;
      pointerX += (targetPX - pointerX) * 0.08;
      pointerY += (targetPY - pointerY) * 0.08;
      var parX = (pointerX - 0.5) * 12;
      var parY = (pointerY - 0.5) * 8;

      ctx.clearRect(0, 0, width, height);

      /* Subtle astronomical coordinate rings */
      ctx.save();
      ctx.strokeStyle = 'rgba(180, 215, 225, 0.045)';
      ctx.lineWidth = 1;
      [0.32, 0.56, 0.8].forEach(function (rx) {
        ctx.beginPath();
        ctx.ellipse(width * 0.5 - parX * 0.25, height * 1.18, width * rx, height * 0.92, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      /* Deep-sky background stars */
      bgStars.forEach(function (bs) {
        var bx = (bs.u * width + parX * bs.depth + width) % width;
        var by = (bs.v * height + parY * bs.depth + height) % height;
        var tw = reducedMotion ? 1 : (0.68 + 0.32 * Math.sin(t * bs.speed + bs.phase));
        ctx.fillStyle = 'rgba(220, 238, 245, ' + (bs.alpha * tw).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(bx, by, bs.r, 0, Math.PI * 2);
        ctx.fill();
      });

      var focusCluster = hoveredStar ? hoveredStar.clusterId : activeCluster;

      /* Compute responsive star coordinates */
      var padX = width < 520 ? 30 : 54;
      var padTop = 36;
      var padBottom = 30;
      stars.forEach(function (s) {
        s.x = padX + s.gx * (width - padX * 2) - parX * 0.35;
        s.y = padTop + s.gy * (height - padTop - padBottom) - parY * 0.35;
      });

      /* Draw 3 Nebula Clouds & Cluster Titles */
      data.threads.forEach(function (th) {
        var cl = clusterMap[th.id];
        var dimmed = focusCluster !== 'all' && focusCluster !== cl.id;
        var boost = focusCluster === cl.id ? 1.45 : 1.0;
        var nx = padX + cl.cx * (width - padX * 2) - parX * 0.25;
        var ny = padTop + cl.cy * (height - padTop - padBottom) - parY * 0.25;
        var radius = Math.min(width, height) * (width < 520 ? 0.34 : 0.42);

        var grad = ctx.createRadialGradient(nx, ny, 4, nx, ny, radius);
        var baseA = (dimmed ? 0.05 : 0.155) * boost;
        grad.addColorStop(0, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + baseA.toFixed(3) + ')');
        grad.addColorStop(0.55, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (baseA * 0.38).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nx, ny, radius, 0, Math.PI * 2);
        ctx.fill();

        if (width >= 560) {
          var topY = Math.min.apply(null, cl.stars.map(function (s) { return s.y; })) - 28;
          ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (dimmed ? '0.28' : '0.72') + ')';
          ctx.textAlign = 'center';
          ctx.fillText(th.roman + ' · ' + th.short_title.toUpperCase(), nx, Math.max(16, topY));
        }
      });

      /* Draw Constellation Curves & Traveling Photons */
      Object.keys(clusterMap).forEach(function (cid) {
        var cl = clusterMap[cid];
        if (cl.stars.length < 2) return;
        var dimmed = focusCluster !== 'all' && focusCluster !== cid;
        var isOuter = cid === 'outer-belt';

        for (var i = 0; i < cl.stars.length - 1; i++) {
          var a = cl.stars[i];
          var b = cl.stars[i + 1];
          var midX = (a.x + b.x) * 0.5;
          var midY = (a.y + b.y) * 0.5 - (isOuter ? -8 : 14);

          ctx.save();
          if (isOuter) ctx.setLineDash([3, 5]);
          var lineAlpha = isOuter ? (dimmed ? 0.06 : 0.16) : (dimmed ? 0.11 : (focusCluster === cid ? 0.58 : 0.32));
          ctx.strokeStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + lineAlpha + ')';
          ctx.lineWidth = focusCluster === cid && !isOuter ? 1.6 : 1.15;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(midX, midY, b.x, b.y);
          ctx.stroke();
          ctx.restore();

          if (!reducedMotion && !isOuter && !dimmed) {
            var prog = ((t * 0.28) + i * 0.37) % 1;
            var pt = drawQuadPoint(a.x, a.y, midX, midY, b.x, b.y, prog);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      /* Draw Paper Stars (Representative = Super-Bright 1st Magnitude) */
      stars.forEach(function (s) {
        var cl = clusterMap[s.clusterId];
        var dimmed = focusCluster !== 'all' && focusCluster !== s.clusterId;
        var isHovered = hoveredStar === s;
        var isSelected = selectedStar === s;
        var isOuter = s.clusterId === 'outer-belt';
        var pulse = reducedMotion ? 1 : (0.92 + 0.08 * Math.sin(t * 2.4 + s.gx * 10));
        var alphaMul = dimmed ? 0.28 : 1;

        if (s.representative) {
          /* Wide luminous corona */
          var glowR = (isHovered ? 32 : 24) * pulse;
          var g = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, glowR);
          g.addColorStop(0, 'rgba(255, 255, 255, ' + (0.95 * alphaMul) + ')');
          g.addColorStop(0.28, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (0.62 * alphaMul) + ')');
          g.addColorStop(1, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ', 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, glowR, 0, Math.PI * 2);
          ctx.fill();

          /* Subtle orbital halo */
          ctx.strokeStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + ((isHovered ? 0.65 : 0.3) * alphaMul) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(s.x, s.y, isHovered ? 12.5 : 9.8, 0, Math.PI * 2);
          ctx.stroke();

          /* 4-point celestial diffraction flare */
          var spike = (isHovered ? 21 : 15) * pulse;
          ctx.strokeStyle = 'rgba(255, 255, 255, ' + ((isHovered ? 0.92 : 0.72) * alphaMul) + ')';
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(s.x - spike, s.y);
          ctx.lineTo(s.x + spike, s.y);
          ctx.moveTo(s.x, s.y - spike);
          ctx.lineTo(s.x, s.y + spike);
          ctx.stroke();

          /* White-hot star core */
          ctx.fillStyle = 'rgba(255, 255, 255, ' + alphaMul + ')';
          ctx.beginPath();
          ctx.arc(s.x, s.y, isHovered ? 5.2 : 4.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          /* Companion or Outer Belt star */
          var minorGlow = isOuter ? (isHovered ? 14 : 8) : (isHovered ? 18 : 13);
          var mg = ctx.createRadialGradient(s.x, s.y, 0.5, s.x, s.y, minorGlow);
          mg.addColorStop(0, 'rgba(245, 250, 252, ' + ((isOuter ? 0.72 : 0.88) * alphaMul) + ')');
          mg.addColorStop(0.4, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + ((isOuter ? 0.25 : 0.42) * alphaMul) + ')');
          mg.addColorStop(1, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ', 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(s.x, s.y, minorGlow, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(240, 248, 250, ' + ((isOuter ? 0.72 : 0.92) * alphaMul) + ')';
          ctx.beginPath();
          ctx.arc(s.x, s.y, isOuter ? (isHovered ? 3.3 : 2.3) : (isHovered ? 3.8 : 3.0), 0, Math.PI * 2);
          ctx.fill();
        }

        /* Reticle ring when hovered or selected */
        if (isHovered || (isSelected && !hoveredStar)) {
          ctx.save();
          ctx.strokeStyle = isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.42)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.representative ? 15.5 : 11, t * 0.6, t * 0.6 + Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        /* Star Typography Labels */
        var showLabel = !isOuter || isHovered || (width >= 760 && focusCluster === 'outer-belt');
        if (showLabel) {
          var alignRight = s.gx > 0.83;
          ctx.textAlign = alignRight ? 'right' : 'left';
          var lx = s.x + (alignRight ? -12 : 12);
          var ly = s.y + 4;

          ctx.font = (s.representative ? '600 12.5px ' : '500 11.5px ') + '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          ctx.fillStyle = s.representative
            ? 'rgba(255, 255, 255, ' + (0.98 * alphaMul) + ')'
            : 'rgba(216, 232, 237, ' + (0.82 * alphaMul) + ')';
          ctx.fillText(s.short, lx, ly);

          if (s.representative && width >= 620) {
            ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.fillStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (0.86 * alphaMul) + ')';
            ctx.fillText(s.venue, lx, ly + 13);
          }
        }
      });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        isVisible = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(container);
    }

    if (!reducedMotion) {
      function tick(ts) {
        if (isVisible) renderFrame(ts);
        window.requestAnimationFrame(tick);
      }
      window.requestAnimationFrame(tick);
    } else {
      renderFrame(0);
    }
  }

  /* 5. Masthead Active Section Spy */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.masthead .hp-topnav__links a'));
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
      if (el && el.getBoundingClientRect().top + window.scrollY <= threshold) {
        activeMatch = item.match;
      }
    });
    navLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      a.classList.toggle('is-current', href.indexOf(activeMatch) !== -1);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* 6. Colophon One-Click Copy Feedback */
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
