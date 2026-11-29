import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createParticlePositions } from '../../docs/js/scene/particles.js';
import { createBlueCore } from '../../docs/js/scene/geometry.js';

test('genera 750 partículas deterministas y coordenadas finitas', () => {
  const points = createParticlePositions();
  assert.equal(points.length, 2250);
  assert.ok(points.every(Number.isFinite));
  assert.deepEqual(points, createParticlePositions());
});

test('mantiene las partículas dentro de la banda radial esperada', () => {
  const points = createParticlePositions(200);
  for (let i = 0; i < points.length; i += 3) {
    const r = Math.hypot(...points.slice(i, i + 3));
    assert.ok(r >= 1.7 - 1e-9 && r <= 1.86 + 1e-9);
  }
});

test('rechaza cantidades inválidas', () => {
  for (const n of [0, -1, 1.5, NaN, Infinity]) {
    assert.throws(() => createParticlePositions(n), RangeError);
  }
});

test('crea el núcleo Three.js real sin requerir WebGL', () => {
  const scene = new THREE.Scene();
  const { core, center, orbital } = createBlueCore(THREE, scene);
  assert.ok(scene.children.includes(core));
  assert.ok(core.children.includes(center));
  assert.equal(orbital.children.length, 3);
  const particles = core.children.find((object) => object.isPoints);
  assert.equal(particles.geometry.attributes.position.count, 750);
  assert.equal(scene.children.filter((object) => object.isLight).length, 3);
});
