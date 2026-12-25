/* ==========================================================================
   LITIAS — Living 3D figures, light and dark themes.
   Markup:
     <div class="stage" data-scene="helix" data-hero-scene>   full-bleed hero
     <div class="figure__frame figure__frame--3d" data-scene="helix|molecule|network">
   Optional labels: <div class="fig-labels"><span class="fig-label" data-anchor="backbone|pair|axis">…</span></div>

   Motion: draw-in on first view, gentle auto-rotation, mouse parallax,
   scroll speeds the rotation up (and lifts the hero), signals travel
   along strands / bonds / connections. One green accent.
   Colours follow html[data-theme] and switch live on the 'theme:change' event.
   ========================================================================== */
(function () {
  'use strict';
  if (typeof THREE === 'undefined') return;

  // One shared Color per role: materials point at these objects, so a theme
  // switch only has to .set() them (vertex colours are rewritten separately).
  var THEMES = {
    light: { outline: '#16202c', fg: '#16202c', atom: '#ffffff', accent: '#5e9a32', teal: '#2a86a3', slate: '#c9d0d8', steel: '#8a95a3', bond: '#8a95a3' },
    dark:  { outline: '#0a0d12', fg: '#e3e9f0', atom: '#e3e9f0', accent: '#9fd16f', teal: '#6cc0d6', slate: '#4b5564', steel: '#8994a3', bond: '#4b5564' }
  };
  var DARK = new THREE.Color(), FG = new THREE.Color(), ATOM = new THREE.Color(), GREEN = new THREE.Color(),
      TEAL = new THREE.Color(), SLATE = new THREE.Color(), STEEL = new THREE.Color(), BOND = new THREE.Color();
  var SIGNALS = [GREEN, FG, GREEN, TEAL];
  function themeName() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setPalette(name) {
    var t = THEMES[name];
    DARK.set(t.outline); FG.set(t.fg); ATOM.set(t.atom); GREEN.set(t.accent);
    TEAL.set(t.teal); SLATE.set(t.slate); STEEL.set(t.steel); BOND.set(t.bond);
  }
  setPalette(themeName());
  var THEME = themeName();
  // per-figure callbacks run after a theme switch (vertex colours, blending, opacity)
  var REG = [];
  function onTheme(fn) { REG.push(fn); fn(THEME); }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.matchMedia('(max-width: 720px)').matches;
  var UP = new THREE.Vector3(0, 1, 0);

  // shared pointer (normalised -1..1)
  // On touch screens a finger is not a cursor: the figures sway on their own instead.
  var pointer = { x: 0, y: 0 };
  var coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  // ---------- helpers ----------
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  function flat(color) { var m = new THREE.MeshBasicMaterial(); m.color = color; return m; }

  function rod(a, b, radius, material) {
    var len = a.distanceTo(b);
    var m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8, 1), material);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
    return m;
  }

  // sphere with an ink outline (inverted hull)
  function inkBall(radius, fill) {
    var g = new THREE.Group();
    var geo = new THREE.SphereGeometry(radius, 24, 18);
    g.add(new THREE.Mesh(geo, flat(fill)));
    var hullMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide });
    hullMat.color = DARK;
    var hull = new THREE.Mesh(geo, hullMat);
    hull.scale.setScalar(1.14);
    g.add(hull);
    return g;
  }

  function dotTexture(soft) {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    if (soft) {
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
    } else {
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.72, 'rgba(255,255,255,1)');
      grd.addColorStop(0.86, 'rgba(255,255,255,0)');
    }
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  var DOT = dotTexture(false), SOFT = dotTexture(true);

  function pointsMat(size, opacity, soft) {
    return new THREE.PointsMaterial({ size: size, map: soft ? SOFT : DOT, vertexColors: true, transparent: true, opacity: opacity, depthWrite: false, sizeAttenuation: true });
  }

  function pointCloud(list, colors, material) {
    var geo = new THREE.BufferGeometry();
    var pos = new Float32Array(list.length * 3), col = new Float32Array(list.length * 3);
    list.forEach(function (p, i) { pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z; });
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    var pts = new THREE.Points(geo, material);
    // colours: array of Colors, or a function(i) -> Color, re-read on theme switch
    onTheme(function () {
      for (var i = 0; i < list.length; i++) {
        var c = typeof colors === 'function' ? colors(i) : colors[i];
        col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      }
      geo.attributes.color.needsUpdate = true;
    });
    return pts;
  }

  // soft halo: additive glow on dark, plain translucent dot on light
  function haloStyle(mat, darkOp, lightOp) {
    onTheme(function (name) {
      mat.blending = name === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending;
      mat.opacity = name === 'dark' ? darkOp : lightOp;
      mat.needsUpdate = true;
    });
  }

  // Signals: coloured dots that travel along polylines (strands, bonds, layers)
  function buildSignals(parent, paths, count, rand, o) {
    o = o || {};
    var pick = function () {
      if (o.bias && rand() < o.bias) return paths[Math.floor(rand() * o.biasCount)];
      return paths[Math.floor(rand() * paths.length)];
    };
    var st = [], list = [], cols = [];
    for (var i = 0; i < count; i++) {
      var p = pick();
      st.push({ p: p, u: rand() * (p.length - 1), s: (o.speed || 3) * (0.6 + rand() * 0.8) });
      list.push(new THREE.Vector3());
      cols.push(SIGNALS[i % SIGNALS.length]);
    }
    var core = pointCloud(list, cols, pointsMat(o.core || 0.2, 1, false));
    var haloMat = pointsMat(o.halo || 0.7, 0.4, true);
    haloStyle(haloMat, 0.4, 0.22);
    var halo = new THREE.Points(core.geometry, haloMat);
    halo.renderOrder = 2; core.renderOrder = 3;
    parent.add(halo); parent.add(core);
    var pos = core.geometry.attributes.position;
    return {
      setVisible: function (v) { core.visible = halo.visible = v; },
      update: function (dt) {
        for (var i = 0; i < count; i++) {
          var s = st[i];
          s.u += dt * s.s;
          if (s.u >= s.p.length - 1) { s.p = pick(); s.u = 0; }
          var k = Math.floor(s.u), f = s.u - k, a = s.p[k], b = s.p[k + 1];
          pos.array[i * 3] = a.x + (b.x - a.x) * f;
          pos.array[i * 3 + 1] = a.y + (b.y - a.y) * f;
          pos.array[i * 3 + 2] = a.z + (b.z - a.z) * f;
        }
        pos.needsUpdate = true;
      }
    };
  }

  // Drifting network of nodes, with hairlines between close neighbours
  function buildPlexus(parent, rand, n, rx, ry, rz, maxD, bg) {
    var nodes = [], vel = [];
    for (var i = 0; i < n; i++) {
      var v;
      do { v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1); } while (v.lengthSq() > 1);
      nodes.push(new THREE.Vector3(v.x * rx, v.y * ry, v.z * rz));
      vel.push(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.35));
    }
    var dots = pointCloud(nodes, function () { return STEEL; }, pointsMat(0.12, 0.7, false));
    parent.add(dots);
    var maxSeg = n * 6, lpos = new Float32Array(maxSeg * 6), lcol = new Float32Array(maxSeg * 6);
    var lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(lpos, 3).setUsage(THREE.DynamicDrawUsage));
    lg.setAttribute('color', new THREE.BufferAttribute(lcol, 3).setUsage(THREE.DynamicDrawUsage));
    parent.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ vertexColors: true })));
    var dp = dots.geometry.attributes.position, c = new THREE.Color(), maxD2 = maxD * maxD;
    return function (dt) {
      for (var i = 0; i < n; i++) {
        var p = nodes[i], q = vel[i];
        p.addScaledVector(q, dt);
        if (Math.abs(p.x) > rx) q.x *= -1;
        if (Math.abs(p.y) > ry) q.y *= -1;
        if (Math.abs(p.z) > rz) q.z *= -1;
        dp.array[i * 3] = p.x; dp.array[i * 3 + 1] = p.y; dp.array[i * 3 + 2] = p.z;
      }
      dp.needsUpdate = true;
      var s = 0;
      for (var a = 0; a < n && s < maxSeg; a++) {
        for (var b = a + 1; b < n && s < maxSeg; b++) {
          var d2 = nodes[a].distanceToSquared(nodes[b]);
          if (d2 < maxD2) {
            var k = 1 - Math.sqrt(d2) / maxD, o = s * 6;
            c.copy(bg).lerp(STEEL, k * 0.55);
            lpos[o] = nodes[a].x; lpos[o + 1] = nodes[a].y; lpos[o + 2] = nodes[a].z;
            lpos[o + 3] = nodes[b].x; lpos[o + 4] = nodes[b].y; lpos[o + 5] = nodes[b].z;
            lcol[o] = lcol[o + 3] = c.r; lcol[o + 1] = lcol[o + 4] = c.g; lcol[o + 2] = lcol[o + 5] = c.b;
            s++;
          }
        }
      }
      lg.setDrawRange(0, s * 2);
      lg.attributes.position.needsUpdate = true;
      lg.attributes.color.needsUpdate = true;
    };
  }

  function buildDust(parent, rand, n, bg) {
    var list = [], mix = [], c = new THREE.Color();
    for (var i = 0; i < n; i++) {
      list.push(new THREE.Vector3((rand() - 0.5) * 44, (rand() - 0.5) * 26, (rand() - 0.5) * 16 - 4));
      mix.push(0.12 + rand() * 0.3);
    }
    var dust = pointCloud(list, function (i) { return c.copy(bg).lerp(FG, mix[i]); }, pointsMat(0.06, 1, false));
    parent.add(dust);
    return function (t) { dust.rotation.y = t * 0.01; };
  }

  function bgOf(el) {
    while (el && el !== document.documentElement) {
      var c = getComputedStyle(el).backgroundColor;
      if (c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c)) return new THREE.Color(c);
      el = el.parentElement;
    }
    return new THREE.Color(themeName() === 'dark' ? '#0a0d12' : '#f6f7f9');
  }

  // ---------- one figure ----------
  function init(host) {
    var hero = host.hasAttribute('data-hero-scene');
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    host.insertBefore(renderer.domElement, host.firstChild);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    var bg = bgOf(host);
    var scene = new THREE.Scene();
    scene.fog = new THREE.Fog(bg, 13, 24);
    REG = [];
    var themed = REG;
    var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);
    camera.position.set(0, 0, 18);

    var pivot = new THREE.Group();
    scene.add(pivot);

    var type = host.getAttribute('data-scene');
    var rand = mulberry32(type === 'molecule' ? 7 : 2026);
    var fig = ({ helix: helix, molecule: molecule, network: network }[type] || helix)(pivot, rand, { hero: hero, bg: bg });

    var extras = [];
    if (hero) {
      var world = new THREE.Group();
      scene.add(world);
      extras.push(buildPlexus(world, rand, small ? 45 : 85, 13, 7.5, 5, 3.1, bg));
      var dust = buildDust(world, rand, small ? 220 : 480, bg);
      extras.push(function (dt, t) { dust(t); world.rotation.y = Math.sin(t * 0.05) * 0.08; });
    }

    var labels = Array.prototype.map.call(host.querySelectorAll('[data-anchor]'), function (el) {
      return { el: el, key: el.getAttribute('data-anchor') };
    });
    var v = new THREE.Vector3();

    // no dragging: the figures turn on their own (faster while the page scrolls)
    var rotY = 0.6;
    var canvas = renderer.domElement;

    // scroll: speed boost + hero lift
    var boost = 0, lastScroll = window.scrollY, scrollP = 0;
    // how far the stage itself has left the top of the viewport (0..1); on phones
    // the stage sits below the headline, so page scroll alone would fade it too early
    function measureScroll() {
      var r = host.getBoundingClientRect();
      scrollP = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
    }
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      boost = Math.min(1.6, boost + Math.abs(y - lastScroll) * 0.0016);
      lastScroll = y;
      if (hero) measureScroll();
    }, { passive: true });

    var base = { x: 0, y: 0, s: 1 };
    function resize() {
      var w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      var tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      if (hero) {
        camera.position.z = 26;
        var halfW = tan * camera.position.z * camera.aspect;
        if (camera.aspect > 1.1) { base.x = halfW * 0.44; base.y = 0; base.s = 1; }
        else { base.x = 0; base.y = 0; base.s = 0.72; }
      } else {
        camera.position.z = fig.fit / tan * Math.max(1, 0.8 / camera.aspect);
      }
      pivot.scale.setScalar(base.s);
      scene.fog.near = camera.position.z - 3;
      scene.fog.far = camera.position.z + (hero ? 11 : 7);
      camera.updateProjectionMatrix();
      if (reduced) render(0);
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(host);
    else window.addEventListener('resize', resize);
    resize();
    if (hero) measureScroll();

    var progress = reduced ? 1 : 0, started = reduced, t0 = 0, time = 0, last = performance.now();
    var px = 0, py = 0;

    function render(dt) {
      var tx = pointer.x, ty = pointer.y;
      if (coarse) { tx = Math.sin(time * 0.35) * 0.5; ty = Math.sin(time * 0.23 + 1) * 0.3; }
      px += (tx - px) * 0.05;
      py += (ty - py) * 0.05;
      pivot.rotation.y = rotY;
      pivot.rotation.x = py * (hero ? 0.12 : 0.18);
      if (hero) {
        pivot.position.x = base.x + px * 0.5;
        pivot.position.y = base.y + scrollP * 6 - py * 0.35;
        camera.position.x = px * 0.9;
        camera.position.y = -py * 0.5;
        camera.lookAt(pivot.position.x * 0.25, 0, 0);
        canvas.style.opacity = String(1 - scrollP * 0.9);
      } else {
        camera.position.x = px * 0.7;
        camera.position.y = -py * 0.45;
        camera.lookAt(0, 0, 0);
      }
      fig.update(progress, dt, boost);
      extras.forEach(function (fn) { fn(dt, time); });
      renderer.render(scene, camera);

      if (labels.length) {
        var w = host.clientWidth, h = host.clientHeight;
        labels.forEach(function (l) {
          var a = fig.anchor(l.key, camera);
          if (!a) return;
          v.copy(a.point).project(camera);
          var x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
          var inside = x > 8 && x + l.el.offsetWidth < w - 8 && y > 8 && y < h - 8;
          l.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (y - 7).toFixed(1) + 'px)';
          l.el.classList.toggle('on', progress > 0.85 && a.visible && inside && scrollP < 0.3);
        });
      }
    }

    var visible = true, running = false;
    function tick(now) {
      if (!visible || document.hidden) { running = false; return; }
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      time += dt;
      if (started && progress < 1) progress = Math.min(1, (now - t0) / 2400);
      boost *= 0.95;
      rotY += (0.14 + boost * 1.3) * dt;
      render(dt);
      requestAnimationFrame(tick);
    }
    function start() {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !started) { started = true; t0 = performance.now(); }
        if (visible) start();
      }, { threshold: 0.15 }).observe(host);
    } else { started = true; t0 = performance.now(); }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });

    if (reduced) render(0); else start();

    INSTANCES.push(function () {
      bg.copy(bgOf(host));
      scene.fog.color.copy(bg);
      themed.forEach(function (fn) { fn(THEME); });
      render(0);
    });
  }

  var INSTANCES = [];
  document.addEventListener('theme:change', function () {
    THEME = themeName();
    setPalette(THEME);
    // wait a frame so the new CSS background is what bgOf() reads
    requestAnimationFrame(function () { INSTANCES.forEach(function (fn) { fn(); }); });
  });

  // ------------------------------------------------------------------
  // DNA double helix
  // ------------------------------------------------------------------
  function helix(root, rand, o) {
    var g = new THREE.Group();
    g.rotation.z = o.hero ? 0.32 : 0.18;
    root.add(g);
    var N = o.hero ? 120 : 64, H = o.hero ? 24 : 13, R = o.hero ? 2.2 : 1.9, turns = o.hero ? 4.6 : 2.6;
    var A = [], B = [];
    for (var i = 0; i < N; i++) {
      var t = i / (N - 1), y = (t - 0.5) * H, a = t * turns * Math.PI * 2;
      A.push(new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R));
      B.push(new THREE.Vector3(Math.cos(a + 2.6) * R, y, Math.sin(a + 2.6) * R));
    }

    var strandMat = flat(FG);
    var sheenMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
    sheenMat.color = GREEN;
    haloStyle(sheenMat, 0.07, 0.09);
    var tubes = [];
    [A, B].forEach(function (pts) {
      var curve = new THREE.CatmullRomCurve3(pts);
      var geo = new THREE.TubeGeometry(curve, N * 5, 0.075, 8, false);
      var sheen = new THREE.TubeGeometry(curve, N * 3, 0.26, 8, false);
      g.add(new THREE.Mesh(geo, strandMat));
      g.add(new THREE.Mesh(sheen, sheenMat));
      tubes.push({ geo: geo, total: geo.index.count }, { geo: sheen, total: sheen.index.count });
    });

    var pairs = [[GREEN, SLATE], [SLATE, GREEN], [GREEN, GREEN], [TEAL, SLATE], [SLATE, STEEL]];
    var rungs = [], paths = [A, B, A.slice().reverse(), B.slice().reverse()];
    for (i = 1; i < N - 1; i += 2) {
      var p = pairs[Math.floor(rand() * pairs.length)];
      var mid = A[i].clone().lerp(B[i], 0.5);
      var r = new THREE.Group();
      r.add(rod(A[i], mid, 0.06, flat(p[0])));
      r.add(rod(mid, B[i], 0.06, flat(p[1])));
      r.add(inkBall(0.1, ATOM).translateX(A[i].x).translateY(A[i].y).translateZ(A[i].z));
      r.add(inkBall(0.1, ATOM).translateX(B[i].x).translateY(B[i].y).translateZ(B[i].z));
      r.userData.y = A[i].y;
      r.visible = false;
      g.add(r);
      rungs.push(r);
      paths.push([A[i], B[i]]);
    }

    var axisGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -H / 2 - 0.8, 0), new THREE.Vector3(0, H / 2 + 0.8, 0)]);
    var axisMat = new THREE.LineDashedMaterial({ dashSize: 0.22, gapSize: 0.18, transparent: true, opacity: 0 });
    axisMat.color = FG;
    var axisOp = 0.2;
    onTheme(function (name) { axisOp = name === 'dark' ? 0.2 : 0.35; });
    var axis = new THREE.Line(axisGeo, axisMat);
    axis.computeLineDistances();
    g.add(axis);

    var signals = buildSignals(g, paths, o.hero ? 26 : 12, rand, { bias: 0.75, biasCount: 4, speed: 9, core: 0.2, halo: 0.8 });
    signals.setVisible(false);

    var camLocal = new THREE.Vector3(), tmp = new THREE.Vector3();
    return {
      fit: H * 0.58,
      update: function (p, dt, boost) {
        var e = easeOut(p);
        tubes.forEach(function (tb) { tb.geo.setDrawRange(0, Math.floor((tb.total / 3) * e) * 3); });
        var yMax = -H / 2 + e * H;
        rungs.forEach(function (r) { r.visible = r.userData.y <= yMax; });
        axis.material.opacity = axisOp * e;
        if (p >= 1) { signals.setVisible(true); signals.update(dt * (1 + boost * 2)); }
      },
      anchor: function (key, camera) {
        g.updateMatrixWorld();
        camLocal.copy(camera.position);
        g.worldToLocal(camLocal);
        camLocal.y = 0; camLocal.normalize();
        if (key === 'backbone') {
          var best = null, bestD = -Infinity;
          for (var i = Math.floor(N * 0.56); i < Math.floor(N * 0.7); i++) {
            var d = A[i].x * camLocal.x + A[i].z * camLocal.z;
            if (d > bestD) { bestD = d; best = A[i]; }
          }
          return { point: g.localToWorld(tmp.copy(best)), visible: bestD > R * 0.3 };
        }
        if (key === 'pair') {
          var rr = rungs[Math.floor(rungs.length * 0.36)];
          var m = rr.children[0].position.clone().lerp(rr.children[1].position, 0.5);
          return { point: g.localToWorld(tmp.copy(m)), visible: true };
        }
        if (key === 'axis') return { point: g.localToWorld(tmp.set(0, -H / 2 - 0.35, 0)), visible: true };
        return null;
      }
    };
  }

  // ------------------------------------------------------------------
  // Ball-and-stick molecule with electron orbits and signals along bonds
  // ------------------------------------------------------------------
  function molecule(root, rand) {
    var g = new THREE.Group();
    root.add(g);
    var atoms = [{ p: new THREE.Vector3(), kind: 0, parent: -1 }], guard = 0;
    while (atoms.length < 26 && guard++ < 5000) {
      var pi = Math.floor(rand() * atoms.length), parent = atoms[pi];
      var dir = new THREE.Vector3(rand() - 0.5, (rand() - 0.5) * 0.8, rand() - 0.5).normalize();
      var p = parent.p.clone().addScaledVector(dir, 1.35);
      if (p.length() > 3.4) continue;
      if (!atoms.every(function (a) { return a.p.distanceTo(p) > 1.15; })) continue;
      var r = rand();
      atoms.push({ p: p, kind: r < 0.55 ? 0 : r < 0.72 ? 1 : r < 0.86 ? 2 : 3, parent: pi });
    }
    var fills = [ATOM, GREEN, TEAL, STEEL], sizes = [0.27, 0.26, 0.26, 0.16];
    var bondMat = flat(BOND), paths = [];
    var nodes = atoms.map(function (a) {
      var grp = new THREE.Group();
      grp.add(inkBall(sizes[a.kind], fills[a.kind]));
      grp.position.copy(a.p);
      if (a.parent >= 0) {
        grp.add(rod(atoms[a.parent].p.clone().sub(a.p), new THREE.Vector3(), 0.05, bondMat));
        paths.push([atoms[a.parent].p, a.p]);
        paths.push([a.p, atoms[a.parent].p]);
      }
      grp.scale.setScalar(0.0001);
      g.add(grp);
      return grp;
    });

    // electron orbits
    var orbits = [];
    [[1.2, 0.2, GREEN], [0.3, 1.0, TEAL], [-0.7, -0.5, FG]].forEach(function (cfg, i) {
      var rad = 3.85 + i * 0.2;
      var pv = new THREE.Group();
      pv.rotation.set(cfg[0], cfg[1], 0);
      var ringMat = new THREE.MeshBasicMaterial({ transparent: true });
      ringMat.color = FG;
      onTheme(function (name) { ringMat.opacity = name === 'dark' ? 0.16 : 0.3; });
      var ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.012, 6, 200), ringMat);
      pv.add(ring);
      var spin = new THREE.Group();
      var e = inkBall(0.12, cfg[2]);
      e.position.set(rad, 0, 0);
      spin.add(e);
      pv.add(spin);
      pv.scale.setScalar(0.0001);
      root.add(pv);
      orbits.push({ pv: pv, spin: spin, speed: 0.6 + i * 0.25 });
    });

    var signals = buildSignals(g, paths, 10, rand, { speed: 1.2, core: 0.16, halo: 0.6 });
    signals.setVisible(false);
    g.rotation.x = 0.25;

    return {
      fit: 6.1,
      update: function (p, dt, boost) {
        var n = atoms.length;
        nodes.forEach(function (node, i) {
          var s = Math.min(1, Math.max(0, p * (n + 4) - i) / 4);
          node.scale.setScalar(Math.max(0.0001, easeOut(s)));
        });
        var os = easeOut(Math.min(1, Math.max(0, (p - 0.6) / 0.4)));
        orbits.forEach(function (o) {
          o.pv.scale.setScalar(Math.max(0.0001, os));
          o.spin.rotation.z += dt * o.speed * (1 + boost * 2);
        });
        if (p >= 1) { signals.setVisible(true); signals.update(dt * (1 + boost * 2)); }
      },
      anchor: function () { return null; }
    };
  }

  // ------------------------------------------------------------------
  // Layered neural network; signals walk from input to output
  // ------------------------------------------------------------------
  function network(root, rand, o) {
    var g = new THREE.Group();
    root.add(g);
    var layers = [6, 9, 9, 4], gapX = 1.75, nodes = [];
    layers.forEach(function (count, li) {
      var col = [];
      for (var j = 0; j < count; j++) {
        col.push(new THREE.Vector3((li - (layers.length - 1) / 2) * gapX, (j - (count - 1) / 2) * 0.82, (rand() - 0.5) * 1.2));
      }
      nodes.push(col);
    });

    var pos = [], mix = [], links = [];
    for (var li = 0; li < layers.length - 1; li++) {
      links.push([]);
      nodes[li].forEach(function (a, ai) {
        nodes[li + 1].forEach(function (b, bi) {
          if (rand() < 0.62) {
            pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
            mix.push(0.25 + rand() * 0.35);
            links[li].push([ai, bi]);
          }
        });
      });
    }
    var lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    var col = new Float32Array(pos.length);
    lg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    var lc = new THREE.Color();
    onTheme(function (name) {
      mix.forEach(function (k, i) {
        lc.copy(o.bg).lerp(STEEL, name === 'dark' ? k : k * 0.9 + 0.05);
        col.set([lc.r, lc.g, lc.b, lc.r, lc.g, lc.b], i * 6);
      });
      lg.attributes.color.needsUpdate = true;
    });
    g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ vertexColors: true })));

    var fills = [GREEN, ATOM, ATOM, TEAL], balls = [];
    nodes.forEach(function (column, li) {
      column.forEach(function (p) {
        var b = inkBall(0.14, fills[li]);
        b.position.copy(p);
        b.userData.layer = li;
        b.scale.setScalar(0.0001);
        g.add(b);
        balls.push(b);
      });
    });

    // random walks input → output
    var paths = [];
    for (var w = 0; w < 40; w++) {
      var idx = Math.floor(rand() * layers[0]), path = [nodes[0][idx]];
      for (li = 0; li < layers.length - 1; li++) {
        var out = links[li].filter(function (l) { return l[0] === idx; });
        if (!out.length) break;
        idx = out[Math.floor(rand() * out.length)][1];
        path.push(nodes[li + 1][idx]);
      }
      if (path.length > 1) paths.push(path);
    }
    var signals = buildSignals(g, paths, 16, rand, { speed: 1.1, core: 0.15, halo: 0.55 });
    signals.setVisible(false);

    g.rotation.y = -0.35;
    return {
      fit: 4.4,
      update: function (p, dt, boost) {
        var nL = layers.length;
        balls.forEach(function (b) {
          var s = Math.min(1, Math.max(0, p * (nL + 1) - b.userData.layer));
          b.scale.setScalar(Math.max(0.0001, easeOut(s)));
        });
        lg.setDrawRange(0, Math.floor((pos.length / 3) * Math.min(1, p * 1.25) / 2) * 2);
        if (p >= 1) { signals.setVisible(true); signals.update(dt * (1 + boost * 2)); }
      },
      anchor: function () { return null; }
    };
  }

  // start last, once every helper above is defined
  document.querySelectorAll('[data-scene]').forEach(function (host) {
    try { init(host); } catch (e) { host.classList.add('no-webgl'); if (window.console) console.error('[LITIAS figure]', e); }
  });
})();
