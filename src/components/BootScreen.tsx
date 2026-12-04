import React from 'react';
import { GIFT_CONFIG } from '../config/gift.config';
import { useGiftStore } from '../state/useGiftStore';
import { PixelHeartIcon } from './PixelIcons';

export const BootScreen: React.FC = () => {
  const bootApp = useGiftStore((s) => s.bootApp);

  return (
    <div
      className="boot-backdrop retro-modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        className="retro-panel retro-modal-card"
        style={{
          maxWidth: '450px',
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Top Hardware Shell Strip (Plum + Corner Screws + Power LED) */}
        <div
          style={{
            background: '#463566',
            color: '#F4EBD9',
            borderBottom: '3px solid #1D1924',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            className="pixel-title"
            style={{ fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <span
              className="led-pulse"
              style={{
                width: '8px',
                height: '8px',
                background: '#74B49B',
                border: '1px solid #1D1924',
                display: 'inline-block',
              }}
            />
            {GIFT_CONFIG.heroGreeting}
          </span>
          <span
            className="pixel-title"
            style={{
              background: '#E9A838',
              color: '#1D1924',
              border: '2px solid #1D1924',
              padding: '2px 7px',
              fontSize: '10px',
            }}
          >
            {GIFT_CONFIG.birthdayDate} · CH.21
          </span>
        </div>

        {/* Cassette Label Stripe */}
        <div
          style={{
            height: '8px',
            background: 'linear-gradient(90deg, #E06B50 0% 33%, #E9A838 33% 66%, #74B49B 66% 100%)',
            borderBottom: '2px solid #1D1924',
          }}
        />

        <div style={{ padding: '22px 22px 20px' }}>
          {/* Cassette Window Hero */}
          <div
            style={{
              background: '#272130',
              border: '3px solid #1D1924',
              padding: '14px',
              marginBottom: '18px',
              color: '#F4EBD9',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#E9A838', fontWeight: 600 }}>
                SIDE A // BIRTHDAY EDITION
              </span>
              <PixelHeartIcon size={15} />
            </div>

            <h1
              className="pixel-title"
              style={{
                margin: '0 0 6px',
                fontSize: '26px',
                lineHeight: 1.15,
                color: '#FAF3E5',
              }}
            >
              FOR {GIFT_CONFIG.recipientName.toUpperCase()}
            </h1>
            <p
              className="hand-text"
              style={{
                margin: 0,
                fontSize: '21px',
                color: '#E2D4BC',
                lineHeight: 1.2,
              }}
            >
              A quiet late-night desk made just for your 21st.
            </p>
          </div>

          <button
            type="button"
            className="retro-btn retro-btn--primary"
            onClick={bootApp}
            style={{ width: '100%', padding: '13px 16px', fontSize: '14px' }}
          >
            ▶ POWER ON &amp; OPEN GIFT
          </button>

          <p
            style={{
              margin: '12px 0 0',
              textAlign: 'center',
              fontSize: '11px',
              color: 'var(--ink-soft)',
            }}
          >
            Sound recommended · Made with care by {GIFT_CONFIG.senderName}
          </p>
        </div>
      </div>
    </div>
  );
};
