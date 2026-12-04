import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { GIFT_CONFIG, MemoryPairItem } from '../../config/gift.config';
import { useGiftStore } from '../../state/useGiftStore';
import { sfx } from '../../utils/sfx';

interface CardInstance {
  uid: number;
  item: MemoryPairItem;
}

function buildShuffledDeck(): CardInstance[] {
  const doubled = [...GIFT_CONFIG.miniGames.memoryPair.items, ...GIFT_CONFIG.miniGames.memoryPair.items];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled.map((item, idx) => ({ uid: idx, item }));
}

const ICON_EMOJI_GLYPH: Record<MemoryPairItem['icon'], string> = {
  coffee: '☕',
  cat: '🐱',
  camera: '📷',
  tape: '📼',
  cake: '🎂',
  ticket: '🎟',
};

interface Tile3DProps {
  card: CardInstance;
  position: [number, number, number];
  flipped: boolean;
  matched: boolean;
  onSelect: () => void;
}

const Tile3D: React.FC<Tile3DProps> = ({ card, position, flipped, matched, onSelect }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!groupRef.current) return;
    const targetRotY = flipped || matched ? Math.PI : 0;
    const targetY = hovered && !flipped && !matched ? 0.14 : matched ? 0.04 : 0;
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 10, delta);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 10, delta);
  });

  return (
    <group
      ref={groupRef}
      position={[position[0], 0, position[2]]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = flipped || matched ? 'default' : 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Tile Body */}
      <RoundedBox args={[0.92, 0.14, 0.92]} radius={0.05} smoothness={2}>
        <meshStandardMaterial color={matched ? '#74B49B' : flipped ? '#F4EBD9' : '#463566'} />
      </RoundedBox>

      {/* Card Back Emblem (visible when face-down, +Y top) */}
      <mesh position={[0, 0.075, 0]}>
        <boxGeometry args={[0.42, 0.015, 0.42]} />
        <meshStandardMaterial color={hovered ? '#E9A838' : '#E06B50'} />
      </mesh>

      {/* Card Front Color Face (visible after 180deg flip) */}
      <mesh position={[0, -0.075, 0]}>
        <boxGeometry args={[0.74, 0.015, 0.74]} />
        <meshStandardMaterial color={card.item.color} />
      </mesh>

      {(flipped || matched) && (
        <Html position={[0, -0.1, 0]} rotation={[Math.PI / 2, Math.PI, 0]} center style={{ pointerEvents: 'none' }}>
          <div
            style={{
              textAlign: 'center',
              color: '#1D1924',
              background: '#FFFDF7',
              border: '2px solid #1D1924',
              padding: '3px 6px',
              minWidth: '48px',
            }}
          >
            <div style={{ fontSize: '18px', lineHeight: 1 }}>{ICON_EMOJI_GLYPH[card.item.icon]}</div>
            <div className="pixel-title" style={{ fontSize: '7px', marginTop: '2px' }}>
              {card.item.label.split(' ')[0]}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};

export const MemoryPair: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const memoryBestMoves = useGiftStore((s) => s.memoryBestMoves);
  const snackCleared = useGiftStore((s) => s.snackCleared);
  const memoryCleared = useGiftStore((s) => s.memoryCleared);
  const recordMemoryResult = useGiftStore((s) => s.recordMemoryResult);

  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => buildShuffledDeck(), [seed]);
  const [selected, setSelected] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [pairNote, setPairNote] = useState<string>('Flip two matching cards to reveal a little memory note.');

  const allCleared = matchedIds.length === GIFT_CONFIG.miniGames.memoryPair.items.length;

  const handleReset = () => {
    sfx.click();
    setSeed((s) => s + 1);
    setSelected([]);
    setMatchedIds([]);
    setMoves(0);
    setLocked(false);
    setPairNote('Flip two matching cards to reveal a little memory note.');
  };

  const handleSelect = (uid: number) => {
    if (locked || allCleared) return;
    if (selected.includes(uid)) return;
    const card = deck[uid];
    if (matchedIds.includes(card.item.id)) return;

    sfx.flip();
    const nextSelected = [...selected, uid];
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = deck[nextSelected[0]];
      const second = deck[nextSelected[1]];

      if (first.item.id === second.item.id) {
        const nextMatched = [...matchedIds, first.item.id];
        setMatchedIds(nextMatched);
        setSelected([]);
        setPairNote(`${first.item.label}: “${first.item.pairNote}”`);

        if (nextMatched.length === GIFT_CONFIG.miniGames.memoryPair.items.length) {
          sfx.win();
          recordMemoryResult(nextMoves);
        } else {
          sfx.matchPair();
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setSelected([]);
          setLocked(false);
        }, 650);
      }
    }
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
        <span className="pixel-title">
          PAIRS: {matchedIds.length}/{GIFT_CONFIG.miniGames.memoryPair.items.length}
        </span>
        <span className="pixel-title" style={{ color: '#E9A838' }}>
          MOVES: {moves}
        </span>
        <span className="pixel-title" style={{ color: '#74B49B' }}>
          BEST: {memoryBestMoves ?? '-'}
        </span>
      </div>

      {/* 3D Card Board */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '295px',
          border: '3px solid #1D1924',
          background: '#272034',
          overflow: 'hidden',
        }}
      >
        <Canvas camera={{ position: [0, 4.7, 2.25], fov: 44 }}>
          <ambientLight intensity={0.8} color="#FFF3DF" />
          <directionalLight position={[2, 6, 3]} intensity={1.0} color="#FFE5C0" />

          {/* Board mat */}
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[5.2, 0.14, 4.1]} />
            <meshStandardMaterial color="#312842" />
          </mesh>

          {deck.map((card, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const x = (col - 1.5) * 1.12;
            const z = (row - 1) * 1.12;
            return (
              <Tile3D
                key={`${seed}-${card.uid}`}
                card={card}
                position={[x, 0, z]}
                flipped={selected.includes(card.uid)}
                matched={matchedIds.includes(card.item.id)}
                onSelect={() => handleSelect(card.uid)}
              />
            );
          })}
        </Canvas>

        {allCleared && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(29, 25, 36, 0.78)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
            }}
          >
            <div className="retro-panel" style={{ padding: '18px', textAlign: 'center', maxWidth: '300px' }}>
              <div className="pixel-title" style={{ fontSize: '15px', color: '#74B49B', marginBottom: '6px' }}>
                ALL MATCHED!
              </div>
              <p style={{ fontSize: '12px', margin: '0 0 14px' }}>
                {snackCleared && memoryCleared
                  ? `Cleared in ${moves} moves! Your Birthday Gift Voucher is unlocked!`
                  : `Cleared in ${moves} moves. Memory Pair stamp unlocked!`}
              </p>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="retro-btn retro-btn--mustard" onClick={handleReset}>
                  ↻ PLAY AGAIN
                </button>
                <button
                  type="button"
                  className={`retro-btn ${snackCleared && memoryCleared ? 'retro-btn--primary' : ''}`}
                  onClick={onBack}
                >
                  {snackCleared && memoryCleared ? '🎁 CLAIM VOUCHER' : 'MENU'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Micro Memory Note Footer */}
      <div
        style={{
          background: '#FAF3E5',
          border: '2px solid #1D1924',
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <span className="hand-text" style={{ fontSize: '20px', lineHeight: 1.15, color: '#1D1924' }}>
          {pairNote}
        </span>
        <button type="button" className="retro-btn" style={{ padding: '4px 10px', fontSize: '10px' }} onClick={handleReset}>
          SHUFFLE
        </button>
      </div>
    </div>
  );
};
