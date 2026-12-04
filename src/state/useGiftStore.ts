import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GIFT_CONFIG } from '../config/gift.config';
import { sfx } from '../utils/sfx';

export type ActiveStation = 'desk' | 'games' | 'letter' | 'scrapbook' | 'playlist';
export type MiniGameId = 'menu' | 'snack' | 'memory';

interface GiftState {
  booted: boolean;
  activeStation: ActiveStation;
  activeGame: MiniGameId;
  hoveredStation: ActiveStation | null;
  crtScanlines: boolean;
  muted: boolean;

  // Game progress (persisted)
  snackBestScore: number;
  snackCleared: boolean;
  memoryBestMoves: number | null;
  memoryCleared: boolean;

  // Playlist state (stays alive in background!)
  trackIndex: number;
  isPlaying: boolean;
  playlistOpen: boolean;

  // Actions
  bootApp: () => void;
  setStation: (station: ActiveStation) => void;
  setActiveGame: (game: MiniGameId) => void;
  setHoveredStation: (station: ActiveStation | null) => void;
  toggleScanlines: () => void;
  toggleMute: () => void;

  recordSnackResult: (score: number, cleared: boolean) => void;
  recordMemoryResult: (moves: number) => void;

  setTrackIndex: (idx: number) => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
}

export const useGiftStore = create<GiftState>()(
  persist(
    (set, get) => ({
      booted: false,
      activeStation: 'desk',
      activeGame: 'menu',
      hoveredStation: null,
      crtScanlines: true,
      muted: false,

      snackBestScore: 0,
      snackCleared: false,
      memoryBestMoves: null,
      memoryCleared: false,

      trackIndex: 0,
      isPlaying: false,
      playlistOpen: false,

      bootApp: () => {
        sfx.unlock();
        sfx.powerOn();
        set({ booted: true, isPlaying: true });
      },

      setStation: (station) => {
        sfx.click();
        if (station !== 'desk') {
          sfx.openModal();
        }
        set({
          activeStation: station,
          activeGame: station === 'games' ? get().activeGame : 'menu',
        });
      },

      setActiveGame: (game) => {
        sfx.click();
        set({ activeGame: game });
      },

      setHoveredStation: (station) => set({ hoveredStation: station }),

      toggleScanlines: () => {
        sfx.click();
        set((s) => ({ crtScanlines: !s.crtScanlines }));
      },

      toggleMute: () => {
        const next = !get().muted;
        sfx.setMuted(next);
        if (!next) sfx.click();
        set({ muted: next });
      },

      recordSnackResult: (score, cleared) => {
        set((s) => ({
          snackBestScore: Math.max(s.snackBestScore, score),
          snackCleared: s.snackCleared || cleared,
        }));
      },

      recordMemoryResult: (moves) => {
        set((s) => ({
          memoryBestMoves: s.memoryBestMoves === null ? moves : Math.min(s.memoryBestMoves, moves),
          memoryCleared: true,
        }));
      },

      setTrackIndex: (idx) => {
        sfx.click();
        const total = GIFT_CONFIG.playlist.tracks.length;
        set({ trackIndex: ((idx % total) + total) % total, isPlaying: true });
      },

      togglePlay: () => {
        sfx.unlock();
        sfx.click();
        set((s) => ({ isPlaying: !s.isPlaying }));
      },

      setIsPlaying: (playing) => set({ isPlaying: playing }),

      nextTrack: () => {
        sfx.click();
        const total = GIFT_CONFIG.playlist.tracks.length;
        set((s) => ({ trackIndex: (s.trackIndex + 1) % total, isPlaying: true }));
      },

      prevTrack: () => {
        sfx.click();
        const total = GIFT_CONFIG.playlist.tracks.length;
        set((s) => ({ trackIndex: (s.trackIndex - 1 + total) % total, isPlaying: true }));
      },
    }),
    {
      name: 'pocket-memory-gift-v1',
      partialize: (state) => ({
        snackBestScore: state.snackBestScore,
        snackCleared: state.snackCleared,
        memoryBestMoves: state.memoryBestMoves,
        memoryCleared: state.memoryCleared,
        crtScanlines: state.crtScanlines,
      }),
    }
  )
);
