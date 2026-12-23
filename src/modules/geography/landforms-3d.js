// T02.L5 3D Landform Gallery — Sculpted PBR terrains:
// River V-valley, Sea Cliff + Hollow Arch + Stack, Crescentic Barchan Dunes, Glacial U-valley, Karst Cavern.
import * as i18n from '../../core/i18n.js';
import { pbrMat, enableShadow } from '../../components/diorama/materials.js';
import { buildMuseumPlinth, buildDetailedTree, buildWaterPlane, placeLabelsSmart } from '../../components/diorama/props.js';

export function createLandform3d(api, labelHost) {
  const { THREE, scene } = api;
  const group = new THREE.Group();
  scene.add(group);
  let labels = [];

  const clear = () => {
    api.clearPickables?.();
    for (const c of [...group.children]) {
      group.remove(c);
      c.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    }
  };

  function addLabel(v, en, hi, selected = false) {
    const el = document.createElement('span');
    el.className = selected ? 'gl-lbl is-selected' : 'gl-lbl';
    el.dataset.bi = JSON.stringify({ en, hi });
    el.textContent = i18n.pair(en, hi);
    labelHost.append(el);
    labels.push({ v, el, en, hi });
  }

  function update(S) {
    clear();
    labelHost.replaceChildren();
    labels = [];
    const stage = S.stage ?? 0.5;
    const agent = S.agent || 'river';

    api.setAtmosphere?.(agent === 'wind' ? 'arid' : agent === 'glacier' ? 'ocean' : 'daylight');

    const topKind = agent === 'wind' ? 'sand' : agent === 'glacier' ? 'ice' : agent === 'groundwater' ? 'limestone' : 'grass';
    buildMuseumPlinth(THREE, group, {
      w: 15.6, d: 10.2, topKind, sideKind: 'strata', yTop: -2.2, repeat: [3, 2],
    });

    if (agent === 'river') {
      const cut = 1.15 + stage * 2.1;
      const greenMat = pbrMat(THREE, 'moss', { color: 0xffffff, fallback: 0x4b8f4c, rough: 0.9, repeat: [2, 2], bump: 0.06 });
      const strataMat = pbrMat(THREE, 'strata', { color: 0xe6cda6, fallback: 0xa8865c, rough: 0.9, repeat: [2, 2], bump: 0.06 });
      const shapeL = new THREE.Shape([
        new THREE.Vector2(-7.8, -2.2), new THREE.Vector2(-7.8, 2.3),
        new THREE.Vector2(-2.2 - stage * 0.6, 2.1),
        new THREE.Vector2(-0.55 - stage * 1.1, 2.0 - cut), new THREE.Vector2(-0.2, -2.2),
      ]);
      const shapeR = new THREE.Shape([
        new THREE.Vector2(7.8, -2.2), new THREE.Vector2(7.8, 2.3),
        new THREE.Vector2(2.2 + stage * 0.6, 2.1),
        new THREE.Vector2(0.55 + stage * 1.1, 2.0 - cut), new THREE.Vector2(0.2, -2.2),
      ]);
      for (const sh of [shapeL, shapeR]) {
        const geo = new THREE.ExtrudeGeometry(sh, { depth: 9.8, bevelEnabled: false });
        geo.translate(0, 0, -4.9);
        const mesh = new THREE.Mesh(geo, [greenMat, strataMat]);
        mesh.castShadow = true; mesh.receiveShadow = true;
        group.add(mesh);
      }
      const stream = buildWaterPlane(THREE, 1.35 + stage * 1.6, 9.7, {
        color: 0x0ea5e9, opacity: 0.88, y: 2.05 - cut, x: 0, z: 0, repeat: [1, 4],
      });
      group.add(stream);
      group.add(buildDetailedTree(THREE, -4.8, 2.15, -2.0, { s: 0.85, kind: 'pine' }));
      group.add(buildDetailedTree(THREE, 4.9, 2.15, 1.8, { s: 0.92, kind: 'pine' }));
      api.markPickable?.(stream, { en: 'River Carving V-Valley', hi: 'V-आकार की घाटी काटती नदी' });
      addLabel(new THREE.Vector3(-4.5, 2.6, 0), 'Valley Slope', 'घाटी ढलान');
      addLabel(new THREE.Vector3(0, 2.35 - cut, 2.6), 'River Channel', 'नदी चैनल', true);
    } else if (agent === 'waves') {
      const rockMat = pbrMat(THREE, 'strata', { color: 0xe6cda6, fallback: 0x8b7355, rough: 0.9, repeat: [2, 2], bump: 0.08 });
      const grassMat = pbrMat(THREE, 'grass', { color: 0xffffff, fallback: 0x4b8f4c, repeat: [2, 2] });
      const cliff = new THREE.Mesh(new THREE.BoxGeometry(6.8, 4.8, 9.6), rockMat);
      cliff.position.set(-4.3, 0.2, 0); cliff.castShadow = true; cliff.receiveShadow = true;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(6.85, 0.3, 9.65), grassMat);
      cap.position.set(-4.3, 2.75, 0);
      group.add(cliff, cap);

      // Authentic hollow sea arch bridge spanning to separated sea stack
      const stackX = 2.4 + stage * 1.4;
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.28, 4.3, 10), rockMat);
      stack.position.set(stackX, -0.05, 0); stack.castShadow = true;
      group.add(stack);
      if (stage < 0.72) {
        const span = stackX - (-0.9);
        const arch = new THREE.Mesh(new THREE.BoxGeometry(span, 0.95, 2.3), rockMat);
        arch.position.set(-0.9 + span / 2, 1.65, 0); arch.castShadow = true;
        group.add(arch);
      }
      const sea = buildWaterPlane(THREE, 9.2, 9.6, { color: 0x0284c7, opacity: 0.86, y: -1.15, x: 3.1, z: 0, repeat: [3, 3] });
      const beach = new THREE.Mesh(new THREE.BoxGeometry(3.2 + stage * 1.4, 0.24, 9.5), pbrMat(THREE, 'sand', { color: 0xf4dca8, fallback: 0xe6cf93 }));
      beach.position.set(6.0, -2.08, 0); beach.receiveShadow = true;
      group.add(sea, beach);
      api.markPickable?.(stack, { en: 'Wave-Cut Sea Stack & Arch', hi: 'समुद्री स्तंभ व मेहराब' });
      addLabel(new THREE.Vector3(-4.2, 3.3, 0), 'Sea Cliff', 'समुद्री भृगु');
      addLabel(new THREE.Vector3(stackX, 2.6, 0), stage < 0.72 ? 'Sea Arch' : 'Sea Stack', stage < 0.72 ? 'समुद्री मेहराब' : 'समुद्री स्तंभ', true);
      addLabel(new THREE.Vector3(5.8, -1.3, 2.2), 'Beach Deposit', 'पुलिन निक्षेप');
    } else if (agent === 'wind') {
      // Sculpted crescentic Barchan sand dunes with sharp windward/slip-face profile
      const sandMat = pbrMat(THREE, 'sand', { color: 0xf2d294, fallback: 0xd9b36c, rough: 0.88, repeat: [2, 2], bump: 0.06 });
      const makeBarchan = (cx, cz, s) => {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(2.1 * s, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.45), sandMat);
        body.scale.set(1.25, 0.58 + stage * 0.48, 0.72);
        const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.65 * s, 2.8 * s, 12), sandMat);
        hornL.rotation.z = -Math.PI * 0.46; hornL.rotation.y = 0.45;
        hornL.position.set(1.7 * s, 0.28 * s, -0.95 * s);
        const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.65 * s, 2.8 * s, 12), sandMat);
        hornR.rotation.z = -Math.PI * 0.46; hornR.rotation.y = -0.45;
        hornR.position.set(1.7 * s, 0.28 * s, 0.95 * s);
        g.add(body, hornL, hornR);
        g.position.set(cx, -2.2, cz);
        return enableShadow(g);
      };
      group.add(makeBarchan(-2.8, -0.9, 1.08), makeBarchan(2.2, 1.4, 0.9), makeBarchan(3.2, -2.3, 0.72));
      addLabel(new THREE.Vector3(-2.6, 0.4 + stage * 0.8, -0.9), 'Barchan Sand Dune', 'बरखान बालू-टिब्बा', true);
    } else if (agent === 'glacier') {
      const rockMat = pbrMat(THREE, 'granite', { color: 0x8e8d88, fallback: 0x6f6e6a, rough: 0.92, repeat: [2, 2], bump: 0.08 });
      const iceMat = pbrMat(THREE, 'ice', { color: 0xd8f3ff, fallback: 0xc2ebff, rough: 0.22, metal: 0.1, repeat: [2, 3], bump: 0.05 });
      const shL = new THREE.Shape([new THREE.Vector2(-7.8, -2.2), new THREE.Vector2(-7.8, 2.7), new THREE.Vector2(-3.2, 2.45), new THREE.Vector2(-2.2, -1.6), new THREE.Vector2(-0.5, -2.2)]);
      const shR = new THREE.Shape([new THREE.Vector2(7.8, -2.2), new THREE.Vector2(7.8, 2.7), new THREE.Vector2(3.2, 2.45), new THREE.Vector2(2.2, -1.6), new THREE.Vector2(0.5, -2.2)]);
      for (const sh of [shL, shR]) {
        const geo = new THREE.ExtrudeGeometry(sh, { depth: 9.8, bevelEnabled: false });
        geo.translate(0, 0, -4.9);
        const m = new THREE.Mesh(geo, rockMat); m.castShadow = true; m.receiveShadow = true;
        group.add(m);
      }
      const glH = 0.85 + (1 - stage) * 1.5;
      const glacier = new THREE.Mesh(new THREE.BoxGeometry(4.4, glH, 9.2), iceMat);
      glacier.position.set(0, -2.18 + glH / 2, -0.2); glacier.castShadow = true;
      const moraine = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.45, 10, 20, Math.PI), rockMat);
      moraine.rotation.x = Math.PI / 2; moraine.position.set(0, -2.05, 4.1);
      group.add(glacier, moraine);
      addLabel(new THREE.Vector3(0, 0.7, 0), 'U-Shaped Glacier Valley', 'U-आकार की हिमनद घाटी', true);
      addLabel(new THREE.Vector3(0, -1.25, 4.1), 'Terminal Moraine', 'अंतिम हिमोढ़');
    } else {
      // Groundwater / Karst Limestone Cavern with stalactites, stalagmites & underground blue river
      const limeMat = pbrMat(THREE, 'limestone', { color: 0xd8d2c3, fallback: 0xbcb8ad, rough: 0.9, transparent: true, opacity: 0.52, depthWrite: false });
      const block = new THREE.Mesh(new THREE.BoxGeometry(15.0, 4.2, 9.0), limeMat);
      block.position.set(0, -0.1, 0);
      group.add(block);
      const cavern = new THREE.Mesh(
        new THREE.SphereGeometry(1.6 + stage * 1.5, 22, 14),
        new THREE.MeshStandardMaterial({ color: 0x162230, roughness: 0.95 }),
      );
      cavern.scale.set(1.9, 0.78, 1.25); cavern.position.set(0, -0.75, 0);
      group.add(cavern);
      const spMat = new THREE.MeshStandardMaterial({ color: 0xf0e9d2, roughness: 0.55 });
      for (let i = -2; i <= 2; i++) {
        const st = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.9 + stage * 0.65, 10), spMat);
        st.rotation.x = Math.PI; st.position.set(i * 1.05, 0.15, 0.3);
        const sg = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.55 + stage * 0.5, 10), spMat);
        sg.position.set(i * 1.05 + 0.25, -1.65, 0.3);
        group.add(st, sg);
      }
      const stream = buildWaterPlane(THREE, 9.0, 2.2, { color: 0x0ea5e9, opacity: 0.9, y: -1.85, x: 0, z: 1.5, repeat: [3, 1] });
      group.add(stream);
      addLabel(new THREE.Vector3(0, 2.35, 0), 'Limestone Sinkhole', 'चूना-पत्थर घोलरंध्र');
      addLabel(new THREE.Vector3(0, -0.6, 1.8), 'Cavern & Stalactites', 'कंदरा व स्टैलेक्टाइट', true);
    }
    api.invalidate();
  }

  function place(showLabels = true) {
    placeLabelsSmart(api, labelHost, labels, showLabels);
  }
  const relabel = () => labels.forEach((l) => { l.el.textContent = i18n.pair(l.en, l.hi); });
  return { update, place, relabel, dispose() { clear(); scene.remove(group); } };
}
