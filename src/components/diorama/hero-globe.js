// Home's illustrative Three.js globe (Natural Earth texture; decorative, not a boundary map).
import { makeToolkit } from './toolkit.js';
export function createHeroGlobe3d(api, { textureUrl = null, reducedMotion = false } = {}) {
  const tk = makeToolkit(api, null), { THREE, group } = tk;
  api.target.set(0, 0, 0); api.flyTo?.({ target: { x: 0, y: 0, z: 0 } }, 0);
  const globe = new THREE.Group(); globe.rotation.y = -2.4; group.add(globe);
  const R = 3.95, mat = new THREE.MeshStandardMaterial({ color: 0x327c91, roughness: 0.72, metalness: 0.1 });
  const sph = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), mat); globe.add(sph);
  api.markPickable?.(sph, null);
  let tex = null, dead = false;
  if (textureUrl) try {
    tex = new THREE.TextureLoader().load(textureUrl, (l) => {
      if (dead) { l.dispose(); return; }
      l.colorSpace = THREE.SRGBColorSpace; l.anisotropy = 4; mat.map = l; mat.color.setHex(0xffffff); mat.needsUpdate = true; api.invalidate();
    }, undefined, () => {});
  } catch {}
  for (const s of [
    { lat: 28, lon: 84, en: 'Himalayan landscapes', hi: 'हिमालयी भू-दृश्य', theme: 'T02' },
    { lat: 5, lon: 82, en: 'Indian Ocean', hi: 'हिंद महासागर', theme: 'T10' },
    { lat: 43, lon: 66, en: 'Historic trade routes', hi: 'ऐतिहासिक व्यापार मार्ग', theme: 'T13' },
  ]) {
    const phi = (s.lon + 180) * Math.PI / 180, th = (90 - s.lat) * Math.PI / 180;
    const d = new THREE.Vector3(-Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffd47a, emissive: 0xd97706, emissiveIntensity: 0.65, roughness: 0.25, metalness: 0.5 }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 8, 32), new THREE.MeshBasicMaterial({ color: 0xffe6a2 }));
    dot.position.copy(d).multiplyScalar(R + 0.06); ring.position.copy(d).multiplyScalar(R + 0.09);
    ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d);
    globe.add(dot, ring); tk.pick(dot, s.en, s.hi, { theme: s.theme }); tk.pick(ring, s.en, s.hi, { theme: s.theme });
  }
  const o1 = new THREE.Mesh(new THREE.TorusGeometry(4.95, 0.024, 8, 96), new THREE.MeshBasicMaterial({ color: 0xf2b95e, transparent: true, opacity: 0.78 }));
  const o2 = new THREE.Mesh(new THREE.TorusGeometry(5.32, 0.012, 8, 96), new THREE.MeshBasicMaterial({ color: 0x9dd8d3, transparent: true, opacity: 0.28 }));
  o1.rotation.set(1.1, -0.25, 0.32); o2.rotation.set(1.3, 0.2, -0.25); group.add(o1, o2);
  const gm = THREE.ShaderMaterial ? new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(0x6bc9c0) } }, vertexShader: 'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform vec3 c;varying vec3 n,v;void main(){gl_FragColor=vec4(c,pow(clamp(1.-max(0.,dot(n,-v)),0.,1.),3.)*.62);}', transparent: true, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false }) : new THREE.MeshBasicMaterial({ color: 0x6bc9c0, transparent: true, opacity: 0.1, side: THREE.BackSide });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.075, 48, 32), gm));
  let spin = !reducedMotion; api.setPlaying(spin); api.invalidate();
  return { update() {}, place() {}, relabel() {}, setReducedMotion(v) { spin = !v; api.setPlaying(spin); api.invalidate(); }, tick(_n, dt) { if (spin) { globe.rotation.y += dt * 0.06; api.invalidate(); } }, dispose() { dead = true; tex?.dispose(); tk.dispose(); } };
}
