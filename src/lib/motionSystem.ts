export const MOTION_EASE = {
  bevel: [0.22, 1, 0.36, 1] as [number, number, number, number],
  sharp: [0.16, 1, 0.3, 1] as [number, number, number, number],
  gsapOut: "expo.out",
  gsapInOut: "expo.inOut",
  gsapSmooth: "power3.out",
};

export const MOTION_DURATION = {
  micro: 0.18,
  fast: 0.32,
  base: 0.55,
  editorial: 0.85,
};

export const MOTION_SPRING = {
  tactile: { type: "spring" as const, stiffness: 420, damping: 28 },
  magnetic: { stiffness: 260, damping: 18, mass: 0.6 },
  tilt: { stiffness: 220, damping: 24 },
  glide: { type: "spring" as const, stiffness: 380, damping: 32 },
};
