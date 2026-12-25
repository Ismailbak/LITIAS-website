/* ==========================================================================
   LITIAS — 3D hero scenes (Three.js r159, global build)
   <div class="hero__canvas" data-scene="helix|molecule|network|globe">
   ========================================================================== */
(function () {
  'use strict';

  var host = document.querySelector('[data-scene]');
  if (!host || typeof THREE === 'undefined') return;

  var COLORS = {
    green: new THREE.Color('#8cc95a'),
    cyan: new THREE.Color('#3fd5ef'),
    blue: new THREE.Color('#4f7cf0'),
    violet: new THREE.Color('#7a5cf0'),
    coral: new THREE.Color('#f2896b'),
    white: new THREE.Color('#e8f0fa')
  };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.matchMedia('(max-width: 720px)').matches;

  // ---------- renderer ----------
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    host.classList.add('no-webgl');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050b18, 0.04);
  var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);
  camera.position.set(0, 0, 14);

  var root = new THREE.Group();
  scene.add(root);

  var sprite = makeSprite();
  var rand = mulberry32(20260417);

  var type = host.getAttribute('data-scene');
  var builders = { helix: buildHelix, molecule: buildMolecule, network: buildNetwork, globe: buildGlobe };
  var updateMain = (builders[type] || buildHelix)();
  var updateDust = buildDust();

  // ---------- helpers ----------
  function makeSprite() {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.25, 'rgba(255,255,255,.65)');
    grd.addColorStop(0.6, 'rgba(255,255,255,.12)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    var tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function glowMaterial(size, opacity) {
    return new THREE.PointsMaterial({
      size: size, map: sprite, vertexColors: true, transparent: true, opacity: opacity,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
    });
  }

  function lineMaterial(opacity) {
    return new THREE.LineBasicMaterial({
      vertexColors: true, transparent: true, opacity: opacity,
      depthWrite: false, blending: THREE.AdditiveBlending
    });
  }

  function pointsFrom(list, colors, material) {
    var geo = new THREE.BufferGeometry();
    var pos = new Float32Array(list.length * 3);
    var col = new Float32Array(list.length * 3);
    for (var i = 0; i < list.length; i++) {
      pos[i * 3] = list[i].x; pos[i * 3 + 1] = list[i].y; pos[i * 3 + 2] = list[i].z;
      var c = colors[i] || colors;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return new THREE.Points(geo, material);
  }

  function randomInEllipsoid(rx, ry, rz, bias) {
    var v = new THREE.Vector3();
    do { v.set(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1); } while (v.lengthSq() > 1 || v.lengthSq() < 0.001);
    var r = Math.pow(rand(), bias || 0.5);
    v.normalize().multiplyScalar(r);
    v.x *= rx; v.y *= ry; v.z *= rz;
    return v;
  }

  // Drifting plexus: nodes + proximity lines (rebuilt every frame)
  function buildPlexus(opts) {
    var count = opts.count, maxD = opts.maxDist, maxD2 = maxD * maxD;
    var group = new THREE.Group();
    var nodes = [], vel = [];
    for (var i = 0; i < count; i++) {
      nodes.push(randomInEllipsoid(opts.rx, opts.ry, opts.rz, 0.45));
      vel.push(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(opts.speed || 0.25));
    }
    var nodeColors = nodes.map(function () { return opts.color; });
    var pts = pointsFrom(nodes, nodeColors, glowMaterial(opts.nodeSize || 0.35, 0.9));
    group.add(pts);

    var maxSeg = count * 8;
    var lpos = new Float32Array(maxSeg * 6), lcol = new Float32Array(maxSeg * 6);
    var lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute('position', new THREE.BufferAttribute(lpos, 3).setUsage(THREE.DynamicDrawUsage));
    lgeo.setAttribute('color', new THREE.BufferAttribute(lcol, 3).setUsage(THREE.DynamicDrawUsage));
    var lines = new THREE.LineSegments(lgeo, lineMaterial(opts.lineOpacity || 0.6));
    group.add(lines);

    var pAttr = pts.geometry.attributes.position;
    var c = opts.color;

    return {
      group: group,
      update: function (dt) {
        for (var i = 0; i < count; i++) {
          var n = nodes[i], v = vel[i];
          n.addScaledVector(v, dt);
          if (Math.abs(n.x) > opts.rx) v.x *= -1;
          if (Math.abs(n.y) > opts.ry) v.y *= -1;
          if (Math.abs(n.z) > opts.rz) v.z *= -1;
          pAttr.array[i * 3] = n.x; pAttr.array[i * 3 + 1] = n.y; pAttr.array[i * 3 + 2] = n.z;
        }
        pAttr.needsUpdate = true;
        var s = 0;
        for (var a = 0; a < count && s < maxSeg; a++) {
          for (var b = a + 1; b < count && s < maxSeg; b++) {
            var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y, dz = nodes[a].z - nodes[b].z;
            var d2 = dx * dx + dy * dy + dz * dz;
            if (d2 < maxD2) {
              var k = 1 - Math.sqrt(d2) / maxD, o = s * 6;
              lpos[o] = nodes[a].x; lpos[o + 1] = nodes[a].y; lpos[o + 2] = nodes[a].z;
              lpos[o + 3] = nodes[b].x; lpos[o + 4] = nodes[b].y; lpos[o + 5] = nodes[b].z;
              lcol[o] = lcol[o + 3] = c.r * k; lcol[o + 1] = lcol[o + 4] = c.g * k; lcol[o + 2] = lcol[o + 5] = c.b * k;
              s++;
            }
          }
        }
        lgeo.setDrawRange(0, s * 2);
        lgeo.attributes.position.needsUpdate = true;
        lgeo.attributes.color.needsUpdate = true;
      }
    };
  }

  // Bright pulses travelling along a set of segments [{a:V3,b:V3,ca:Color,cb:Color}]
  function buildPulses(parent, edges, count, size) {
    var list = [];
    var arr = [];
    for (var i = 0; i < count; i++) {
      list.push({ e: edges[Math.floor(rand() * edges.length)], t: rand(), s: 0.4 + rand() * 0.9 });
      arr.push(new THREE.Vector3());
    }
    var pts = pointsFrom(arr, arr.map(function () { return COLORS.white; }), glowMaterial(size || 0.5, 1));
    parent.add(pts);
    var pos = pts.geometry.attributes.position, col = pts.geometry.attributes.color;
    var tmp = new THREE.Color();
    return function (dt) {
      for (var i = 0; i < count; i++) {
        var p = list[i];
        p.t += dt * p.s;
        if (p.t > 1) { p.t = 0; p.e = edges[Math.floor(rand() * edges.length)]; p.s = 0.4 + rand() * 0.9; }
        var e = p.e;
        pos.array[i * 3] = e.a.x + (e.b.x - e.a.x) * p.t;
        pos.array[i * 3 + 1] = e.a.y + (e.b.y - e.a.y) * p.t;
        pos.array[i * 3 + 2] = e.a.z + (e.b.z - e.a.z) * p.t;
        tmp.copy(e.ca).lerp(e.cb, p.t).lerp(COLORS.white, 0.35);
        var f = Math.sin(p.t * Math.PI);
        col.array[i * 3] = tmp.r * f; col.array[i * 3 + 1] = tmp.g * f; col.array[i * 3 + 2] = tmp.b * f;
      }
      pos.needsUpdate = true; col.needsUpdate = true;
    };
  }

  function buildDust() {
    var n = small ? 500 : 1100, list = [], cols = [];
    for (var i = 0; i < n; i++) {
      list.push(new THREE.Vector3((rand() - 0.5) * 50, (rand() - 0.5) * 30, (rand() - 0.5) * 30 - 6));
      var c = rand() > 0.85 ? COLORS.cyan : (rand() > 0.5 ? COLORS.blue : COLORS.violet);
      cols.push(c.clone().multiplyScalar(0.35 + rand() * 0.5));
    }
    var dust = pointsFrom(list, cols, glowMaterial(0.12, 0.8));
    scene.add(dust);
    return function (t) { dust.rotation.y = t * 0.012; dust.rotation.x = Math.sin(t * 0.05) * 0.05; };
  }

  // ---------- Scene 1: DNA double helix + neural plexus ----------
  function buildHelix() {
    var g = new THREE.Group();
    root.add(g);
    var N = small ? 96 : 150, H = 17, R = 1.75, turns = 4.6;
    var ptsA = [], ptsB = [], colA = [], colB = [];
    for (var i = 0; i < N; i++) {
      var t = i / (N - 1), y = (t - 0.5) * H, a = t * turns * Math.PI * 2;
      ptsA.push(new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R));
      ptsB.push(new THREE.Vector3(Math.cos(a + Math.PI) * R, y, Math.sin(a + Math.PI) * R));
      colA.push(COLORS.green.clone().lerp(COLORS.cyan, t));
      colB.push(COLORS.coral.clone().lerp(COLORS.violet, t));
    }

    // solid nucleotides
    var geo = new THREE.SphereGeometry(0.1, 12, 12);
    var inst = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff }), N * 2);
    var m = new THREE.Matrix4();
    for (i = 0; i < N; i++) {
      m.makeTranslation(ptsA[i].x, ptsA[i].y, ptsA[i].z); inst.setMatrixAt(i * 2, m); inst.setColorAt(i * 2, colA[i]);
      m.makeTranslation(ptsB[i].x, ptsB[i].y, ptsB[i].z); inst.setMatrixAt(i * 2 + 1, m); inst.setColorAt(i * 2 + 1, colB[i]);
    }
    g.add(inst);

    // glow halo
    g.add(pointsFrom(ptsA.concat(ptsB), colA.concat(colB), glowMaterial(0.75, 0.55)));

    // backbones
    [[ptsA, COLORS.cyan], [ptsB, COLORS.coral]].forEach(function (pair) {
      var curve = new THREE.CatmullRomCurve3(pair[0]);
      var tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, N * 3, 0.035, 6, false),
        new THREE.MeshBasicMaterial({ color: pair[1], transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      g.add(tube);
    });

    // base-pair rungs
    var rungPos = [], rungCol = [], edges = [];
    for (i = 0; i < N; i += 3) {
      rungPos.push(ptsA[i].x, ptsA[i].y, ptsA[i].z, ptsB[i].x, ptsB[i].y, ptsB[i].z);
      rungCol.push(colA[i].r, colA[i].g, colA[i].b, colB[i].r, colB[i].g, colB[i].b);
      edges.push({ a: ptsA[i], b: ptsB[i], ca: colA[i], cb: colB[i] });
    }
    for (i = 0; i < N - 1; i++) {
      edges.push({ a: ptsA[i], b: ptsA[i + 1], ca: colA[i], cb: colA[i + 1] });
      edges.push({ a: ptsB[i], b: ptsB[i + 1], ca: colB[i], cb: colB[i + 1] });
    }
    var rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.Float32BufferAttribute(rungPos, 3));
    rg.setAttribute('color', new THREE.Float32BufferAttribute(rungCol, 3));
    g.add(new THREE.LineSegments(rg, lineMaterial(0.55)));

    var pulses = buildPulses(g, edges, small ? 18 : 34, 0.55);

    var plexus = buildPlexus({ count: small ? 55 : 95, rx: 10, ry: 6.5, rz: 5, maxDist: 2.7, color: COLORS.blue, nodeSize: 0.28, speed: 0.3, lineOpacity: 0.5 });
    root.add(plexus.group);

    g.rotation.z = 0.42;
    g.rotation.x = 0.12;

    return function (t, dt, boost) {
      g.rotation.y += dt * (0.22 + boost);
      pulses(dt * (1 + boost * 4));
      plexus.update(dt);
      plexus.group.rotation.y = t * 0.03;
    };
  }

  // ---------- Scene 2: Molecule ----------
  function buildMolecule() {
    var g = new THREE.Group();
    root.add(g);
    var atoms = [{ p: new THREE.Vector3(), type: 0 }], bonds = [];
    var palette = [COLORS.cyan, COLORS.green, COLORS.coral, COLORS.violet, COLORS.white];
    var sizes = [0.42, 0.34, 0.38, 0.32, 0.22];
    var target = small ? 22 : 30, guard = 0;
    while (atoms.length < target && guard++ < 4000) {
      var parent = atoms[Math.floor(rand() * atoms.length)];
      var dir = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
      var p = parent.p.clone().addScaledVector(dir, 1.35);
      if (p.length() > 4.2) continue;
      var ok = atoms.every(function (a) { return a.p.distanceTo(p) > 1.15; });
      if (!ok) continue;
      var tp = rand() < 0.45 ? 0 : Math.floor(rand() * palette.length);
      atoms.push({ p: p, type: tp });
      bonds.push([parent, atoms[atoms.length - 1]]);
    }

    atoms.forEach(function (a) {
      var mesh = new THREE.Mesh(
        new THREE.SphereGeometry(sizes[a.type], 24, 24),
        new THREE.MeshStandardMaterial({ color: palette[a.type], emissive: palette[a.type], emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.2 })
      );
      mesh.position.copy(a.p);
      g.add(mesh);
    });
    g.add(pointsFrom(atoms.map(function (a) { return a.p; }), atoms.map(function (a) { return palette[a.type]; }), glowMaterial(2.0, 0.35)));

    var bondMat = new THREE.MeshStandardMaterial({ color: 0x9fb6d8, roughness: 0.4, metalness: 0.3, transparent: true, opacity: 0.85 });
    var up = new THREE.Vector3(0, 1, 0);
    var edges = [];
    bonds.forEach(function (b) {
      var a = b[0].p, c = b[1].p, len = a.distanceTo(c);
      var cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 10), bondMat);
      cyl.position.copy(a).add(c).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(up, c.clone().sub(a).normalize());
      g.add(cyl);
      edges.push({ a: a, b: c, ca: palette[b[0].type], cb: palette[b[1].type] });
    });
    var pulses = buildPulses(g, edges, small ? 10 : 18, 0.6);

    scene.add(new THREE.AmbientLight(0x6f8fd0, 0.9));
    var key = new THREE.PointLight(0x3fd5ef, 60, 40); key.position.set(6, 5, 8); scene.add(key);
    var rim = new THREE.PointLight(0x7a5cf0, 50, 40); rim.position.set(-7, -4, 4); scene.add(rim);

    // electron orbits
    var rings = new THREE.Group();
    g.add(rings);
    var orbiters = [];
    [[1.2, 0.3, COLORS.cyan], [0.4, 1.1, COLORS.coral], [-0.8, -0.5, COLORS.green]].forEach(function (cfg, i) {
      var r = 5.4 + i * 0.5;
      var ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 6, 160),
        new THREE.MeshBasicMaterial({ color: cfg[2], transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
      var pivot = new THREE.Group();
      pivot.rotation.set(cfg[0], cfg[1], 0);
      pivot.add(ring);
      var e = pointsFrom([new THREE.Vector3(r, 0, 0)], [cfg[2]], glowMaterial(0.9, 1));
      var ePivot = new THREE.Group(); ePivot.add(e); pivot.add(ePivot);
      rings.add(pivot);
      orbiters.push({ pivot: ePivot, speed: 0.5 + i * 0.25 });
    });

    var plexus = buildPlexus({ count: small ? 40 : 70, rx: 12, ry: 7, rz: 5, maxDist: 2.8, color: COLORS.blue, nodeSize: 0.25, speed: 0.25, lineOpacity: 0.4 });
    root.add(plexus.group);

    return function (t, dt, boost) {
      g.rotation.y += dt * (0.18 + boost);
      g.rotation.x = Math.sin(t * 0.25) * 0.25;
      orbiters.forEach(function (o) { o.pivot.rotation.z += dt * o.speed; });
      pulses(dt);
      plexus.update(dt);
    };
  }

  // ---------- Scene 3: Neural network "brain" ----------
  function buildNetwork() {
    var g = new THREE.Group();
    root.add(g);
    var n = small ? 120 : 200, nodes = [], cols = [];
    for (var i = 0; i < n; i++) {
      var side = i % 2 === 0 ? -1 : 1;
      var p = randomInEllipsoid(2.3, 2.5, 3.1, 0.35);
      p.x = p.x + side * 1.55;
      p.y += Math.abs(p.z) * -0.12;
      nodes.push(p);
      var k = (p.x + 4) / 8;
      cols.push(COLORS.green.clone().lerp(COLORS.cyan, Math.min(1, k * 1.6)).lerp(COLORS.coral, Math.max(0, k - 0.5) * 1.6));
    }
    g.add(pointsFrom(nodes, cols, glowMaterial(0.42, 0.95)));

    var pos = [], col = [], edges = [];
    for (i = 0; i < n; i++) {
      var d = [];
      for (var j = 0; j < n; j++) if (j !== i) d.push([nodes[i].distanceToSquared(nodes[j]), j]);
      d.sort(function (a, b) { return a[0] - b[0]; });
      for (var q = 0; q < 3; q++) {
        var jj = d[q][1];
        if (jj < i) continue;
        pos.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[jj].x, nodes[jj].y, nodes[jj].z);
        col.push(cols[i].r, cols[i].g, cols[i].b, cols[jj].r, cols[jj].g, cols[jj].b);
        edges.push({ a: nodes[i], b: nodes[jj], ca: cols[i], cb: cols[jj] });
      }
    }
    var lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    lg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.add(new THREE.LineSegments(lg, lineMaterial(0.45)));

    var pulses = buildPulses(g, edges, small ? 40 : 80, 0.45);

    // central core
    g.add(pointsFrom([new THREE.Vector3()], [COLORS.cyan], glowMaterial(6, 0.25)));

    var plexus = buildPlexus({ count: small ? 35 : 60, rx: 12, ry: 7, rz: 5, maxDist: 2.8, color: COLORS.violet, nodeSize: 0.25, speed: 0.25, lineOpacity: 0.35 });
    root.add(plexus.group);

    return function (t, dt, boost) {
      g.rotation.y = Math.sin(t * 0.18) * 0.7 + t * 0.05;
      g.rotation.x = Math.sin(t * 0.12) * 0.12;
      pulses(dt * (1 + boost * 4));
      plexus.update(dt);
    };
  }

  // ---------- Scene 4: Data globe ----------
  function buildGlobe() {
    var g = new THREE.Group();
    root.add(g);
    var R = 3.4, n = small ? 700 : 1300, pts = [], cols = [];
    var golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < n; i++) {
      var y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = golden * i;
      var p = new THREE.Vector3(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R);
      pts.push(p);
      cols.push(COLORS.cyan.clone().lerp(COLORS.violet, (y + 1) / 2).multiplyScalar(0.55 + rand() * 0.45));
    }
    g.add(pointsFrom(pts, cols, glowMaterial(0.16, 0.95)));

    var shell = new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0x0a1a3a, transparent: true, opacity: 0.55 }));
    g.add(shell);
    g.add(pointsFrom([new THREE.Vector3()], [COLORS.blue], glowMaterial(R * 3.2, 0.18)));

    // arcs between random points
    var arcEdges = [];
    var arcGroup = new THREE.Group();
    g.add(arcGroup);
    for (i = 0; i < (small ? 9 : 16); i++) {
      var a = pts[Math.floor(rand() * n)], b = pts[Math.floor(rand() * n)];
      if (a.distanceTo(b) < 2) { i--; continue; }
      var mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + a.distanceTo(b) * 0.45);
      var curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      var sp = curve.getPoints(48);
      var ca = i % 3 === 0 ? COLORS.coral : (i % 3 === 1 ? COLORS.green : COLORS.cyan);
      var arcCols = sp.map(function () { return ca; });
      var geo = new THREE.BufferGeometry().setFromPoints(sp);
      var c = new Float32Array(sp.length * 3);
      sp.forEach(function (_, k) { c[k * 3] = ca.r; c[k * 3 + 1] = ca.g; c[k * 3 + 2] = ca.b; });
      geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
      arcGroup.add(new THREE.Line(geo, lineMaterial(0.55)));
      for (var k = 0; k < sp.length - 1; k++) arcEdges.push({ a: sp[k], b: sp[k + 1], ca: arcCols[k], cb: arcCols[k] });
    }
    var pulses = buildPulses(g, arcEdges, small ? 30 : 60, 0.4);

    var ring = new THREE.Mesh(new THREE.TorusGeometry(R * 1.45, 0.01, 6, 200),
      new THREE.MeshBasicMaterial({ color: COLORS.cyan, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending }));
    ring.rotation.x = Math.PI / 2.3;
    g.add(ring);

    g.rotation.z = 0.35;
    return function (t, dt, boost) {
      g.rotation.y += dt * (0.12 + boost);
      pulses(dt * 6);
    };
  }

  // ---------- layout / interaction ----------
  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  var base = { x: 0, y: 0, scale: 1 };
  var visible = true, scrollP = 0, lastScroll = 0, boost = 0;

  function resize() {
    var w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    var halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    if (camera.aspect > 1.15) {
      base.x = halfW * (type === 'helix' ? 0.42 : 0.45);
      base.y = 0;
      base.scale = { helix: 1, molecule: 1, network: 1.4, globe: 1.1 }[type] || 1;
    } else {
      base.x = 0;
      base.y = type === 'helix' ? 0 : 1.6;
      base.scale = { helix: 0.85, molecule: 0.7, network: 0.95, globe: 0.8 }[type] || 0.8;
    }
    root.scale.setScalar(base.scale);
  }

  window.addEventListener('pointermove', function (e) {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    boost = Math.min(1.2, boost + Math.abs(y - lastScroll) * 0.0015);
    lastScroll = y;
    scrollP = Math.min(1, y / Math.max(1, host.clientHeight));
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) loop();
    }).observe(host);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) loop(); });

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(host);
  else window.addEventListener('resize', resize);
  resize();

  var clock = new THREE.Clock();
  var running = false, time = 0;

  function frame() {
    var dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    boost *= 0.94;

    root.position.x = base.x + pointer.x * 0.35;
    root.position.y = base.y + scrollP * 3.2 - pointer.y * 0.25;
    root.rotation.y = pointer.x * 0.22;
    root.rotation.x = pointer.y * 0.12;
    camera.position.x = pointer.x * 0.6;
    camera.position.y = -pointer.y * 0.4;
    camera.lookAt(root.position.x * 0.3, root.position.y * 0.3, 0);

    updateMain(time, dt, boost);
    updateDust(time);
    renderer.domElement.style.opacity = String(1 - scrollP * 0.85);
    renderer.render(scene, camera);
  }

  function loop() {
    if (running || reduced) return;
    running = true;
    clock.getDelta();
    (function tick() {
      if (!visible || document.hidden) { running = false; return; }
      frame();
      requestAnimationFrame(tick);
    })();
  }

  if (reduced) {
    // Render a few frames so the static scene settles, then stop.
    for (var f = 0; f < 3; f++) frame();
    window.addEventListener('resize', function () { resize(); frame(); });
  } else {
    loop();
  }
  host.classList.add('is-ready');
})();
