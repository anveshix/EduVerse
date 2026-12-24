// T10.L1 3D Ocean-Floor Cutaway & Relief Builder — ZERO Z-fighting, PBR basalt/strata seabed,
// scrolling surface water caustics, magma ridge hydrothermal vents & streamlined schooling fish.
import * as i18n from '../../core/i18n.js';
import { oceanProfile } from '../../engines/domain/ocean.js';
import { pbrMat, enableShadow } from '../../components/diorama/materials.js';
import { buildWaterPlane, placeLabelsSmart } from '../../components/diorama/props.js';

export function createOcean3d(api, labelHost) {
  const { THREE, scene } = api;
  const group = new THREE.Group();
  scene.add(group);
  api.setAtmosphere?.('ocean');
  let labels = [];
  let waterSurface = null;

  const clear = () => {
    api.clearPickables?.();
    waterSurface = null;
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

    const pts = oceanProfile({ shelfKm: S.shelfKm, trenchDepthM: S.trenchDepth, ridgeHeightM: S.ridgeHeight });
    const toX = (x) => (x / 100) * 16 - 8;
    const toY = (d) => 2.2 - (d / 10000) * 5.2;

    const shape = new THREE.Shape();
    shape.moveTo(-8, -3.5);
    shape.lineTo(-8, 2.5);
    pts.forEach((p) => shape.lineTo(toX(p.x), toY(p.depthM)));
    shape.lineTo(8, -3.5);
    shape.closePath();

    // Textured seabed crust: sedimentary strata side faces + dark basalt seafloor top
    const crustDepth = 7.6;
    const crustGeo = new THREE.ExtrudeGeometry(shape, { depth: crustDepth, bevelEnabled: false });
    crustGeo.translate(0, 0, -crustDepth / 2);
    const strataMat = pbrMat(THREE, 'strata', { color: 0xc29e76, fallback: 0x6f5845, rough: 0.92, repeat: [2, 1], bump: 0.06 });
    const basaltMat = pbrMat(THREE, 'basalt', { color: 0x607080, fallback: 0x455260, rough: 0.88, repeat: [3, 2], bump: 0.07 });
    const crustMesh = new THREE.Mesh(crustGeo, [strataMat, basaltMat]);
    crustMesh.castShadow = true; crustMesh.receiveShadow = true;
    api.markPickable?.(crustMesh, { en: 'Continental shelf, abyssal plain & trench', hi: 'महाद्वीपीय मग्नतट, गहन मैदान व गर्त' });
    group.add(crustMesh);

    // Coastal sandy shelf strip above continental landmass on left
    const landCap = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.24, crustDepth - 0.1),
      pbrMat(THREE, 'grass', { color: 0x90be6d, fallback: 0x4b8f4c, repeat: [1, 3] }),
    );
    landCap.position.set(-7.5, 2.52, 0);
    group.add(landCap);

    // Inset translucent ocean volume (depth 7.12 vs crust 7.6 -> ZERO coplanar Z-fighting!)
    const sea = new THREE.Mesh(
      new THREE.BoxGeometry(15.2, 4.5, 7.12),
      new THREE.MeshStandardMaterial({
        color: 0x0ea5e9, transparent: true, opacity: S.waterOpaque ? 0.54 : 0.22,
        roughness: 0.12, metalness: 0.08, depthWrite: false,
      }),
    );
    sea.position.set(0.35, -0.02, 0);
    sea.renderOrder = 2;
    group.add(sea);

    // Crisp animated surface water plane with scrolling wave ripples
    waterSurface = buildWaterPlane(THREE, 15.2, 7.12, {
      color: 0x38bdf8, opacity: S.waterOpaque ? 0.72 : 0.45, y: 2.24, x: 0.35, z: 0, repeat: [4, 2],
    });
    waterSurface.renderOrder = 3;
    group.add(waterSurface);

    // Glowing magma rift seam on Mid-Ocean Ridge + rising hydrothermal smoker plumes
    const riftX = toX(52);
    const riftY = toY(Math.max(500, 3900 - S.ridgeHeight));
    const rift = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.26, crustDepth + 0.08),
      new THREE.MeshStandardMaterial({ color: 0xff7020, emissive: 0xff3d00, emissiveIntensity: 1.5, roughness: 0.2 }),
    );
    rift.position.set(riftX, riftY, 0);
    api.markPickable?.(rift, { en: 'Mid-ocean ridge spreading magma zone', hi: 'मध्य-महासागरीय कटक अपसारी मैग्मा क्षेत्र' });
    group.add(rift);

    for (let i = 0; i < 3; i++) {
      const plume = new THREE.Mesh(
        new THREE.SphereGeometry(0.28 + i * 0.12, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0x334155, transparent: true, opacity: 0.52 - i * 0.12, roughness: 0.95 }),
      );
      plume.position.set(riftX, riftY + 0.42 + i * 0.48, (i - 1) * 0.55);
      plume.userData.plumeIdx = i;
      plume.userData.baseY = riftY + 0.42 + i * 0.48;
      group.add(plume);
    }

    // Streamlined schooling golden fish (body + tail fin) swimming near sunlit continental shelf
    const fishMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x92400e, emissiveIntensity: 0.2, roughness: 0.3 });
    for (let i = 0; i < 5; i++) {
      const fg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), fishMat);
      body.scale.set(1.55, 0.72, 0.48);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.18, 4), fishMat);
      tail.rotation.z = Math.PI / 2;
      tail.position.x = -0.22;
      fg.add(body, tail);
      fg.position.set(-5.8 + i * 0.38, 1.55 + (i % 2) * 0.25, -1.6 + i * 0.75);
      fg.userData.swimPhase = i * 1.3;
      fg.userData.baseZ = -1.6 + i * 0.75;
      group.add(fg);
    }

    enableShadow(group, { cast: false, receive: true });
    api.setPlaying?.(true);

    addLabel(new THREE.Vector3(-6.2, 2.75, 0.8), 'Continental Shelf', 'महाद्वीपीय मग्नतट');
    addLabel(new THREE.Vector3(-4.0, 0.65, 1.2), 'Continental Slope', 'महाद्वीपीय ढाल');
    addLabel(new THREE.Vector3(-1.3, -0.35, 1.4), 'Abyssal Plain', 'गहन सागरीय मैदान');
    addLabel(new THREE.Vector3(riftX, riftY + 0.95, 0), 'Mid-Ocean Ridge', 'मध्य-महासागरीय कटक', true);
    addLabel(new THREE.Vector3(toX(78), toY(S.trenchDepth) + 0.55, 1.0), 'Ocean Trench', 'महासागरीय गर्त');
    api.invalidate();
  }

  function place(showLabels = true) {
    placeLabelsSmart(api, labelHost, labels, showLabels);
  }
  function tick(now) {
    const sec = now * 0.001;
    if (waterSurface?.userData?.waterMap) {
      waterSurface.userData.waterMap.offset.x = (sec * 0.05) % 1;
    }
    group.traverse((o) => {
      if (o.userData?.swimPhase != null) {
        const dx = Math.sin(sec * 1.25 + o.userData.swimPhase) * 0.75;
        o.position.x = -5.6 + dx;
        o.position.y = 1.6 + Math.cos(sec * 1.9 + o.userData.swimPhase) * 0.14;
        o.rotation.y = Math.cos(sec * 1.25 + o.userData.swimPhase) >= 0 ? 0 : Math.PI;
      } else if (o.userData?.plumeIdx != null) {
        const phase = (sec * 0.45 + o.userData.plumeIdx * 0.33) % 1;
        o.position.y = o.userData.baseY + phase * 0.65;
      }
    });
  }
  const relabel = () => labels.forEach((l) => { l.el.textContent = i18n.pair(l.en, l.hi); });
  return { update, place, tick, relabel, dispose() { clear(); scene.remove(group); } };
}
