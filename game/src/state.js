// state.js — the game's state and its static story data: items, hotspots, and every
// line of dialogue. One job only: hold what the game is, never how it is drawn or
// played. The puzzle moves through stages 0..5; Pak Bahar's lines change with the
// stage, so the NPC remembers what the player has already done.

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const TITLE = 'Penjaga Lentera Senja';
export const INVENTORY_SLOTS = 4;

// Puzzle stages:
// 0 = dusk falls, lantern dark; 1 = letter read (key's hiding place known);
// 2 = brass key found under the pot; 3 = chest open, lens found;
// 4 = lens given to Pak Bahar; 5 = lantern lit, lighthouse shines (ending).
export const STAGE = {
  DUSK: 0,
  LETTER_READ: 1,
  KEY_FOUND: 2,
  LENS_FOUND: 3,
  LENS_GIVEN: 4,
  LIT: 5,
};

export const ITEMS = {
  letter: { id: 'letter', name: 'Surat Terlipat', blurb: 'Surat dari Kirana.' },
  matches: { id: 'matches', name: 'Korek Api', blurb: 'Korek kayu, masih kering.' },
  key: { id: 'key', name: 'Kunci Kuningan', blurb: 'Kunci peti laut.' },
  lens: { id: 'lens', name: 'Lensa Kaca', blurb: 'Lensa peninggalan ayah.' },
};

// The three usable hotspots. x/y are the label anchor; shape is a circle or rect
// used for hit-testing and for the glow ring.
export const HOTSPOTS = [
  {
    id: 'lantern',
    name: 'Lentera Kuningan',
    shape: { kind: 'circle', x: 305, y: 372, r: 78 },
    labelAt: { x: 305, y: 292 },
  },
  {
    id: 'chest',
    name: 'Peti Laut',
    shape: { kind: 'rect', x: 892, y: 498, w: 268, h: 148 },
    labelAt: { x: 1026, y: 486 },
  },
  {
    id: 'window',
    name: 'Jendela Mercusuar',
    shape: { kind: 'rect', x: 946, y: 46, w: 306, h: 346 },
    labelAt: { x: 1099, y: 34 },
  },
];

// Clickable characters (not counted among the three hotspots).
export const CHARACTERS = [
  { id: 'bahar', name: 'Pak Bahar', shape: { kind: 'circle', x: 648, y: 450, r: 122 } },
  { id: 'cat', name: 'Si Kucing', shape: { kind: 'circle', x: 400, y: 668, r: 52 } },
];

export const BAHAR_LINES = {
  [STAGE.DUSK]:
    'Senja sudah turun, Nak. Kalau lentera mercusuar tak menyala sebelum gelap, kapal-kapal takkan melihat tanjung ini.',
  [STAGE.LETTER_READ]:
    'Surat dari Kirana... sudah tiga musim ia tak menulis. Katanya kunci peti ada di bawah pot geranium — coba kau lihat di jendela.',
  [STAGE.KEY_FOUND]:
    'Kunci itu! Peti laut di sudut itu sudah dua puluh tahun terkunci. Di dalamnya tersimpan lensa peninggalan ayahku.',
  [STAGE.LENS_FOUND]:
    'Lensa itu... ayahku yang membuatnya dari kaca kapal karam. Berikan padaku, Nak — biar kupasang sendiri.',
  [STAGE.LENS_GIVEN]:
    'Sudah terpasang. Sekarang nyalakan lentera itu, Nak — biar cahayanya sampai ke ujung laut.',
  [STAGE.LIT]:
    'Lihat... mercusuar menyala lagi. Tanjung ini berjaga karenamu, Nak. Terima kasih.',
};

export const MEMORY_TEXT =
  'Peta ini digambar ayahku dengan tinta cumi, di malam yang sama saat mercusuar pertama menyala. Garis putus-putus itu rute kapal yang ia selamatkan.';
export const MEMORY_TEXT_AGAIN =
  'Tinta cumi itu sudah pudar, tapi garis rutenya masih jelas — seperti baru digambar kemarin.';

export const LETTER_TEXT =
  '“Ayah — kunci peti laut ada di bawah pot geranium di jendela. Jangan biarkan lentera padam. — Kirana”';

export const NARRATION = {
  windowBeforeLetter:
    'Pot geranium peninggalan ibumu. Ada yang mengganjal di bawahnya... tapi aku tak tahu apa.',
  windowKeyFound: 'Di bawah pot geranium — Kunci Kuningan! Berat dan dingin di tangan.',
  chestLocked: 'Terkunci. Gembok kuningan ini hanya mau dibuka kunci yang pas.',
  chestOpened: 'Kreeek... di dalam peti: Lensa Kaca, dibungkus kain beludru biru.',
  chestEmpty: 'Peti itu kini kosong — hanya bau garam dan kayu tua.',
  lanternNeedsLens:
    'Lentera ini butuh lensa kaca agar cahayanya kuat menembus kabut.',
  lanternLit: 'Api menyala! Cahaya lentera memantul ke kaca... dan mercusuar menjawab.',
  useWrong: 'Benda itu tak cocok di sini.',
  cat: 'Miauw. (Si kucing mengibaskan ekor, seolah berkata: cepat, senja hampir habis.)',
  useMatchesOnLantern:
    'Api korek menyala sebentar... lalu padam. Tanpa lensa, cahaya lentera takkan sampai ke laut.',
};

export function createState() {
  return {
    stage: STAGE.DUSK,
    // Inventory starts with two objects, as the cover must show.
    inventory: ['letter', 'matches'],
    selectedItem: null,
    dialogue: null, // { speaker, text } or null
    chestOpen: false,
    lanternLit: false,
    ending: false,
    foundMemory: false, // the wall map's hidden story, found by clicking the map.
    hover: null, // { kind: 'hotspot'|'character'|'item', id } or null
    focusIndex: 0, // Tab cycle over hotspots + characters
    catMeows: 0,
    moves: 0,
    startedAt: Date.now(),
  };
}
