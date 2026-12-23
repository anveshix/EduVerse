// Part 1 Theme 3D Diorama Builders (T01, T03, T05, T06, T07, T08).
// Museum-grade procedural PBR materials, authentic Indian architecture & terrain, smooth animations & real control bindings.
import { pbrMat, enableShadow, loadSharedTexture } from './materials.js';
import {
  buildMuseumPlinth, buildDetailedTree, buildDetailedHouse,
  buildCloudCluster, buildPillar, buildDhowShip, buildWaterPlane,
  buildArrow3d, buildAtmosphereGlow,
} from './props.js';

export const PART1_BUILDERS = {
  // ---------------------------------------------------------------------------
  // T01: Understanding Social Science — Interconnected Indian Valley Island
  // ---------------------------------------------------------------------------
  T01(tk, S) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;
    const shock = !!S.shock;
    setAtmosphere(shock ? 'arid' : 'daylight');

    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6,
      topKind: shock ? 'dryGrass' : 'grass',
      topColor: shock ? 0xe5d39a : 0xffffff,
      topFallback: shock ? 0xb59c5c : 0x5ca05b,
      sideKind: 'soil',
      repeat: [3, 2],
    });

    // Sculpted jagged multi-peak mountain range with green foothills & snow caps (Geography)
    const hillGroup = new THREE.Group();
    const rockMat = pbrMat(THREE, shock ? 'sandstone' : 'granite', { color: shock ? 0xc29e6d : 0x8a8376, fallback: 0x7c7565, rough: 0.92, repeat: [2, 2], bump: 0.08 });
    const hillCapMat = pbrMat(THREE, shock ? 'dryGrass' : 'moss', { color: 0xffffff, fallback: 0x4d8b55, rough: 0.88, repeat: [2, 2] });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.65 });
    const peaks = [
      [-4.9, -2.25, 2.35, 3.8, 7, 0.4],
      [-3.15, -2.9, 1.85, 2.85, 6, 1.1],
      [-6.05, -1.3, 1.55, 2.25, 6, 0.7],
    ];
    for (const [px, pz, rad, h, seg, rot] of peaks) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(rad, h, seg), rockMat);
      m.position.set(px, -1.88 + h / 2, pz); m.rotation.y = rot;
      hillGroup.add(m);
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.66, rad * 1.06, h * 0.34, seg), hillCapMat);
      skirt.position.set(px, -1.88 + h * 0.17, pz); skirt.rotation.y = rot;
      hillGroup.add(skirt);
      if (!shock && h > 2.5) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.36, h * 0.35, seg), snowMat);
        cap.position.set(px, -1.88 + h * 0.84, pz); cap.rotation.y = rot;
        hillGroup.add(cap);
      }
    }
    enableShadow(hillGroup);
    group.add(hillGroup);
    pick(hillGroup, 'Place & Plateau Hills', 'स्थान व पठारी पहाड़ियाँ');

    // Curving terraced river channel + stone ghats + arched footbridge (Resources)
    const riverW = shock ? 0.95 : 1.75;
    const river = buildWaterPlane(THREE, 15.6, riverW, {
      color: shock ? 0x60a5fa : 0x0ea5e9,
      opacity: shock ? 0.78 : 0.88,
      y: -1.8, x: 0, z: 0.65, repeat: [5, 1],
    });
    group.add(river);
    // Stone river banks
    const bankMat = pbrMat(THREE, 'cobble', { color: 0xd8c8ae, fallback: 0xa8987c, rough: 0.9, repeat: [6, 1] });
    for (const sgn of [-1, 1]) {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.14, 0.34), bankMat);
      bank.position.set(0, -1.84, 0.65 + sgn * (riverW * 0.5 + 0.15));
      bank.receiveShadow = true;
      group.add(bank);
    }
    // Arched stone bridge connecting civic & market sides
    const bridgeMat = pbrMat(THREE, 'sandstone', { color: 0xe6d4b8, fallback: 0xc2a878, rough: 0.82 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.16, riverW + 1.0), bridgeMat);
    deck.position.set(0.3, -1.48, 0.65); deck.castShadow = true; deck.receiveShadow = true;
    group.add(deck);
    for (const bx of [-0.32, 0.92]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, riverW + 0.95), bridgeMat);
      rail.position.set(bx, -1.3, 0.65); rail.castShadow = true;
      group.add(rail);
    }
    pick(river, 'River & Water Resources', 'नदी व जल संसाधन');

    // Gram Sabha Octagonal Mandap Pavilion (Institutions) under majestic Banyan tree
    const sabha = new THREE.Group();
    const dais = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.58, 0.32, 8),
      pbrMat(THREE, 'marble', { color: 0xf4ede0, fallback: 0xe2d6c0, rough: 0.55 }),
    );
    dais.position.y = 0.16;
    sabha.add(dais);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      sabha.add(buildPillar(THREE, Math.cos(a) * 1.12, 0.32, Math.sin(a) * 1.12, 1.05, 0.085, 'redSandstone', 0xdf9f80));
    }
    const dome = new THREE.Mesh(
      new THREE.ConeGeometry(1.62, 0.88, 8),
      pbrMat(THREE, 'terracotta', { color: 0x7e3fa0, fallback: 0x7b3fa0, rough: 0.68, repeat: [2, 1] }),
    );
    dome.position.y = 1.92;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.24 }));
    finial.position.y = 2.42;
    sabha.add(dome, finial);
    sabha.position.set(-1.3, -1.88, -2.15);
    enableShadow(sabha);
    group.add(sabha);
    pick(sabha, 'Institutions (Gram Sabha)', 'संस्थाएँ (ग्राम सभा)');

    group.add(buildDetailedTree(THREE, -3.55, -1.88, -1.85, { s: 1.08, kind: 'banyan', col: shock ? 0x808c46 : 0x2d7a36 }));
    group.add(buildDetailedTree(THREE, -6.2, -1.88, 2.3, { s: 0.9, kind: 'pine' }));
    group.add(buildDetailedTree(THREE, 5.7, -1.88, -2.35, { s: 1.0, kind: 'sal', col: shock ? 0x7d8a42 : 0x35823d }));
    group.add(buildDetailedTree(THREE, -1.6, -1.88, 3.0, { s: 0.85, kind: 'palm', col: 0x2f853c }));

    // Carved Sanchi-style Red Sandstone Torana Heritage Arch (Time / History)
    const torana = new THREE.Group();
    const tMat = pbrMat(THREE, 'redSandstone', { color: 0xdf8f6c, fallback: 0xb5651d, rough: 0.8, repeat: [1, 2], bump: 0.05 });
    for (const tx of [-0.72, 0.72]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.15, 0.28), tMat);
      col.position.set(tx, 1.08, 0);
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.46), tMat);
      base.position.set(tx, 0.11, 0);
      torana.add(col, base);
    }
    for (const ty of [1.55, 1.98]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.18, 0.26), tMat);
      beam.position.set(0, ty, 0);
      torana.add(beam);
    }
    const archCrest = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 20), new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.8, roughness: 0.3 }));
    archCrest.position.set(0, 2.34, 0);
    torana.add(archCrest);
    torana.position.set(3.2, -1.88, -2.3);
    enableShadow(torana);
    group.add(torana);
    pick(torana, 'Heritage Arch (History)', 'ऐतिहासिक तोरण द्वार (इतिहास)');

    // Village Homes & Colorful Market Haat Stalls (People & Economics)
    const h1 = buildDetailedHouse(THREE, 4.75, -1.88, 2.55, { wallCol: 0xf4e3c6, roofCol: 0xb8462a, s: 1.08, glow: !shock, awningCol: 0xffffff });
    const h2 = buildDetailedHouse(THREE, 2.65, -1.88, 2.95, { wallCol: 0xedd6b5, roofCol: 0xc26a1d, s: 0.96, glow: true, awningCol: 0xfef3c7 });
    const stallMat = pbrMat(THREE, 'awning', { color: 0xffffff, fallback: 0xc2410c, rough: 0.8, repeat: [2, 1], bump: 0 });
    const stall = new THREE.Group();
    const sTop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.95), stallMat);
    sTop.position.y = 0.85; sTop.rotation.x = 0.12;
    const sTable = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.36, 0.65), pbrMat(THREE, 'wood', { color: 0x9c6e42, fallback: 0x7a502c }));
    sTable.position.y = 0.18;
    stall.add(sTop, sTable);
    stall.position.set(-4.1, -1.88, 2.85);
    enableShadow(stall);
    group.add(h1, h2, stall);
    pick(h1, 'Market & Village Homes', 'बाज़ार व गाँव के घर');

    // Drifting clouds
    const c1 = buildCloudCluster(THREE, -4.0, 2.8, -2.5, 0.95, shock ? 0xf3e8d2 : 0xffffff, shock ? 0.45 : 0.88);
    const c2 = buildCloudCluster(THREE, 2.8, 3.0, -1.2, 0.8, 0xf8fafc, 0.78);
    group.add(c1, c2);

    // Subtle floating golden focus beacon ring over selected lens/place
    const focusMap = {
      people: [4.75, 0.45, 2.55], place: [-4.6, 2.95, -2.1], time: [3.2, 1.35, -2.3],
      resources: [0.3, -0.45, 0.65], institutions: [-1.3, 1.15, -2.15], decisions: [0.3, 0.85, 0],
      varanasi: [0.3, -0.3, 0.65], leh: [-4.6, 2.95, -2.1], ranchi: [-2.8, 1.1, -2.4],
      chotanagpur: [-2.8, 1.1, -2.4], sundarbans: [4.75, 0.45, 2.55], bengaluru: [2.65, 0.45, 2.95],
    };
    const bp = focusMap[S.focus || S.place || 'decisions'] || [0.3, 0.85, 0];
    const beacon = new THREE.Group();
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.2 }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 8, 24), new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 }));
    ring.rotation.x = Math.PI / 2;
    beacon.add(gem, ring);
    beacon.position.set(bp[0], bp[1], bp[2]);
    group.add(beacon);

    animated.push({
      fn: (t) => {
        beacon.position.y = bp[1] + Math.sin(t * 2.8) * 0.18;
        gem.rotation.y = t * 1.6;
        c1.position.x = -4.0 + Math.sin(t * 0.25) * 1.2;
        c2.position.x = 2.8 + Math.cos(t * 0.22) * 0.95;
        if (river.userData.waterMap) river.userData.waterMap.offset.x = (t * 0.12) % 1;
      },
    });

    addLabel(new THREE.Vector3(-4.6, 2.45, -2.1), 'Hills & Climate', 'पहाड़ व जलवायु');
    addLabel(new THREE.Vector3(-1.3, 1.0, -2.15), 'Gram Sabha', 'ग्राम सभा');
    addLabel(new THREE.Vector3(3.2, 0.9, -2.3), 'Heritage Arch', 'ऐतिहासिक द्वार');
    addLabel(new THREE.Vector3(3.8, 0.2, 2.8), 'Market & Homes', 'बाज़ार व बस्ती');
  },

  // ---------------------------------------------------------------------------
  // T03: Atmosphere & Climate — 5 Subject-Aligned Dynamic Modes
  // ---------------------------------------------------------------------------
  T03(tk, S) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;

    // Mode 1: T03.L1 Atmosphere Cutaway Globe
    if (S.alt !== undefined) {
      setAtmosphere('space');
      const earthMat = new THREE.MeshStandardMaterial({ color: 0x2a7b9b, roughness: 0.72, metalness: 0.08 });
      const earth = new THREE.Mesh(new THREE.SphereGeometry(2.35, 48, 32), earthMat);
      earth.position.y = -0.55;
      earth.rotation.y = -2.2;
      group.add(earth);
      loadSharedTexture(THREE, 'assets/images/globe-world.svg', (tex) => {
        earthMat.map = tex; earthMat.color.setHex(0xffffff); earthMat.needsUpdate = true; tk.api.invalidate();
      });
      group.add(buildAtmosphereGlow(THREE, 2.6, 0x38bdf8, 0.72).translateY(-0.55));

      const shells = [
        [2.75, 0x38bdf8, 0.16, 'Troposphere (0–12 km)', 'क्षोभमंडल'],
        [3.35, 0x06b6d4, 0.13, 'Stratosphere & Ozone (12–50 km)', 'समतापमंडल व ओज़ोन'],
        [3.95, 0x818cf8, 0.10, 'Mesosphere (50–85 km)', 'मध्यमंडल'],
        [4.55, 0xf472b6, 0.07, 'Thermosphere (85+ km)', 'तापमंडल'],
      ];
      for (const [r, col, op, en, hi] of shells) {
        const sh = new THREE.Mesh(
          new THREE.SphereGeometry(r, 32, 20),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, side: THREE.FrontSide }),
        );
        sh.position.y = -0.55;
        group.add(sh);
        pick(sh, en, hi);
      }
      // Equatorial ozone belt ring
      const ozoneRing = new THREE.Mesh(
        new THREE.TorusGeometry(3.35, 0.045, 8, 64),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.7 }),
      );
      ozoneRing.rotation.x = Math.PI / 2; ozoneRing.position.y = -0.55;
      group.add(ozoneRing);

      // Sounding balloon / probe at exact altitude S.alt
      const probeY = -0.55 + 2.45 + Math.min(2.35, (S.alt / 100) * 2.35);
      const probe = new THREE.Group();
      const balloon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xf59e0b, emissiveIntensity: 0.75, roughness: 0.3 }));
      const beacon = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.025, 8, 24), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
      beacon.rotation.x = Math.PI / 2;
      probe.add(balloon, beacon);
      probe.position.set(0, probeY, 0);
      group.add(probe);

      animated.push({ fn: (t) => { earth.rotation.y = -2.2 + t * 0.07; beacon.rotation.z = t * 1.4; } });
      addLabel(new THREE.Vector3(0, probeY + 0.52, 0), `Probe ${S.alt} km`, `जाँच यान ${S.alt} किमी`, true);
      addLabel(new THREE.Vector3(3.35, -0.45, 0.8), 'Ozone Belt', 'ओज़ोन परत');
      return;
    }

    // Mode 2: T03.L4 Coastal Land–Sea Breeze (hour, cloud)
    if (S.hour !== undefined) {
      const isDay = S.hour >= 6 && S.hour <= 18;
      const cloudAmt = S.cloud ?? 0.2;
      setAtmosphere(isDay ? (cloudAmt > 0.6 ? 'monsoon' : 'daylight') : 'twilight');

      buildMuseumPlinth(THREE, group, {
        w: 15.6, d: 10.4, topKind: null, topFallback: 0x3b6a8c, sideKind: 'soil',
      });
      // Sea half (left)
      const sea = buildWaterPlane(THREE, 7.9, 10.3, { color: isDay ? 0x0284c7 : 0x0f3b66, opacity: 0.92, y: -1.78, x: -3.85, z: 0, repeat: [3, 3] });
      group.add(sea);
      // Sandy beach & lush coastal hill (right)
      const beach = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 10.3), pbrMat(THREE, 'sand', { color: 0xf3dca8, fallback: 0xe6cf93, rough: 0.9, repeat: [1, 3] }));
      beach.position.set(0.95, -1.82, 0); beach.receiveShadow = true;
      const land = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.42, 10.3), pbrMat(THREE, 'grass', { color: 0xffffff, fallback: 0x5ca05b, rough: 0.88, repeat: [2, 3] }));
      land.position.set(4.85, -1.72, 0); land.receiveShadow = true;
      group.add(beach, land);
      group.add(buildDetailedHouse(THREE, 4.4, -1.5, 1.2, { glow: !isDay, s: 1.05 }));
      group.add(buildDetailedTree(THREE, 2.5, -1.5, -2.0, { s: 1.0, kind: 'palm' }));
      group.add(buildDetailedTree(THREE, 6.1, -1.5, -2.2, { s: 1.05, kind: 'sal' }));
      const boat = buildDhowShip(THREE, 1.35, 0xfef3c7);
      boat.position.set(-4.2, -1.72, 1.2);
      group.add(boat);

      // Sun or Moon orb arcing with S.hour
      const frac = isDay ? (S.hour - 6) / 12 : ((S.hour + 6) % 24) / 12;
      const orbX = -5.8 + frac * 11.6;
      const orbY = 1.6 + Math.sin(frac * Math.PI) * 2.8;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.68, 20, 16),
        new THREE.MeshBasicMaterial({ color: isDay ? 0xfbbf24 : 0xe2e8f0 }),
      );
      orb.position.set(orbX, orbY, -2.5);
      group.add(orb);

      // Reversing surface wind arrow (sea breeze by day, land breeze by night)
      const seaBreeze = isDay && (S.hour >= 9 && S.hour <= 18);
      const landBreeze = !isDay && (S.hour >= 21 || S.hour <= 5);
      const dir = seaBreeze ? 1 : landBreeze ? -1 : 0;
      if (dir) {
        const arrow = buildArrow3d(THREE, new THREE.Vector3(dir, 0, 0), seaBreeze ? 0x38bdf8 : 0xfb923c, 4.4, 0.14);
        arrow.position.set(0, -0.35, 1.0);
        group.add(arrow);
        animated.push({ fn: (t) => { arrow.position.x = Math.sin(t * 2.2) * 0.55 * dir; } });
      }
      if (cloudAmt > 0.1) {
        const cl = buildCloudCluster(THREE, 1.5, 2.25, -0.5, 0.7 + cloudAmt * 0.75, 0xf1f5f9, 0.5 + cloudAmt * 0.42);
        group.add(cl);
      }
      animated.push({
        fn: (t) => {
          boat.position.y = -1.72 + Math.sin(t * 2.0) * 0.06;
          if (sea.userData.waterMap) sea.userData.waterMap.offset.x = (t * 0.1) % 1;
        },
      });
      addLabel(new THREE.Vector3(-4.0, -0.9, 1.0), 'Sea', 'समुद्र');
      addLabel(new THREE.Vector3(4.5, 0.2, 1.2), 'Coastal Land', 'तटीय भूमि');
      addLabel(new THREE.Vector3(0, 0.65, 1.0), seaBreeze ? 'Sea Breeze →' : landBreeze ? '← Land Breeze' : 'Calm Air', seaBreeze ? 'समुद्री समीर →' : landBreeze ? '← स्थलीय समीर' : 'शांत हवा', true);
      return;
    }

    // Mode 3: T03.L6 Clean Energy Eco-Village (solar / kwh / car / bus)
    if (S.solar !== undefined || S.kwh !== undefined) {
      setAtmosphere('daylight');
      buildMuseumPlinth(THREE, group, { w: 15.6, d: 10.4, topKind: 'grass', repeat: [3, 2] });
      const solarFrac = Math.min(1, (S.solar ?? 40) / 100);
      const h1 = buildDetailedHouse(THREE, -2.8, -1.88, 0.8, { wallCol: 0xf7ebd2, roofCol: 0x0f3b8c, s: 1.4, glow: solarFrac > 0.15 });
      const h2 = buildDetailedHouse(THREE, 2.2, -1.88, -1.5, { wallCol: 0xf4e3c6, roofCol: 0xb8522d, s: 1.15, glow: true });
      group.add(h1, h2);
      if (solarFrac > 0.05) {
        const panelMat = pbrMat(THREE, 'solar', { color: 0xffffff, fallback: 0x1d4ed8, rough: 0.22, metal: 0.65, repeat: [2, 1], bump: 0.02 });
        const array = new THREE.Mesh(new THREE.BoxGeometry(1.8 + solarFrac * 2.4, 0.1, 1.5), panelMat);
        array.position.set(-2.8, 0.05, 1.1); array.rotation.x = 0.42; array.castShadow = true;
        group.add(array);
        pick(array, 'Rooftop Solar Array', 'छत पर सौर पैनल');
      }
      // Spinning wind turbine
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 4.4, 12), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.3 }));
      tower.position.set(4.6, 0.32, 0.8); tower.castShadow = true;
      const hub = new THREE.Group(); hub.position.set(4.6, 2.52, 0.96);
      for (let i = 0; i < 3; i++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.8, 0.04), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }));
        blade.position.y = 0.9;
        const arm = new THREE.Group(); arm.rotation.z = (i / 3) * Math.PI * 2; arm.add(blade);
        hub.add(arm);
      }
      group.add(tower, hub);
      animated.push({ fn: (t) => { hub.rotation.z = -t * (1.2 + solarFrac * 1.4); } });
      group.add(buildDetailedTree(THREE, -5.8, -1.88, -2.0, { s: 1.15, kind: 'sal' }));
      group.add(buildDetailedTree(THREE, 0.6, -1.88, 2.6, { s: 0.95, kind: 'banyan' }));
      addLabel(new THREE.Vector3(-2.8, 1.1, 0.8), `Solar ${Math.round(solarFrac * 100)}%`, `सौर ऊर्जा ${Math.round(solarFrac * 100)}%`, true);
      addLabel(new THREE.Vector3(4.6, 3.0, 0.8), 'Wind Turbine', 'पवन चक्की');
      return;
    }

    // Mode 4: T03.L2 / T03.L3 Monsoon & Western Ghats Orographic Rain
    if (S.season !== undefined || S.station !== undefined) {
      const sw = S.season !== 'ne';
      setAtmosphere(sw ? 'monsoon' : 'daylight');
      buildMuseumPlinth(THREE, group, { w: 15.6, d: 10.4, topKind: sw ? 'grass' : 'dryGrass', repeat: [3, 2] });
      const sea = buildWaterPlane(THREE, 4.8, 10.3, { color: 0x0284c7, opacity: 0.9, y: -1.78, x: -5.3, z: 0, repeat: [2, 3] });
      group.add(sea);
      // Sculpted Western Ghats mountain ridge chain dividing wet coast from rain shadow
      const gRock = pbrMat(THREE, 'granite', { color: 0x7a7667, fallback: 0x6b6759, rough: 0.92, repeat: [1, 3], bump: 0.08 });
      const gMoss = pbrMat(THREE, 'moss', { color: 0xffffff, fallback: 0x3b7843, rough: 0.88, repeat: [2, 2] });
      for (const [gz, r, h, rot] of [[-3.7, 1.9, 3.8, 0.2], [-1.3, 2.2, 4.4, 0.8], [1.2, 2.05, 4.1, 1.3], [3.6, 1.85, 3.4, 0.5]]) {
        const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), gRock);
        peak.position.set(-1.1, -1.88 + h / 2, gz); peak.rotation.y = rot;
        peak.castShadow = true; peak.receiveShadow = true;
        const skirt = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.65, r * 1.05, h * 0.36, 7), gMoss);
        skirt.position.set(-1.1, -1.88 + h * 0.18, gz); skirt.rotation.y = rot;
        skirt.castShadow = true; skirt.receiveShadow = true;
        group.add(peak, skirt);
      }
      const cl = buildCloudCluster(THREE, sw ? -3.4 : 3.2, 2.8, 0, 1.35, 0x94a3b8, 0.92);
      const arr = buildArrow3d(THREE, new THREE.Vector3(sw ? 1 : -1, 0, 0), 0x38bdf8, 4.0, 0.14);
      arr.position.set(sw ? -4.2 : 3.8, 0.85, 1.2);
      group.add(cl, arr);
      for (let i = 0; i < 5; i++) group.add(buildDetailedTree(THREE, -2.8, -1.88, -3.5 + i * 1.75, { s: 0.9, kind: 'palm' }));
      for (let i = 0; i < 3; i++) group.add(buildDetailedHouse(THREE, 3.6, -1.88, -2.2 + i * 2.3, { s: 0.92, glow: true }));
      animated.push({
        fn: (t) => {
          cl.position.z = Math.sin(t * 0.5) * 1.3;
          arr.position.x = (sw ? -4.2 : 3.8) + Math.sin(t * 2.2) * 0.45 * (sw ? 1 : -1);
          if (sea.userData.waterMap) sea.userData.waterMap.offset.x = (t * 0.12) % 1;
        },
      });
      addLabel(new THREE.Vector3(-1.1, 3.2, 0), 'Western Ghats', 'पश्चिमी घाट');
      addLabel(new THREE.Vector3(-4.6, 1.7, 1.2), sw ? 'SW Monsoon Rain' : 'Arabian Sea', sw ? 'द.-प. मानसून वर्षा' : 'अरब सागर', true);
      addLabel(new THREE.Vector3(3.6, 0.4, 0), sw ? 'Rain-Shadow Deccan' : 'NE Monsoon Winds', sw ? 'वृष्टि-छाया दक्कन' : 'उ.-पू. मानसून पवन');
      return;
    }

    // Mode 5: T03.L5 Watershed Check-Dam Valley (REAL controls: rain, forest, paved, dams)
    setAtmosphere('monsoon');
    const rainVal = S.rain ?? S.rainMm ?? 120;
    const forestVal = S.forest ?? S.forestPct ?? 45;
    const pavedVal = S.paved ?? 25;
    const damCount = S.dams ?? S.checkDams ?? 2;

    buildMuseumPlinth(THREE, group, { w: 15.6, d: 10.4, topKind: 'grass', repeat: [3, 2] });
    // Sculpted catchment mountain ridge along rear edge so forest trees stay clearly visible
    const cRock = pbrMat(THREE, 'granite', { color: 0x828477, fallback: 0x6b6f64, rough: 0.92, bump: 0.07 });
    const cMoss = pbrMat(THREE, 'moss', { color: 0xffffff, fallback: 0x3f7f48, rough: 0.88 });
    for (const [cx, cz, r, h] of [[-5.4, -2.9, 2.2, 3.9], [-3.4, -3.5, 1.8, 3.0]]) {
      const pk = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), cRock);
      pk.position.set(cx, -1.88 + h / 2, cz); pk.castShadow = true;
      const sk = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.65, r * 1.05, h * 0.36, 7), cMoss);
      sk.position.set(cx, -1.88 + h * 0.18, cz); sk.castShadow = true;
      group.add(pk, sk);
    }

    // Forest cover responding directly to S.forest (0–100) clearly in front of the ridge
    const nTrees = Math.round((forestVal / 100) * 14);
    for (let i = 0; i < nTrees; i++) {
      const tx = -6.4 + (i % 4) * 1.05;
      const tz = -1.2 + Math.floor(i / 4) * 1.65;
      if (tx > -3.1 && tz > -1.4 && tz < 2.2) continue;
      group.add(buildDetailedTree(THREE, tx, -1.88, tz, { s: 0.82 + (i % 2) * 0.14, kind: i % 3 === 0 ? 'pine' : 'sal' }));
    }

    // Check-dam wall & rising reservoir responding directly to S.dams & S.rain
    const waterH = 0.22 + Math.min(1.25, (rainVal / 250) * 1.05) * (damCount > 0 ? 1 : 0.45);
    if (damCount > 0) {
      const damMat = pbrMat(THREE, 'fortStone', { color: 0xbcb9b0, fallback: 0x78716c, rough: 0.88, repeat: [1, 2] });
      const dam = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.45, 4.4), damMat);
      dam.position.set(1.3, -1.15, 0.4); dam.castShadow = true; dam.receiveShadow = true;
      group.add(dam);
      pick(dam, `Check-Dam (${damCount})`, `चेक-डैम (${damCount})`);
    }
    const poolMat = pbrMat(THREE, 'water', { color: 0x0ea5e9, fallback: 0x0284c7, rough: 0.15, transparent: true, opacity: 0.86, repeat: [2, 2] });
    const pool = new THREE.Mesh(new THREE.BoxGeometry(4.2, waterH, 4.1), poolMat);
    pool.position.set(-1.1, -1.88 + waterH / 2, 0.4);
    group.add(pool);
    pick(pool, 'Reservoir Water Level', 'जलाशय जल-स्तर');

    // Impermeable paved urban concrete slab responding to S.paved
    const pavedW = 1.6 + (pavedVal / 100) * 3.4;
    const paved = new THREE.Mesh(
      new THREE.BoxGeometry(pavedW, 0.12, 5.2),
      pbrMat(THREE, 'asphalt', { color: 0x94a3b8, fallback: 0x64748b, rough: 0.86, repeat: [1, 2] }),
    );
    paved.position.set(4.6, -1.82, 0.4); paved.receiveShadow = true;
    group.add(paved);
    group.add(buildDetailedHouse(THREE, 5.0, -1.78, 1.6, { s: 0.92, glow: true }));
    group.add(buildDetailedHouse(THREE, 5.0, -1.78, -0.8, { s: 0.85, roofCol: 0x0284c7 }));

    const cl = buildCloudCluster(THREE, -3.2, 2.75, 0.2, 0.85 + (rainVal / 250) * 0.55, 0x94a3b8, 0.9);
    group.add(cl);
    animated.push({
      fn: (t) => {
        cl.position.x = -3.2 + Math.sin(t * 0.55) * 1.1;
        if (poolMat.map) poolMat.map.offset.x = (t * 0.08) % 1;
      },
    });
    addLabel(new THREE.Vector3(-4.2, 1.9, 0.2), `Forest ${forestVal}%`, `वन आवरण ${forestVal}%`);
    addLabel(new THREE.Vector3(1.3, 0.35, 0.4), damCount ? `Check-Dam (${damCount})` : 'No Check-Dam', damCount ? `चेक-डैम (${damCount})` : 'कोई डैम नहीं', true);
    addLabel(new THREE.Vector3(4.8, -0.2, 0.6), `Paved ${pavedVal}%`, `पक्की सतह ${pavedVal}%`);
  },

  // ---------------------------------------------------------------------------
  // T05: State and Society (upto 1000 CE) — Era-Morphing Indian Heritage Courtyard
  // ---------------------------------------------------------------------------
  T05(tk, S) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;
    const isVedic = S.era === 'earlyVedic';
    const isJan = S.era === 'janapada';
    const isChola = S.era === 'chola1000' || S.govMode === 'chola';
    const isSea = S.route === 'maritime';
    setAtmosphere(isChola ? 'daylight' : 'heritage');

    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6,
      topKind: isChola ? 'grass' : 'cobble',
      topColor: isChola ? 0xd9e8c8 : 0xf2dfc2,
      topFallback: isChola ? 0xd9e8c8 : 0xd6be94,
      sideKind: 'strata',
      repeat: [3, 2],
    });

    if (isVedic) {
      const river = buildWaterPlane(THREE, 15.4, 2.1, { color: 0x38bdf8, opacity: 0.88, y: -1.8, x: 0, z: -3.6, repeat: [5, 1] });
      group.add(river);
      pick(river, 'Sapta-Sindhu River Valley', 'सप्त-सिंधु नदी घाटी');
      // Circular Timber Sabha Assembly Hall with overhead timber ring beam & Fire Altar
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        group.add(buildPillar(THREE, Math.cos(a) * 2.8 - 2.6, -1.88, Math.sin(a) * 2.4, 1.55, 0.14, 'wood', 0x9c6e42));
      }
      const beamRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.65, 0.14, 8, 24),
        pbrMat(THREE, 'wood', { color: 0x8a5a2b, fallback: 0x6d4c41 }),
      );
      beamRing.rotation.x = Math.PI / 2; beamRing.scale.set(1.06, 0.91, 1);
      beamRing.position.set(-2.6, -0.22, 0); beamRing.castShadow = true;
      group.add(beamRing);
      const altar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.36, 1.3), pbrMat(THREE, 'brick', { color: 0xe6a882, fallback: 0xb45309 }));
      altar.position.set(-2.6, -1.7, 0); altar.castShadow = true;
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.95, 10), new THREE.MeshStandardMaterial({ color: 0xffa726, emissive: 0xea580c, emissiveIntensity: 1.4, roughness: 0.25 }));
      flame.position.set(-2.6, -1.06, 0);
      group.add(altar, flame);
      pick(altar, 'Sabha & Samiti Assembly', 'सभा व समिति जन-सभा');
      animated.push({ fn: (t) => { flame.scale.y = 0.85 + Math.sin(t * 7.2) * 0.2; } });
      addLabel(new THREE.Vector3(-2.6, 0.55, 0), 'Sabha & Samiti', 'सभा व समिति', true);
    } else if (isJan) {
      const brickMat = pbrMat(THREE, 'darkBrick', { color: 0xe0a27a, fallback: 0xb45309, rough: 0.88, repeat: [2, 2] });
      const gateL = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.0, 1.5), brickMat); gateL.position.set(-4.6, -0.38, 0); gateL.castShadow = true;
      const gateR = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.0, 1.5), brickMat); gateR.position.set(-1.7, -0.38, 0); gateR.castShadow = true;
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.65, 1.65), brickMat); lintel.position.set(-3.15, 1.25, 0); lintel.castShadow = true;
      const council = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.05, 0.42, 16), pbrMat(THREE, 'sandstone', { color: 0xf4cfa0, fallback: 0xd97706 }));
      council.position.set(1.3, -1.67, -2.0); council.castShadow = true;
      group.add(gateL, gateR, lintel, council);
      pick(lintel, 'Mahajanapada Fortified City', 'महाजनपद प्राचीर नगर');
      pick(council, 'Vaishali Gana-Sangha Assembly', 'वैशाली गणसंघ सभा');
      addLabel(new THREE.Vector3(-3.15, 2.15, 0), 'Mahajanapada Gate', 'महाजनपद द्वार', true);
      addLabel(new THREE.Vector3(1.3, -0.5, -2.0), 'Vajji Gana-Sangha', 'वज्जि गणसंघ');
    } else if (isChola) {
      // Dravidian Stepped Stone Temple Vimana + Kalasha + Irrigation Tank + Kudavolai Pot
      const stoneMat = pbrMat(THREE, 'sandstone', { color: 0xd8cdb8, fallback: 0xa8a29e, rough: 0.78, repeat: [2, 1] });
      const vimana = new THREE.Group();
      for (const [w, h, y] of [[3.4, 1.2, 0.6], [2.6, 0.95, 1.68], [1.9, 0.78, 2.54], [1.25, 0.6, 3.22]]) {
        const tier = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), stoneMat);
        tier.position.y = y; vimana.add(tier);
      }
      const kalasha = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 14), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.88, roughness: 0.22 }));
      kalasha.position.y = 3.92;
      vimana.add(kalasha);
      vimana.position.set(-3.4, -1.88, -0.7);
      enableShadow(vimana);
      group.add(vimana);

      const tank = buildWaterPlane(THREE, 4.0, 2.6, { color: 0x0284c7, opacity: 0.9, y: -1.8, x: 2.0, z: -2.4, repeat: [2, 2] });
      group.add(tank);

      const pot = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 18, 14),
        pbrMat(THREE, 'terracotta', { color: 0xd96832, fallback: 0xc2410c, rough: 0.45 }),
      );
      pot.scale.set(1, 0.88, 1); pot.position.set(0.2, -1.35, 1.9); pot.castShadow = true;
      const palmLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.56, 0.04), new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.6 }));
      palmLeaf.position.set(0.2, -0.58, 1.9);
      group.add(pot, palmLeaf);
      pick(vimana, 'Uttaramerur Temple Inscription', 'उत्तरमेरूर मंदिर शिलालेख');
      pick(pot, 'Kudavolai Palm-Leaf Ballot Pot', 'कुदावोलई ताड़पत्र चुनाव घड़ा');
      pick(tank, 'Sabha Village Irrigation Tank', 'ग्राम सभा सिंचाई तालाब');
      animated.push({ fn: (t) => { palmLeaf.rotation.y = t * 1.6; } });
      addLabel(new THREE.Vector3(-3.4, 2.75, -0.7), 'Chola Vimana', 'चोल मंदिर विमान', true);
      addLabel(new THREE.Vector3(0.2, 0.35, 1.9), 'Kudavolai Ballot Pot', 'कुदावोलई घड़ा');
    } else {
      // Mauryan / Gupta Core: Carved Sanchi Stupa with Sandstone Railings & Harmika
      const stupa = new THREE.Group();
      const sBrick = pbrMat(THREE, 'brick', { color: 0xe6a882, fallback: 0xb86843, rough: 0.85, repeat: [3, 1] });
      const sStone = pbrMat(THREE, 'sandstone', { color: 0xf0d2a8, fallback: 0xd9b07e, rough: 0.78 });
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.7, 0.72, 28), sStone);
      drum.position.y = 0.36;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(2.25, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), sBrick);
      dome.position.y = 0.7;
      const harmika = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.52, 0.95), sStone);
      harmika.position.y = 3.0;
      const chhatra = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.8, roughness: 0.3 }));
      chhatra.position.y = 3.55;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.65, 8), sStone);
      pole.position.y = 3.35;
      stupa.add(drum, dome, harmika, pole, chhatra);
      stupa.position.set(-3.4, -1.88, -0.5);
      enableShadow(stupa);
      group.add(stupa);
      pick(stupa, 'Ancient Brick Stupa & Torana', 'प्राचीन स्तूप व तोरण द्वार');
      addLabel(new THREE.Vector3(-3.4, 2.2, -0.5), 'Sanchi Stupa', 'साँची स्तूप', true);
    }

    // Ashokan Sandstone Pillar OR Gupta Rust-Free Mehrauli Iron Pillar
    const ironMode = S.topic === 'metal';
    const pillarMat = ironMode
      ? new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.28, metalness: 0.92 })
      : pbrMat(THREE, 'sandstone', { color: 0xefd0a0, fallback: 0xd9b07e, rough: 0.42, metal: 0.14 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(ironMode ? 0.22 : 0.3, ironMode ? 0.28 : 0.42, 4.1, 20), pillarMat);
    shaft.position.set(2.0, 0.17, -0.1); shaft.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.38, 0.5, 16), new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.86, roughness: 0.24 }));
    cap.position.set(2.0, 2.4, -0.1); cap.castShadow = true;
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.065, 10, 24), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.2 }));
    wheel.position.set(2.0, 3.08, -0.1);
    group.add(shaft, cap, wheel);
    animated.push({ fn: (t) => { wheel.rotation.y = t * 0.85; } });
    pick(shaft, ironMode ? 'Mehrauli corrosion-resistant iron pillar' : 'Ashokan Edict Pillar', ironMode ? 'जंग-प्रतिरोधी महरौली लौह स्तंभ' : 'अशोक धम्म स्तंभ अभिलेख');
    addLabel(new THREE.Vector3(2.0, 3.85, -0.1), ironMode ? 'Mehrauli Iron Pillar' : 'Ashokan Pillar', ironMode ? 'महरौली लौह स्तंभ' : 'अशोक स्तंभ');

    // Epigraphy / Palm-Leaf Archive Desk
    const isDebunked = S.claimId && S.checkEpigraphy && (S.checkChronology || S.checkMaterial);
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.52, 1.35), pbrMat(THREE, 'wood', { color: 0xa17648, fallback: 0x855a30 }));
    desk.position.set(5.1, -1.62, 2.1); desk.castShadow = true;
    const scroll = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.1, 0.72), new THREE.MeshStandardMaterial({ color: isDebunked ? 0x86efac : S.corroborate ? 0x93c5fd : 0xfff1c9, roughness: 0.6 }));
    scroll.position.set(5.1, -1.32, 2.1);
    group.add(desk, scroll);
    pick(desk, 'Palm-Leaf & Epigraphy Archive', 'ताड़पत्र व प्रमाण अभिलेखागार');
    addLabel(new THREE.Vector3(5.1, -0.55, 2.1), S.claimId ? 'Evidence Check Desk' : 'Archive & IKS', S.claimId ? 'प्रमाण जाँच मेज़' : 'अभिलेखागार');

    // Highway + Shreni Guild Caravan / Maritime Dhow
    const roadW = S.roadsInvest ? 0.85 + (S.roadsInvest / 100) * 1.45 : 1.15;
    if (isSea) {
      const seaLane = buildWaterPlane(THREE, 15.2, 2.1, { color: 0x0284c7, opacity: 0.9, y: -1.8, x: 0, z: 3.55, repeat: [4, 1] });
      group.add(seaLane);
      const dhow = buildDhowShip(THREE, 1.45, 0xfef3c7);
      dhow.position.set(1.5, -1.72, 3.55);
      group.add(dhow);
      pick(dhow, 'Maritime Guild Ship', 'समुद्री श्रेणी नौका');
      animated.push({ fn: (t) => { dhow.position.x = 1.5 + Math.sin(t * 0.75) * 2.5; } });
    } else {
      const road = new THREE.Mesh(new THREE.BoxGeometry(15.0, 0.08, roadW), pbrMat(THREE, 'sandstone', { color: 0xc2a880, fallback: 0xa8916b, repeat: [5, 1] }));
      road.position.set(0, -1.84, 3.55); road.receiveShadow = true;
      group.add(road);
      if (S.shreniJoin || S.taxRate) {
        const taxAlert = (S.taxRate ?? 17) > 28;
        group.add(buildDetailedHouse(THREE, -5.4, -1.88, 2.8, { wallCol: taxAlert ? 0xfca5a5 : 0xfde68a, roofCol: taxAlert ? 0xb91c1c : 0x16a34a, s: 0.88, glow: !taxAlert }));
        const cart = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.56, 0.82), pbrMat(THREE, 'wood', { color: S.shreniJoin ? 0xd97706 : 0x64748b }));
        cart.position.set(1.5, -1.52, 3.55); cart.castShadow = true;
        group.add(cart);
        pick(cart, S.shreniJoin ? 'Shreni Guild Caravan' : 'Solo Trader Risk', S.shreniJoin ? 'श्रेणी व्यापारी काफ़िला' : 'अकेला व्यापारी जोखिम');
        animated.push({ fn: (t) => { cart.position.x = 1.5 + Math.sin(t * 0.8) * 2.4; } });
      }
    }
    group.add(buildDetailedTree(THREE, -6.1, -1.88, -3.2, { s: 1.05, kind: 'banyan' }));
  },

  // ---------------------------------------------------------------------------
  // T06: Democracy — Monumental Indian Parliament & Pillars Rotunda
  // ---------------------------------------------------------------------------
  T06(tk, S) {
    const { THREE, group, addLabel, pick, setAtmosphere } = tk;
    setAtmosphere('civic');

    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.6, topKind: 'marble', topColor: 0xf4eee2, topFallback: 0xdcc5a1, sideKind: 'sandstone', repeat: [3, 2],
    });

    // Mode: Democracy Pillars (`freeVote` present from T06.L1)
    const isPillars = S.freeVote !== undefined || S.multipleParties !== undefined;
    if (isPillars) {
      const specs = [
        [-4.5, 'Free Elections', 'स्वतंत्र चुनाव', S.freeVote !== false],
        [-1.5, 'Multi-Party Choice', 'बहुदलीय विकल्प', S.multipleParties !== false],
        [1.5, 'Free Media', 'स्वतंत्र मीडिया', S.freeMedia !== false],
        [4.5, 'Equal Law', 'समान कानून', S.equalLaw !== false],
      ];
      for (const [x, en, hi, ok] of specs) {
        const p = buildPillar(THREE, x, -1.88, 0, ok ? 3.5 : 1.8, 0.42, 'marble', ok ? 0xdcfce7 : 0xfecaca);
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 16, 12),
          new THREE.MeshStandardMaterial({ color: ok ? 0x16a34a : 0xdc2626, emissive: ok ? 0x15803d : 0x991b1b, emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.25 }),
        );
        cap.position.set(x, ok ? 2.6 : 0.9, 0);
        group.add(p, cap);
        pick(p, en, hi);
        addLabel(new THREE.Vector3(x, ok ? 3.85 : 2.15, 0), en, hi, ok);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.62, 2.2), pbrMat(THREE, 'sandstone', { color: 0xebd0a8, fallback: 0xc99f6e }));
      const okCount = specs.filter((s) => s[3]).length;
      beam.position.set(0, okCount === 4 ? 2.38 : 1.75, 0);
      beam.rotation.z = okCount === 4 ? 0 : (specs[0][3] ? -0.05 : 0.06);
      beam.castShadow = true;
      const crest = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.065, 8, 24), new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.85, roughness: 0.25 }));
      crest.position.set(0, okCount === 4 ? 3.15 : 2.45, 0.8);
      group.add(beam, crest);
      return;
    }

    // Parliament Chamber (T06.L3 Confidence Vote & support)
    const support = S.support ?? 62;
    const fell = !!(S.vote && support < 51 && (S.system || 'parliamentary') === 'parliamentary');

    // Outer sandstone colonnade inspired by Sansad Bhavan
    for (let i = 0; i < 11; i++) {
      const a = (i / 10) * Math.PI * 1.15 - Math.PI * 0.575;
      group.add(buildPillar(THREE, Math.sin(a) * 6.0, -1.88, -Math.cos(a) * 4.2 + 0.6, 3.2, 0.25, 'redSandstone', 0xdd9e76));
    }
    const cornice = new THREE.Mesh(
      new THREE.TorusGeometry(5.6, 0.28, 10, 48, Math.PI * 1.15),
      pbrMat(THREE, 'sandstone', { color: 0xecd2aa, fallback: 0xd4a373 }),
    );
    cornice.rotation.x = Math.PI / 2; cornice.rotation.z = Math.PI * 0.5 - Math.PI * 0.575;
    cornice.position.set(0, 1.85, 0.6); cornice.castShadow = true;
    group.add(cornice);

    // 20 ergonomic curved MP seats lighting emerald (support) vs crimson (opposition)
    const greenN = Math.round((support / 100) * 20);
    for (let i = 0; i < 20; i++) {
      const row = i < 10 ? 0 : 1;
      const idx = i % 10;
      const ang = -1.25 + (idx / 9) * 2.5;
      const rad = 2.6 + row * 1.35;
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.55 + row * 0.25, 0.62),
        new THREE.MeshStandardMaterial({ color: i < greenN ? 0x15803d : 0xc82333, roughness: 0.45, metalness: 0.1 }),
      );
      seat.position.set(Math.sin(ang) * rad, -1.58 + row * 0.24, Math.cos(ang) * rad - 0.55);
      seat.rotation.y = -ang;
      seat.castShadow = true;
      group.add(seat);
    }

    // Speaker & Executive Dais
    const dais = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.5, 0.52, 20),
      new THREE.MeshStandardMaterial({ color: fell ? 0xb91c1c : 0x0369a1, emissive: fell ? 0x7f1d1d : 0x0c4a6e, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.3 }),
    );
    dais.position.set(0, -1.62, -2.0); dais.castShadow = true;
    group.add(dais);
    pick(dais, 'Parliamentary Chamber', 'संसद व लोकतांत्रिक सभा');
    addLabel(new THREE.Vector3(0, 0.3, -2.0), fell ? 'Lost Confidence' : `Support ${support}/100`, fell ? 'विश्वासमत खोया' : `समर्थन ${support}/100`, true);
    addLabel(new THREE.Vector3(3.6, -0.35, 1.8), 'Elected Seats', 'निर्वाचित प्रतिनिधि');
  },

  // ---------------------------------------------------------------------------
  // T07: Elections — Strictly Illustrative Civic Polling Booth & Neutral Seat Hall
  // ---------------------------------------------------------------------------
  T07(tk) {
    const { THREE, group, addLabel, pick, setAtmosphere } = tk;
    setAtmosphere('civic');
    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.4, topKind: 'marble', topColor: 0xeaf0f6, topFallback: 0xdbe4ee, sideKind: 'sandstone', repeat: [3, 2],
    });

    // Illustrative neutral chamber grid (explicitly not a fabricated live result)
    for (let i = 0; i < 10; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const hex = new THREE.Mesh(
        new THREE.CylinderGeometry(0.84, 0.92, 0.95, 6),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.45, metalness: 0.25 }),
      );
      hex.position.set(-4.4 + c * 2.2, -1.4, -2.2 + r * 2.5);
      hex.castShadow = true; hex.receiveShadow = true;
      group.add(hex);
      pick(hex, `Illustrative seat ${i + 1} (not a result)`, `चित्रात्मक सीट ${i + 1} (परिणाम नहीं)`);
    }

    // Symbolic Polling Booth / EVM Privacy Screen model with 4 sturdy wooden legs
    const booth = new THREE.Group();
    const wood = pbrMat(THREE, 'wood', { color: 0xa47448, fallback: 0x7c5330 });
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 1.3), wood);
    table.position.y = 0.85;
    for (const [lx, lz] of [[-0.95, -0.5], [0.95, -0.5], [-0.95, 0.5], [0.95, 0.5]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.86, 0.12), wood);
      leg.position.set(lx, 0.43, lz); booth.add(leg);
    }
    const screen = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.95, 0.08), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 }));
    screen.position.set(0, 1.35, -0.6);
    const evm = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.12, 0.48), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.2 }));
    evm.position.set(-0.35, 0.96, 0.1);
    const vvpat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.56, 0.35), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }));
    vvpat.position.set(0.45, 1.2, 0.05);
    booth.add(table, screen, evm, vvpat);
    booth.position.set(0, -1.88, 3.4);
    enableShadow(booth);
    group.add(booth);
    pick(booth, 'Illustrative Polling Booth (EVM & VVPAT)', 'चित्रात्मक मतदान बूथ (EVM व VVPAT)');

    addLabel(new THREE.Vector3(0, 1.2, -0.8), 'Illustration only — see 2D for results', 'केवल चित्र — परिणाम 2D में देखें', true);
    addLabel(new THREE.Vector3(0, 0.25, 3.4), 'Polling Booth Model', 'मतदान बूथ मॉडल');
  },

  // ---------------------------------------------------------------------------
  // T08: Building Blocks in Economics — Terraced Farmstead & Production Choices
  // ---------------------------------------------------------------------------
  T08(tk, S) {
    const { THREE, group, addLabel, pick, animated, setAtmosphere } = tk;
    setAtmosphere('daylight');
    buildMuseumPlinth(THREE, group, { w: 15.6, d: 10.6, topKind: 'grass', repeat: [3, 2] });

    const a = S.a ?? 5, b = S.b ?? 5;
    const wheatN = Math.max(1, Math.min(8, Math.round((a / 12) * 8)));
    const vegN = Math.max(1, Math.min(8, Math.round((b / 12) * 8)));

    const wheatMat = pbrMat(THREE, 'wheat', { color: 0xffffff, fallback: 0xeab308, rough: 0.88, repeat: [1, 2], bump: 0.06 });
    const cropMat = pbrMat(THREE, 'crops', { color: 0xffffff, fallback: 0x16a34a, rough: 0.86, repeat: [1, 2], bump: 0.06 });

    for (let i = 0; i < wheatN; i++) {
      const h = 0.36 + (i % 2) * 0.16;
      const plot = new THREE.Mesh(new THREE.BoxGeometry(1.26, h, 1.75), wheatMat);
      plot.position.set(-5.7 + (i % 4) * 1.48, -1.88 + h / 2, -2.1 + Math.floor(i / 4) * 2.25);
      plot.castShadow = true; plot.receiveShadow = true;
      group.add(plot);
      pick(plot, 'Golden Wheat Plots', 'गेहूँ के खेत');
    }
    for (let i = 0; i < vegN; i++) {
      const h = 0.3 + (i % 2) * 0.14;
      const plot = new THREE.Mesh(new THREE.BoxGeometry(1.26, h, 1.75), cropMat);
      plot.position.set(1.3 + (i % 4) * 1.48, -1.88 + h / 2, -2.1 + Math.floor(i / 4) * 2.25);
      plot.castShadow = true; plot.receiveShadow = true;
      group.add(plot);
      pick(plot, 'Vegetable Terraces', 'सब्ज़ी की खेती');
    }

    // Central irrigation canal terminating cleanly behind the farmhouse
    const canal = buildWaterPlane(THREE, 0.72, 6.2, { color: 0x0ea5e9, opacity: 0.9, y: -1.82, x: -0.1, z: -1.55, repeat: [1, 3] });
    group.add(canal);

    // Farmhouse with optional solar irrigation technology upgrade
    const home = buildDetailedHouse(THREE, -0.1, -1.88, 2.95, { wallCol: 0xf4e3c6, roofCol: S.tech ? 0x0369a1 : 0xb8522d, s: 1.25, glow: !!S.tech });
    group.add(home);
    if (S.tech) {
      const solar = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.1, 1.15), pbrMat(THREE, 'solar', { color: 0xffffff, fallback: 0x1d4ed8, rough: 0.25, metal: 0.6 }));
      solar.position.set(-0.1, -0.02, 2.85); solar.rotation.x = 0.36; solar.castShadow = true;
      group.add(solar);
      pick(solar, 'Improved Irrigation & Solar Tech (+30%)', 'बेहतर सिंचाई व सौर तकनीक (+30%)');
    }

    // Gentle spinning wooden farm windmill
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 3.0, 8), pbrMat(THREE, 'wood', { color: 0x8c5a34 }));
    mast.position.set(-6.0, -0.38, 2.8); mast.castShadow = true;
    const rotor = new THREE.Group(); rotor.position.set(-6.0, 1.0, 2.98);
    for (let i = 0; i < 4; i++) {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.15, 0.04), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 }));
      bl.position.y = 0.56;
      const g = new THREE.Group(); g.rotation.z = (i / 4) * Math.PI * 2; g.add(bl); rotor.add(g);
    }
    group.add(mast, rotor);
    group.add(buildDetailedTree(THREE, 6.2, -1.88, 2.75, { s: 1.08, kind: 'sal' }));

    animated.push({
      fn: (t) => {
        rotor.rotation.z = -t * (S.tech ? 2.1 : 0.9);
        if (canal.userData.waterMap) canal.userData.waterMap.offset.y = -(t * 0.16) % 1;
      },
    });
    addLabel(new THREE.Vector3(-3.4, -0.1, -0.9), `Wheat ${a} t`, `गेहूँ ${a} टन`);
    addLabel(new THREE.Vector3(3.6, -0.1, -0.9), `Vegetables ${b} t`, `सब्ज़ी ${b} टन`);
    if (S.tech) addLabel(new THREE.Vector3(-0.1, 0.85, 2.85), '+30% Tech Boost', '+30% तकनीक विस्तार', true);
  },
};
