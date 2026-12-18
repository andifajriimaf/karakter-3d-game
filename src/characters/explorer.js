import * as THREE from 'three';

export function createExplorerCharacter() {
  const character = new THREE.Group();
  const sphere = new THREE.SphereGeometry(1, 20, 14);
  const materials = {
    jacket: new THREE.MeshStandardMaterial({ color: '#087f86', roughness: 0.72 }),
    jacketLight: new THREE.MeshStandardMaterial({ color: '#11a0a1', roughness: 0.7 }),
    orange: new THREE.MeshStandardMaterial({ color: '#ff9145', roughness: 0.68 }),
    skin: new THREE.MeshStandardMaterial({ color: '#efb58d', roughness: 0.82 }),
    blush: new THREE.MeshStandardMaterial({ color: '#df887c', roughness: 0.9 }),
    hair: new THREE.MeshStandardMaterial({ color: '#392923', roughness: 0.9 }),
    shirt: new THREE.MeshStandardMaterial({ color: '#f5e5c5', roughness: 0.9 }),
    pants: new THREE.MeshStandardMaterial({ color: '#27384a', roughness: 0.86 }),
    boots: new THREE.MeshStandardMaterial({ color: '#62443a', roughness: 0.85 }),
    eye: new THREE.MeshStandardMaterial({ color: '#28251f', roughness: 0.55 }),
    white: new THREE.MeshStandardMaterial({ color: '#fff8e9', roughness: 0.5 }),
    strap: new THREE.MeshStandardMaterial({ color: '#60443a', roughness: 0.82 })
  };
  const palettes = [
    { jacket: '#087f86', jacketLight: '#11a0a1', accent: '#ff9145' },
    { jacket: '#65488d', jacketLight: '#9270ba', accent: '#f2c65b' },
    { jacket: '#37664e', jacketLight: '#6d9a62', accent: '#e9875b' }
  ];

  const part = (geometry, material, position, scale, rotation = null) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    if (rotation) mesh.rotation.set(...rotation);
    character.add(mesh);
    return mesh;
  };
  const ball = (material, position, scale) => part(sphere, material, position, scale);

  // Backpack and torso.
  part(new THREE.BoxGeometry(0.47, 0.55, 0.24), materials.orange, [0, 1.16, -0.27], [1, 1, 1]);
  part(new THREE.BoxGeometry(0.1, 0.42, 0.035), materials.strap, [0.02, 1.18, -0.135], [1, 1, 1]);
  ball(materials.jacket, [0, 1.08, 0], [0.36, 0.44, 0.27]);
  ball(materials.shirt, [0, 1.08, 0.235], [0.17, 0.34, 0.055]);
  part(new THREE.BoxGeometry(0.045, 0.37, 0.035), materials.orange, [-0.17, 1.1, 0.225], [1, 1, 1]);
  part(new THREE.BoxGeometry(0.045, 0.37, 0.035), materials.orange, [0.17, 1.1, 0.225], [1, 1, 1]);
  ball(materials.orange, [0, 1.39, 0.205], [0.19, 0.085, 0.11]);
  part(new THREE.BoxGeometry(0.55, 0.09, 0.34), materials.strap, [0, 0.78, 0], [1, 1, 1]);
  ball(materials.orange, [0, 0.78, 0.18], [0.065, 0.055, 0.035]);

  // Head, ears and friendly face.
  part(new THREE.CylinderGeometry(0.12, 0.14, 0.18, 12), materials.skin, [0, 1.48, 0], [1, 1, 1]);
  ball(materials.skin, [0, 1.76, 0.015], [0.35, 0.4, 0.31]);
  ball(materials.skin, [-0.34, 1.73, 0.005], [0.085, 0.12, 0.07]);
  ball(materials.skin, [0.34, 1.73, 0.005], [0.085, 0.12, 0.07]);
  ball(materials.blush, [-0.215, 1.64, 0.253], [0.07, 0.035, 0.022]);
  ball(materials.blush, [0.215, 1.64, 0.253], [0.07, 0.035, 0.022]);
  ball(materials.white, [-0.12, 1.79, 0.287], [0.064, 0.078, 0.035]);
  ball(materials.white, [0.12, 1.79, 0.287], [0.064, 0.078, 0.035]);
  ball(materials.eye, [-0.12, 1.78, 0.317], [0.033, 0.05, 0.022]);
  ball(materials.eye, [0.12, 1.78, 0.317], [0.033, 0.05, 0.022]);
  ball(materials.white, [-0.13, 1.8, 0.336], [0.012, 0.016, 0.01]);
  ball(materials.white, [0.11, 1.8, 0.336], [0.012, 0.016, 0.01]);
  ball(materials.skin, [0, 1.68, 0.32], [0.055, 0.045, 0.045]);
  part(new THREE.CylinderGeometry(0.009, 0.009, 0.13, 8), materials.strap, [0, 1.57, 0.292], [1, 1, 1], [0, 0, Math.PI / 2]);

  // Swept hair, cap crown and orange band.
  ball(materials.hair, [0, 2.025, -0.015], [0.355, 0.18, 0.32]);
  ball(materials.hair, [-0.11, 1.96, 0.238], [0.2, 0.11, 0.12]);
  part(new THREE.CylinderGeometry(0.4, 0.4, 0.055, 24), materials.jacket, [0, 2.08, 0], [1, 1, 1]);
  part(new THREE.CylinderGeometry(0.29, 0.31, 0.25, 20), materials.jacketLight, [0, 2.19, 0], [1, 1, 1]);
  part(new THREE.CylinderGeometry(0.296, 0.296, 0.04, 20), materials.orange, [0, 2.12, 0], [1, 1, 1]);

  // Jacket sleeves, hands, trousers and boots.
  ball(materials.jacketLight, [-0.4, 1.19, 0], [0.15, 0.32, 0.16]);
  ball(materials.jacketLight, [0.4, 1.19, 0], [0.15, 0.32, 0.16]);
  ball(materials.orange, [-0.46, 0.91, 0.015], [0.13, 0.08, 0.14]);
  ball(materials.orange, [0.46, 0.91, 0.015], [0.13, 0.08, 0.14]);
  ball(materials.skin, [-0.47, 0.81, 0.035], [0.12, 0.13, 0.12]);
  ball(materials.skin, [0.47, 0.81, 0.035], [0.12, 0.13, 0.12]);
  ball(materials.pants, [0, 0.63, 0], [0.31, 0.23, 0.22]);
  ball(materials.pants, [-0.16, 0.34, 0], [0.14, 0.34, 0.16]);
  ball(materials.pants, [0.16, 0.34, 0], [0.14, 0.34, 0.16]);
  ball(materials.boots, [-0.16, 0.075, 0.06], [0.17, 0.12, 0.23]);
  ball(materials.boots, [0.16, 0.075, 0.06], [0.17, 0.12, 0.23]);
  part(new THREE.BoxGeometry(0.25, 0.035, 0.035), materials.orange, [-0.16, 0.2, 0.145], [1, 1, 1]);
  part(new THREE.BoxGeometry(0.25, 0.035, 0.035), materials.orange, [0.16, 0.2, 0.145], [1, 1, 1]);

  character.userData.paletteCount = palettes.length;
  character.userData.paletteIndex = 0;
  character.userData.setPalette = (index) => {
    const paletteIndex = ((index % palettes.length) + palettes.length) % palettes.length;
    const palette = palettes[paletteIndex];
    materials.jacket.color.set(palette.jacket);
    materials.jacketLight.color.set(palette.jacketLight);
    materials.orange.color.set(palette.accent);
    character.userData.paletteIndex = paletteIndex;
  };

  character.position.y = 0.07;
  return character;
}
