// src/utils/gradients.ts
export function radialGradient(
  x: number,
  y: number,
  startColor: string,
  endColor: string
) {
  return `radial-gradient(circle at ${x}px ${y}px, ${startColor}, ${endColor})`;
}
