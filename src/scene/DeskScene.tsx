import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { ActiveStation, useGiftStore } from '../state/useGiftStore';

interface StationPropProps {
  station: Exclude<ActiveStation, 'desk'>;
  label: string;
  badge?: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  labelOffset?: [number, number, number];
  children: React.ReactNode;
}

const InteractiveStation: React.FC<StationPropProps> = ({
  station,
  label,
  badge,
  position,
  rotation = [0, 0, 0],
  labelOffset = [0, 0.92, 0],
  children,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const activeStation = useGiftStore((s) => s.activeStation);
  const setStation = useGiftStore((s) => s.setStation);
  const setHoveredStation = useGiftStore((s) => s.setHoveredStation);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!groupRef.current) return;
    const lift = hovered && activeStation === 'desk' ? 0.16 : 0;
    const scaleTarget = hovered && activeStation === 'desk' ? 1.05 : 1;
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, position[1] + lift, 10, delta);
    groupRef.current.scale.setScalar(THREE.MathUtils.damp(groupRef.current.scale.x, scaleTarget, 10, delta));
  });

  const showLabel = activeStation === 'desk';

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        setHoveredStation(station);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        setHoveredStation(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (activeStation === 'desk') {
          setStation(station);
        }
      }}
    >
      {children}
      {showLabel && (
        <Html position={labelOffset} center distanceFactor={6.5} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div
            style={{
              background: hovered ? '#E9A838' : '#F4EBD9',
              color: '#1D1924',
              border: '2px solid #1D1924',
              boxShadow: '2px 2px 0 #1D1924',
              padding: '3px 8px',
              fontFamily: 'var(--font-pixel)',
              fontSize: '10px',
              whiteSpace: 'nowrap',
              transform: hovered ? 'translateY(-3px)' : 'none',
              transition: 'transform 0.12s ease, background-color 0.12s ease',
            }}
          >
            {label}
            {badge ? (
              <span
                style={{
                  marginLeft: '6px',
                  background: '#E06B50',
                  color: '#FFF9F0',
                  padding: '0 4px',
                  fontSize: '9px',
                }}
              >
                {badge}
              </span>
            ) : null}
          </div>
        </Html>
      )}
    </group>
  );
};

const MiniConsoleModel: React.FC = () => {
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (screenMatRef.current) {
      screenMatRef.current.emissiveIntensity = 0.55 + Math.sin(state.clock.elapsedTime * 3) * 0.12;
    }
  });

  return (
    <group>
      {/* Cream retro handheld / tabletop shell */}
      <RoundedBox args={[1.35, 0.3, 1.0]} radius={0.06} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color="#EDE3D2" roughness={0.55} />
      </RoundedBox>
      {/* Plum screen bezel */}
      <mesh position={[0, 0.155, -0.08]} castShadow>
        <boxGeometry args={[1.05, 0.04, 0.64]} />
        <meshStandardMaterial color="#463566" roughness={0.5} />
      </mesh>
      {/* Glowing retro screen */}
      <mesh position={[0, 0.178, -0.08]}>
        <boxGeometry args={[0.84, 0.015, 0.48]} />
        <meshStandardMaterial ref={screenMatRef} color="#74B49B" emissive="#5AA68A" emissiveIntensity={0.6} />
      </mesh>
      {/* Tiny pixel star on screen */}
      <mesh position={[-0.18, 0.19, -0.08]}>
        <boxGeometry args={[0.09, 0.01, 0.09]} />
        <meshStandardMaterial color="#E9A838" emissive="#E9A838" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.14, 0.19, -0.03]}>
        <boxGeometry args={[0.07, 0.01, 0.07]} />
        <meshStandardMaterial color="#F4EBD9" emissive="#F4EBD9" emissiveIntensity={0.5} />
      </mesh>
      {/* D-Pad */}
      <mesh position={[-0.34, 0.17, 0.32]} castShadow>
        <boxGeometry args={[0.24, 0.05, 0.08]} />
        <meshStandardMaterial color="#272130" />
      </mesh>
      <mesh position={[-0.34, 0.17, 0.32]} castShadow>
        <boxGeometry args={[0.08, 0.05, 0.24]} />
        <meshStandardMaterial color="#272130" />
      </mesh>
      {/* A / B Buttons */}
      <mesh position={[0.24, 0.17, 0.34]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} />
        <meshStandardMaterial color="#E06B50" />
      </mesh>
      <mesh position={[0.42, 0.17, 0.26]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} />
        <meshStandardMaterial color="#E9A838" />
      </mesh>
    </group>
  );
};

const LetterModel: React.FC = () => {
  return (
    <group>
      {/* Envelope body */}
      <RoundedBox args={[1.22, 0.08, 0.85]} radius={0.02} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color="#F4EBD9" roughness={0.85} />
      </RoundedBox>
      {/* Flap accent */}
      <mesh position={[0, 0.045, -0.15]} rotation={[0.03, 0, 0]} castShadow>
        <boxGeometry args={[1.14, 0.02, 0.48]} />
        <meshStandardMaterial color="#E6D7BE" roughness={0.85} />
      </mesh>
      {/* Terracotta wax seal */}
      <mesh position={[0, 0.065, 0.08]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.035, 16]} />
        <meshStandardMaterial color="#E06B50" roughness={0.4} />
      </mesh>
      {/* Gold mini heart/dot inside seal */}
      <mesh position={[0, 0.085, 0.08]}>
        <boxGeometry args={[0.07, 0.015, 0.07]} />
        <meshStandardMaterial color="#E9A838" />
      </mesh>
    </group>
  );
};

const ScrapbookModel: React.FC = () => {
  return (
    <group>
      {/* Hardcover cloth album */}
      <RoundedBox args={[1.15, 0.18, 1.32]} radius={0.03} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color="#74B49B" roughness={0.75} />
      </RoundedBox>
      {/* Spine */}
      <mesh position={[-0.53, 0.01, 0]} castShadow>
        <boxGeometry args={[0.12, 0.2, 1.33]} />
        <meshStandardMaterial color="#463566" roughness={0.7} />
      </mesh>
      {/* Cream label on cover */}
      <mesh position={[0.05, 0.095, -0.1]}>
        <boxGeometry args={[0.68, 0.015, 0.44]} />
        <meshStandardMaterial color="#F4EBD9" roughness={0.85} />
      </mesh>
      {/* Polaroid peeking out top-right */}
      <mesh position={[0.25, 0.02, -0.35]} rotation={[0, -0.22, 0]} castShadow>
        <boxGeometry args={[0.52, 0.02, 0.62]} />
        <meshStandardMaterial color="#FFFDF7" roughness={0.7} />
      </mesh>
      {/* Mustard star sticker */}
      <mesh position={[0.28, 0.1, 0.34]} rotation={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.02, 5]} />
        <meshStandardMaterial color="#E9A838" />
      </mesh>
    </group>
  );
};

const CassetteDeckModel: React.FC = () => {
  const reelLeft = useRef<THREE.Mesh>(null);
  const reelRight = useRef<THREE.Mesh>(null);
  const isPlaying = useGiftStore((s) => s.isPlaying);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (isPlaying) {
      if (reelLeft.current) reelLeft.current.rotation.y -= delta * 3.5;
      if (reelRight.current) reelRight.current.rotation.y -= delta * 3.5;
    }
  });

  return (
    <group>
      {/* Walkman / Tape Deck body */}
      <RoundedBox args={[1.25, 0.26, 0.88]} radius={0.04} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color="#2C2638" roughness={0.5} />
      </RoundedBox>
      {/* Mustard top trim */}
      <mesh position={[0, 0.135, -0.28]} castShadow>
        <boxGeometry args={[1.18, 0.03, 0.25]} />
        <meshStandardMaterial color="#E9A838" roughness={0.4} />
      </mesh>
      {/* Cassette window */}
      <mesh position={[0, 0.138, 0.08]}>
        <boxGeometry args={[0.88, 0.018, 0.44]} />
        <meshStandardMaterial color="#EDE3D2" roughness={0.45} />
      </mesh>
      {/* Spinning Tape Reels */}
      <mesh ref={reelLeft} position={[-0.2, 0.15, 0.08]}>
        <cylinderGeometry args={[0.1, 0.1, 0.02, 8]} />
        <meshStandardMaterial color="#1D1924" />
      </mesh>
      <mesh ref={reelRight} position={[0.2, 0.15, 0.08]}>
        <cylinderGeometry args={[0.1, 0.1, 0.02, 8]} />
        <meshStandardMaterial color="#1D1924" />
      </mesh>
      {/* Side Play LED */}
      <mesh position={[0.48, 0.145, -0.28]}>
        <boxGeometry args={[0.07, 0.02, 0.07]} />
        <meshStandardMaterial
          color={isPlaying ? '#74B49B' : '#E06B50'}
          emissive={isPlaying ? '#74B49B' : '#000000'}
          emissiveIntensity={isPlaying ? 1.2 : 0}
        />
      </mesh>
    </group>
  );
};

const CozyCupcakeAndLamp: React.FC = () => {
  const flameRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (flameRef.current) {
      const t = state.clock.elapsedTime;
      flameRef.current.scale.y = 1 + Math.sin(t * 9) * 0.14;
      flameRef.current.position.x = 2.65 + Math.sin(t * 7) * 0.01;
    }
  });

  return (
    <group>
      {/* Left Desk Lamp (Warm Tungsten Prop) */}
      <group position={[-2.95, 0, -1.45]} rotation={[0, 0.55, 0]}>
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.38, 0.42, 0.14, 14]} />
          <meshStandardMaterial color="#463566" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.72, -0.05]} rotation={[0.18, 0, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1.3, 8]} />
          <meshStandardMaterial color="#E9A838" metalness={0.3} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.32, 0.18]} rotation={[0.55, 0, 0]} castShadow>
          <coneGeometry args={[0.42, 0.48, 14]} />
          <meshStandardMaterial color="#E06B50" roughness={0.5} />
        </mesh>
        {/* Bulb glow */}
        <mesh position={[0, 1.15, 0.25]}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial color="#FFF1C2" emissive="#FFBA52" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* Right Corner Mini Birthday Cupcake with Flickering Candle */}
      <group position={[2.65, 0, 1.05]}>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[0.36, 0.32, 0.04, 14]} />
          <meshStandardMaterial color="#F4EBD9" />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.18, 0.28, 12]} />
          <meshStandardMaterial color="#C97E5B" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.34, 0]} castShadow>
          <sphereGeometry args={[0.25, 12, 10]} />
          <meshStandardMaterial color="#F4EBD9" roughness={0.65} />
        </mesh>
        {/* Candle */}
        <mesh position={[0, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.032, 0.26, 8]} />
          <meshStandardMaterial color="#E06B50" />
        </mesh>
      </group>
      <mesh ref={flameRef} position={[2.65, 0.74, 1.05]}>
        <coneGeometry args={[0.045, 0.12, 8]} />
        <meshStandardMaterial color="#FFD166" emissive="#FF9F1C" emissiveIntensity={1.8} />
      </mesh>
    </group>
  );
};

export const DeskScene: React.FC = () => {
  const snackCleared = useGiftStore((s) => s.snackCleared);
  const memoryCleared = useGiftStore((s) => s.memoryCleared);
  const isPlaying = useGiftStore((s) => s.isPlaying);

  const gameCount = (snackCleared ? 1 : 0) + (memoryCleared ? 1 : 0);

  return (
    <group>
      {/* Lighting: Warm tungsten desk lamp + soft cool night fill */}
      <ambientLight intensity={0.48} color="#FFEBD2" />
      <directionalLight
        position={[-4, 6, 4]}
        intensity={1.35}
        color="#FFE2BA"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-2.6, 1.8, -1.1]} intensity={2.2} distance={7} color="#FFB866" />
      <pointLight position={[2.65, 1.0, 1.05]} intensity={0.6} distance={3} color="#FFAE42" />
      <directionalLight position={[4, 3, -3]} intensity={0.45} color="#8BA6D9" />

      {/* Wooden Desk Surface */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[12, 0.3, 8]} />
        <meshStandardMaterial color="#3A2B29" roughness={0.85} />
      </mesh>

      {/* Cozy Desk Mat */}
      <RoundedBox position={[0, 0.01, 0.05]} args={[5.4, 0.04, 3.6]} radius={0.02} smoothness={2} receiveShadow>
        <meshStandardMaterial color="#273238" roughness={0.95} />
      </RoundedBox>

      {/* Cozy Back Wall */}
      <mesh position={[0, 2.5, -2.8]} receiveShadow>
        <boxGeometry args={[14, 6, 0.2]} />
        <meshStandardMaterial color="#211B29" roughness={0.95} />
      </mesh>

      {/* Station 1: Mini Console */}
      <InteractiveStation
        station="games"
        label="MINI GAMES"
        badge={`${gameCount}/2`}
        position={[-1.45, 0.18, 0.55]}
        rotation={[0, 0.22, 0]}
        labelOffset={[-0.35, 0.92, 0]}
      >
        <MiniConsoleModel />
      </InteractiveStation>

      {/* Station 2: Birthday Letter */}
      <InteractiveStation
        station="letter"
        label="LETTER"
        position={[1.15, 0.07, 0.65]}
        rotation={[0, -0.24, 0]}
        labelOffset={[0.45, 0.85, 0.15]}
      >
        <LetterModel />
      </InteractiveStation>

      {/* Station 3: Digital Scrapbook */}
      <InteractiveStation
        station="scrapbook"
        label="SCRAPBOOK"
        position={[1.55, 0.12, -0.82]}
        rotation={[0, -0.14, 0]}
        labelOffset={[0.45, 0.95, -0.1]}
      >
        <ScrapbookModel />
      </InteractiveStation>

      {/* Station 4: Mixtape Cassette Deck */}
      <InteractiveStation
        station="playlist"
        label="PLAYLIST"
        badge={isPlaying ? 'PLAY' : undefined}
        position={[-1.65, 0.16, -0.85]}
        rotation={[0, 0.18, 0]}
        labelOffset={[-0.35, 0.92, 0]}
      >
        <CassetteDeckModel />
      </InteractiveStation>

      {/* Ambient Props */}
      <CozyCupcakeAndLamp />
    </group>
  );
};
