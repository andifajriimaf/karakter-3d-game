import * as THREE from 'three';
import { Scene } from '../scene.js';
import { addButton, addText } from '../hud.js';
import { createExplorerCharacter } from '../characters/explorer.js';

const GAME_KEYS = new Set([
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'KeyW', 'KeyA', 'KeyS', 'KeyD'
]);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export class BootScene extends Scene {
  create() {
    this.root.background = new THREE.Color('#b7dfe0');
    this.root.add(new THREE.AmbientLight(0xffffff, 1.25));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(-3, 7, 5);
    this.root.add(keyLight);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: '#a9d7ca', roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.32;
    this.root.add(ground);

    const lowerRim = new THREE.Mesh(
      new THREE.CylinderGeometry(4.05, 4.05, 0.18, 48),
      new THREE.MeshStandardMaterial({ color: '#087f86', roughness: 0.78 })
    );
    lowerRim.position.y = -0.22;
    this.root.add(lowerRim);
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(3.95, 3.95, 0.18, 48),
      new THREE.MeshStandardMaterial({ color: '#d8f0dd', roughness: 0.9 })
    );
    platform.position.y = -0.08;
    this.root.add(platform);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.62, 0.035, 8, 64),
      new THREE.MeshStandardMaterial({ color: '#ff9145', roughness: 0.65 })
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = 0.018;
    this.root.add(outerRing);
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.018, 6, 64),
      new THREE.MeshStandardMaterial({ color: '#82c8bc', roughness: 0.8 })
    );
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = 0.012;
    this.root.add(innerRing);

    const groundShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.55, 28),
      new THREE.MeshBasicMaterial({ color: '#406f68', transparent: true, opacity: 0.22 })
    );
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.set(0, 0.025, 0.02);
    groundShadow.scale.set(1.2, 0.58, 1);
    this.root.add(groundShadow);

    this.character = createExplorerCharacter();
    this.root.add(this.character);
    this.keys = new Set();
    this.buttons = [];
    this.drag = { pointerId: null, x: 0, y: 0, moveX: 0, moveZ: 0 };
    this.elapsed = 0;

    this.title = addText('TEAL EXPLORER', {
      top: 'calc(env(safe-area-inset-top) + 22px)',
      left: '50%',
      transform: 'translateX(-50%)',
      color: '#123d48',
      fontSize: '14px',
      fontWeight: '800',
      letterSpacing: '0.2em',
      textShadow: '0 1px 0 rgba(255,255,255,0.4)'
    });
    const touch = window.matchMedia('(any-pointer: coarse)').matches;
    this.hint = addText(touch
      ? 'SERET UNTUK BERGERAK · BAJU UNTUK GANTI KOSTUM'
      : 'WASD / ARROWS  ·  DRAG  ·  C: CHANGE OUTFIT', {
      top: 'calc(env(safe-area-inset-top) + 48px)',
      left: '50%',
      transform: 'translateX(-50%)',
      color: '#32636a',
      fontSize: '10px',
      fontWeight: '700',
      letterSpacing: '0.12em',
      whiteSpace: 'nowrap'
    });

    if (touch) this.addDpad();
    this.paletteIndex = 0;
    this.costumeButton = addButton({
      icon: 'shirt',
      label: 'Change outfit (C)',
      style: {
        position: 'absolute',
        right: '18px',
        bottom: '28px',
        width: '58px',
        height: '58px',
        backgroundColor: 'rgba(8, 91, 99, 0.88)',
        border: '1px solid rgba(255,255,255,0.5)',
        boxShadow: '0 5px 16px rgba(14, 59, 65, 0.18)',
        backgroundSize: '48%'
      },
      onPress: () => this.cycleOutfit()
    });
    this.buttons.push(this.costumeButton);
    this.canvas = this.game.renderer.domElement;
    this.onPointerDown = (event) => {
      this.drag.pointerId = event.pointerId;
      this.drag.x = event.clientX;
      this.drag.y = event.clientY;
      this.drag.moveX = 0;
      this.drag.moveZ = 0;
      this.canvas.setPointerCapture(event.pointerId);
    };
    this.onPointerMove = (event) => {
      if (event.pointerId !== this.drag.pointerId) return;
      this.drag.moveX = clamp((event.clientX - this.drag.x) / 68, -1, 1);
      this.drag.moveZ = clamp((event.clientY - this.drag.y) / 68, -1, 1);
    };
    this.onPointerUp = (event) => {
      if (event.pointerId !== this.drag.pointerId) return;
      this.drag.pointerId = null;
      this.drag.moveX = 0;
      this.drag.moveZ = 0;
    };
    this.onKeyDown = (event) => {
      if (event.code === 'KeyC') {
        event.preventDefault();
        if (!event.repeat) this.cycleOutfit();
        return;
      }
      if (!GAME_KEYS.has(event.code)) return;
      event.preventDefault();
      this.keys.add(event.code);
    };
    this.onKeyUp = (event) => this.keys.delete(event.code);
    this.onBlur = () => this.keys.clear();

    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('pointercancel', this.onPointerUp);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
  }

  cycleOutfit() {
    const count = this.character.userData.paletteCount;
    this.paletteIndex = (this.paletteIndex + 1) % count;
    this.character.userData.setPalette(this.paletteIndex);
  }

  addDpad() {
    const base = {
      position: 'absolute',
      width: '58px',
      height: '58px',
      backgroundColor: 'rgba(8, 91, 99, 0.88)',
      border: '1px solid rgba(255,255,255,0.5)',
      boxShadow: '0 5px 16px rgba(14, 59, 65, 0.18)',
      backgroundSize: '48%'
    };
    const add = (icon, label, code, left, bottom) => {
      const button = addButton({
        icon,
        label,
        style: { ...base, left, bottom },
        onPress: () => this.keys.add(code),
        onRelease: () => this.keys.delete(code)
      });
      this.buttons.push(button);
    };
    add('arrow-left', 'Move left', 'ArrowLeft', '18px', '28px');
    add('arrow-right', 'Move right', 'ArrowRight', '150px', '28px');
    add('arrow-up', 'Move forward', 'ArrowUp', '84px', '94px');
    add('arrow-down', 'Move back', 'ArrowDown', '84px', '28px');
  }

  update(dt) {
    this.elapsed += dt;
    let moveX = this.drag.moveX;
    let moveZ = this.drag.moveZ;
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) moveX += 1;
    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) moveX -= 1;
    if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) moveZ += 1;
    if (this.keys.has('ArrowUp') || this.keys.has('KeyW')) moveZ -= 1;
    const length = Math.hypot(moveX, moveZ);
    if (length > 1) {
      moveX /= length;
      moveZ /= length;
    }

    this.character.position.x = clamp(this.character.position.x + moveX * 2.2 * dt, -2.65, 2.65);
    this.character.position.z = clamp(this.character.position.z + moveZ * 2.2 * dt, -2.65, 2.65);
    if (length > 0.04) {
      const target = Math.atan2(moveX, moveZ);
      const difference = Math.atan2(
        Math.sin(target - this.character.rotation.y),
        Math.cos(target - this.character.rotation.y)
      );
      this.character.rotation.y += difference * Math.min(1, dt * 10);
    }
  }

  resize(width, height) {
    const camera = this.game.camera;
    const portrait = height > width;
    camera.fov = portrait ? 46 : 40;
    camera.position.set(0, portrait ? 4.15 : 3.65, portrait ? 9.2 : 7.8);
    camera.lookAt(0, 0.98, 0);
    camera.updateProjectionMatrix();
  }

  dispose() {
    for (const button of this.buttons) button.remove();
    this.title.remove();
    this.hint.remove();
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerUp);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
  }
}
