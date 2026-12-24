// Part 2 Theme 3D Diorama Builders (T09, T11, T13, T14, T15, T16).
// Museum-grade procedural PBR materials, authentic Indian visual metaphors, smooth animations & clean framing.
import { pbrMat, enableShadow, loadSharedTexture } from './materials.js';
import {
  buildMuseumPlinth, buildDetailedTree, buildDetailedHouse,
  buildPillar, buildDhowShip, buildWaterPlane, buildAtmosphereGlow,
} from './props.js';

export const PART2_BUILDERS = {
  // ---------------------------------------------------------------------------
  // T09: The Price Puzzle — Twilight Solar Streetlight OR Mandi Brass Balance
  // ---------------------------------------------------------------------------
  T09(tk, S) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;
    const isStreet = S.k !== undefined || S.tax !== undefined;

    if (isStreet) {
      setAtmosphere('twilight');
      buildMuseumPlinth(THREE, group, {
        w: 15.6, d: 10.4, topKind: 'asphalt', topColor: 0x64748b, topFallback: 0x334155, sideKind: 'basalt', baseColor: 0x0f172a, repeat: [3, 1],
      });
      const k = S.tax ? 10 : (S.k ?? 4);
      const lit = !!S.tax || k >= 6;
      // Sidewalks flanking the village street
      const walkMat = pbrMat(THREE, 'cobble', { color: 0x94a3b8, fallback: 0x64748b, rough: 0.9, repeat: [5, 1] });
      for (const sgn of [-1, 1]) {
        const walk = new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.14, 2.7), walkMat);
        walk.position.set(0, -1.81, sgn * 3.15); walk.receiveShadow = true;
        group.add(walk);
      }
      for (let i = 0; i < 10; i++) {
        const side = i < 5 ? -1 : 1, x = -5.2 + (i % 5) * 2.6;
        const pays = !!S.tax || i < k;
        group.add(buildDetailedHouse(THREE, x, -1.75, side * 3.1, {
          wallCol: pays ? 0xf7e3c3 : 0x64748b,
          roofCol: pays ? 0xb8462a : 0x334155,
          s: 0.92,
          glow: pays,
        }));
      }
      // Sculpted solar streetlamp post with photovoltaic cap & warm volumetric light cone
      const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.78 });
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.42, 12), poleMat);
      base.position.set(0, -1.67, 0);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 4.1, 12), poleMat);
      pole.position.set(0, 0.38, 0); pole.castShadow = true;
      const solarCap = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.72), pbrMat(THREE, 'solar', { color: 0xffffff, fallback: 0x1d4ed8, rough: 0.25, metal: 0.65 }));
      solarCap.position.set(0, 2.86, 0); solarCap.rotation.x = 0.25;
      const lamp = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 18, 14),
        new THREE.MeshStandardMaterial({
          color: lit ? 0xfff3b0 : 0x475569,
          emissive: lit ? 0xfbbf24 : 0x000000,
          emissiveIntensity: lit ? 1.8 : 0,
          roughness: 0.2,
        }),
      );
      lamp.position.set(0, 2.42, 0);
      group.add(base, pole, solarCap, lamp);
      if (lit) {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(4.4, 4.4, 24, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }),
        );
        cone.position.set(0, 0.25, 0);
        group.add(cone);
        const lightPool = new THREE.PointLight(0xffd479, 18, 14, 1.8);
        lightPool.position.set(0, 2.1, 0);
        group.add(lightPool);
      }
      pick(lamp, 'Solar Community Streetlight', 'सौर सामुदायिक स्ट्रीटलाइट');
      addLabel(new THREE.Vector3(0, 3.3, 0), lit ? 'Streetlight ON!' : 'Needs More Payers', lit ? 'बत्ती जली!' : 'अधिक योगदान चाहिए', lit);
      return;
    }

    // Mode 2: Indian Village Mandi Brass Balance Scale
    setAtmosphere('heritage');
    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6, topKind: 'cobble', topColor: 0xf4e3c8, topFallback: 0xd9bf94, sideKind: 'sandstone', repeat: [4, 3],
    });

    const p = S.price ?? 50, eqP = S.eqP ?? 50;
    const tilt = Math.max(-0.32, Math.min(0.32, (p - eqP) / 70));
    const brass = new THREE.MeshStandardMaterial({ color: 0xd4a03a, roughness: 0.26, metalness: 0.86 });
    const darkBrass = new THREE.MeshStandardMaterial({ color: 0x9c6e22, roughness: 0.34, metalness: 0.82 });

    // Ornate carved wooden & brass fulcrum stand
    const standBase = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.48, 0.45, 24), darkBrass);
    standBase.position.set(0, -1.65, 0); standBase.castShadow = true;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 3.65, 18), brass);
    pillar.position.set(0, 0.35, 0); pillar.castShadow = true;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), brass);
    finial.position.set(0, 2.42, 0);
    group.add(standBase, pillar, finial);

    // Tilting beam assembly with twin vertical suspension chains holding crates
    const armLen = 3.55;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(armLen * 2 + 0.6, 0.2, 0.26), brass);
    beam.position.set(0, 2.08, 0);
    beam.rotation.z = tilt;
    beam.castShadow = true;
    group.add(beam);

    const buildPan = (side, colorHex, crateColor, labelEn, labelHi) => {
      const anchorX = side * armLen * Math.cos(tilt);
      const anchorY = 2.08 + side * armLen * Math.sin(tilt);
      const panY = anchorY - 1.95;
      const panGroup = new THREE.Group();

      // 3 crisp suspension rods (chains) connecting crossbeam hook to brass pan rim
      const chainMat = new THREE.MeshStandardMaterial({ color: 0xe2b95b, roughness: 0.3, metalness: 0.9 });
      for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const rx = Math.cos(ang) * 0.92;
        const rz = Math.sin(ang) * 0.92;
        const len = Math.hypot(rx, anchorY - panY, rz);
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, len, 6), chainMat);
        rod.position.set(anchorX + rx * 0.5, (anchorY + panY) * 0.5, rz * 0.5);
        rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-rx, anchorY - panY, -rz).normalize());
        panGroup.add(rod);
      }

      // Hook collar at crossbeam tip
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 16), darkBrass);
      hook.position.set(anchorX, anchorY - 0.04, 0);
      panGroup.add(hook);

      // Curved brass weighing pan
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 0.86, 0.22, 24), new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.34, metalness: 0.45 }));
      pan.position.set(anchorX, panY, 0); pan.castShadow = true; pan.receiveShadow = true;
      panGroup.add(pan);

      // Overflowing wooden mandi crates (tomatoes on Demand side, grain sacks on Supply side)
      const crateMat = pbrMat(THREE, 'wood', { color: 0xb68550, fallback: 0x8c5a34 });
      const itemCount = side < 0
        ? Math.max(1, Math.min(5, Math.round(3 + (eqP - p) / 18)))
        : Math.max(1, Math.min(5, Math.round(3 + (p - eqP) / 18)));
      for (let i = 0; i < itemCount; i++) {
        const bx = anchorX + ((i % 2) - 0.5) * 0.55;
        const bz = (Math.floor(i / 2) - 0.5) * 0.48;
        const by = panY + 0.28 + (i === 4 ? 0.32 : 0);
        const crate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.42), i === 4 ? new THREE.MeshStandardMaterial({ color: crateColor, roughness: 0.65 }) : crateMat);
        crate.position.set(bx, by, bz); crate.castShadow = true;
        panGroup.add(crate);
        // Little produce spheres topping the crate
        const prod = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshStandardMaterial({ color: crateColor, roughness: 0.5 }));
        prod.position.set(bx, by + 0.22, bz);
        panGroup.add(prod);
      }

      group.add(panGroup);
      pick(pan, labelEn, labelHi);
      return { anchorX, panY };
    };

    const left = buildPan(-1, 0xc2410c, 0xef4444, 'Buyer Demand Crates', 'खरीदार माँग टोकरी');
    const right = buildPan(1, 0x1d4ed8, 0xfbbf24, 'Seller Supply Sacks', 'विक्रेता पूर्ति बोरे');

    // Background striped Mandi stall awnings for rich Indian bazaar atmosphere
    for (const [sx, sz] of [[-5.1, -3.2], [5.1, -3.2]]) {
      group.add(buildDetailedHouse(THREE, sx, -1.88, sz, { wallCol: 0xf4e3c6, roofCol: 0xb8522d, s: 0.92, glow: true, awningCol: 0xffffff }));
    }

    const eqOk = Math.abs(p - eqP) <= 3;
    animated.push({
      fn: (t) => { beam.rotation.z = tilt + Math.sin(t * 2.0) * 0.012; },
    });
    addLabel(new THREE.Vector3(left.anchorX, left.panY + 1.0, 0), 'Demand (Buyers)', 'माँग (खरीदार)');
    addLabel(new THREE.Vector3(right.anchorX, right.panY + 1.0, 0), 'Supply (Sellers)', 'पूर्ति (विक्रेता)');
    addLabel(new THREE.Vector3(0, 3.0, 0), eqOk ? `Equilibrium ₹${Math.round(p)}` : `Price ₹${Math.round(p)}`, eqOk ? `संतुलन ₹${Math.round(p)}` : `कीमत ₹${Math.round(p)}`, eqOk);
  },

  // ---------------------------------------------------------------------------
  // T11: Life on Earth — Sacred Sal-Forest, Watchtower & Firebreak Biosphere
  // ---------------------------------------------------------------------------
  T11(tk, S) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;
    const isFire = S.wind !== undefined || S.humidity !== undefined;
    const highRisk = isFire && ((S.temp ?? 30) > 35 || (S.humidity ?? 50) < 35 || (S.wind ?? 15) > 25);
    setAtmosphere(highRisk ? 'arid' : 'forest');

    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6,
      topKind: highRisk ? 'dryGrass' : 'moss',
      topColor: highRisk ? 0xd9bf84 : 0xffffff,
      topFallback: highRisk ? 0x9b844f : 0x3f8f4e,
      sideKind: 'soil', repeat: [3, 2],
    });

    // Ancient Sacred Grove mossy megalithic stone circle
    const stoneMat = pbrMat(THREE, 'granite', { color: 0xa8a29e, fallback: 0x78716c, rough: 0.92, bump: 0.07 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), stoneMat);
      st.scale.set(0.85, 1.35, 0.72);
      st.position.set(Math.cos(a) * 1.95, -1.62, Math.sin(a) * 1.95 - 0.3);
      st.castShadow = true;
      group.add(st);
    }
    const altar = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.32, 8), stoneMat);
    altar.position.set(0, -1.72, -0.3); altar.receiveShadow = true;
    group.add(altar);

    // Optional visible firebreak soil clearing strip
    if (S.firebreak) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 10.2), pbrMat(THREE, 'sand', { color: 0xd9b37c, fallback: 0xb88f5a }));
      strip.position.set(2.8, -1.84, 0); strip.receiveShadow = true;
      group.add(strip);
      pick(strip, 'Cleared Firebreak Strip', 'अग्नि-रोधी खाली पट्टी');
    }

    // Dynamic forest canopy (responds directly to harvest/stock0 & firebreak)
    const forestRatio = Math.max(0.22, Math.min(1, 1 - ((S.harvest ?? 40) / 180)));
    const count = Math.round(forestRatio * 18);
    for (let i = 0; i < count; i++) {
      const ang = i * 2.39996;
      const rad = 2.4 + Math.sqrt(i + 1) * 1.15;
      const tx = Math.cos(ang) * rad * 1.12;
      const tz = Math.sin(ang) * rad * 0.78;
      if (Math.abs(tx) > 6.6 || Math.abs(tz) > 4.2 || tz > 2.2) continue;
      if (S.firebreak && Math.abs(tx - 2.8) < 0.85) continue;
      if (Math.hypot(tx - 4.9, tz + 2.4) < 1.35) continue;
      const kind = i % 5 === 0 ? 'banyan' : i % 3 === 0 ? 'pine' : 'sal';
      group.add(buildDetailedTree(THREE, tx, -1.88, tz, { s: 0.72 + (i % 3) * 0.16, kind, col: highRisk ? 0x808c3e : (i % 2 ? 0x1b5e20 : 0x2e7d32) }));
    }

    // Sparkling forest stream
    const stream = buildWaterPlane(THREE, 15.2, 1.35, { color: 0x0ea5e9, opacity: 0.88, y: -1.8, x: 0, z: 3.15, repeat: [5, 1] });
    group.add(stream);

    // Timber Forest Watchtower with stone footings, X-braced legs, deck, railing & peaked roof
    const tw = new THREE.Group();
    const woodMat = pbrMat(THREE, 'wood', { color: 0x8c5a34, fallback: 0x704224 });
    const footMat = pbrMat(THREE, 'granite', { color: 0xb0aba2, fallback: 0x78716c });
    for (const [lx, lz] of [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.28), footMat);
      foot.position.set(lx, 0.11, lz); tw.add(foot);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.0, 8), woodMat);
      leg.position.set(lx, 1.5, lz); tw.add(leg);
    }
    for (const [by, rot] of [[1.1, 0.72], [1.1, -0.72], [2.1, 0.72], [2.1, -0.72]]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.06), woodMat);
      brace.position.set(0, by, 0.55); brace.rotation.z = rot; tw.add(brace);
    }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.14, 1.65), woodMat);
    deck.position.y = 3.0;
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.42, 1.65), new THREE.MeshStandardMaterial({ color: 0xa16207, wireframe: true }));
    rail.position.y = 3.28;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.38, 0.9, 4), pbrMat(THREE, 'terracotta', { color: 0xc2410c, fallback: 0x9a3412 }));
    roof.position.y = 4.25; roof.rotation.y = Math.PI / 4;
    for (const [lx, lz] of [[-0.68, -0.68], [0.68, -0.68], [-0.68, 0.68], [0.68, 0.68]]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 6), woodMat);
      post.position.set(lx, 3.5, lz); tw.add(post);
    }
    tw.add(deck, rail, roof);
    tw.position.set(4.9, -1.88, -2.4);
    enableShadow(tw);
    group.add(tw);
    pick(tw, 'Biosphere Watchtower', 'वन निरीक्षण मीनार');

    if (highRisk) {
      const ember = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.0, 10), new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.5 }));
      ember.position.set(-4.2, -1.38, 0.8);
      group.add(ember);
      animated.push({ fn: (t) => { ember.scale.y = 0.85 + Math.sin(t * 8) * 0.25; } });
    }
    animated.push({ fn: (t) => { if (stream.userData.waterMap) stream.userData.waterMap.offset.x = (t * 0.14) % 1; } });

    addLabel(new THREE.Vector3(0, -0.2, -0.3), 'Sacred Sal Grove', 'पवित्र साल देव-वन', true);
    addLabel(new THREE.Vector3(4.9, 2.75, -2.4), 'Biosphere Watch', 'जैवमंडल सुरक्षा');
    if (S.firebreak) addLabel(new THREE.Vector3(2.8, -0.4, 0), 'Firebreak', 'अग्नि-रोधी पट्टी');
  },

  // ---------------------------------------------------------------------------
  // T13: India and the World-I — Museum-Grade Natural Earth Trade Globe
  // ---------------------------------------------------------------------------
  T13(tk) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;
    setAtmosphere('space');

    const radius = 3.55;
    const globeMat = new THREE.MeshStandardMaterial({ color: 0x1b6285, roughness: 0.72, metalness: 0.08 });
    const globe = new THREE.Mesh(new THREE.SphereGeometry(radius, 56, 36), globeMat);
    globe.position.y = -0.3;
    // Rotate so India & the entire Indian Ocean crossroads face dead-center front
    globe.rotation.y = -2.35;
    group.add(globe);
    loadSharedTexture(THREE, 'assets/images/globe-world.svg', (tex) => {
      globeMat.map = tex; globeMat.color.setHex(0xffffff); globeMat.needsUpdate = true; tk.api.invalidate();
    });

    // Subtle Fresnel atmospheric glow halo
    const halo = buildAtmosphereGlow(THREE, radius * 1.08, 0x38bdf8, 0.72);
    halo.position.y = -0.3;
    group.add(halo);

    // Ornate brass equatorial & meridian armillary rings
    const brass = new THREE.MeshStandardMaterial({ color: 0xd4a03a, roughness: 0.25, metalness: 0.88 });
    const eqRing = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.52, 0.04, 10, 84), brass);
    eqRing.rotation.x = Math.PI / 2 - 0.12; eqRing.position.y = -0.3;
    const merRing = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.8, 0.032, 10, 84), brass);
    merRing.rotation.y = 0.5; merRing.position.y = -0.3;
    group.add(eqRing, merRing);

    const latLonToVec = (lat, lon, r = radius + 0.08) => {
      const phi = (lon + 180) * (Math.PI / 180);
      const theta = (90 - lat) * (Math.PI / 180);
      const v = new THREE.Vector3(-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta));
      v.applyAxisAngle(new THREE.Vector3(0, 1, 0), globe.rotation.y);
      v.multiplyScalar(r);
      v.y -= 0.3;
      return v;
    };

    const india = latLonToVec(15, 76);
    const lothal = latLonToVec(22, 72);
    const redSea = latLonToVec(14, 42);
    const suvarna = latLonToVec(4, 103);

    const pinMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.75, metalness: 0.5, roughness: 0.25 });
    for (const [pt, en, hi] of [
      [india, 'Indian Ports (Muziris, Tamralipti)', 'भारतीय बंदरगाह'],
      [redSea, 'Red Sea & Africa', 'लाल सागर व अफ़्रीका'],
      [suvarna, 'Suvarnabhumi (SE Asia)', 'दक्षिण-पूर्व एशिया'],
    ]) {
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), pinMat);
      pin.position.copy(pt);
      group.add(pin);
      pick(pin, en, hi);
    }

    const makeArc = (a, b, lift = 0.85) => {
      const mid = a.clone().add(b).multiplyScalar(0.5);
      mid.y += 0.3; mid.normalize().multiplyScalar(radius + lift); mid.y -= 0.3;
      return new THREE.QuadraticBezierCurve3(a, mid, b);
    };
    const arcWest = makeArc(lothal, redSea, 0.88);
    const arcEast = makeArc(india, suvarna, 0.88);
    const arcMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    group.add(
      new THREE.Mesh(new THREE.TubeGeometry(arcWest, 32, 0.048, 8, false), arcMat),
      new THREE.Mesh(new THREE.TubeGeometry(arcEast, 32, 0.048, 8, false), arcMat),
    );

    const shipW = buildDhowShip(THREE, 0.96, 0xfef3c7);
    const shipE = buildDhowShip(THREE, 0.96, 0xffe4b5);
    group.add(shipW, shipE);
    animated.push({
      fn: (t) => {
        shipW.position.copy(arcWest.getPoint((t * 0.2) % 1));
        shipE.position.copy(arcEast.getPoint((t * 0.22 + 0.35) % 1));
      },
    });

    addLabel(india.clone().add(new THREE.Vector3(0, 0.55, 0)), 'India Crossroads', 'भारतीय व्यापार संगम', true);
    addLabel(redSea.clone().add(new THREE.Vector3(-0.3, 0.55, 0)), 'Red Sea & Africa', 'लाल सागर व अफ़्रीका');
    addLabel(suvarna.clone().add(new THREE.Vector3(0.3, -0.45, 0)), 'SE Asia (Suvarnabhumi)', 'दक्षिण-पूर्व एशिया');
  },

  // ---------------------------------------------------------------------------
  // T14: Authority — Monumental Constitutional Courthouse & Brass Scales of Justice
  // ---------------------------------------------------------------------------
  T14(tk, S) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;
    setAtmosphere('civic');

    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6, topKind: 'marble', topColor: 0xf5efe4, topFallback: 0xe6d5b8, sideKind: 'sandstone', repeat: [3, 2],
    });

    const active = S.escalated ? 2 : 1;
    const sandMat = pbrMat(THREE, 'sandstone', { color: 0xebd0a8, fallback: 0xc9a070, rough: 0.78 });
    const marbleMat = pbrMat(THREE, 'marble', { color: 0xf8f4ec, fallback: 0xe5dfd3, rough: 0.4 });
    const activeMat = pbrMat(THREE, 'redSandstone', { color: 0xe29268, fallback: 0xb45309, rough: 0.72 });

    const tiers = [
      [11.2, 0.75, 7.2, -1.5, 'Local Gram Sabha / Ward', 'ग्राम सभा / वार्ड'],
      [8.2, 0.75, 5.2, -0.75, 'District / High Court', 'ज़िला / उच्च न्यायालय'],
      [5.4, 0.75, 3.6, 0.0, 'Constitutional Apex', 'संवैधानिक शीर्ष'],
    ];
    tiers.forEach(([w, h, d, y, en, hi], i) => {
      const step = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), i <= active ? activeMat : sandMat);
      step.position.set(0, y, 0); step.castShadow = true; step.receiveShadow = true;
      group.add(step);
      pick(step, en, hi);
    });

    for (const px of [-2.2, -1.1, 1.1, 2.2]) {
      group.add(buildPillar(THREE, px, 0.37, 1.35, 1.75, 0.14, 'marble', 0xf8f4ec));
    }
    const pediment = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.24, 1.0), marbleMat);
    pediment.position.set(0, 2.38, 1.35); pediment.castShadow = true;
    group.add(pediment);

    const brass = new THREE.MeshStandardMaterial({ color: 0xdca538, roughness: 0.22, metalness: 0.9 });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 3.1, 16), brass);
    rod.position.set(0, 1.9, -0.2); rod.castShadow = true;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 0.18), brass);
    const tilt = S.escalated ? 0 : 0.09;
    arm.position.set(0, 3.35, -0.2); arm.rotation.z = tilt; arm.castShadow = true;
    const pivot = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), brass);
    pivot.position.set(0, 3.45, -0.2);
    group.add(rod, arm, pivot);

    for (const sgn of [-1, 1]) {
      const ax = sgn * 2.15 * Math.cos(tilt);
      const ay = 3.35 + sgn * 2.15 * Math.sin(tilt);
      const py = ay - 1.15;
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const rx = Math.cos(a) * 0.65, rz = Math.sin(a) * 0.65;
        const len = Math.hypot(rx, ay - py, rz);
        const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, len, 6), brass);
        chain.position.set(ax + rx * 0.5, (ay + py) * 0.5, -0.2 + rz * 0.5);
        chain.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-rx, ay - py, -rz).normalize());
        group.add(chain);
      }
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.62, 0.14, 20), brass);
      pan.position.set(ax, py, -0.2); pan.castShadow = true;
      group.add(pan);
    }

    animated.push({ fn: (t) => { arm.rotation.z = tilt + Math.sin(t * 1.4) * 0.015; } });
    addLabel(new THREE.Vector3(0, 4.05, -0.2), S.escalated ? 'Balanced Rule of Law' : 'Review & Appeal', S.escalated ? 'कानून का शासन व न्याय' : 'समीक्षा व अपील', true);
    addLabel(new THREE.Vector3(0, -1.0, 3.4), 'Citizens & Local Sabha', 'नागरिक व ग्राम सभा');
  },

  // ---------------------------------------------------------------------------
  // T15: From Ideas to Startups — Solar Craft Studio & Glass Break-Even Towers
  // ---------------------------------------------------------------------------
  T15(tk, S) {
    const { THREE, group, addLabel, pick, setAtmosphere } = tk;
    setAtmosphere('daylight');

    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6, topKind: 'marble', topColor: 0xeef4fc, topFallback: 0xdbeafe, sideKind: 'basalt', baseColor: 0x334155, repeat: [3, 2],
    });

    const shop = buildDetailedHouse(THREE, -3.9, -1.88, 0.2, {
      wallCol: 0xfef3c7, roofCol: 0x0369a1, s: 1.55, glow: true, awningCol: 0xffffff,
    });
    group.add(shop);
    // Flush-mounted rooftop solar panel resting squarely on front roof slope
    const solar = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 0.08, 1.02),
      pbrMat(THREE, 'solar', { color: 0xffffff, fallback: 0x1d4ed8, rough: 0.22, metal: 0.65 }),
    );
    solar.position.set(-3.9, -0.1, 0.62); solar.rotation.x = 0.58; solar.castShadow = true;
    group.add(solar);
    pick(solar, 'Rooftop Solar Craft Studio', 'सौर शिल्प स्टॉल');

    const units = S.units ?? 120, price = S.price ?? 40;
    const rev = (units * price) / 2000;
    const cost = ((S.fixed ?? 1500) + units * (S.varCost ?? 25)) / 2000;
    const revH = Math.max(0.45, Math.min(4.8, rev));
    const costH = Math.max(0.45, Math.min(4.8, cost));
    const profit = units * price - ((S.fixed ?? 1500) + units * (S.varCost ?? 25));

    const glassMat = new THREE.MeshStandardMaterial({ color: 0xcbe6ff, transparent: true, opacity: 0.3, roughness: 0.08, metalness: 0.32, depthWrite: false });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd4a03a, metalness: 0.85, roughness: 0.26 });
    for (const [x, h, col, en, hi] of [
      [1.3, revH, 0x16a34a, 'Sales Revenue Tower', 'बिक्री आय स्तंभ'],
      [4.1, costH, 0xdc2626, 'Total Cost Tower', 'कुल लागत स्तंभ'],
    ]) {
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 5.0, 24), glassMat);
      sleeve.position.set(x, 0.62, 0.2);
      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(0.86, 0.86, h, 24),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.32, emissive: col, emissiveIntensity: 0.14 }),
      );
      core.position.set(x, -1.88 + h / 2, 0.2); core.castShadow = true;
      const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(1.14, 1.18, 0.16, 24), rimMat);
      baseRing.position.set(x, -1.8, 0.2);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.16, 24), rimMat);
      cap.position.set(x, -1.88 + 5.08, 0.2);
      group.add(baseRing, core, sleeve, cap);
      pick(core, en, hi);
    }

    const beBar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 0.14), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.35, metalness: 0.85, roughness: 0.22 }));
    beBar.position.set(2.7, -1.88 + costH, 1.28);
    group.add(beBar);

    addLabel(new THREE.Vector3(-3.9, 1.35, 0.2), 'Solar Craft Stall', 'सौर शिल्प स्टॉल');
    addLabel(new THREE.Vector3(1.3, 3.6, 0.2), profit >= 0 ? 'Revenue (Profit)' : 'Revenue', profit >= 0 ? 'आय (लाभ)' : 'आय', profit >= 0);
    addLabel(new THREE.Vector3(4.1, 3.6, 0.2), 'Total Cost', 'कुल लागत');
  },

  // ---------------------------------------------------------------------------
  // T16: Smart Ways to Manage Your Finances — Glass Coin Jars & Compounding Tree
  // ---------------------------------------------------------------------------
  T16(tk, S) {
    const { THREE, group, addLabel, pick, setAtmosphere } = tk;
    setAtmosphere('civic');

    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6, topKind: 'marble', topColor: 0xf6f8fb, topFallback: 0xf1f5f9, sideKind: 'basalt', baseColor: 0x334155, repeat: [3, 2],
    });

    const inc = S.income ?? 20000;
    const needs = Math.min(1, (S.needs ?? 11000) / Math.max(1, inc));
    const wants = Math.min(1, (S.wants ?? 5000) / Math.max(1, inc));
    const save = Math.max(0.05, 1 - needs - wants);

    const glassMat = new THREE.MeshStandardMaterial({ color: 0xe2f0ff, transparent: true, opacity: 0.26, roughness: 0.08, metalness: 0.22, depthWrite: false });
    const lidMat = new THREE.MeshStandardMaterial({ color: 0xd4a03a, roughness: 0.24, metalness: 0.9 });

    const jars = [
      [-4.4, needs, 0x0284c7, 'Needs', 'आवश्यकताएँ'],
      [0, wants, 0xd97706, 'Wants', 'इच्छाएँ'],
      [4.4, save, 0x16a34a, 'Savings', 'बचत'],
    ];
    for (const [x, frac, col, en, hi] of jars) {
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 3.6, 28), glassMat);
      glass.position.set(x, -0.08, 0.4);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.24, 0.34, 28), glassMat);
      neck.position.set(x, 1.88, 0.4);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 0.26, 28), lidMat);
      lid.position.set(x, 2.15, 0.4); lid.castShadow = true;

      // Stacked metallic coins inside glass jar
      const coinMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.28, metalness: 0.65 });
      const totalH = Math.max(0.28, frac * 3.3);
      const stackN = Math.max(2, Math.round(totalH / 0.24));
      const discH = totalH / stackN;
      for (let i = 0; i < stackN; i++) {
        const coin = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, discH * 0.84, 24), coinMat);
        coin.position.set(x, -1.88 + discH * (i + 0.5), 0.4);
        coin.castShadow = true;
        group.add(coin);
        if (i === stackN - 1) pick(coin, en, hi);
      }

      group.add(glass, neck, lid);
      addLabel(new THREE.Vector3(x, 2.75, 0.4), `${en} ${Math.round(frac * 100)}%`, `${hi} ${Math.round(frac * 100)}%`, en === 'Savings');
    }

    // Compounding golden tree + civic tax-funded clinic/school
    if (S.years || S.tax || S.principal) {
      const yrsScale = 0.95 + Math.min(0.65, ((S.years ?? 8) / 25) * 0.65);
      group.add(buildDetailedTree(THREE, -1.2, -1.88, -3.25, { s: yrsScale, kind: 'gold' }));
      group.add(buildDetailedHouse(THREE, 4.4, -1.88, -3.25, { wallCol: 0xfef3c7, roofCol: 0x0284c7, s: 1.02, glow: true }));
    }
  },
};
