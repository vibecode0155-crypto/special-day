import React, { useEffect, useRef, useState } from 'react';
import { GIFT_CONFIG, PlaylistTrack } from '../../config/gift.config';
import { useGiftStore } from '../../state/useGiftStore';
import { sfx } from '../../utils/sfx';
import { PixelCassetteIcon } from '../../components/PixelIcons';

const MOOD_SCALES: Record<PlaylistTrack['synthMood'], number[]> = {
  warm: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 392.0],
  lullaby: [293.66, 369.99, 440.0, 587.33, 440.0, 369.99, 329.63, 440.0],
  arcade: [329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 440.0, 587.33],
  citypop: [246.94, 329.63, 415.3, 493.88, 440.0, 369.99, 329.63, 392.0],
};

function formatSec(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

/**
 * Selalu aktif di background supaya musik kaset tidak mati saat pindah ke Surat/Scrapbook.
 */
export const MixtapeAudioEngine: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndex = useGiftStore((s) => s.trackIndex);
  const isPlaying = useGiftStore((s) => s.isPlaying);
  const muted = useGiftStore((s) => s.muted);
  const nextTrack = useGiftStore((s) => s.nextTrack);

  const track = GIFT_CONFIG.playlist.tracks[trackIndex];
  const hasRealAudio = Boolean(track.audioSrc);

  // HTML5 Audio playback when track.audioSrc is provided
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.muted = muted;
    if (hasRealAudio && isPlaying) {
      void el.play().catch(() => {
        // Autoplay restriction handled by user toggle
      });
    } else {
      el.pause();
    }
  }, [hasRealAudio, isPlaying, muted, trackIndex]);

  // Gentle retro cassette synth fallback when no MP3 file is configured yet
  useEffect(() => {
    if (hasRealAudio || !isPlaying || muted) return;
    const scale = MOOD_SCALES[track.synthMood];
    let step = 0;

    const tick = () => {
      const ctx = sfx.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freq = scale[step % scale.length];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = track.synthMood === 'arcade' ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.032, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);

      // Soft warm bass root every 4 steps
      if (step % 4 === 0) {
        const bass = ctx.createOscillator();
        const bGain = ctx.createGain();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(freq / 2, now);
        bGain.gain.setValueAtTime(0.0001, now);
        bGain.gain.exponentialRampToValueAtTime(0.04, now + 0.04);
        bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
        bass.connect(bGain);
        bGain.connect(ctx.destination);
        bass.start(now);
        bass.stop(now + 0.82);
      }

      step += 1;
    };

    tick();
    const id = window.setInterval(tick, 460);
    return () => window.clearInterval(id);
  }, [hasRealAudio, isPlaying, muted, track]);

  return (
    <audio
      ref={audioRef}
      src={track.audioSrc || undefined}
      onEnded={() => nextTrack()}
      preload="metadata"
    />
  );
};

export const PlaylistModal: React.FC = () => {
  const setStation = useGiftStore((s) => s.setStation);
  const trackIndex = useGiftStore((s) => s.trackIndex);
  const isPlaying = useGiftStore((s) => s.isPlaying);
  const togglePlay = useGiftStore((s) => s.togglePlay);
  const setTrackIndex = useGiftStore((s) => s.setTrackIndex);
  const nextTrack = useGiftStore((s) => s.nextTrack);
  const prevTrack = useGiftStore((s) => s.prevTrack);

  const { playlist } = GIFT_CONFIG;
  const current = playlist.tracks[trackIndex];
  const [barTick, setBarTick] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => setBarTick((t) => t + 1), 220);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  return (
    <div
      className="retro-modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 35,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        background: 'rgba(20, 16, 26, 0.56)',
      }}
      onClick={() => setStation('desk')}
    >
      <div
        className="retro-panel retro-modal-card"
        style={{
          maxWidth: '500px',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            background: '#2C2638',
            color: '#F4EBD9',
            borderBottom: '3px solid #1D1924',
          }}
        >
          <span className="pixel-title" style={{ fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <PixelCassetteIcon size={16} />
            {playlist.mixtapeTitle}
          </span>
          <button
            type="button"
            className="retro-btn retro-btn--primary"
            style={{ padding: '4px 10px', fontSize: '10px' }}
            onClick={() => setStation('desk')}
          >
            MINIMIZE [X]
          </button>
        </div>

        {/* Cassette Deck Visual */}
        <div style={{ padding: '18px', background: '#EDE3D2' }}>
          <div
            style={{
              background: '#272130',
              color: '#F4EBD9',
              border: '3px solid #1D1924',
              padding: '14px',
              marginBottom: '14px',
            }}
          >
            {/* Cassette Sticker */}
            <div
              style={{
                background: '#E9A838',
                color: '#1D1924',
                border: '2px solid #1D1924',
                padding: '8px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '12px',
              }}
            >
              <div>
                <div className="pixel-title" style={{ fontSize: '12px' }}>
                  {current.title}
                </div>
                <div style={{ fontSize: '11px', fontWeight: 600 }}>{current.artist}</div>
              </div>
              <span className="pixel-title" style={{ fontSize: '10px' }}>
                {playlist.sideLabel}
              </span>
            </div>

            {/* Reels + Mini Visualizer */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {[0, 1].map((reel) => (
                  <div
                    key={reel}
                    className={isPlaying ? 'tape-spinning' : ''}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      border: '3px solid #F4EBD9',
                      background: '#1D1924',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div style={{ width: '10px', height: '10px', background: '#E06B50' }} />
                  </div>
                ))}
              </div>

              {/* 8-bar retro level meter */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '28px' }}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => {
                  const h = isPlaying ? 8 + ((barTick * 7 + bar * 11) % 20) : 6;
                  return (
                    <div
                      key={bar}
                      style={{
                        width: '6px',
                        height: `${h}px`,
                        background: bar > 5 ? '#E06B50' : '#74B49B',
                        transition: 'height 0.15s ease',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Why this song note */}
            <p
              className="hand-text"
              style={{
                margin: '12px 0 0',
                fontSize: '20px',
                lineHeight: 1.2,
                color: '#F4EBD9',
                borderTop: '1px dashed rgba(244,235,217,0.3)',
                paddingTop: '8px',
              }}
            >
              “{current.note}”
            </p>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '14px' }}>
            <button type="button" className="retro-btn" onClick={prevTrack}>
              ⏮ PREV
            </button>
            <button
              type="button"
              className="retro-btn retro-btn--primary"
              style={{ minWidth: '120px' }}
              onClick={togglePlay}
            >
              {isPlaying ? '❚❚ PAUSE' : '▶ PLAY'}
            </button>
            <button type="button" className="retro-btn" onClick={nextTrack}>
              NEXT ⏭
            </button>
          </div>

          {/* Tracklist */}
          <div
            className="retro-scroll"
            style={{
              maxHeight: '165px',
              overflowY: 'auto',
              border: '2px solid #1D1924',
              background: '#FAF3E5',
            }}
          >
            {playlist.tracks.map((trk, idx) => {
              const active = idx === trackIndex;
              return (
                <button
                  key={trk.id}
                  type="button"
                  onClick={() => setTrackIndex(idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    border: 'none',
                    borderBottom: idx < playlist.tracks.length - 1 ? '2px solid #1D1924' : 'none',
                    padding: '9px 12px',
                    cursor: 'pointer',
                    background: active ? '#E9A838' : 'transparent',
                    color: '#1D1924',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                  }}
                >
                  <span>
                    <strong>{idx + 1}.</strong> {trk.title}{' '}
                    <span style={{ color: '#4E4659', fontSize: '11px' }}>— {trk.artist}</span>
                  </span>
                  <span className="pixel-title" style={{ fontSize: '10px' }}>
                    {active && isPlaying ? '♪' : formatSec(trk.durationSec)}
                  </span>
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: '10px', fontSize: '11px', color: 'var(--ink-soft)', textAlign: 'center' }}>
            {current.audioSrc
              ? 'Playing local audio from public/music/.'
              : 'Cassette Sketch Synth active (swap with an MP3 in public/music/).'}
          </div>
        </div>
      </div>
    </div>
  );
};
