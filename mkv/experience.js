/* MKVine — scroll-driven experience. GSAP + ScrollTrigger, runs after React hydration. */
(function () {
  'use strict';
  var d = document, root = d.documentElement, W = window;
  var reduce = W.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isHydrated() {
    var els = [d.getElementById('main'), d.body];
    for (var i = 0; i < els.length; i++) {
      if (!els[i]) continue;
      var ks = Object.keys(els[i]);
      for (var k = 0; k < ks.length; k++) if (ks[k].indexOf('__react') === 0) return true;
    }
    return false;
  }
  function whenReady(cb) {
    var t0 = performance.now();
    (function poll() {
      if (W.gsap && W.ScrollTrigger && (isHydrated() || performance.now() - t0 > 5000)) cb();
      else setTimeout(poll, 40);
    })();
  }

  whenReady(function () {
    var gsap = W.gsap, ST = W.ScrollTrigger;
    gsap.registerPlugin(ST);
    root.classList.add('mkx-on');
    progressBar(gsap, ST);
    headerState(ST);
    if (reduce) return;
    kineticHeadings(gsap, ST);
    var stage = d.querySelector('.mkx-stage');
    if (stage) showreel(stage, gsap, ST);
    var show = d.querySelector('.mkx-showcase');
    if (show) showcase(show, gsap, ST);
    W.addEventListener('load', function () { ST.refresh(); });
  });

  /* ------------------------------------------------ chrome */
  function progressBar(gsap, ST) {
    var bar = d.createElement('div');
    bar.className = 'mkx-progress';
    bar.setAttribute('aria-hidden', 'true');
    d.body.appendChild(bar);
    var set = gsap.quickSetter(bar, 'scaleX');
    ST.create({ start: 0, end: 'max', onUpdate: function (s) { set(s.progress); } });
  }
  function headerState(ST) {
    var h = d.querySelector('.site-header');
    if (!h) return;
    ST.create({ start: 24, end: 'max', onToggle: function (s) { h.classList.toggle('mkx-scrolled', s.isActive); } });
  }

  /* ------------------------------------------------ kinetic headings: word masks + scroll prominence */
  function splitWords(el) {
    if (el.dataset.mkxSplit || el.children.length) return false;
    var words = (el.textContent || '').trim().split(/\s+/);
    if (!words[0]) return false;
    el.dataset.mkxSplit = '1';
    el.setAttribute('aria-label', el.textContent.trim());
    el.textContent = '';
    words.forEach(function (w, i) {
      var o = d.createElement('span'), n = d.createElement('span');
      o.className = 'mkx-w'; o.setAttribute('aria-hidden', 'true');
      n.className = 'mkx-wi'; n.style.setProperty('--i', i); n.textContent = w;
      o.appendChild(n); el.appendChild(o);
      if (i < words.length - 1) el.appendChild(d.createTextNode(' '));
    });
    return true;
  }
  function kineticHeadings(gsap, ST) {
    var hs = d.querySelectorAll('main h1, main h2, main .mkx-sc-name');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('mkx-in'); io.unobserve(e.target); } });
    }, { threshold: 0.25, rootMargin: '0px 0px -6% 0px' });
    hs.forEach(function (h) {
      if (h.classList.contains('sr-only') || h.closest('.mkx-stage')) return;
      if (!splitWords(h)) return;
      io.observe(h);
      if (h.tagName === 'H2') {
        gsap.fromTo(h, { opacity: 0.45, scale: 0.965 }, {
          opacity: 1, scale: 1, transformOrigin: '0% 50%', ease: 'none',
          scrollTrigger: { trigger: h, start: 'top 98%', end: 'top 58%', scrub: true }
        });
      }
    });
  }

  /* ------------------------------------------------ showreel */
  function showreel(stage, gsap, ST) {
    var rig = stage.querySelector('.mkx-rig'), lid = stage.querySelector('.mkx-lid');
    var off = stage.querySelector('.mkx-off'), glow = stage.querySelector('.mkx-bg-glow'), tint = stage.querySelector('.mkx-bg-tint');
    var floatsBox = stage.querySelector('.mkx-floats');
    var screens = [].slice.call(stage.querySelectorAll('.mkx-scr'));
    var caps = [].slice.call(stage.querySelectorAll('.mkx-cap'));
    var dots = [].slice.call(stage.querySelectorAll('.mkx-dots span'));
    var projectCaps = caps.filter(function (c) { return c.dataset.c !== 'intro' && c.dataset.c !== 'outro'; });
    var outro = caps[caps.length - 1], intro = caps[0];

    caps.forEach(function (c) {
      c.querySelectorAll('.mkx-title .mkx-word').forEach(function (w) {
        var s = d.createElement('span'); s.textContent = w.textContent; w.textContent = ''; w.appendChild(s);
      });
    });
    function words(c) { return c.querySelectorAll('.mkx-title .mkx-word > span'); }
    function extras(c) { return c.querySelectorAll('.mkx-eyebrow, .mkx-line, .mkx-outro-btn'); }

    var mm = gsap.matchMedia();
    mm.add({ desk: '(min-width: 1024px)', mob: '(max-width: 1023px)' }, function (ctx) {
      var desk = ctx.conditions.desk;
      var vw = function () { return W.innerWidth; }, vh = function () { return W.innerHeight; };
      var fit = function () {
        return desk ? Math.min(vw() * 0.47 / 900, vh() * 0.47 / 570) : Math.min(vw() * 0.88 / 900, vh() * 0.3 / 570);
      };
      var shiftX = function () { return desk ? vw() * 0.15 : 0; };

      /* initial states */
      gsap.set(rig, { x: shiftX, y: function () { return desk ? -vh() * 0.44 : vh() * 0.04; }, rotationX: 58, rotationY: desk ? -26 : -14, scale: function () { return fit() * 0.86; }, transformOrigin: '50% 0%' });
      gsap.set(lid, { rotationX: -90 });
      gsap.set(off, { opacity: 1 });
      gsap.set(screens.slice(1), { autoAlpha: 0 });
      gsap.set(floatsBox, { x: shiftX });
      projectCaps.concat([outro]).forEach(function (c) {
        gsap.set(c, { autoAlpha: 1 });
        gsap.set(words(c), { yPercent: 115 });
        gsap.set(extras(c), { autoAlpha: 0, y: 14 });
      });
      var floats = [].slice.call(stage.querySelectorAll('.mkx-float'));
      gsap.set(floats, { autoAlpha: 0, x: 0, y: 0, z: -320, scale: 0.35, rotation: 0 });

      /* load entrance on its own layer, independent of the scroll timeline */
      var scene = stage.querySelector('.mkx-scene');
      gsap.fromTo(scene, { autoAlpha: 0, y: 90 }, { autoAlpha: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.15, clearProps: 'transform' });
      gsap.fromTo(words(intro), { yPercent: 115 }, { yPercent: 0, stagger: 0.08, duration: 1.1, ease: 'power3.out', delay: 0.5 });

      var tl = gsap.timeline({ defaults: { ease: 'none' } });

      /* A — the laptop opens and the screen wakes */
      tl.to(rig, { y: 0, rotationX: 10, rotationY: desk ? -6 : 0, scale: fit, ease: 'power2.inOut', duration: 14 }, 0)
        .to(lid, { rotationX: 12, ease: 'power1.inOut', duration: 12 }, 2)
        .to(off, { opacity: 0, duration: 5 }, 10)
        .to(glow, { opacity: 1, duration: 14 }, 0);

      /* B — move in closer */
      tl.to(rig, { scale: function () { return fit() * 1.1; }, y: function () { return -vh() * 0.02; }, rotationX: 8, duration: 8, ease: 'power1.inOut' }, 14)
        .to(words(intro), { yPercent: -115, stagger: 0.25, duration: 2 }, 17)
        .to(extras(intro), { autoAlpha: 0, y: -12, duration: 1.5 }, 17);

      /* C — the projects, each with its own screen transition and emerging assets */
      var S0 = 22, L = 11;
      projectCaps.forEach(function (cap, i) {
        var S = S0 + i * L, scr = screens[i + 1], fx = scr.dataset.fx;
        var prev = i === 0 ? null : projectCaps[i - 1];
        tl.set(scr, { autoAlpha: 1 }, S);
        if (fx === 'fade') tl.fromTo(scr, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 2.4 }, S);
        else if (fx === 'wipe-left') tl.fromTo(scr, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2.4, ease: 'power2.inOut' }, S);
        else if (fx === 'slide-up') tl.fromTo(scr, { yPercent: 100 }, { yPercent: 0, duration: 2.4, ease: 'power2.inOut' }, S);
        else if (fx === 'iris') tl.fromTo(scr, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 2.6, ease: 'power2.in' }, S);
        else if (fx === 'wipe-up') tl.fromTo(scr, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2.4, ease: 'power2.inOut' }, S);
        else tl.fromTo(scr, { xPercent: -100 }, { xPercent: 0, duration: 2.4, ease: 'power2.inOut' }, S);

        if (prev) {
          tl.to(words(prev), { yPercent: -115, stagger: 0.2, duration: 1.6 }, S)
            .to(extras(prev), { autoAlpha: 0, y: -12, duration: 1.2 }, S);
        }
        tl.to(words(cap), { yPercent: 0, stagger: 0.3, duration: 2, ease: 'power2.out' }, S + 0.9)
          .to(extras(cap), { autoAlpha: 1, y: 0, stagger: 0.3, duration: 1.6 }, S + 1.4);

        tl.to(tint, { opacity: 0.32, '--tint': cap.dataset.tint, duration: 2.4 }, S);
        tl.to(rig, { rotationY: desk ? (i % 2 ? -10 : -4) : (i % 2 ? -5 : 5), rotationX: i % 2 ? 7 : 10, duration: L, ease: 'sine.inOut' }, S);

        var mine = floats.filter(function (f) { return f.dataset.p === cap.dataset.c; });
        mine.forEach(function (f, k) {
          var s = function () { return fit() * (desk ? 0.92 : 0.9); };
          var fx_ = function () { return +f.dataset.x * s(); }, fy = function () { return +f.dataset.y * s() + (desk ? 0 : -vh() * 0.05); };
          var a = S + 2.6 + k * 0.7;
          tl.to(f, { autoAlpha: 1, x: fx_, y: fy, z: 80, scale: 1, rotation: +f.dataset.r, duration: 3, ease: 'power3.out' }, a)
            .to(f, { y: function () { return fy() - 26; }, rotation: +f.dataset.r * 0.6, duration: L - 6.2 }, a + 3)
            .to(f, { autoAlpha: 0, z: k ? 360 : -380, x: function () { return fx_() * (k ? 1.35 : 0.4); }, scale: k ? 1.15 : 0.5, duration: 1.8, ease: 'power2.in' }, S + L - 1.8);
        });
      });

      /* D — outro */
      var E = S0 + projectCaps.length * L, last = projectCaps[projectCaps.length - 1];
      tl.to(words(last), { yPercent: -115, stagger: 0.2, duration: 1.6 }, E)
        .to(extras(last), { autoAlpha: 0, duration: 1.2 }, E)
        .to(words(outro), { yPercent: 0, stagger: 0.25, duration: 2.6, ease: 'power2.out' }, E + 1)
        .to(extras(outro), { autoAlpha: 1, y: 0, stagger: 0.3, duration: 1.6 }, E + 2)
        .to(rig, { scale: function () { return fit() * 0.82; }, rotationX: 18, rotationY: desk ? -16 : 0, y: function () { return vh() * (desk ? 0.02 : 0.04); }, duration: 10, ease: 'power1.inOut' }, E)
        .to(lid, { rotationX: 2, duration: 6, ease: 'power1.inOut' }, E + 4)
        .to(tint, { opacity: 0, duration: 4 }, E + 2)
        .to(glow, { opacity: 0.45, duration: 6 }, E + 4)
        .to({}, { duration: 0.001 }, 99.999);

      var total = tl.duration();
      ST.create({
        trigger: stage, start: 0, end: 'bottom bottom', scrub: 0.7, animation: tl, invalidateOnRefresh: true,
        onUpdate: function () {
          var t = tl.time(), idx = Math.floor((t - S0) / L);
          dots.forEach(function (dt, i) { dt.classList.toggle('on', i === idx && t < E); });
        }
      });
      stage.dataset.mkxTotal = total;
      return function () { dots.forEach(function (dt) { dt.classList.remove('on'); }); };
    });
  }

  /* ------------------------------------------------ art-directed showcase */
  function showcase(box, gsap, ST) {
    var rows = [].slice.call(box.querySelectorAll('.mkx-sc-row'));
    var mm = gsap.matchMedia();
    mm.add('(min-width: 0px)', function () {
      rows.forEach(function (row, i) {
        var mask = row.querySelector('.mkx-sc-mask'), img = row.querySelector('.mkx-sc-img');
        var flt = row.querySelector('.mkx-sc-float'), body = row.querySelector('.mkx-sc-body');
        var media = row.querySelector('.mkx-sc-media');
        var st = { trigger: row, start: 'top 88%', end: 'top 30%', scrub: 0.6 };
        var fx = row.dataset.fx;
        var t = gsap.timeline({ scrollTrigger: st, defaults: { ease: 'none' } });
        if (fx === 'clip-left') t.fromTo(mask, { clipPath: 'inset(0% 100% 0% 0% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'power2.out' }, 0)
          .fromTo(img, { scale: 1.25 }, { scale: 1 }, 0);
        else if (fx === 'zoom') t.fromTo(mask, { clipPath: 'inset(14% 14% 14% 14% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'power2.out' }, 0)
          .fromTo(img, { scale: 1.4 }, { scale: 1 }, 0);
        else if (fx === 'tilt') t.fromTo(media, { rotationX: 22, y: 90, opacity: 0, transformPerspective: 1300, transformOrigin: '50% 100%' }, { rotationX: 0, y: 0, opacity: 1, ease: 'power2.out' }, 0);
        else t.fromTo(mask, { clipPath: 'inset(100% 0% 0% 0% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'power2.out' }, 0)
          .fromTo(img, { yPercent: 12, scale: 1.15 }, { yPercent: 0, scale: 1 }, 0);
        if (flt) {
          var dir = i % 2 ? -1 : 1;
          gsap.fromTo(flt, { yPercent: 60, rotation: 8 * dir, opacity: 0 }, {
            yPercent: -25, rotation: -3 * dir, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 80%', end: 'bottom 20%', scrub: 0.8 }
          });
        }
        var fromX = row.classList.contains('mkx-sc-right') ? -40 : 40;
        gsap.fromTo(body.children, { autoAlpha: 0, x: row.classList.contains('mkx-sc-full') ? 0 : fromX, y: row.classList.contains('mkx-sc-full') ? 30 : 0 }, {
          autoAlpha: 1, x: 0, y: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 70%', toggleActions: 'play none none reverse' }
        });
      });
    });
  }
})();
