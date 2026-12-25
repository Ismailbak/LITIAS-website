/* ==========================================================================
   LITIAS — 3D figures, drawn like textbook ink illustrations.
   Markup: <div class="figure__frame figure__frame--3d" data-scene="helix|molecule|network">
   Optional labels: <div class="fig-labels"><span class="fig-label" data-anchor="backbone">…</span></div>
   Flat colours, outlines, depth by fading into the paper. Drag to rotate.
   ========================================================================== */
(function () {
  'use strict';
  if (typeof THREE === 'undefined') return;

  var INK = new THREE.Color('#15191f');
  var PAPER = new THREE.Color('#ebe7dc');
  var GREEN = new THREE.Color('#5e8c34');
  var CORAL = new THREE.Color('#c8573a');
  var TEAL = new THREE.Color('#2a7b9b');
  var SLATE = new THREE.Color('#8a8f96');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function flat(color) { return new THREE.MeshBasicMaterial({ color: color }); }

  // Cylinder between two points (for bonds / base pairs)
  var UP = new THREE.Vector3(0, 1, 0);
  function rod(a, b, radius, material) {
    var len = a.distanceTo(b);
    var m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8, 1), material);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
    return m;
  }

  // Sphere with an ink outline (inverted hull)
  function inkBall(radius, fill) {
    var g = new THREE.Group();
    var geo = new THREE.SphereGeometry(radius, 24, 18);
    g.add(new THREE.Mesh(geo, flat(fill)));
    var hull = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }));
    hull.scale.setScalar(1.14);
    g.add(hull);
    return g;
  }

  function init(host) {
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    host.insertBefore(renderer.domElement, host.firstChild);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    var scene = new THREE.Scene();
    scene.fog = new THREE.Fog(PAPER, 13, 24);
    var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 18);

    var pivot = new THREE.Group();
    scene.add(pivot);

    var type = host.getAttribute('data-scene');
    var fig = ({ helix: helix, molecule: molecule, network: network }[type] || helix)(pivot, mulberry32(type === 'molecule' ? 7 : 2026));

    // ---- labels that follow 3D anchors ----
    var labels = Array.prototype.map.call(host.querySelectorAll('[data-anchor]'), function (el) {
      return { el: el, key: el.getAttribute('data-anchor') };
    });
    var v = new THREE.Vector3();

    // ---- drag to rotate (horizontal), gentle auto-rotation ----
    var rotY = 0.6, velY = 0, dragging = false, lastX = 0, idleSince = 0;
    var canvas = renderer.domElement;
    canvas.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; velY = 0;
      host.classList.add('is-touched');
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX; lastX = e.clientX;
      velY = dx * 0.006; rotY += velY;
      if (reduced) render();
    });
    var end = function () { dragging = false; idleSince = performance.now(); };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);

    // ---- sizing ----
    function resize() {
      var w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the figure's height in view regardless of aspect
      camera.position.z = fig.fit / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.max(1, 0.8 / camera.aspect);
      scene.fog.near = camera.position.z - 3;
      scene.fog.far = camera.position.z + 7;
      camera.updateProjectionMatrix();
      if (reduced) render();
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(host);
    else window.addEventListener('resize', resize);
    resize();

    // ---- draw-in progress (runs once when the figure is first seen) ----
    var progress = reduced ? 1 : 0, started = reduced, t0 = 0;

    function render() {
      pivot.rotation.y = rotY;
      fig.update(progress, rotY);
      renderer.render(scene, camera);
      if (labels.length) {
        var w = host.clientWidth, h = host.clientHeight;
        labels.forEach(function (l) {
          var a = fig.anchor(l.key, camera);
          if (!a) return;
          v.copy(a.point).project(camera);
          var x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
          l.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (y - 7).toFixed(1) + 'px)';
          l.el.classList.toggle('on', progress > 0.85 && a.visible);
        });
      }
    }

    var visible = true, running = false;
    function tick(now) {
      if (!visible || document.hidden) { running = false; return; }
      if (started && progress < 1) progress = Math.min(1, (now - t0) / 2200);
      if (!dragging) {
        velY *= 0.94;
        var auto = now - idleSince > 1500 ? 0.0022 : 0;
        rotY += velY + auto;
      }
      render();
      requestAnimationFrame(tick);
    }
    function start() {
      if (running || reduced) return;
      running = true;
      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !started) { started = true; t0 = performance.now(); }
        if (visible) start();
      }, { threshold: 0.2 }).observe(host);
    } else { started = true; t0 = performance.now(); }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });

    if (reduced) render(); else start();
  }

  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };

  // ------------------------------------------------------------------
  // Fig. DNA double helix — two ink backbones, coloured base pairs,
  // dashed helix axis. Base pairs draw in from bottom to top.
  // ------------------------------------------------------------------
  function helix(root, rand) {
    var g = new THREE.Group();
    g.rotation.z = 0.18;
    root.add(g);
    var N = 64, H = 13, R = 1.9, turns = 2.6;
    var A = [], B = [];
    for (var i = 0; i < N; i++) {
      var t = i / (N - 1), y = (t - 0.5) * H, a = t * turns * Math.PI * 2;
      A.push(new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R));
      // minor/major groove: second strand offset by ~150°, not 180°
      B.push(new THREE.Vector3(Math.cos(a + 2.6) * R, y, Math.sin(a + 2.6) * R));
    }

    var inkMat = flat(INK);
    var tubes = [A, B].map(function (pts) {
      var curve = new THREE.CatmullRomCurve3(pts);
      var geo = new THREE.TubeGeometry(curve, 320, 0.075, 8, false);
      var mesh = new THREE.Mesh(geo, inkMat);
      g.add(mesh);
      return { geo: geo, total: geo.index.count };
    });

    // base pairs: each rung is two halves in complementary colours
    var pairs = [[GREEN, CORAL], [CORAL, GREEN], [TEAL, SLATE], [SLATE, TEAL]];
    var rungs = [];
    for (i = 1; i < N - 1; i += 2) {
      var p = pairs[Math.floor(rand() * pairs.length)];
      var mid = A[i].clone().lerp(B[i], 0.5);
      var r = new THREE.Group();
      r.add(rod(A[i], mid, 0.06, flat(p[0])));
      r.add(rod(mid, B[i], 0.06, flat(p[1])));
      r.add(inkBall(0.1, PAPER).translateX(A[i].x).translateY(A[i].y).translateZ(A[i].z));
      r.add(inkBall(0.1, PAPER).translateX(B[i].x).translateY(B[i].y).translateZ(B[i].z));
      r.userData.y = A[i].y;
      r.visible = false;
      g.add(r);
      rungs.push(r);
    }

    // helix axis
    var axisGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -H / 2 - 0.8, 0), new THREE.Vector3(0, H / 2 + 0.8, 0)]);
    var axis = new THREE.Line(axisGeo, new THREE.LineDashedMaterial({ color: INK, dashSize: 0.22, gapSize: 0.18, transparent: true, opacity: 0.45 }));
    axis.computeLineDistances();
    g.add(axis);

    var camLocal = new THREE.Vector3(), tmp = new THREE.Vector3();
    return {
      fit: H * 0.58,
      update: function (p) {
        var e = easeOut(p);
        tubes.forEach(function (tb) {
          var n = Math.floor((tb.total / 3) * e) * 3;
          tb.geo.setDrawRange(0, n);
        });
        var yMax = -H / 2 + e * H;
        rungs.forEach(function (r) { r.visible = r.userData.y <= yMax; });
        axis.material.opacity = 0.45 * e;
      },
      anchor: function (key, camera) {
        g.updateMatrixWorld();
        camLocal.copy(camera.position);
        g.worldToLocal(camLocal);
        camLocal.y = 0; camLocal.normalize();
        if (key === 'backbone') {
          // point on the strand closest to the viewer, upper third
          var best = null, bestD = -Infinity;
          for (var i = Math.floor(N * 0.62); i < Math.floor(N * 0.8); i++) {
            var d = A[i].x * camLocal.x + A[i].z * camLocal.z;
            if (d > bestD) { bestD = d; best = A[i]; }
          }
          return { point: g.localToWorld(tmp.copy(best)), visible: bestD > 0.6 };
        }
        if (key === 'pair') {
          var k = Math.floor(rungs.length * 0.32), rr = rungs[k];
          var m = rr.children[0].position.clone().lerp(rr.children[1].position, 0.5);
          return { point: g.localToWorld(tmp.copy(m)), visible: true };
        }
        if (key === 'axis') {
          return { point: g.localToWorld(tmp.set(0, -H / 2 - 0.35, 0)), visible: true };
        }
        return null;
      }
    };
  }

  // ------------------------------------------------------------------
  // Fig. Ball-and-stick molecule (illustrative), outlined atoms.
  // Atoms appear in the order they were bonded.
  // ------------------------------------------------------------------
  function molecule(root, rand) {
    var g = new THREE.Group();
    root.add(g);
    var atoms = [{ p: new THREE.Vector3(), kind: 0, parent: -1 }];
    var target = 26, guard = 0;
    while (atoms.length < target && guard++ < 5000) {
      var pi = Math.floor(rand() * atoms.length), parent = atoms[pi];
      var dir = new THREE.Vector3(rand() - 0.5, (rand() - 0.5) * 0.8, rand() - 0.5).normalize();
      var p = parent.p.clone().addScaledVector(dir, 1.35);
      if (p.length() > 3.6) continue;
      if (!atoms.every(function (a) { return a.p.distanceTo(p) > 1.2; })) continue;
      var r = rand();
      atoms.push({ p: p, kind: r < 0.55 ? 0 : r < 0.72 ? 1 : r < 0.86 ? 2 : 3, parent: pi });
    }
    // kind: 0 carbon (paper), 1 oxygen (coral), 2 nitrogen (teal), 3 hydrogen (small, paper)
    var fills = [PAPER, CORAL, TEAL, PAPER], sizes = [0.27, 0.26, 0.26, 0.16];
    var bondMat = flat(INK);
    var nodes = atoms.map(function (a, i) {
      var grp = new THREE.Group();
      grp.add(inkBall(sizes[a.kind], fills[a.kind]));
      grp.position.copy(a.p);
      if (a.parent >= 0) {
        var b = rod(atoms[a.parent].p.clone().sub(a.p), new THREE.Vector3(), 0.05, bondMat);
        grp.add(b);
      }
      grp.scale.setScalar(0.0001);
      g.add(grp);
      return grp;
    });
    g.rotation.x = 0.25;
    return {
      fit: 5.3,
      update: function (p) {
        var n = atoms.length;
        nodes.forEach(function (node, i) {
          var s = Math.min(1, Math.max(0, p * (n + 4) - i) / 4);
          node.scale.setScalar(Math.max(0.0001, easeOut(s)));
        });
      },
      anchor: function () { return null; }
    };
  }

  // ------------------------------------------------------------------
  // Fig. Artificial neural network — layered, like a textbook diagram:
  // input → hidden → hidden → output, weights as hairlines, signals as dots.
  // ------------------------------------------------------------------
  function network(root, rand) {
    var g = new THREE.Group();
    root.add(g);
    var layers = [6, 9, 9, 4], gapX = 1.75, nodes = [];
    layers.forEach(function (count, li) {
      var col = [];
      for (var j = 0; j < count; j++) {
        var y = (j - (count - 1) / 2) * 0.82;
        var z = (rand() - 0.5) * 1.2;
        col.push(new THREE.Vector3((li - (layers.length - 1) / 2) * gapX, y, z));
      }
      nodes.push(col);
    });

    var pos = [], col = [], edges = [];
    for (var li = 0; li < layers.length - 1; li++) {
      nodes[li].forEach(function (a) {
        nodes[li + 1].forEach(function (b) {
          if (rand() < 0.62) {
            pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
            var c = INK.clone().lerp(PAPER, 0.55 + rand() * 0.3);
            col.push(c.r, c.g, c.b, c.r, c.g, c.b);
            edges.push({ a: a, b: b, layer: li });
          }
        });
      });
    }
    var lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    lg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    var lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ vertexColors: true }));
    g.add(lines);

    var fills = [GREEN, PAPER, PAPER, CORAL];
    var balls = [];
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

    // travelling signals
    var signals = [];
    var sigMat = flat(TEAL), sigGeo = new THREE.SphereGeometry(0.07, 10, 8);
    for (var s = 0; s < 14; s++) {
      var m = new THREE.Mesh(sigGeo, sigMat);
      m.visible = false;
      g.add(m);
      signals.push({ m: m, e: edges[Math.floor(rand() * edges.length)], t: rand() });
    }
    var last = performance.now();

    g.rotation.y = -0.35;
    return {
      fit: 4.4,
      update: function (p) {
        var nL = layers.length;
        balls.forEach(function (b) {
          var s = Math.min(1, Math.max(0, p * (nL + 1) - b.userData.layer));
          b.scale.setScalar(Math.max(0.0001, easeOut(s)));
        });
        lg.setDrawRange(0, Math.floor((pos.length / 3) * Math.min(1, p * 1.25) / 2) * 2);
        var now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
        signals.forEach(function (sg) {
          if (p < 1) return;
          sg.t += dt * 0.8;
          if (sg.t > 1) {
            // continue into the next layer when possible
            var nextLayer = sg.e.layer + 1, from = sg.e.b;
            var options = edges.filter(function (e) { return e.layer === nextLayer && e.a === from; });
            sg.e = options.length ? options[Math.floor(rand() * options.length)] : edges.filter(function (e) { return e.layer === 0; })[Math.floor(rand() * 20)] || edges[0];
            sg.t = 0;
          }
          sg.m.visible = true;
          sg.m.position.copy(sg.e.a).lerp(sg.e.b, sg.t);
        });
      },
      anchor: function () { return null; }
    };
  }

  // start last, once every helper above is defined
  document.querySelectorAll('[data-scene]').forEach(function (host) {
    try { init(host); } catch (e) { host.classList.add('no-webgl'); if (window.console) console.error('[LITIAS figure]', e); }
  });
})();
