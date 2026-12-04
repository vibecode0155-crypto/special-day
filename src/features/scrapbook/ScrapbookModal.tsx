import React, { useState } from 'react';
import { GIFT_CONFIG, StickerType } from '../../config/gift.config';
import { useGiftStore } from '../../state/useGiftStore';
import { sfx } from '../../utils/sfx';
import {
  PixelCameraIcon,
  PixelCoffeeIcon,
  PixelHeartIcon,
  PixelPhotoIcon,
  PixelStarIcon,
} from '../../components/PixelIcons';

const StickerBadge: React.FC<{ type: StickerType }> = ({ type }) => {
  switch (type) {
    case 'coffee':
      return <PixelCoffeeIcon size={20} />;
    case 'camera':
      return <PixelCameraIcon size={20} />;
    case 'heart':
      return <PixelHeartIcon size={20} />;
    case 'star':
    case 'sparkle':
    default:
      return <PixelStarIcon size={20} />;
  }
};

export const ScrapbookModal: React.FC = () => {
  const setStation = useGiftStore((s) => s.setStation);
  const pages = GIFT_CONFIG.scrapbook;
  const [pageIdx, setPageIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const current = pages[pageIdx];

  const goTo = (next: number) => {
    sfx.flip();
    setPageIdx(((next % pages.length) + pages.length) % pages.length);
  };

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
          maxWidth: '520px',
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
            background: '#74B49B',
            color: '#1D1924',
            borderBottom: '3px solid #1D1924',
          }}
        >
          <span className="pixel-title" style={{ fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <PixelPhotoIcon size={16} />
            MINI SCRAPBOOK ({pageIdx + 1}/{pages.length})
          </span>
          <button
            type="button"
            className="retro-btn retro-btn--primary"
            style={{ padding: '4px 10px', fontSize: '10px' }}
            onClick={() => setStation('desk')}
          >
            CLOSE [X]
          </button>
        </div>

        {/* Album Page Surface */}
        <div
          style={{
            padding: '26px 22px 20px',
            background: '#EFE4CE',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Polaroid Frame */}
          <div
            style={{
              background: '#FFFDF8',
              border: '3px solid #1D1924',
              boxShadow: '5px 5px 0 rgba(29, 25, 36, 0.85)',
              padding: '12px 12px 16px',
              width: '100%',
              maxWidth: '340px',
              transform: `rotate(${current.tiltDeg}deg)`,
              transition: 'transform 0.2s ease',
              position: 'relative',
            }}
          >
            {/* Washi Tape strip at top */}
            <div
              style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%) rotate(-2deg)',
                width: '86px',
                height: '20px',
                background: current.tintColor,
                border: '2px solid #1D1924',
                opacity: 0.92,
              }}
            />

            {/* Photo Slot or Retro Illustrated Fallback */}
            <div
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                border: '2px solid #1D1924',
                background: '#241D2E',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {current.image && !imgFailed[current.id] ? (
                <img
                  src={current.image}
                  alt={current.title}
                  onError={() => setImgFailed((prev) => ({ ...prev, [current.id]: true }))}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'contrast(1.05) sepia(0.12)',
                  }}
                />
              ) : (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '16px',
                    color: '#F4EBD9',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      background: current.tintColor,
                      border: '2px solid #F4EBD9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <StickerBadge type={current.sticker} />
                  </div>
                  <div className="pixel-title" style={{ fontSize: '11px', color: '#E9A838' }}>
                    {current.date} · PHOTO SLOT #{pageIdx + 1}
                  </div>
                  <div style={{ fontSize: '11px', color: '#C8BEAF', maxWidth: '220px', lineHeight: 1.4 }}>
                    Drop your photo in <code>public/photos/</code> and set the <code>image</code> field in{' '}
                    <code>gift.config.ts</code>
                  </div>
                </div>
              )}

              {/* Corner date stamp */}
              <span
                className="pixel-title"
                style={{
                  position: 'absolute',
                  bottom: '8px',
                  right: '8px',
                  background: 'rgba(29, 25, 36, 0.85)',
                  color: '#E9A838',
                  fontSize: '9px',
                  padding: '3px 6px',
                  border: '1px solid #F4EBD9',
                }}
              >
                {current.date}
              </span>
            </div>

            {/* Polaroid Caption */}
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
              <div>
                <div className="pixel-title" style={{ fontSize: '12px', color: '#1D1924', marginBottom: '4px' }}>
                  {current.title}
                </div>
                <p
                  className="hand-text"
                  style={{
                    margin: 0,
                    fontSize: '21px',
                    lineHeight: 1.2,
                    color: '#342C40',
                  }}
                >
                  {current.caption}
                </p>
              </div>
              <div style={{ flexShrink: 0, marginTop: '2px' }}>
                <StickerBadge type={current.sticker} />
              </div>
            </div>
          </div>

          {/* Pagination */}
          <div
            style={{
              marginTop: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              maxWidth: '340px',
            }}
          >
            <button type="button" className="retro-btn" onClick={() => goTo(pageIdx - 1)}>
              ◀ PREV
            </button>
            <div style={{ display: 'flex', gap: '6px' }}>
              {pages.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Page ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  style={{
                    width: '12px',
                    height: '12px',
                    padding: 0,
                    cursor: 'pointer',
                    border: '2px solid #1D1924',
                    background: idx === pageIdx ? '#E06B50' : '#F4EBD9',
                  }}
                />
              ))}
            </div>
            <button type="button" className="retro-btn retro-btn--mustard" onClick={() => goTo(pageIdx + 1)}>
              NEXT ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
