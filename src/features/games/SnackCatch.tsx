import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { GIFT_CONFIG } from '../../config/gift.config';
import { useGiftStore } from '../../state/useGiftStore';
import { sfx } from '../../utils/sfx';

interface FallingItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  isGood: boolean;
  label: string;
  color: string;
  points: number;
  kind: 'boba' | 'cake' | 'star' | 'alarm' | 'cloud';
}

interface GameSceneProps {
  running: boolean;
  inputDirRef: React.MutableRefObject<number>;
  pointerXRef: React.MutableRefObject<number | null>;
  onScoreChange: (deltaScore: number, toast: string, good: boolean) => void;
}

const ARENA_HALF_W = 2.55;

const FallingItemMesh: React.FC<{ item: FallingItem }> = ({ item }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.set(item.x, item.y, 0);
      ref.current.rotation.y = state.clock.elapsedTime * 2.2 + item.id;
    }
  });

  return (
    <group ref={ref}>
      {item.kind === 'boba' && (
        <group>
          <mesh>
            <cylinderGeometry args={[0.19, 0.14, 0.38, 10]} />
            <meshStandardMaterial color="#74B49B" />
          </mesh>
          <mesh position={[0, 0.21, 0]}>
            <cylinderGeometry args={[0.21, 0.21, 0.05, 10]} />
            <meshStandardMaterial color="#F4EBD9" />
          </mesh>
          <mesh position={[0.05, 0.34, 0]} rotation={[0, 0, -0.15]}>
            <cylinderGeometry args={[0.025, 0.025, 0.26, 6]} />
            <meshStandardMaterial color="#1D1924" />
          </mesh>
        </group>
      )}
      {item.kind === 'cake' && (
        <group>
          <mesh>
            <boxGeometry args={[0.38, 0.26, 0.32]} />
            <meshStandardMaterial color="#E06B50" />
          </mesh>
          <mesh position={[0, 0.15, 0]}>
            <boxGeometry args={[0.4, 0.08, 0.34]} />
            <meshStandardMaterial color="#FFF6E6" />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.18, 6]} />
            <meshStandardMaterial color="#E9A838" emissive="#E9A838" emissiveIntensity={0.5} />
          </mesh>
        </group>
      )}
      {item.kind === 'star' && (
        <mesh>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial color="#E9A838" emissive="#E9A838" emissiveIntensity={0.35} />
        </mesh>
      )}
      {item.kind === 'alarm' && (
        <group>
          <mesh>
            <boxGeometry args={[0.34, 0.32, 0.22]} />
            <meshStandardMaterial color="#463566" />
          </mesh>
          <mesh position={[-0.14, 0.2, 0]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color="#E06B50" />
          </mesh>
          <mesh position={[0.14, 0.2, 0]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color="#E06B50" />
          </mesh>
        </group>
      )}
      {item.kind === 'cloud' && (
        <group>
          <mesh position={[-0.12, 0, 0]}>
            <sphereGeometry args={[0.17, 8, 8]} />
            <meshStandardMaterial color="#586375" />
          </mesh>
          <mesh position={[0.12, 0, 0]}>
            <sphereGeometry args={[0.16, 8, 8]} />
            <meshStandardMaterial color="#586375" />
          </mesh>
          <mesh position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial color="#6D7A8E" />
          </mesh>
        </group>
      )}
    </group>
  );
};

const SnackCatchScene: React.FC<GameSceneProps> = ({
  running,
  inputDirRef,
  pointerXRef,
  onScoreChange,
}) => {
  const playerRef = useRef<THREE.Group>(null);
  const playerX = useRef(0);
  const spawnTimer = useRef(0.35);
  const nextId = useRef(1);
  const itemsRef = useRef<FallingItem[]>([]);
  const [, setRenderTick] = useState(0);

  // Reset arena whenever a new round starts
  useEffect(() => {
    if (running) {
      itemsRef.current = [];
      playerX.current = 0;
      spawnTimer.current = 0.25;
      setRenderTick((t) => t + 1);
    }
  }, [running]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!running) return;

    // Move basket via keyboard/buttons or pointer
    if (pointerXRef.current !== null) {
      const target = THREE.MathUtils.clamp(pointerXRef.current * ARENA_HALF_W, -ARENA_HALF_W, ARENA_HALF_W);
      playerX.current = THREE.MathUtils.damp(playerX.current, target, 14, delta);
    } else {
      playerX.current = THREE.MathUtils.clamp(
        playerX.current + inputDirRef.current * delta * 5.2,
        -ARENA_HALF_W,
        ARENA_HALF_W
      );
    }

    if (playerRef.current) {
      playerRef.current.position.x = playerX.current;
      playerRef.current.rotation.z = THREE.MathUtils.damp(
        playerRef.current.rotation.z,
        -inputDirRef.current * 0.14,
        12,
        delta
      );
    }

    // Spawn falling items
    spawnTimer.current -= delta;
    let listChanged = false;
    if (spawnTimer.current <= 0) {
      spawnTimer.current = 0.56 + Math.random() * 0.34;
      const cfg = GIFT_CONFIG.miniGames.snackCatch;
      const isGood = Math.random() > 0.27;
      if (isGood) {
        const pick = cfg.goodItems[Math.floor(Math.random() * cfg.goodItems.length)];
        itemsRef.current.push({
          id: nextId.current++,
          x: (Math.random() * 2 - 1) * (ARENA_HALF_W - 0.15),
          y: 3.1,
          speed: 2.35 + Math.random() * 1.15,
          isGood: true,
          label: pick.label,
          color: pick.color,
          points: pick.points,
          kind: pick.kind,
        });
      } else {
        const pick = cfg.badItems[Math.floor(Math.random() * cfg.badItems.length)];
        itemsRef.current.push({
          id: nextId.current++,
          x: (Math.random() * 2 - 1) * (ARENA_HALF_W - 0.15),
          y: 3.1,
          speed: 2.5 + Math.random() * 1.0,
          isGood: false,
          label: pick.label,
          color: pick.color,
          points: -pick.penalty,
          kind: pick.kind,
        });
      }
      listChanged = true;
    }

    // Update positions & check basket collision
    const survivors: FallingItem[] = [];
    for (const item of itemsRef.current) {
      item.y -= item.speed * delta;
      const hitY = item.y <= -1.42 && item.y >= -2.0;
      const hitX = Math.abs(item.x - playerX.current) <= 0.62;

      if (hitY && hitX) {
        onScoreChange(item.points, item.label, item.isGood);
        listChanged = true;
        continue;
      }
      if (item.y < -2.65) {
        listChanged = true;
        continue;
      }
      survivors.push(item);
    }
    itemsRef.current = survivors;

    if (listChanged) {
      setRenderTick((t) => t + 1);
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} color="#FFF3DF" />
      <directionalLight position={[3, 5, 4]} intensity={1.1} color="#FFE0B5" />

      {/* Retro Backdrop Grid Plane */}
      <mesh position={[0, 0.4, -1.2]}>
        <planeGeometry args={[9, 7]} />
        <meshStandardMaterial color="#251F31" />
      </mesh>
      <mesh position={[0, -2.15, 0]}>
        <boxGeometry args={[7.5, 0.3, 2]} />
        <meshStandardMaterial color="#463566" />
      </mesh>

      {/* Player Retro Basket */}
      <group ref={playerRef} position={[0, -1.7, 0]}>
        <RoundedBox args={[1.08, 0.34, 0.68]} radius={0.05} smoothness={2}>
          <meshStandardMaterial color="#E9A838" />
        </RoundedBox>
        <mesh position={[0, 0.19, 0]}>
          <boxGeometry args={[0.92, 0.06, 0.52]} />
          <meshStandardMaterial color="#1D1924" />
        </mesh>
      </group>

      {/* Falling Objects */}
      {itemsRef.current.map((item) => (
        <FallingItemMesh key={item.id} item={item} />
      ))}
    </>
  );
};

export const SnackCatch: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const cfg = GIFT_CONFIG.miniGames.snackCatch;
  const snackBestScore = useGiftStore((s) => s.snackBestScore);
  const snackCleared = useGiftStore((s) => s.snackCleared);
  const memoryCleared = useGiftStore((s) => s.memoryCleared);
  const recordSnackResult = useGiftStore((s) => s.recordSnackResult);

  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(cfg.durationSec);
  const [toast, setToast] = useState<{ text: string; good: boolean } | null>(null);

  const comboRef = useRef(0);
  const scoreRef = useRef(0);
  const inputDirRef = useRef(0);
  const pointerXRef = useRef<number | null>(null);
  const keysDown = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });

  const startRound = () => {
    sfx.powerOn();
    scoreRef.current = 0;
    comboRef.current = 0;
    setScore(0);
    setCombo(0);
    setTimeLeft(cfg.durationSec);
    setToast(null);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          sfx.win();
          recordSnackResult(scoreRef.current, scoreRef.current >= cfg.targetScore);
          setPhase('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cfg.targetScore, phase, recordSnackResult]);

  useEffect(() => {
    const syncDir = () => {
      const l = keysDown.current.left ? -1 : 0;
      const r = keysDown.current.right ? 1 : 0;
      inputDirRef.current = l + r;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        pointerXRef.current = null;
        keysDown.current.left = true;
        syncDir();
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        pointerXRef.current = null;
        keysDown.current.right = true;
        syncDir();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysDown.current.left = false;
        syncDir();
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysDown.current.right = false;
        syncDir();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const handleScoreChange = (deltaScore: number, label: string, good: boolean) => {
    if (good) {
      comboRef.current += 1;
      sfx.catchGood(comboRef.current);
    } else {
      comboRef.current = 0;
      sfx.catchBad();
    }
    setCombo(comboRef.current);
    const next = Math.max(0, scoreRef.current + deltaScore);
    scoreRef.current = next;
    setScore(next);
    setToast({ text: comboRef.current >= 3 && good ? `${label} x${comboRef.current}!` : label, good });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* HUD */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#1D1924',
          color: '#F4EBD9',
          padding: '8px 12px',
          border: '2px solid #1D1924',
          fontSize: '11px',
        }}
      >
        <span className="pixel-title">SCORE: {score}</span>
        {combo >= 2 && phase === 'playing' && (
          <span className="pixel-title" style={{ color: '#E06B50' }}>
            COMBO x{combo}
          </span>
        )}
        <span className="pixel-title" style={{ color: timeLeft <= 7 ? '#E06B50' : '#E9A838' }}>
          TIME: {timeLeft}s
        </span>
        <span className="pixel-title" style={{ color: '#74B49B' }}>
          BEST: {snackBestScore}
        </span>
      </div>

      {/* 3D Playfield */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '300px',
          border: '3px solid #1D1924',
          background: '#251F31',
          overflow: 'hidden',
          touchAction: 'none',
        }}
        onPointerMove={(e) => {
          if (phase !== 'playing') return;
          const rect = e.currentTarget.getBoundingClientRect();
          const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointerXRef.current = norm;
        }}
        onPointerLeave={() => {
          pointerXRef.current = null;
        }}
      >
        <Canvas camera={{ position: [0, 0.35, 5.4], fov: 46 }}>
          <SnackCatchScene
            running={phase === 'playing'}
            inputDirRef={inputDirRef}
            pointerXRef={pointerXRef}
            onScoreChange={handleScoreChange}
          />
        </Canvas>

        {/* Floating Catch Feedback */}
        {toast && phase === 'playing' && (
          <div
            className="pixel-title"
            style={{
              position: 'absolute',
              top: '12px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: toast.good ? '#74B49B' : '#E06B50',
              color: toast.good ? '#1D1924' : '#FFF9F0',
              border: '2px solid #1D1924',
              padding: '3px 10px',
              fontSize: '11px',
              pointerEvents: 'none',
            }}
          >
            {toast.text}
          </div>
        )}

        {/* Ready / Done Overlays */}
        {phase !== 'playing' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(29, 25, 36, 0.82)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
            }}
          >
            <div className="retro-panel" style={{ padding: '18px', maxWidth: '320px', textAlign: 'center' }}>
              {phase === 'ready' ? (
                <>
                  <div className="pixel-title" style={{ fontSize: '15px', marginBottom: '8px' }}>
                    SNACK CATCH
                  </div>
                  <p style={{ fontSize: '12px', lineHeight: 1.5, margin: '0 0 14px' }}>
                    Catch Matcha, Cake &amp; Stars. Dodge Alarm Clocks &amp; Rainclouds for {cfg.durationSec} seconds!
                  </p>
                  <button type="button" className="retro-btn retro-btn--primary" onClick={startRound}>
                    ▶ START GAME
                  </button>
                </>
              ) : (
                <>
                  <div className="pixel-title" style={{ fontSize: '15px', marginBottom: '6px', color: '#E06B50' }}>
                    TIME&apos;S UP!
                  </div>
                  <div className="pixel-title" style={{ fontSize: '22px', marginBottom: '8px' }}>
                    {score} PTS
                  </div>
                  <p style={{ fontSize: '12px', margin: '0 0 14px' }}>
                    {score >= cfg.targetScore
                      ? snackCleared && memoryCleared
                        ? 'Both games cleared! Your Birthday Gift Voucher is ready!'
                        : 'Awesome! Snack Catch stamp unlocked!'
                      : `Stamp target is ${cfg.targetScore} pts — try one more round?`}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button type="button" className="retro-btn retro-btn--mustard" onClick={startRound}>
                      ↻ RETRY
                    </button>
                    <button
                      type="button"
                      className={`retro-btn ${snackCleared && memoryCleared ? 'retro-btn--primary' : ''}`}
                      onClick={onBack}
                    >
                      {snackCleared && memoryCleared ? '🎁 CLAIM VOUCHER' : 'MENU'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Touch / On-Screen Left-Right Buttons + Hint */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            className="retro-btn"
            onPointerDown={() => {
              pointerXRef.current = null;
              inputDirRef.current = -1;
            }}
            onPointerUp={() => {
              inputDirRef.current = 0;
            }}
            onPointerLeave={() => {
              inputDirRef.current = 0;
            }}
          >
            ◀ LEFT
          </button>
          <button
            type="button"
            className="retro-btn"
            onPointerDown={() => {
              pointerXRef.current = null;
              inputDirRef.current = 1;
            }}
            onPointerUp={() => {
              inputDirRef.current = 0;
            }}
            onPointerLeave={() => {
              inputDirRef.current = 0;
            }}
          >
            RIGHT ▶
          </button>
        </div>
        <span style={{ fontSize: '11px', color: 'var(--ink-soft)' }}>Or use ← / → / drag on screen</span>
      </div>
    </div>
  );
};
