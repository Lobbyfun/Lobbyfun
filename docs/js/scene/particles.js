// Distribución determinista de partículas sobre una esfera (Fibonacci).
export function createParticlePositions(count = 750) {
  if (!Number.isInteger(count) || count < 1) {
    throw new RangeError('count debe ser un entero positivo');
  }

  const points = [];
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996323;
    const z = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - z * z);
    const d = 1.78 + 0.08 * Math.sin(i * 1.75);
    points.push(r * Math.cos(a) * d, z * d, r * Math.sin(a) * d);
  }

  return points;
}
