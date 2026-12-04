import React from 'react';
import { GIFT_CONFIG } from '../../config/gift.config';
import { useGiftStore } from '../../state/useGiftStore';
import { sfx } from '../../utils/sfx';
import { PixelGamepadIcon, PixelHeartIcon, PixelStarIcon } from '../../components/PixelIcons';
import { SnackCatch } from './SnackCatch';
import { MemoryPair } from './MemoryPair';

export const MiniGamesModal: React.FC = () => {
  const setStation = useGiftStore((s) => s.setStation);
  const activeGame = useGiftStore((s) => s.activeGame);
  const setActiveGame = useGiftStore((s) => s.setActiveGame);
  const snackCleared = useGiftStore((s) => s.snackCleared);
  const snackBestScore = useGiftStore((s) => s.snackBestScore);
  const memoryCleared = useGiftStore((s) => s.memoryCleared);
  const memoryBestMoves = useGiftStore((s) => s.memoryBestMoves);

  const bothCleared = snackCleared && memoryCleared;
  const voucher = GIFT_CONFIG.miniGames.rewardVoucher;
  const waHref = `https://wa.me/${voucher.whatsappNumber}?text=${encodeURIComponent(voucher.whatsappPrefill)}`;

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
          maxWidth: '590px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Console Frame Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            background: '#E9A838',
            color: '#1D1924',
            borderBottom: '3px solid #1D1924',
          }}
        >
          <span className="pixel-title" style={{ fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <PixelGamepadIcon size={16} />
            {activeGame === 'menu'
              ? 'SELECT CARTRIDGE'
              : activeGame === 'snack'
                ? 'CART 01 // SNACK CATCH'
                : 'CART 02 // MEMORY PAIR'}
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {activeGame !== 'menu' && (
              <button
                type="button"
                className="retro-btn"
                style={{ padding: '4px 10px', fontSize: '10px' }}
                onClick={() => setActiveGame('menu')}
              >
                ◀ CARTS
              </button>
            )}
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

        {/* Body */}
        <div className="retro-scroll" style={{ padding: '16px', background: '#EDE3D2', overflowY: 'auto' }}>
          {activeGame === 'menu' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Stamp Progress / Reward Banner */}
              <div
                style={{
                  background: bothCleared ? '#74B49B' : '#272130',
                  color: bothCleared ? '#1D1924' : '#F4EBD9',
                  border: '2px solid #1D1924',
                  padding: '9px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  fontSize: '11px',
                }}
              >
                <span className="pixel-title" style={{ fontSize: '10px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <PixelStarIcon size={14} />
                  {bothCleared
                    ? '2/2 STAMPS CLEAR — REWARD UNLOCKED!'
                    : `CLEAR BOTH GAMES TO UNLOCK A SECRET VOUCHER (${(snackCleared ? 1 : 0) + (memoryCleared ? 1 : 0)}/2)`}
                </span>
              </div>

              {/* 2 Cartridges */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                {/* Cartridge 01 */}
                <div
                  style={{
                    background: '#FAF3E5',
                    border: '3px solid #1D1924',
                    boxShadow: '4px 4px 0 #1D1924',
                    padding: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span className="pixel-title" style={{ fontSize: '10px', background: '#E06B50', color: '#FFF', padding: '2px 6px' }}>
                        CART 01
                      </span>
                      <span className="pixel-title" style={{ fontSize: '10px', color: snackCleared ? '#3F846A' : '#4E4659' }}>
                        {snackCleared ? '★ CLEAR' : `BEST ${snackBestScore}`}
                      </span>
                    </div>
                    <h3 className="pixel-title" style={{ margin: '0 0 6px', fontSize: '15px' }}>
                      SNACK CATCH
                    </h3>
                    <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.5, color: '#3E364B' }}>
                      Catch Matcha, birthday cake, and stars in 30s (goal: {GIFT_CONFIG.miniGames.snackCatch.targetScore} pts). Dodge alarms &amp; rainclouds!
                    </p>
                  </div>
                  <button type="button" className="retro-btn retro-btn--primary" onClick={() => setActiveGame('snack')}>
                    ▶ PLAY GAME 1
                  </button>
                </div>

                {/* Cartridge 02 */}
                <div
                  style={{
                    background: '#FAF3E5',
                    border: '3px solid #1D1924',
                    boxShadow: '4px 4px 0 #1D1924',
                    padding: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span className="pixel-title" style={{ fontSize: '10px', background: '#463566', color: '#FFF', padding: '2px 6px' }}>
                        CART 02
                      </span>
                      <span className="pixel-title" style={{ fontSize: '10px', color: memoryCleared ? '#3F846A' : '#4E4659' }}>
                        {memoryCleared ? `★ ${memoryBestMoves} MV` : 'NEW'}
                      </span>
                    </div>
                    <h3 className="pixel-title" style={{ margin: '0 0 6px', fontSize: '15px' }}>
                      MEMORY PAIR
                    </h3>
                    <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.5, color: '#3E364B' }}>
                      Flip 12 3D tiles and match all 6 pairs of our little memory icons to reveal their notes.
                    </p>
                  </div>
                  <button type="button" className="retro-btn retro-btn--sage" onClick={() => setActiveGame('memory')}>
                    ▶ PLAY GAME 2
                  </button>
                </div>
              </div>

              {/* Unlocked Birthday Gift Voucher Ticket */}
              {bothCleared && (
                <div
                  className="retro-modal-card"
                  style={{
                    background: '#FFF8E7',
                    border: '3px solid #1D1924',
                    boxShadow: '5px 5px 0 #1D1924',
                    padding: '16px',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderBottom: '2px dashed #1D1924',
                      paddingBottom: '10px',
                      marginBottom: '12px',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      className="pixel-title"
                      style={{
                        fontSize: '10px',
                        background: '#E9A838',
                        border: '2px solid #1D1924',
                        padding: '3px 8px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <PixelHeartIcon size={13} />
                      {voucher.subtitle}
                    </span>
                    <span className="pixel-title" style={{ fontSize: '10px', color: '#4E4659' }}>
                      NO: {voucher.code}
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '14px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ flex: '1 1 240px' }}>
                      <h4 className="pixel-title" style={{ margin: '0 0 6px', fontSize: '15px', color: '#E06B50' }}>
                        {voucher.title}
                      </h4>
                      <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.5, color: '#2A2333' }}>
                        {voucher.description}
                      </p>
                    </div>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="retro-btn retro-btn--primary"
                      style={{ textDecoration: 'none', padding: '11px 16px', fontSize: '12px' }}
                      onClick={() => sfx.win()}
                    >
                      CLAIM GIFT ON WA ▶
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeGame === 'snack' && <SnackCatch onBack={() => setActiveGame('menu')} />}
          {activeGame === 'memory' && <MemoryPair onBack={() => setActiveGame('menu')} />}
        </div>
      </div>
    </div>
  );
};
