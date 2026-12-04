import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ActiveStation, useGiftStore } from './state/useGiftStore';
import { DeskScene } from './scene/DeskScene';
import { CameraRig } from './scene/CameraRig';
import { BootScreen } from './components/BootScreen';
import { DeskHUD } from './components/DeskHUD';
import { MiniGamesModal } from './features/games/MiniGamesModal';
import { LetterModal } from './features/letter/LetterModal';
import { ScrapbookModal } from './features/scrapbook/ScrapbookModal';
import { MixtapeAudioEngine, PlaylistModal } from './features/playlist/MixtapePlayer';

export const App: React.FC = () => {
  const booted = useGiftStore((s) => s.booted);
  const activeStation = useGiftStore((s) => s.activeStation);
  const crtScanlines = useGiftStore((s) => s.crtScanlines);

  // Small lead-in delay so the 3D camera visibly glides toward the clicked object before the modal opens
  const [visibleModal, setVisibleModal] = useState<ActiveStation>('desk');

  useEffect(() => {
    if (activeStation === 'desk') {
      setVisibleModal('desk');
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleModal(activeStation);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [activeStation]);

  return (
    <div
      className={crtScanlines ? 'crt-scanlines' : ''}
      style={{ position: 'relative', width: '100%', height: '100%', background: '#17131E' }}
    >
      {/* Always-mounted background audio engine */}
      <MixtapeAudioEngine />

      {/* 3D Retro Desk Canvas */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 3.6, 5.4], fov: 42 }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#17131E']} />
        <fog attach="fog" args={['#17131E', 7.5, 16]} />
        <CameraRig />
        <DeskScene />
      </Canvas>

      {/* Subtle warm room vignette */}
      <div className="crt-vignette" />

      {!booted && <BootScreen />}

      {booted && (
        <>
          <DeskHUD />
          {visibleModal === 'games' && <MiniGamesModal />}
          {visibleModal === 'letter' && <LetterModal />}
          {visibleModal === 'scrapbook' && <ScrapbookModal />}
          {visibleModal === 'playlist' && <PlaylistModal />}
        </>
      )}
    </div>
  );
};

export default App;
