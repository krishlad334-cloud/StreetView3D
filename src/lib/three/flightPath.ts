import * as THREE from "three";

export interface FlightSample {
  dronePosition: THREE.Vector3;
  cameraPosition: THREE.Vector3;
  lookAtTarget: THREE.Vector3;
  doorOpenProgress: number;
  ambientWarmth: number;
  fogDensity: number;
}

/**
 * Connected 7-Room Cinematic Drone Journey through the StreetView Residence:
 * Keeps the 3D Drone clearly visible in the foreground-center-right on EVERY frame
 * while gliding smoothly from aerial exterior -> entrance -> all 7 luxury rooms -> aerial exit.
 */
const DRONE_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(-1.4, 3.1, 18.6),  // 00: Aerial exterior framing villa & drone clearly
  new THREE.Vector3(1.8, 2.75, 15.2),  // 01: Sweeping over reflecting pool
  new THREE.Vector3(0.0, 2.15, 11.4),  // 02: Approaching open main glass entrance
  new THREE.Vector3(0.0, 2.05, 6.8),   // 03: Entering foyer & central hallway
  new THREE.Vector3(-4.2, 1.95, 4.0),  // 04: Gliding into Living Room
  new THREE.Vector3(-6.2, 1.9, 1.5),   // 05: Orbiting Living sofa, coffee table & walnut wall
  new THREE.Vector3(-4.8, 2.0, -3.2),  // 06: Smooth turn north into Drawing Room
  new THREE.Vector3(-7.4, 2.0, -6.2),  // 07: Showcasing Drawing Room fireplace & chandelier
  new THREE.Vector3(-2.5, 2.05, -6.6), // 08: Crossing central gallery toward Kitchen
  new THREE.Vector3(7.2, 2.05, -6.2),  // 09: Entering Modern Modular Kitchen
  new THREE.Vector3(9.6, 1.95, -8.0),  // 10: Gliding past waterfall island & oven tower
  new THREE.Vector3(8.4, 2.05, -1.0),  // 11: Curves south into Dining Room
  new THREE.Vector3(7.0, 2.0, 5.2),    // 12: Orbiting Dining marble table & wall art
  new THREE.Vector3(1.2, 2.55, -2.0),  // 13: Approaching floating staircase atrium
  new THREE.Vector3(0.2, 5.85, -4.4),  // 14: Ascending stairwell to Level 2
  new THREE.Vector3(-4.5, 6.6, -1.2),  // 15: Entering Upper Bedroom
  new THREE.Vector3(-6.4, 6.45, 2.2),  // 16: Showcasing King Bed, oak floor & wardrobe
  new THREE.Vector3(-0.2, 6.7, -4.6),  // 17: Crossing upper bridge into Gaming Room
  new THREE.Vector3(8.2, 6.55, -7.2),  // 18: Entering Gaming Room (monitors & RGB wall)
  new THREE.Vector3(10.2, 6.45, -8.4), // 19: Close pass across triple monitors & RGB PC
  new THREE.Vector3(8.0, 6.65, -1.0),  // 20: Gliding south into Home Office / Study
  new THREE.Vector3(8.4, 6.5, 5.0),    // 21: Orbiting executive desk & backlit bookshelves
  new THREE.Vector3(2.2, 7.25, 13.0),  // 22: Exiting upper sky terrace
  new THREE.Vector3(6.5, 10.2, 26.0),  // 23: Final aerial architectural overview
];

const LOOK_AT_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0.0, 2.75, 4.0),   // 00: Balanced Villa facade & glowing interiors
  new THREE.Vector3(0.0, 2.45, 5.5),   // 01: Illuminated Villa facade
  new THREE.Vector3(0.0, 2.0, 5.0),    // 02: Into glowing entrance hallway
  new THREE.Vector3(-2.5, 1.85, 3.5),  // 03: Toward Living Room
  new THREE.Vector3(-8.4, 1.5, 1.6),   // 04: Living sofa & travertine coffee table
  new THREE.Vector3(-9.5, 1.85, 3.0),  // 05: Fluted walnut wall & curtains
  new THREE.Vector3(-8.2, 1.8, -8.5),  // 06: Into formal Drawing Room
  new THREE.Vector3(-8.4, 1.8, -11.5), // 07: Fireplace mantel, mirror & chandelier
  new THREE.Vector3(7.0, 1.9, -6.5),   // 08: Across hallway into Kitchen
  new THREE.Vector3(10.2, 1.65, -7.8), // 09: Waterfall island & bar stools
  new THREE.Vector3(12.2, 2.0, -10.5), // 10: Appliances, backsplash & glass pantry
  new THREE.Vector3(10.2, 1.65, 5.0),  // 11: Toward Dining Room
  new THREE.Vector3(11.8, 1.95, 5.2),  // 12: Oval marble table, ring chandelier & art
  new THREE.Vector3(0.2, 4.9, -4.6),   // 13: Up floating oak staircase
  new THREE.Vector3(-4.6, 6.35, -0.5), // 14: Into Master Bedroom
  new THREE.Vector3(-9.5, 5.95, 0.2),  // 15: King bed & channeled headboard
  new THREE.Vector3(-8.8, 6.35, -5.6), // 16: Smoked glass wardrobe & tray ceiling
  new THREE.Vector3(9.5, 6.2, -9.5),   // 17: Into Gaming Room
  new THREE.Vector3(10.0, 6.0, -11.4), // 18: Triple gaming monitors & RGB acoustic wall
  new THREE.Vector3(11.6, 5.9, -10.6), // 19: RGB PC tower & gaming chair
  new THREE.Vector3(10.0, 6.2, 4.8),   // 20: Into Home Office / Study
  new THREE.Vector3(11.5, 6.25, 5.2),  // 21: Executive desk & backlit bookshelves
  new THREE.Vector3(0.0, 4.5, 2.0),    // 22: Looking back at terrace
  new THREE.Vector3(0.0, 3.6, 0.0),    // 23: Final sweeping architectural overview
];

export const droneCurve = new THREE.CatmullRomCurve3(
  DRONE_WAYPOINTS,
  false,
  "catmullrom",
  0.45
);

export const lookAtCurve = new THREE.CatmullRomCurve3(
  LOOK_AT_WAYPOINTS,
  false,
  "catmullrom",
  0.45
);

const _dronePos = new THREE.Vector3();
const _aheadPos = new THREE.Vector3();
const _tangent = new THREE.Vector3();
const _roomTarget = new THREE.Vector3();
const _camOffset = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

export function sampleFlightPath(rawProgress: number): FlightSample {
  const t = Math.min(1, Math.max(0, rawProgress));
  droneCurve.getPointAt(t, _dronePos);
  lookAtCurve.getPointAt(t, _roomTarget);

  const aheadT = Math.min(1, t + 0.01);
  droneCurve.getPointAt(aheadT, _aheadPos);
  _tangent.subVectors(_aheadPos, _dronePos);
  if (_tangent.lengthSq() < 1e-6) {
    _tangent.set(0, 0, -1);
  } else {
    _tangent.normalize();
  }

  _right.crossVectors(_tangent, _up).normalize();

  const isOutdoor = t < 0.08 || t > 0.94;
  const followDist = isOutdoor ? 2.9 : 2.15;
  // Keep camera nearly eye-level with the drone so the drone never drops below frame
  const followHeight = isOutdoor ? 0.12 : 0.16;
  const sideBias = isOutdoor ? 0.36 : 0.28;

  const viewDir = _camOffset.subVectors(_dronePos, _roomTarget);
  if (viewDir.lengthSq() < 1e-5) {
    viewDir.copy(_tangent).multiplyScalar(-1);
  } else {
    viewDir.normalize();
  }

  const cameraPosition = _dronePos
    .clone()
    .addScaledVector(viewDir, followDist)
    .addScaledVector(_up, followHeight)
    .addScaledVector(_right, sideBias);

  // Clamp camera height cleanly inside floor/ceiling bounds indoors
  if (t >= 0.11 && t <= 0.59) {
    cameraPosition.y = Math.min(cameraPosition.y, 4.0);
    cameraPosition.y = Math.max(cameraPosition.y, 0.95);
  } else if (t >= 0.64 && t <= 0.94) {
    cameraPosition.y = Math.min(cameraPosition.y, 8.55);
    cameraPosition.y = Math.max(cameraPosition.y, 5.4);
  }

  // Blend lookAt between the drone itself and the room focal point so the
  // drone stays cleanly framed in the upper-center/right on every single frame!
  const lookAtTarget = _dronePos.clone().lerp(_roomTarget, 0.44);

  const doorOpenProgress =
    t < 0.03 ? 0 : t > 0.14 ? 1 : THREE.MathUtils.smoothstep(t, 0.03, 0.11);

  const ambientWarmth = t >= 0.72 && t <= 0.84 ? 0.82 : 1.05;
  const fogDensity = isOutdoor ? 0.0065 : 0.0025;

  return {
    dronePosition: _dronePos.clone(),
    cameraPosition,
    lookAtTarget,
    doorOpenProgress,
    ambientWarmth,
    fogDensity,
  };
}
