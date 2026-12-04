export type StickerType = 'star' | 'heart' | 'camera' | 'sparkle' | 'coffee';

export interface ScrapbookPage {
  id: string;
  image?: string; // Taruh file di public/photos/contoh.jpg lalu isi '/photos/contoh.jpg'
  date: string;
  title: string;
  caption: string;
  sticker: StickerType;
  tiltDeg: number;
  tintColor: string;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  durationSec: number;
  audioSrc?: string; // Opsional: taruh MP3 di public/music/lagu1.mp3 -> '/music/lagu1.mp3'
  spotifyUrl?: string;
  note: string;
  synthMood: 'warm' | 'citypop' | 'lullaby' | 'arcade';
}

export interface MemoryPairItem {
  id: string;
  label: string;
  icon: 'coffee' | 'cat' | 'camera' | 'tape' | 'cake' | 'ticket';
  color: string;
  pairNote: string;
}

export interface GiftConfig {
  recipientName: string;
  senderName: string;
  birthdayDate: string;
  heroGreeting: string;
  letter: {
    title: string;
    dateLabel: string;
    paragraphs: string[];
    signOff: string;
  };
  scrapbook: ScrapbookPage[];
  playlist: {
    mixtapeTitle: string;
    sideLabel: string;
    spotifyPlaylistUrl?: string;
    tracks: PlaylistTrack[];
  };
  miniGames: {
    rewardVoucher: {
      whatsappNumber: string;
      title: string;
      subtitle: string;
      description: string;
      code: string;
      whatsappPrefill: string;
    };
    snackCatch: {
      durationSec: number;
      targetScore: number;
      goodItems: Array<{ id: string; label: string; color: string; points: number; kind: 'boba' | 'cake' | 'star' }>;
      badItems: Array<{ id: string; label: string; color: string; penalty: number; kind: 'alarm' | 'cloud' }>;
    };
    memoryPair: {
      items: MemoryPairItem[];
    };
  };
}

/**
 * PUSAT PERSONALISASI KADO
 * Cukup edit file ini untuk mengganti nama, surat, foto scrapbook, lagu, dan teks mini-game.
 */
export const GIFT_CONFIG: GiftConfig = {
  recipientName: 'Halizah',
  senderName: 'Rayhan',
  birthdayDate: '05 DEC',
  heroGreeting: 'POCKET TAPE VOL. 01',

  letter: {
    title: 'Happy 21st Birthday, Halizah!',
    dateLabel: '05 December — Chapter 21',
    paragraphs: [
      'Today marks another chapter of your life, and I hope this one brings you more happiness, growth, and beautiful memories.',
      "I know life isn't always easy. There will be days when things don't go as planned, moments when you doubt yourself, and times when everything feels a little overwhelming. But I hope you never forget how far you've come and how much more you're capable of.",
      'As you turn 21, I wish you the courage to chase the things you dream about, the strength to get through difficult days, and the wisdom to appreciate even the smallest moments in life.',
      "I hope you get to experience more of the things that make you happy, meet more reasons to smile, and become the person you've always wanted to be. And most importantly, I hope you learn to be kinder to yourself along the way.",
      "I'm grateful that our paths crossed, and I'm happy to be part of your story. I may not always have the perfect words or the perfect ways to make you feel special, but I hope you know that you mean a lot to me.",
      'No matter what this new chapter brings, I hope it treats you kindly.',
      'Happy birthday, Halizah.',
      "Here's to 21, to everything you've been through, everything you're becoming, and all the beautiful moments still waiting for you.",
    ],
    signOff: "I'm really glad I get to celebrate another year of your life. ❤️ — Rayhan",
  },

  scrapbook: [
    {
      id: 'page-1',
      image: '/photos/image.png',
      date: 'MEMORIES #01',
      title: 'Frame 01',
      caption: 'One of my favorite moments with you.',
      sticker: 'heart',
      tiltDeg: -2.5,
      tintColor: '#E9A838',
    },
    {
      id: 'page-2',
      image: '/photos/image%20copy.png',
      date: 'MEMORIES #02',
      title: 'Frame 02',
      caption: 'A little snapshot worth keeping forever.',
      sticker: 'star',
      tiltDeg: 2,
      tintColor: '#E06B50',
    },
    {
      id: 'page-3',
      image: '/photos/image%20copy%202.png',
      date: 'MEMORIES #03',
      title: 'Frame 03',
      caption: 'Still makes me smile every time I look at this.',
      sticker: 'camera',
      tiltDeg: -1.8,
      tintColor: '#74B49B',
    },
    {
      id: 'page-4',
      image: '/photos/image%20copy%203.png',
      date: 'MEMORIES #04',
      title: 'Frame 04',
      caption: 'Another good day to remember.',
      sticker: 'coffee',
      tiltDeg: 1.8,
      tintColor: '#D97B8A',
    },
    {
      id: 'page-5',
      image: '/photos/image%20copy%204.png',
      date: '05 DEC · 21',
      title: 'Chapter 21',
      caption: "Here's to all the new stories we're going to add together.",
      sticker: 'sparkle',
      tiltDeg: -1.2,
      tintColor: '#5B4B8A',
    },
  ],

  playlist: {
    mixtapeTitle: 'LATE NIGHT MIX // FOR YOU',
    sideLabel: 'SIDE A · 4 TRACKS',
    spotifyPlaylistUrl: '',
    tracks: [
      {
        id: 'trk-1',
        title: 'Stardew Valley Overture',
        artist: 'ConcernedApe',
        durationSec: 150,
        audioSrc: '/music/Stardew%20Valley%20Overture%20-%20ConcernedApe.mp3',
        note: 'The main soundtrack to keep you company while exploring everything on this desk.',
        synthMood: 'warm',
      },
      {
        id: 'trk-2',
        title: 'Sampai Jadi Debu (Live)',
        artist: 'Banda Neira ft. Gardika Gigih',
        durationSec: 270,
        audioSrc: '/music/Banda%20Neira%20menampilkan%20Gardika%20Gigih%20-%20Sampai%20Jadi%20Debu%20(Live)%20-%20Banda%20Neira.mp3',
        note: 'A quiet, timeless song for when you are reading the letter.',
        synthMood: 'lullaby',
      },
      {
        id: 'trk-3',
        title: 'Mencintaimu',
        artist: 'Sal Priadi',
        durationSec: 230,
        audioSrc: '/music/Sal%20Priadi%20-%20Mencintaimu%20(Official%20Audio)%20-%20Sal%20Priadi.mp3',
        note: 'Warm words that say what is sometimes hard to put into sentences.',
        synthMood: 'warm',
      },
      {
        id: 'trk-4',
        title: 'keepyousafe',
        artist: 'Yahya',
        durationSec: 210,
        audioSrc: '/music/Yahya%20-%20keepyousafe%20(Official%20Lyric%20Video)%20-%20Yahya.mp3',
        note: 'The closing track—always wishing you calm days ahead.',
        synthMood: 'citypop',
      },
    ],
  },

  miniGames: {
    rewardVoucher: {
      whatsappNumber: '6281919750458',
      title: 'FREE BIRTHDAY GIFT REQUEST',
      subtitle: 'ALL-CLEAR REWARD · HALIZAH 21ST',
      description: 'Redeemable for 1x birthday gift / wish request of your choice. No expiry, zero excuses.',
      code: 'HALIZAH-21-WISH',
      whatsappPrefill:
      "Cayanggg, Aku Mauuu....",
    },
    snackCatch: {
      durationSec: 30,
      targetScore: 120,
      goodItems: [
        { id: 'boba', label: '+15 Matcha!', color: '#74B49B', points: 15, kind: 'boba' },
        { id: 'cake', label: '+25 Bday Cake!', color: '#E06B50', points: 25, kind: 'cake' },
        { id: 'star', label: '+20 Star!', color: '#E9A838', points: 20, kind: 'star' },
      ],
      badItems: [
        { id: 'alarm', label: 'Nooo Monday!', color: '#463566', penalty: 10, kind: 'alarm' },
        { id: 'cloud', label: 'Raincloud!', color: '#6E7A8E', penalty: 10, kind: 'cloud' },
      ],
    },
    memoryPair: {
      items: [
        { id: 'coffee', label: 'Iced Coffee', icon: 'coffee', color: '#E9A838', pairNote: 'Our afternoon iced coffee runs before heading home.' },
        { id: 'cat', label: 'Orange Cat', icon: 'cat', color: '#E06B50', pairNote: 'The neighborhood cat you always greet first.' },
        { id: 'camera', label: 'Polaroid', icon: 'camera', color: '#74B49B', pairNote: 'Random candid shots that always make us smile.' },
        { id: 'tape', label: 'Mixtape', icon: 'tape', color: '#5B4B8A', pairNote: 'Songs that always play on our long drives.' },
        { id: 'cake', label: 'Birthday Cake', icon: 'cake', color: '#D97B8A', pairNote: 'Make a wish before blowing out the candles.' },
        { id: 'ticket', label: 'Movie Ticket', icon: 'ticket', color: '#4B86B4', pairNote: 'Always arguing over the caramel popcorn.' },
      ],
    },
  },
};
