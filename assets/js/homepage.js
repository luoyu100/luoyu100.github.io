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

  /* 4. Interactive Draggable Star Galaxy / Celestial Observatory */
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

  function roundRectPath(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawStarNeedle(ctx, x, y, len, halfWidth, angle, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    var grad = ctx.createLinearGradient(-len, 0, len, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.38, 'rgba(255,255,255,' + (alpha * 0.42).toFixed(3) + ')');
    grad.addColorStop(0.5, 'rgba(255,255,255,' + alpha.toFixed(3) + ')');
    grad.addColorStop(0.62, 'rgba(255,255,255,' + (alpha * 0.42).toFixed(3) + ')');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.lineTo(0, -halfWidth);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, halfWidth);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function initGalaxy(data, cvs, container) {
    var ctx = cvs.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = 0;
    var height = 0;

    var clusterMap = {};
    data.threads.forEach(function (t, idx) {
      clusterMap[t.id] = {
        id: t.id,
        roman: t.roman,
        shortTitle: t.short_title,
        color: t.color,
        rgb: hexToRgb(t.color),
        cx: t.cx,
        cy: t.cy,
        tilt: [-0.28, 0.22, -0.18][idx % 3],
        stars: []
      };
    });
    clusterMap['outer-belt'] = {
      id: 'outer-belt',
      roman: 'OUTER BELT',
      shortTitle: 'Collaborations',
      color: '#9db1ba',
      rgb: hexToRgb('#9db1ba'),
      cx: 0.79,
      cy: 0.79,
      tilt: 0.12,
      stars: []
    };

    var stars = data.papers.map(function (p, i) {
      var cid = clusterMap[p.thread] ? p.thread : 'outer-belt';
      var star = {
        id: p.id,
        short: p.short,
        title: p.title,
        venue: p.venue,
        representative: Boolean(p.representative),
        hook: p.hook || '',
        clusterId: cid,
        gx: p.gx,
        gy: p.gy,
        order: p.order_in_cluster || 99,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        phase: i * 1.17,
        x: 0,
        y: 0
      };
      clusterMap[cid].stars.push(star);
      return star;
    });

    Object.keys(clusterMap).forEach(function (k) {
      clusterMap[k].stars.sort(function (a, b) { return a.order - b.order; });
    });

    /* Seeded background starfield + Milky Way stardust */
    var bgStars = [];
    var dustStars = [];
    var seed = 4217;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    for (var i = 0; i < 120; i++) {
      var tintRoll = rand();
      var tint = tintRoll < 0.25 ? '205, 236, 255' : (tintRoll < 0.45 ? '255, 236, 210' : '226, 240, 246');
      bgStars.push({
        u: rand(),
        v: rand(),
        r: 0.45 + rand() * 1.2,
        alpha: 0.14 + rand() * 0.48,
        speed: 0.55 + rand() * 1.7,
        phase: rand() * Math.PI * 2,
        depth: 0.2 + rand() * 0.65,
        tint: tint
      });
    }
    for (var j = 0; j < 68; j++) {
      var along = rand();
      var spread = (rand() + rand() - 1) * 0.16;
      dustStars.push({
        u: along,
        v: 0.82 - along * 0.62 + spread,
        r: 0.4 + rand() * 0.85,
        alpha: 0.1 + rand() * 0.26,
        phase: rand() * Math.PI * 2
      });
    }

    var activeCluster = 'all';
    var hoveredStar = null;
    var selectedStar = stars.find(function (s) { return s.id === 'pos'; }) || stars[0];

    /* Camera pan & pointer drag state */
    var panX = 0;
    var panY = 0;
    var panVX = 0;
    var panVY = 0;
    var resetting = false;
    var dragState = null; /* { mode: 'star'|'sky', star, startX, startY, lastX, lastY, moved } */

    var pointerU = 0.5;
    var pointerV = 0.5;
    var targetU = 0.5;
    var targetV = 0.5;
    var isVisible = true;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Ambient shooting star state */
    var comet = { active: false, nextAt: 2.8, x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 1.1 };

    var dockVenue = root.querySelector('[data-dock-venue]');
    var dockRole = root.querySelector('[data-dock-role]');
    var dockTitle = root.querySelector('[data-dock-title]');
    var dockHook = root.querySelector('[data-dock-hook]');
    var dockJump = root.querySelector('[data-dock-jump]');
    var resetBtn = root.querySelector('[data-galaxy-reset]');

    function markCustomized() {
      if (resetBtn) resetBtn.hidden = false;
    }

    function updateDock(star) {
      if (!star) return;
      if (dockVenue) dockVenue.textContent = star.venue;
      if (dockRole) dockRole.textContent = star.representative ? '✦ Representative' : '';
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

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        resetting = true;
        if (reducedMotion) {
          panX = 0;
          panY = 0;
          stars.forEach(function (s) { s.ox = 0; s.oy = 0; s.vx = 0; s.vy = 0; });
          resetting = false;
          resetBtn.hidden = true;
          renderFrame(0);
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
      height = Math.max(240, Math.floor(rect.height));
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

    function clamp(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    cvs.addEventListener('pointerdown', function (e) {
      if (e.button && e.button !== 0) return;
      var rect = cvs.getBoundingClientRect();
      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;
      var hit = pickStar(mx, my);
      resetting = false;
      dragState = {
        pointerId: e.pointerId,
        mode: hit ? 'star' : 'sky',
        star: hit,
        startX: mx,
        startY: my,
        lastX: mx,
        lastY: my,
        moved: 0
      };
      if (hit) {
        selectedStar = hit;
        hoveredStar = hit;
        updateDock(hit);
      }
      cvs.style.cursor = 'grabbing';
      try { cvs.setPointerCapture(e.pointerId); } catch (err) {}
    });

    cvs.addEventListener('pointermove', function (e) {
      var rect = cvs.getBoundingClientRect();
      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;
      targetU = clamp(mx / Math.max(1, width), 0, 1);
      targetV = clamp(my / Math.max(1, height), 0, 1);

      if (dragState && dragState.pointerId === e.pointerId) {
        var dx = mx - dragState.lastX;
        var dy = my - dragState.lastY;
        dragState.lastX = mx;
        dragState.lastY = my;
        dragState.moved += Math.hypot(dx, dy);

        if (dragState.mode === 'star' && dragState.star) {
          var st = dragState.star;
          st.ox = clamp(st.ox + dx, -width * 0.45, width * 0.45);
          st.oy = clamp(st.oy + dy, -height * 0.45, height * 0.45);
          st.vx = dx * 0.35;
          st.vy = dy * 0.35;
          /* Subtle coupled elastic pull on sibling stars in the same cluster */
          clusterMap[st.clusterId].stars.forEach(function (sib) {
            if (sib !== st) {
              sib.vx += dx * 0.045;
              sib.vy += dy * 0.045;
            }
          });
          if (dragState.moved > 4) markCustomized();
        } else {
          panX = clamp(panX + dx, -200, 200);
          panY = clamp(panY + dy, -95, 95);
          panVX = dx * 0.32;
          panVY = dy * 0.32;
          if (dragState.moved > 4) markCustomized();
        }
        if (reducedMotion) renderFrame(0);
        return;
      }

      var hit = pickStar(mx, my);
      if (hit !== hoveredStar) {
        hoveredStar = hit;
        cvs.style.cursor = hit ? 'pointer' : 'grab';
        if (hit) {
          selectedStar = hit;
          updateDock(hit);
        }
        if (reducedMotion) renderFrame(0);
      }
    });

    function finishPointer(e) {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      var wasClick = dragState.moved < 6;
      var clickedStar = dragState.star;
      dragState = null;
      try { cvs.releasePointerCapture(e.pointerId); } catch (err) {}
      cvs.style.cursor = hoveredStar ? 'pointer' : 'grab';
      if (wasClick && clickedStar) {
        jumpToPaper(clickedStar.id);
      }
    }

    cvs.addEventListener('pointerup', finishPointer);
    cvs.addEventListener('pointercancel', finishPointer);
    cvs.addEventListener('pointerleave', function () {
      if (!dragState) {
        hoveredStar = null;
        targetU = 0.5;
        targetV = 0.5;
        cvs.style.cursor = 'grab';
        if (reducedMotion) renderFrame(0);
      }
    });

    function quadPt(p0x, p0y, cx, cy, p1x, p1y, t) {
      var inv = 1 - t;
      return {
        x: inv * inv * p0x + 2 * inv * t * cx + t * t * p1x,
        y: inv * inv * p0y + 2 * inv * t * cy + t * t * p1y
      };
    }

    function stepPhysics(t) {
      if (resetting) {
        panX *= 0.84;
        panY *= 0.84;
        var maxDelta = Math.abs(panX) + Math.abs(panY);
        stars.forEach(function (s) {
          s.ox *= 0.84;
          s.oy *= 0.84;
          s.vx = 0;
          s.vy = 0;
          maxDelta += Math.abs(s.ox) + Math.abs(s.oy);
        });
        if (maxDelta < 0.8) {
          panX = 0;
          panY = 0;
          stars.forEach(function (s) { s.ox = 0; s.oy = 0; });
          resetting = false;
          if (resetBtn) resetBtn.hidden = true;
        }
        return;
      }

      if (!dragState || dragState.mode !== 'sky') {
        panX = clamp(panX + panVX, -200, 200);
        panY = clamp(panY + panVY, -95, 95);
        panVX *= 0.88;
        panVY *= 0.88;
      }

      stars.forEach(function (s) {
        if (dragState && dragState.star === s) return;
        s.ox = clamp(s.ox + s.vx, -width * 0.45, width * 0.45);
        s.oy = clamp(s.oy + s.vy, -height * 0.45, height * 0.45);
        s.vx *= 0.88;
        s.vy *= 0.88;
      });

      /* Shooting star scheduler */
      if (!reducedMotion) {
        if (!comet.active && t > comet.nextAt) {
          comet.active = true;
          comet.life = 0;
          comet.maxLife = 1.0 + rand() * 0.45;
          comet.x = width * (0.15 + rand() * 0.55);
          comet.y = height * (0.06 + rand() * 0.24);
          comet.vx = 180 + rand() * 90;
          comet.vy = 42 + rand() * 28;
        } else if (comet.active) {
          comet.life += 0.016;
          comet.x += comet.vx * 0.016;
          comet.y += comet.vy * 0.016;
          if (comet.life >= comet.maxLife) {
            comet.active = false;
            comet.nextAt = t + 5.2 + rand() * 4.5;
          }
        }
      }
    }

    function renderFrame(ts) {
      if (!width || !height) return;
      var t = ts * 0.001;
      stepPhysics(t);

      pointerU += (targetU - pointerU) * 0.07;
      pointerV += (targetV - pointerV) * 0.07;
      var parX = (pointerU - 0.5) * 14;
      var parY = (pointerV - 0.5) * 9;

      ctx.clearRect(0, 0, width, height);

      /* 1. Subtle diagonal Milky Way stardust band */
      ctx.save();
      ctx.translate(width * 0.5 + panX * 0.32, height * 0.5 + panY * 0.32);
      ctx.rotate(-0.31);
      var mw = ctx.createLinearGradient(0, -height * 0.42, 0, height * 0.42);
      mw.addColorStop(0, 'rgba(70, 125, 155, 0)');
      mw.addColorStop(0.5, 'rgba(92, 152, 180, 0.065)');
      mw.addColorStop(1, 'rgba(70, 125, 155, 0)');
      ctx.fillStyle = mw;
      ctx.fillRect(-width * 0.85, -height * 0.42, width * 1.7, height * 0.84);
      ctx.restore();

      /* 2. Celestial Astrolabe Rings & Compass Ticks (Static Depth) */
      ctx.save();
      var astroX = width * 0.5 + panX * 0.55 - parX * 0.25;
      var astroY = height * 1.24 + panY * 0.55 - parY * 0.25;
      [0.34, 0.56, 0.78, 0.98].forEach(function (rx, idx) {
        ctx.strokeStyle = idx % 2 === 0 ? 'rgba(182, 218, 230, 0.055)' : 'rgba(182, 218, 230, 0.032)';
        ctx.lineWidth = 1;
        if (idx === 1) ctx.setLineDash([3, 6]); else ctx.setLineDash([]);
        ctx.beginPath();
        ctx.ellipse(astroX, astroY, width * rx, height * (0.68 + idx * 0.16), 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      /* Subtle top horizon degree ticks */
      ctx.strokeStyle = 'rgba(182, 218, 230, 0.08)';
      for (var tk = 40; tk < width - 40; tk += 48) {
        var major = tk % 144 === 40;
        ctx.beginPath();
        ctx.moveTo(tk, 0);
        ctx.lineTo(tk, major ? 7 : 4);
        ctx.stroke();
      }
      ctx.restore();

      /* 3. Deep-sky field stars & Milky Way dust */
      bgStars.forEach(function (bs) {
        var bx = (bs.u * width + panX * bs.depth + parX * bs.depth + width * 2) % width;
        var by = (bs.v * height + panY * bs.depth + parY * bs.depth + height * 2) % height;
        var tw = reducedMotion ? 1 : (0.64 + 0.36 * Math.sin(t * bs.speed + bs.phase));
        ctx.fillStyle = 'rgba(' + bs.tint + ', ' + (bs.alpha * tw).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(bx, by, bs.r, 0, Math.PI * 2);
        ctx.fill();
      });

      dustStars.forEach(function (ds) {
        if (ds.v < 0 || ds.v > 1) return;
        var dx = (ds.u * width + panX * 0.35 + width * 2) % width;
        var dy = (ds.v * height + panY * 0.35 + height * 2) % height;
        ctx.fillStyle = 'rgba(210, 235, 245, ' + ds.alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(dx, dy, ds.r, 0, Math.PI * 2);
        ctx.fill();
      });

      /* 4. Shooting star (if active) */
      if (comet.active) {
        var p = comet.life / comet.maxLife;
        var cAlpha = Math.sin(p * Math.PI) * 0.68;
        var tailX = comet.x - comet.vx * 0.22;
        var tailY = comet.y - comet.vy * 0.22;
        var cg = ctx.createLinearGradient(tailX, tailY, comet.x, comet.y);
        cg.addColorStop(0, 'rgba(255,255,255,0)');
        cg.addColorStop(1, 'rgba(235,248,255,' + cAlpha.toFixed(3) + ')');
        ctx.strokeStyle = cg;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(comet.x, comet.y);
        ctx.stroke();
      }

      var focusCluster = hoveredStar ? hoveredStar.clusterId : activeCluster;

      /* 5. Compute responsive star positions (+ zero-gravity micro-float + drag offset + sky pan) */
      var padX = width < 560 ? 30 : 62;
      var padTop = 44;
      var padBottom = 34;
      stars.forEach(function (s) {
        var floatX = reducedMotion || (dragState && dragState.star === s) ? 0 : Math.sin(t * 0.75 + s.phase) * 2.1;
        var floatY = reducedMotion || (dragState && dragState.star === s) ? 0 : Math.cos(t * 0.62 + s.phase * 1.3) * 1.8;
        s.x = padX + s.gx * (width - padX * 2) + s.ox + panX - parX * 0.35 + floatX;
        s.y = padTop + s.gy * (height - padTop - padBottom) + s.oy + panY - parY * 0.35 + floatY;
      });

      /* 6. Draw Organic Dual-Core Nebulae (tracking live star centroids!) */
      data.threads.forEach(function (th) {
        var cl = clusterMap[th.id];
        if (!cl.stars.length) return;
        var dimmed = focusCluster !== 'all' && focusCluster !== cl.id;
        var boost = focusCluster === cl.id ? 1.4 : 1.0;

        var sumX = 0;
        var sumY = 0;
        var minY = Infinity;
        cl.stars.forEach(function (st) {
          sumX += st.x;
          sumY += st.y;
          if (st.y < minY) minY = st.y;
        });
        var nx = sumX / cl.stars.length;
        var ny = sumY / cl.stars.length;
        var baseR = Math.min(width, height) * (width < 560 ? 0.33 : 0.40);
        var baseA = (dimmed ? 0.055 : 0.165) * boost;

        /* Elliptical volumetric cloud */
        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(cl.tilt);
        ctx.scale(1.32, 0.82);
        var grad = ctx.createRadialGradient(0, 0, 4, 0, 0, baseR);
        grad.addColorStop(0, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + baseA.toFixed(3) + ')');
        grad.addColorStop(0.5, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (baseA * 0.42).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, baseR, 0, Math.PI * 2);
        ctx.fill();

        /* Delicate dotted cluster boundary ellipse */
        ctx.strokeStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (dimmed ? '0.04' : '0.13') + ')';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 0.66, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        /* Cluster Title Crown */
        if (width >= 600) {
          var labelText = th.roman + ' · ' + th.short_title.toUpperCase();
          ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          var tw = ctx.measureText(labelText).width;
          var ly = Math.max(20, minY - 30);
          ctx.save();
          ctx.fillStyle = 'rgba(7, 15, 20, ' + (dimmed ? '0.35' : '0.62') + ')';
          roundRectPath(ctx, nx - tw * 0.5 - 8, ly - 10, tw + 16, 16, 8);
          ctx.fill();
          ctx.fillStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (dimmed ? '0.32' : '0.86') + ')';
          ctx.textAlign = 'center';
          ctx.fillText(labelText, nx, ly + 1.5);
          ctx.restore();
        }
      });

      /* 7. Draw Luminous Constellation Filaments & Comet-Tail Photons */
      Object.keys(clusterMap).forEach(function (cid) {
        var cl = clusterMap[cid];
        if (cl.stars.length < 2) return;
        var dimmed = focusCluster !== 'all' && focusCluster !== cid;
        var isOuter = cid === 'outer-belt';

        for (var i = 0; i < cl.stars.length - 1; i++) {
          var a = cl.stars[i];
          var b = cl.stars[i + 1];
          var midX = (a.x + b.x) * 0.5;
          var midY = (a.y + b.y) * 0.5 - (isOuter ? -8 : 16);

          /* Soft wide filament bloom */
          if (!isOuter && !dimmed) {
            ctx.save();
            ctx.strokeStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ', 0.11)';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.quadraticCurveTo(midX, midY, b.x, b.y);
            ctx.stroke();
            ctx.restore();
          }

          /* Crisp inner trajectory curve */
          ctx.save();
          if (isOuter) ctx.setLineDash([3, 5]);
          var lineAlpha = isOuter ? (dimmed ? 0.06 : 0.18) : (dimmed ? 0.12 : (focusCluster === cid ? 0.65 : 0.38));
          ctx.strokeStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + lineAlpha + ')';
          ctx.lineWidth = focusCluster === cid && !isOuter ? 1.65 : 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(midX, midY, b.x, b.y);
          ctx.stroke();
          ctx.restore();

          /* Traveling comet-tail photon */
          if (!reducedMotion && !isOuter && !dimmed) {
            var prog = ((t * 0.26) + i * 0.39) % 1;
            for (var k = 0; k < 4; k++) {
              var tp = prog - k * 0.022;
              if (tp < 0) continue;
              var pt = quadPt(a.x, a.y, midX, midY, b.x, b.y, tp);
              ctx.fillStyle = k === 0
                ? 'rgba(255, 255, 255, 0.92)'
                : 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (0.48 - k * 0.11).toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, k === 0 ? 2.0 : 1.4 - k * 0.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      });

      /* 8. Draw Paper Stars (5 Representative = Jewel-Grade 1st Magnitude) */
      stars.forEach(function (s) {
        var cl = clusterMap[s.clusterId];
        var dimmed = focusCluster !== 'all' && focusCluster !== s.clusterId;
        var isHovered = hoveredStar === s;
        var isSelected = selectedStar === s;
        var isOuter = s.clusterId === 'outer-belt';
        var pulse = reducedMotion ? 1 : (0.93 + 0.07 * Math.sin(t * 2.3 + s.phase));
        var alphaMul = dimmed ? 0.28 : 1;

        if (s.representative) {
          /* Multi-layer chromatic corona */
          var glowR = (isHovered ? 38 : 29) * pulse;
          var g = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, glowR);
          g.addColorStop(0, 'rgba(255, 255, 255, ' + (0.98 * alphaMul) + ')');
          g.addColorStop(0.22, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (0.68 * alphaMul) + ')');
          g.addColorStop(0.55, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (0.18 * alphaMul) + ')');
          g.addColorStop(1, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ', 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, glowR, 0, Math.PI * 2);
          ctx.fill();

          /* Subtle orbital ring */
          ctx.strokeStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + ((isHovered ? 0.72 : 0.34) * alphaMul) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(s.x, s.y, isHovered ? 13 : 10, 0, Math.PI * 2);
          ctx.stroke();

          /* Tapered Hubble/JWST diamond starlight needles */
          var mainLen = (isHovered ? 25 : 19) * pulse;
          var diagLen = (isHovered ? 11 : 8) * pulse;
          drawStarNeedle(ctx, s.x, s.y, mainLen, 1.55, 0, 0.88 * alphaMul);
          drawStarNeedle(ctx, s.x, s.y, mainLen, 1.55, Math.PI * 0.5, 0.88 * alphaMul);
          drawStarNeedle(ctx, s.x, s.y, diagLen, 0.95, Math.PI * 0.25, 0.52 * alphaMul);
          drawStarNeedle(ctx, s.x, s.y, diagLen, 0.95, -Math.PI * 0.25, 0.52 * alphaMul);

          /* Incandescent white-hot core */
          ctx.fillStyle = 'rgba(255, 255, 255, ' + alphaMul + ')';
          ctx.beginPath();
          ctx.arc(s.x, s.y, isHovered ? 5.2 : 4.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          /* Companion or Outer Belt star */
          var minorGlow = isOuter ? (isHovered ? 15 : 9) : (isHovered ? 20 : 14);
          var mg = ctx.createRadialGradient(s.x, s.y, 0.5, s.x, s.y, minorGlow);
          mg.addColorStop(0, 'rgba(246, 251, 253, ' + ((isOuter ? 0.76 : 0.92) * alphaMul) + ')');
          mg.addColorStop(0.4, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + ((isOuter ? 0.28 : 0.45) * alphaMul) + ')');
          mg.addColorStop(1, 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ', 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(s.x, s.y, minorGlow, 0, Math.PI * 2);
          ctx.fill();

          if (isHovered) {
            drawStarNeedle(ctx, s.x, s.y, 12, 1.0, 0, 0.65);
            drawStarNeedle(ctx, s.x, s.y, 12, 1.0, Math.PI * 0.5, 0.65);
          }

          ctx.fillStyle = 'rgba(240, 248, 250, ' + ((isOuter ? 0.78 : 0.94) * alphaMul) + ')';
          ctx.beginPath();
          ctx.arc(s.x, s.y, isOuter ? (isHovered ? 3.5 : 2.5) : (isHovered ? 4.0 : 3.2), 0, Math.PI * 2);
          ctx.fill();
        }

        /* Rotating astrolabe reticle on hovered or selected star */
        if (isHovered || (isSelected && !hoveredStar)) {
          ctx.save();
          ctx.strokeStyle = isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.42)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.representative ? 16.5 : 11.5, t * 0.65, t * 0.65 + Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        /* Frosted Typography Pill Callouts */
        var showLabel = !isOuter || isHovered || (width >= 760 && focusCluster === 'outer-belt');
        if (showLabel) {
          var alignRight = s.x > width * 0.82;
          ctx.font = (s.representative ? '600 12.5px ' : '500 11.5px ') + '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          var nameW = ctx.measureText(s.short).width;
          var subText = s.representative && width >= 620 ? s.venue : '';
          var subW = 0;
          if (subText) {
            ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            subW = ctx.measureText(subText).width;
          }
          var boxW = Math.max(nameW, subW) + 12;
          var boxH = subText ? 30 : 19;
          var gap = s.representative ? 14 : 10;
          var bx = alignRight ? (s.x - gap - boxW) : (s.x + gap);
          var by = s.y - boxH * 0.5;

          ctx.save();
          ctx.fillStyle = 'rgba(8, 15, 20, ' + ((s.representative ? 0.74 : 0.56) * alphaMul).toFixed(2) + ')';
          ctx.strokeStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + ((s.representative ? 0.28 : 0.14) * alphaMul).toFixed(2) + ')';
          ctx.lineWidth = 1;
          roundRectPath(ctx, bx, by, boxW, boxH, 6);
          ctx.fill();
          if (s.representative || isHovered) ctx.stroke();

          ctx.textAlign = 'left';
          ctx.font = (s.representative ? '600 12.5px ' : '500 11.5px ') + '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          ctx.fillStyle = s.representative
            ? 'rgba(255, 255, 255, ' + (0.98 * alphaMul) + ')'
            : 'rgba(220, 235, 240, ' + (0.86 * alphaMul) + ')';
          ctx.fillText(s.short, bx + 6, by + 13.5);

          if (subText) {
            ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.fillStyle = 'rgba(' + cl.rgb.r + ',' + cl.rgb.g + ',' + cl.rgb.b + ',' + (0.9 * alphaMul) + ')';
            ctx.fillText(subText, bx + 6, by + 25);
          }
          ctx.restore();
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
