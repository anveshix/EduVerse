// T12.L2 3D Indian Hill Fort Cutaway — Authentic Deccan/Rajput/Maratha Fortification:
// Basalt hill plateau, crenellated merlon ramparts (kangura), domed chhatri bastions (burj),
// arched bent Hatipol gateway, stepped rock-cut baori cisterns, pillared Darbar & fluttering banners.
import * as i18n from '../../core/i18n.js';
import { pbrMat, enableShadow } from '../../components/diorama/materials.js';
import { buildDetailedTree, buildWaterPlane, buildPillar, placeLabelsSmart } from '../../components/diorama/props.js';

export function createFort3d(api, labelHost) {
  const { THREE, scene } = api;
  const group = new THREE.Group();
  scene.add(group);
  api.setAtmosphere?.('heritage');
  let labels = [];
  let flags = [];

  const clear = () => {
    api.clearPickables?.();
    flags = [];
    for (const c of [...group.children]) {
      group.remove(c);
      c.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    }
  };

  function addLabel(v, en, hi, selected = false) {
    const el = document.createElement('span');
    el.className = selected ? 'gl-lbl is-selected' : 'gl-lbl';
    el.textContent = i18n.pair(en, hi);
    labelHost.append(el);
    labels.push({ v, el, en, hi });
  }

  function update(S) {
    clear();
    labelHost.replaceChildren();
    labels = [];
    flags = [];

    const hillMat = pbrMat(THREE, 'basalt', { color: 0x7c7062, fallback: 0x6b5c4d, rough: 0.94, repeat: [3, 2], bump: 0.08 });
    const plateauMat = pbrMat(THREE, 'grass', { color: 0xb0a572, fallback: 0x7d8450, rough: 0.92, repeat: [3, 3], bump: 0.05 });
    const stoneMat = pbrMat(THREE, 'fortStone', { color: 0xebd0a8, fallback: 0xc29363, rough: 0.86, repeat: [3, 1], bump: 0.07 });
    const darkStone = pbrMat(THREE, 'redSandstone', { color: 0xbc8258, fallback: 0x8a613b, rough: 0.86, repeat: [2, 1], bump: 0.065 });
    const woodMat = pbrMat(THREE, 'wood', { color: 0x6d3b1c, fallback: 0x552e16, rough: 0.88 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.86, roughness: 0.24 });

    // Sculpted rocky basalt hill plateau + grassy fortress terrace
    const hill = new THREE.Mesh(new THREE.CylinderGeometry(6.3, 8.6, 2.7, 10), hillMat);
    hill.position.set(0, -1.78, 0); hill.receiveShadow = true; hill.castShadow = true;
    const terrace = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.3, 0.22, 10), plateauMat);
    terrace.position.set(0, -0.35, 0); terrace.receiveShadow = true;
    group.add(hill, terrace);

    // Outer fort rampart walls + crenellated merlons (kangura)
    const wallSpecs = [
      [0, 4.4, 9.6, 0.6, true], [0, -4.4, 9.6, 0.6, true],
      [-4.8, 0, 0.6, 8.8, false], [4.8, 0, 0.6, 8.8, false],
    ];
    for (const [x, z, w, d, alongX] of wallSpecs) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.5, d), stoneMat);
      m.position.set(x, 0.45, z); m.castShadow = true; m.receiveShadow = true;
      group.add(m);
      const count = alongX ? 11 : 10;
      for (let i = 0; i < count; i++) {
        const off = -((count - 1) / 2) * 0.82 + i * 0.82;
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(alongX ? 0.42 : 0.62, 0.34, alongX ? 0.62 : 0.42), stoneMat);
        merlon.position.set(alongX ? x + off : x, 1.36, alongX ? z : z + off);
        merlon.castShadow = true;
        group.add(merlon);
      }
    }

    // Optional inner double concentric defensive wall
    if (S.doubleWall) {
      for (const [x, z, w, d] of [[0, 2.8, 5.8, 0.44], [0, -2.8, 5.8, 0.44], [-2.9, 0, 0.44, 5.6], [2.9, 0, 0.44, 5.6]]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.85, d), darkStone);
        m.position.set(x, 0.65, z); m.castShadow = true;
        group.add(m);
      }
    }

    // Round corner & flank bastions (burj) crowned with Rajput/Deccan domed chhatri pavilions
    const bCount = Math.min(8, Math.max(2, S.bastions || 4));
    for (let i = 0; i < bCount; i++) {
      const ang = (i / bCount) * Math.PI * 2 + Math.PI / 4;
      const bx = Math.cos(ang) * 4.85, bz = Math.sin(ang) * 4.45;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.86, 2.0, 16), darkStone);
      b.position.set(bx, 0.68, bz); b.castShadow = true; b.receiveShadow = true;
      group.add(b);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.76, 0.18, 16), stoneMat);
      collar.position.set(bx, 1.72, bz);
      group.add(collar);
      if (i % 2 === 0) {
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), stoneMat);
        dome.position.set(bx, 2.1, bz); dome.castShadow = true;
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 8), goldMat);
        fin.position.set(bx, 2.66, bz);
        group.add(dome, fin);
      }
    }

    // Bent defensive gateway (Hatipol) with arched portal & studded timber double doors
    if (S.bentGate) {
      const baffle = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.65, 0.56), darkStone);
      baffle.position.set(0, 0.5, 5.45); baffle.castShadow = true;
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.26, 0.72), stoneMat);
      lintel.position.set(0, 1.4, 5.45);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.15, 0.6), woodMat);
      door.position.set(0, 0.26, 5.45);
      group.add(baffle, lintel, door);
      api.markPickable?.(baffle, { en: 'Bent Gateway (Hatipol Defence)', hi: 'टेढ़ा मुख्य द्वार (हाथीपोल सुरक्षा)' });
      addLabel(new THREE.Vector3(0, 1.95, 5.45), 'Bent Defensive Gate', 'टेढ़ा मुख्य द्वार', true);
    }

    // Stepped rock-cut water cisterns / baoris inside fort
    const cisCount = Math.max(0, Math.min(4, S.cisterns ?? 2));
    for (let i = 0; i < cisCount; i++) {
      const cx = -1.6 + i * 1.45;
      const rim = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.22, 1.22), stoneMat);
      rim.position.set(cx, -0.22, 1.35);
      const water = buildWaterPlane(THREE, 0.98, 0.98, { color: 0x0ea5e9, opacity: 0.92, y: -0.09, x: cx, z: 1.35, repeat: [1, 1] });
      group.add(rim, water);
      api.markPickable?.(water, { en: 'Rain-Fed Rock Cistern (Baori)', hi: 'चट्टानी वर्षा जल कुंड' });
    }

    // Pillared Citadel Darbar Palace & Granary with carved chhajja eaves & fluttering saffron banner
    const hall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.35, 2.0), stoneMat);
    hall.position.set(0, 0.42, -1.15); hall.castShadow = true; hall.receiveShadow = true;
    const eave = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.14, 2.35), darkStone);
    eave.position.set(0, 1.15, -1.15); eave.castShadow = true;
    const roofDome = new THREE.Mesh(new THREE.SphereGeometry(0.72, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), stoneMat);
    roofDome.position.set(0, 1.22, -1.15);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.65, 8), goldMat);
    pole.position.set(0, 2.45, -1.15);
    const banner = new THREE.Mesh(
      new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1.05, 0.2), new THREE.Vector2(0, 0.48)])),
      new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xc2410c, emissiveIntensity: 0.2, side: THREE.DoubleSide, roughness: 0.65 }),
    );
    banner.position.set(0, 2.76, -1.15);
    flags.push(banner);
    group.add(hall, eave, roofDome, pole, banner);
    for (const px of [-1.2, -0.4, 0.4, 1.2]) {
      group.add(buildPillar(THREE, px, -0.25, -0.05, 1.1, 0.08, 'sandstone', 0xf0d2a8));
    }
    api.markPickable?.(hall, { en: 'Citadel Darbar & Granary', hi: 'मुख्य गढ़ व अन्नागार' });

    // Hill fort scrub & neem trees
    group.add(buildDetailedTree(THREE, -3.5, -0.25, 2.2, { s: 0.68, kind: 'sal' }));
    group.add(buildDetailedTree(THREE, 3.6, -0.25, -2.5, { s: 0.72, kind: 'sal' }));

    enableShadow(group, { cast: true, receive: true });
    api.setPlaying?.(true);

    addLabel(new THREE.Vector3(4.85, 2.1, 0), 'Bastioned Ramparts', 'बुर्ज व प्राचीर');
    if (cisCount > 0) addLabel(new THREE.Vector3(-0.6, 0.55, 1.35), 'Rock-Cut Baoris', 'वर्षा जल कुंड');
    addLabel(new THREE.Vector3(0, 2.6, -1.15), 'Citadel & Granary', 'मुख्य गढ़ व अन्नागार');
    api.invalidate();
  }

  function place(showLabels = true) {
    placeLabelsSmart(api, labelHost, labels, showLabels);
  }
  function tick(now) {
    const t = now * 0.001;
    for (const f of flags) f.rotation.y = Math.sin(t * 3.4) * 0.22;
  }
  const relabel = () => labels.forEach((l) => { l.el.textContent = i18n.pair(l.en, l.hi); });
  return { update, place, tick, relabel, dispose() { clear(); scene.remove(group); } };
}
