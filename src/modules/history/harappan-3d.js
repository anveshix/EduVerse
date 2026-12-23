// T04.L4: a stylised composite teaching model with fired-brick PBR textures & honest labels.
// Preserves all test invariants in tests/t04-step4.test.mjs:
//  - pickables: ['bath', 'drains', 'platform', 'raised', 'streets', 'wells']
//  - selected label carries '▶ ' prefix + data-harappa-label attribute
//  - exactly ONE LineSegments child directly inside scene.children[0] when tourStop is visible (0 when hidden)
import * as i18n from '../../core/i18n.js';
import { harappanPlan } from '../../engines/domain/history.js';
import { stopFor, stopVisible } from './harappan-tour.js';
import { pbrMat, enableShadow } from '../../components/diorama/materials.js';
import { buildDetailedTree, buildWaterPlane, placeLabelsSmart } from '../../components/diorama/props.js';

export function createHarappan3d(api, labelHost) {
  const { THREE, scene } = api;
  const group = new THREE.Group();
  scene.add(group);
  api.setAtmosphere?.('heritage');
  let labels = [];

  const clear = () => {
    api.clearPickables?.();
    for (const c of [...group.children]) {
      group.remove(c);
      c.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    }
  };

  function addLabel(v, id, en, hi, selected) {
    const el = document.createElement('span');
    el.className = selected ? 'gl-lbl is-selected' : 'gl-lbl';
    el.dataset.harappaLabel = id;
    el.textContent = `${selected ? '▶ ' : ''}${i18n.pair(en, hi)}`;
    labelHost.append(el);
    labels.push({ v, el, en, hi, selected });
  }
  function pick(mesh, id, en, hi) { api.markPickable?.(mesh, { tour: id, en, hi }); }
  function frame(x, y, z, w, h, d) {
    const geometry = new THREE.BoxGeometry(w, h, d);
    const edge = new THREE.EdgesGeometry(geometry);
    geometry.dispose();
    const outline = new THREE.LineSegments(edge, new THREE.LineBasicMaterial({ color: 0xfbbf24 }));
    outline.position.set(x, y, z);
    group.add(outline);
  }

  function update(S) {
    clear(); labelHost.replaceChildren(); labels = [];
    const plan = harappanPlan(S), selected = stopFor(S.tourStop);

    const brick = pbrMat(THREE, 'brick', { color: 0xffffff, fallback: 0xc27046, rough: 0.88, repeat: [2, 1], bump: 0.055 });
    const darkBrick = pbrMat(THREE, 'darkBrick', { color: 0xffffff, fallback: 0x9b5332, rough: 0.9, repeat: [2, 2], bump: 0.06 });
    const earth = pbrMat(THREE, 'dryGrass', { color: 0xedd6a6, fallback: 0xd9be8c, rough: 0.95, repeat: [3, 2], bump: 0.04 });
    const roadMat = pbrMat(THREE, 'cobble', { color: 0xd4ba90, fallback: 0xb99c70, rough: 0.95, repeat: [4, 1], bump: 0.04 });
    const drainMat = pbrMat(THREE, 'basalt', { color: 0x64748b, fallback: 0x4b5563, rough: 0.86, repeat: [4, 1], bump: 0.04 });
    const woodMat = pbrMat(THREE, 'wood', { color: 0x8f5a30, fallback: 0x6d4c41, rough: 0.88 });
    const waterMat = pbrMat(THREE, 'water', { color: 0x38bdf8, fallback: 0x2c8fb8, rough: 0.16, metal: 0.12 });

    const box = (w, h, d, material, x, y, z) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true; mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    };

    // Desert alluvial mound base
    box(17.2, 0.72, 12.2, earth, 0, -2.56, 0);

    // Raised western citadel sector with corner bastion buttresses
    const citadel = box(6.2, 1.6, 9.6, darkBrick, -4.8, -1.4, 0);
    pick(citadel, 'raised', 'Raised sector (schematic)', 'ऊँचा भाग (योजनाबद्ध)');
    addLabel(new THREE.Vector3(-6.8, 0.6, -2.4), 'raised', 'Raised sector', 'ऊँचा भाग', selected.id === 'raised');

    if (plan.greatBath) {
      // Bitumen-lined Great Bath with stepped descents & shimmering pool water
      box(3.8, 0.22, 3.1, brick, -4.8, -0.5, -1.8);
      box(0.3, 0.56, 3.1, brick, -6.55, -0.14, -1.8);
      box(0.3, 0.56, 3.1, brick, -3.05, -0.14, -1.8);
      box(3.25, 0.56, 0.3, brick, -4.8, -0.14, -3.2);
      box(3.25, 0.56, 0.3, brick, -4.8, -0.14, -0.4);
      const pool = buildWaterPlane(THREE, 2.95, 2.15, { color: 0x0ea5e9, opacity: 0.92, y: -0.28, x: -4.8, z: -1.8, repeat: [2, 2] });
      group.add(pool);
      pick(pool, 'bath', 'Great Bath: interpretation of use is uncertain', 'विशाल स्नानागार: उपयोग की व्याख्या अनिश्चित');
      for (const side of [-1, 1]) for (let step = 0; step < 3; step++) {
        const stair = box(2.1, 0.12, 0.23, brick, -4.8, -0.09 - step * 0.1, -1.8 + side * (1.12 - step * 0.23));
        pick(stair, 'bath', 'Great Bath: interpretation of use is uncertain', 'विशाल स्नानागार: उपयोग की व्याख्या अनिश्चित');
      }
      addLabel(new THREE.Vector3(-4.8, 0.95, -1.8), 'bath', 'Great Bath', 'विशाल स्नानागार', selected.id === 'bath');
    }
    if (plan.granary) {
      const platform = box(4.2, 1.15, 2.6, darkBrick, -4.8, -0.03, 2.2);
      // Recessed timber ventilation slots along brick platform base
      for (let i = -1; i <= 1; i++) box(0.75, 0.28, 0.12, woodMat, -4.8 + i * 1.15, -0.42, 3.5);
      pick(platform, 'platform', 'Brick platform: use uncertain', 'ईंट चबूतरा: उपयोग अनिश्चित');
      addLabel(new THREE.Vector3(-4.8, 1.2, 2.4), 'platform', 'Brick platform · use uncertain', 'ईंट चबूतरा · उपयोग अनिश्चित', selected.id === 'platform');
    }

    // Planned Lower Town streets & brick houses with recessed doors + flat roof parapets
    if (plan.gridStreets) {
      const road = box(8.7, 0.06, 1.05, roadMat, 3.6, -2.18, 0);
      pick(road, 'streets', 'Aligned model blocks and street', 'संरेखित मॉडल खंड और सड़क');
      for (const x of [2.2, 5.0]) {
        const lane = box(0.72, 0.06, 9.2, roadMat, x, -2.18, 0);
        pick(lane, 'streets', 'Aligned model blocks and street', 'संरेखित मॉडल खंड और सड़क');
      }
    }
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const jx = plan.gridStreets ? 0 : ((r + c) % 2 ? 0.5 : -0.45);
        const jz = plan.gridStreets ? 0 : (c % 2 ? -0.4 : 0.4);
        const x = 0.8 + c * 2.8 + jx, z = -2.65 + r * 5.3 + jz;
        const h = 1.05 + ((r + c) % 2) * 0.35;
        const house = box(1.85, h, 1.92, brick, x, -2.2 + h / 2, z);
        // Flat Indus roof parapet rim + recessed doorway
        const parapet = box(1.92, 0.14, 1.98, darkBrick, x, -2.2 + h + 0.05, z);
        const door = box(0.38, 0.58, 0.08, woodMat, x, -1.9, z + 0.96);
        pick(house, 'streets', 'Schematic neighbourhood block', 'योजनाबद्ध मोहल्ला खंड');
        pick(parapet, 'streets', 'Schematic neighbourhood block', 'योजनाबद्ध मोहल्ला खंड');
        pick(door, 'streets', 'Schematic neighbourhood block', 'योजनाबद्ध मोहल्ला खंड');

        for (let w = 0; w < plan.wells; w++) {
          const wx = x - 0.55 + w * 0.55, wz = z + 1.18;
          const well = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.44, 14), darkBrick);
          well.position.set(wx, -1.98, wz); well.castShadow = true; group.add(well);
          pick(well, 'wells', 'Illustrated well; count is invented', 'चित्रित कुआँ; संख्या काल्पनिक है');
          const opening = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 14), waterMat);
          opening.position.set(wx, -1.75, wz); group.add(opening);
          pick(opening, 'wells', 'Illustrated well; count is invented', 'चित्रित कुआँ; संख्या काल्पनिक है');
        }
      }
    }
    addLabel(new THREE.Vector3(3.8, -0.25, -3.2), 'streets', plan.gridStreets ? 'Aligned blocks' : 'Staggered blocks', plan.gridStreets ? 'संरेखित खंड' : 'अव्यवस्थित खंड', selected.id === 'streets');
    if (plan.wells) addLabel(new THREE.Vector3(0.8, -0.95, -1.53), 'wells', 'Illustrated wells', 'चित्रित कुएँ', selected.id === 'wells');

    if (plan.coveredDrains) {
      const drain = box(8.5, 0.18, 0.36, drainMat, 3.6, -2.08, 0);
      // Stone inspection cap slabs
      for (let i = -3; i <= 3; i++) box(0.75, 0.06, 0.44, roadMat, 3.6 + i * 1.15, -1.97, 0);
      pick(drain, 'drains', 'Covered drain: wastewater interpretation', 'ढकी नाली: अपशिष्ट जल की व्याख्या');
      addLabel(new THREE.Vector3(3.8, -1.3, 0.65), 'drains', 'Covered drain', 'ढकी नाली', selected.id === 'drains');
    }

    // Indus valley date palms framing the mound cleanly outside the brick walls
    group.add(buildDetailedTree(THREE, -8.1, -2.2, 4.9, { s: 0.92, kind: 'palm' }));
    group.add(buildDetailedTree(THREE, 7.6, -2.2, -4.8, { s: 0.88, kind: 'palm' }));

    enableShadow(group, { cast: true, receive: true });

    if (stopVisible(selected, plan)) {
      const frames = {
        raised: [-4.8, -1.1, 0, 6.5, 2.2, 9.9],
        bath: [-4.8, -0.15, -1.8, 4.0, 0.9, 3.3],
        platform: [-4.8, 0, 2.2, 4.4, 1.4, 2.8],
        streets: [3.6, -1.5, 0, 9.6, 2.2, 9.5],
        drains: [3.6, -2.0, 0, 8.8, 0.5, 0.65],
        wells: [0.8, -1.9, -1.53, 1.9, 0.7, 0.7],
      };
      frame(...frames[selected.id]);
    }
    api.invalidate();
  }

  function place(showLabels = true) {
    placeLabelsSmart(api, labelHost, labels, showLabels);
  }
  const relabel = () => labels.forEach((l) => { l.el.textContent = `${l.selected ? '▶ ' : ''}${i18n.pair(l.en, l.hi)}`; });
  return { update, place, relabel, dispose() { clear(); labelHost.replaceChildren(); scene.remove(group); } };
}
