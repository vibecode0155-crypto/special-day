# PRD: Retro 3D Birthday Gift Web (Simple & Tactile Edition)

**Document Status:** v2.0 (Simplified Scope)  
**Target Platform:** Desktop & Mobile Web (Static SPA — Vercel / Netlify / GitHub Pages)  
**Core Goal:** Website kado ulang tahun interaktif bernuansa **3D retro yang hangat, simpel, dan personal**—berisi mini-game ringan, surat ucapan, scrapbook digital, dan playlist khusus—tanpa kompleksitas berlebih dan bebas dari tampilan generik ("AI slop").

---

## 1. Anti-Slop Design Direction (Simpel tapi Niat)

Simpel bukan berarti asal jadi. Kunci agar tetap terasa spesial dan buatan tangan:
- **Tema Visual:** *Cozy 90s Desk / Handheld Nostalgia* (palet hangat cream, charcoal, terracotta, mustard, dan sage — **bukan** neon ungu-pink, **bukan** glassmorphism blur generik, **bukan** hujan emoji hati).
- **3D yang Ringan & Fungsional:** Satu scene meja retro 3D low-poly yang rapi berisi 4 objek interaktif utama (Konsol Mini, Amplop Surat, Album Scrapbook, dan Pemutar Kaset/Walkman). Klik objek -> kamera *zoom* mulus -> konten terbuka rapi.
- **Sentuhan Retro Asli:**
  - Font piksel (`Silkscreen`) untuk label & skor, `IBM Plex Mono` untuk UI, dan `Caveat` untuk tulisan tangan di surat/scrapbook (semua di-bundle lokal).
  - Efek scanline CRT super tipis (CSS ringan, bisa di-toggle) & tekstur foto yang otomatis diberi *frame* Polaroid + sedikit *retro grain/pixel feel*.
  - Suara klik tombol & chime sederhana via Web Audio API (~50 baris kode, tanpa *tracker* musik kompleks).
- **Anti-Klise:** Semua teks memakai slot personalisasi yang jelas untuk *inside joke*, momen nyata, dan catatan pribadi di `src/config/gift.config.ts`.

---

## 2. Four Core Features

### 2.1 Mini-Games Simple (2 Game Ringan, 1–2 Menit Main)
Dibuat sesederhana mungkin supaya cepat selesai dibuat, bebas bug fisika, tapi tetap *snappy* dan seru di HP maupun laptop:

1. **Game 1: `Snack Catch` (3D Arcade Catcher)**
   - **Mekanik:** Gerakkan keranjang/karakter low-poly ke kiri & kanan (`A/D`, `←/→`, atau geser/tap layar) untuk menangkap item favoritnya (boba, cake, bintang) dan menghindari item pengganggu (jam alarm / awan hujan) selama **30 detik**.
   - **Sentuhan Personal:** Setiap item punya label lucu saat tertangkap (`+1 Matcha`, `+1 Peluk`). Tidak ada *game over* keras—selesai waktu langsung keluar skor & stiker cap.
2. **Game 2: `Memory Pair` (3D Flip Tiles)**
   - **Mekanik:** Grid **3x4 (12 kartu 3D)** yang berbalik secara fisik saat diklik. Cocokkan 6 pasang ikon kenangan (kopi, kucing, kamera, tiket, kaset, kue).
   - **Sentuhan Personal:** Setiap pasangan yang cocok memunculkan 1 baris *micro-note* kenangan singkat di bawah board (misal: *"Kopi susu pertama kita di..."*).

*(Opsional: Menyelesaikan kedua game membuka banner kecil **"All Stamps Collected!"** + kejutan konfeti piksel 3D sederhana.)*

---

### 2.2 Surat Ucapan (`Birthday Letter`)
- **Interaksi:** Klik amplop/kertas surat di meja -> amplop terbuka dengan animasi lipatan sederhana.
- **Tampilan:** Kertas krem bergaya *stationery* retro dengan font tulisan tangan (`Caveat`), tanggal ulang tahun, isi surat per paragraf, dan tanda tangan.
- **UX Detail:** Ada tombol kecil **"Read Instantly"** jika ada efek ketik/reveal bertahap, plus kontrol ukuran teks agar nyaman dibaca di layar HP.

---

### 2.3 Mini Scrapbook Digital (`Memory Album`)
- **Interaksi:** Klik buku album di meja -> tampil mode *flip-page* (tombol Prev / Next atau swipe di HP) berisi **4–8 halaman**.
- **Isi Tiap Halaman:**
  - Foto Polaroid (dari `public/photos/`) dengan sedikit kemiringan acak alami, *tape* piksel di sudutnya, tanggal momen, dan 1–2 kalimat *caption* tulisan tangan.
  - Stiker retro kecil (bintang, stempel tanggal, catatan pinggir).
- **Detail Teknis:** Jika ada foto yang belum diisi, fallback ke *placeholder* rapi bertuliskan nama slot (tidak error/broken image).

---

### 2.4 Playlist Khusus (`Our Mixtape`)
- **Interaksi:** Pemutar kaset / *mini Walkman* interaktif yang selalu bisa diakses (bisa dibuka penuh dari meja atau dikontrol lewat *mini-bar* di pojok saat sedang melihat scrapbook/surat).
- **Fitur:**
  - Daftar **3–6 lagu spesial** dengan judul, artis, durasi, dan **1 kalimat catatan: *"Kenapa lagu ini buat kamu"*** (misal: *"Lagu yang keputar pas hujan di jalan pulang"*).
  - Kontrol: Play / Pause, Next / Prev, progress bar sederhana, dan animasi gulungan kaset berputar saat lagu aktif.
- **Sumber Audio (Fleksibel):**
  - **Mode Utama (Lokal):** File `.mp3` di `public/music/` untuk pemutaran langsung tanpa gangguan iklan/login.
  - **Mode Alternatif (Embed):** Jika belum ada file MP3 lokal, bisa menampilkan tombol/embed **Spotify** per track atau playlist link.

---

## 3. User Flow (Sederhana & Tanpa Pintu Terkunci)

Berbeda dari game berat, **semua fitur bisa diakses bebas** (tidak memaksa user menang game dulu baru boleh baca surat, tapi tetap memberi *reward* kecil kalau game dimainkan):

```text
[1. Opening Card / Power On]
     │  (1 tombol: "Open Gift" — sekaligus unlock Web Audio di browser)
     ▼
[2. Cozy 3D Desk Hub]
     │  4 Objek terlihat jelas di meja + label retro saat di-hover/tap:
     │   ├── [Mini Console]  ──► Pilih Snack Catch / Memory Pair
     │   ├── [Envelope]      ──► Surat Ucapan
     │   ├── [Photo Album]   ──► Mini Scrapbook Digital
     │   └── [Cassette Deck] ──► Playlist Khusus (tetap jalan di background!)
```

- Di mobile, selain tap objek 3D, tersedia juga **4 tab ikon retro rapi di bawah layar** agar navigasi tetap 1-tap tanpa bingung memutar kamera.

---

## 4. Personalization Config (`src/config/gift.config.ts`)

Satu file terpusat untuk mengganti seluruh isi kado tanpa menyentuh kode 3D atau komponen:

```ts
export interface GiftConfig {
  recipientName: string;
  senderName: string;
  birthdayDate: string; // e.g. "12 Dec 2026"
  heroGreeting: string; // e.g. "For [Nama], Vol. 01"

  letter: {
    title: string;
    paragraphs: string[];
    signOff: string;
  };

  scrapbook: Array<{
    image: string;   // path di public/photos/
    date: string;
    caption: string;
    sticker?: 'star' | 'heart' | 'camera' | 'sparkle';
  }>;

  playlist: {
    mixtapeTitle: string;
    spotifyUrl?: string; // opsional fallback
    tracks: Array<{
      title: string;
      artist: string;
      audioSrc?: string; // path di public/music/*.mp3
      note: string;      // alasan personal lagu ini dipilih
    }>;
  };

  miniGames: {
    snackCatch: {
      goodItems: string[]; // label item positif
      badItems: string[];  // label rintangan
    };
    memoryPair: Array<{
      id: string;
      label: string;
      pairNote: string; // muncul saat pasangan ditemukan
    }>;
  };
}
```

---

## 5. Tech Stack & Project Structure (Minimalis)

- **Framework:** Vite + React + TypeScript
- **3D Engine:** `three` + `@react-three/fiber` + `@react-three/drei`
- **State:** `zustand` (mengatur view aktif, status audio player, dan progress stamp di `localStorage`)
- **Styling:** CSS Modules / Tailwind CSS (untuk overlay surat, scrapbook, kontrol game mobile, dan mini-player)
- **Audio:** HTML5 `<audio>` untuk playlist MP3 + Web Audio API mini-helper untuk efek klik/chime UI.

```text
c:\Programs\mini games\
├── public/
│   ├── fonts/               # Silkscreen, IBM Plex Mono, Caveat
│   ├── photos/              # Foto scrapbook
│   └── music/               # File MP3 playlist (opsional jika pakai lokal)
├── src/
│   ├── config/gift.config.ts
│   ├── utils/sfx.ts         # ~50 baris Web Audio SFX (click, flip, catch, win)
│   ├── state/useGiftStore.ts
│   ├── scene/
│   │   ├── DeskScene.tsx    # Meja retro, lampu hangat, 4 objek interaktif
│   │   └── CameraRig.tsx    # Transisi kamera halus ke tiap objek
│   ├── features/
│   │   ├── games/
│   │   │   ├── SnackCatch.tsx
│   │   │   └── MemoryPair.tsx
│   │   ├── letter/LetterModal.tsx
│   │   ├── scrapbook/ScrapbookModal.tsx
│   │   └── playlist/MixtapePlayer.tsx
│   └── App.tsx
└── PRD.md
```

---

## 6. Prerequisites & Tools

1. **Node.js LTS** (belum terdeteksi di `PATH` Windows — bisa diinstal via `winget install OpenJS.NodeJS.LTS` sebelum fase coding).
2. **Plugin Antigravity yang Disarankan:** `chrome-devtools-plugin` untuk mengecek tampilan 3D, layout mobile, dan memastikan tidak ada error WebGL/console saat development.

---

## 7. Milestones (Ringkas & Cepat Dieksekusi)

1. **Setup & 3D Desk Hub:** Scaffold Vite + R3F, buat diorama meja retro 3D + 4 objek interaktif + navigasi kamera/tab mobile.
2. **Letter, Scrapbook & Mixtape Player:** Implementasi surat ucapan, flip-album Polaroid, dan pemutar musik kaset (background playback + catatan tiap lagu).
3. **2 Simple Mini-Games:** Bangun `Snack Catch` (3D arcade) dan `Memory Pair` (3D card flip) lengkap dengan SFX & kontrol sentuh.
4. **Polish & Personalisasi:** Isi template `gift.config.ts`, rapikan responsivitas HP/desktop, dan uji visual di browser.
