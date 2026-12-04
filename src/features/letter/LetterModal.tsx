import React, { useEffect, useState } from 'react';
import { GIFT_CONFIG } from '../../config/gift.config';
import { useGiftStore } from '../../state/useGiftStore';
import { sfx } from '../../utils/sfx';
import { PixelHeartIcon, PixelLetterIcon } from '../../components/PixelIcons';

export const LetterModal: React.FC = () => {
  const setStation = useGiftStore((s) => s.setStation);
  const { letter } = GIFT_CONFIG;

  const fullText = letter.paragraphs.join('\n\n');
  const [revealedChars, setRevealedChars] = useState(0);
  const [largeFont, setLargeFont] = useState(false);

  const isComplete = revealedChars >= fullText.length;

  useEffect(() => {
    if (isComplete) return;
    const timer = window.setInterval(() => {
      setRevealedChars((prev) => Math.min(fullText.length, prev + 3));
    }, 22);
    return () => window.clearInterval(timer);
  }, [fullText.length, isComplete]);

  const displayedParagraphs = fullText.slice(0, revealedChars).split('\n\n');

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
          maxWidth: '580px',
          width: '100%',
          maxHeight: '86vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            background: '#463566',
            color: '#F4EBD9',
            borderBottom: '3px solid #1D1924',
          }}
        >
          <span className="pixel-title" style={{ fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <PixelLetterIcon size={16} />
            BIRTHDAY LETTER
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="retro-btn"
              style={{ padding: '4px 8px', fontSize: '10px' }}
              onClick={() => {
                sfx.click();
                setLargeFont((v) => !v);
              }}
            >
              {largeFont ? 'A-' : 'A+'}
            </button>
            <button
              type="button"
              className="retro-btn retro-btn--primary"
              style={{ padding: '4px 10px', fontSize: '10px' }}
              onClick={() => setStation('desk')}
            >
              CLOSE [X]
            </button>
          </div>
        </div>

        {/* Stationery Paper Body */}
        <div
          className="retro-scroll"
          style={{
            padding: '24px 26px',
            overflowY: 'auto',
            backgroundColor: '#FAF3E5',
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(70, 53, 102, 0.12) 32px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
              fontSize: '11px',
              color: 'var(--ink-soft)',
            }}
          >
            <span>{letter.dateLabel}</span>
            <PixelHeartIcon size={16} />
          </div>

          <h2
            className="hand-text"
            style={{
              margin: '0 0 16px',
              fontSize: largeFont ? '34px' : '28px',
              color: '#1D1924',
              lineHeight: 1.15,
            }}
          >
            {letter.title}
          </h2>

          <div
            className="hand-text"
            style={{
              fontSize: largeFont ? '26px' : '22px',
              lineHeight: '32px',
              color: '#2A2333',
              minHeight: '160px',
            }}
          >
            {displayedParagraphs.map((para, i) => (
              <p key={i} style={{ margin: '0 0 16px' }}>
                {para}
                {!isComplete && i === displayedParagraphs.length - 1 ? <span style={{ opacity: 0.6 }}>|</span> : null}
              </p>
            ))}
          </div>

          {isComplete && (
            <div
              className="hand-text"
              style={{
                marginTop: '20px',
                paddingTop: '12px',
                borderTop: '2px dashed rgba(29,25,36,0.25)',
                fontSize: largeFont ? '26px' : '22px',
                fontWeight: 700,
                color: '#E06B50',
                textAlign: 'right',
              }}
            >
              {letter.signOff}
            </div>
          )}
        </div>

        {/* Footer Action */}
        {!isComplete && (
          <div
            style={{
              padding: '10px 14px',
              borderTop: '2px solid #1D1924',
              background: '#EDE3D2',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <button
              type="button"
              className="retro-btn retro-btn--mustard"
              style={{ fontSize: '11px', padding: '6px 12px' }}
              onClick={() => {
                sfx.click();
                setRevealedChars(fullText.length);
              }}
            >
              READ ALL ⏭
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
