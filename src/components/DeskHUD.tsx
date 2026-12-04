import React from 'react';
import { GIFT_CONFIG } from '../config/gift.config';
import { ActiveStation, useGiftStore } from '../state/useGiftStore';
import {
  PixelCassetteIcon,
  PixelGamepadIcon,
  PixelLetterIcon,
  PixelPhotoIcon,
} from './PixelIcons';

const DOCK_ITEMS: Array<{
  id: Exclude<ActiveStation, 'desk'>;
  label: string;
  Icon: React.FC<{ size?: number }>;
}> = [
  { id: 'games', label: 'GAMES', Icon: PixelGamepadIcon },
  { id: 'letter', label: 'LETTER', Icon: PixelLetterIcon },
  { id: 'scrapbook', label: 'ALBUM', Icon: PixelPhotoIcon },
  { id: 'playlist', label: 'MIXTAPE', Icon: PixelCassetteIcon },
];

export const DeskHUD: React.FC = () => {
  const activeStation = useGiftStore((s) => s.activeStation);
  const setStation = useGiftStore((s) => s.setStation);
  const crtScanlines = useGiftStore((s) => s.crtScanlines);
  const toggleScanlines = useGiftStore((s) => s.toggleScanlines);
  const muted = useGiftStore((s) => s.muted);
  const toggleMute = useGiftStore((s) => s.toggleMute);

  const trackIndex = useGiftStore((s) => s.trackIndex);
  const isPlaying = useGiftStore((s) => s.isPlaying);
  const togglePlay = useGiftStore((s) => s.togglePlay);
  const nextTrack = useGiftStore((s) => s.nextTrack);

  const currentTrack = GIFT_CONFIG.playlist.tracks[trackIndex];

  return (
    <>
      {/* Top Bar */}
      <header
        style={{
          position: 'fixed',
          top: '12px',
          left: '12px',
          right: '12px',
          zIndex: 25,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        <div
          className="retro-panel"
          style={{
            padding: '6px 12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            pointerEvents: 'auto',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              background: '#74B49B',
              border: '1px solid #1D1924',
              display: 'inline-block',
            }}
          />
          <span className="pixel-title" style={{ fontSize: '11px' }}>
            FOR {GIFT_CONFIG.recipientName.toUpperCase()} · {GIFT_CONFIG.birthdayDate}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', pointerEvents: 'auto' }}>
          <button
            type="button"
            className="retro-btn"
            style={{ padding: '6px 10px', fontSize: '10px' }}
            onClick={toggleScanlines}
            title="Toggle retro scanlines"
          >
            CRT:{crtScanlines ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className="retro-btn"
            style={{ padding: '6px 10px', fontSize: '10px' }}
            onClick={toggleMute}
            title="Toggle sound"
          >
            SFX:{muted ? 'OFF' : 'ON'}
          </button>
        </div>
      </header>

      {/* Bottom Dock + Mini Cassette Player */}
      <footer
        style={{
          position: 'fixed',
          bottom: '12px',
          left: '12px',
          right: '12px',
          zIndex: 25,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        {/* Mini Mixtape Strip when music is playing or paused on desk */}
        <div
          className="retro-panel"
          style={{
            padding: '5px 10px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            pointerEvents: 'auto',
            fontSize: '11px',
            background: '#2C2638',
            color: '#F4EBD9',
          }}
        >
          <button
            type="button"
            onClick={togglePlay}
            style={{
              background: '#E9A838',
              color: '#1D1924',
              border: '2px solid #1D1924',
              padding: '2px 8px',
              fontFamily: 'var(--font-pixel)',
              fontSize: '10px',
              cursor: 'pointer',
            }}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>
          <span
            style={{ cursor: 'pointer', maxWidth: '185px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
            onClick={() => setStation('playlist')}
          >
            {isPlaying ? '♪ ' : ''}
            {currentTrack.title}
          </span>
          <button
            type="button"
            onClick={nextTrack}
            style={{
              background: 'transparent',
              color: '#F4EBD9',
              border: '1px solid rgba(244,235,217,0.4)',
              padding: '2px 6px',
              fontFamily: 'var(--font-pixel)',
              fontSize: '9px',
              cursor: 'pointer',
            }}
          >
            ⏭
          </button>
        </div>

        {/* 4 Station Navigation Buttons */}
        <nav
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px',
            pointerEvents: 'auto',
          }}
        >
          {DOCK_ITEMS.map(({ id, label, Icon }) => {
            const active = activeStation === id;
            return (
              <button
                key={id}
                type="button"
                className={`retro-btn ${active ? 'retro-btn--mustard' : ''}`}
                style={{ padding: '7px 12px', fontSize: '11px' }}
                onClick={() => setStation(active ? 'desk' : id)}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </footer>
    </>
  );
};
