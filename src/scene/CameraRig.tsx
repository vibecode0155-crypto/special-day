import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ActiveStation, useGiftStore } from '../state/useGiftStore';

const CAMERA_TARGETS: Record<ActiveStation, { pos: [number, number, number]; look: [number, number, number] }> = {
  desk: { pos: [0, 3.6, 5.4], look: [0, 0.25, 0] },
  games: { pos: [-1.45, 2.25, 2.95], look: [-1.45, 0.35, 0.45] },
  letter: { pos: [1.15, 2.35, 2.9], look: [1.15, 0.2, 0.55] },
  scrapbook: { pos: [1.7, 2.55, 1.85], look: [1.6, 0.25, -0.75] },
  playlist: { pos: [-1.75, 2.3, 1.9], look: [-1.65, 0.3, -0.75] },
};

export const CameraRig: React.FC = () => {
  const { camera, size } = useThree();
  const activeStation = useGiftStore((s) => s.activeStation);
  const lookAtCurrent = useRef(new THREE.Vector3(0, 0.25, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const cfg = CAMERA_TARGETS[activeStation];

    // Pull camera slightly further back on narrow mobile portrait screens so all 4 objects fit
    const isNarrow = size.width < 680;
    const zOffset = activeStation === 'desk' && isNarrow ? 1.55 : 0;
    const yOffset = activeStation === 'desk' && isNarrow ? 0.65 : 0;

    // Gentle parallax only when viewing the desk hub
    const parallaxX = activeStation === 'desk' ? state.pointer.x * 0.22 : 0;
    const parallaxY = activeStation === 'desk' ? state.pointer.y * 0.12 : 0;

    targetPos.current.set(cfg.pos[0] + parallaxX, cfg.pos[1] + yOffset + parallaxY, cfg.pos[2] + zOffset);
    targetLook.current.set(cfg.look[0], cfg.look[1], cfg.look[2]);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.current.x, 4.4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.current.y, 4.4, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.current.z, 4.4, delta);

    lookAtCurrent.current.x = THREE.MathUtils.damp(lookAtCurrent.current.x, targetLook.current.x, 4.8, delta);
    lookAtCurrent.current.y = THREE.MathUtils.damp(lookAtCurrent.current.y, targetLook.current.y, 4.8, delta);
    lookAtCurrent.current.z = THREE.MathUtils.damp(lookAtCurrent.current.z, targetLook.current.z, 4.8, delta);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = activeStation === 'desk' ? 42 : 35;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 4.5, delta);
        camera.updateProjectionMatrix();
      }
    }

    camera.lookAt(lookAtCurrent.current);
  });

  return null;
};
