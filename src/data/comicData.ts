export interface CharacterProfile {
  id: string;
  name: string;
  title: string;
  type: string;
  element: string;
  paletteLabel: string;
  weapon: string;
  traits: string[];
  bio: string;
  quote: string;
  role: string;
  props: string[];
  accentHex: string;
  secondaryHex: string;
  sheetImage: string;
  sheetFilename: string;
  backstory: string;
}

export interface PreviewPage {
  pageNumber: number;
  thumbnail: string;
  image?: string;
  locked: boolean;
}

export interface ComicIssue {
  id: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  tag: string;
  pages: number;
  fileSizeMb: string;
  language?: string;
  priceCents: number;
  originalPriceCents?: number;
  synopsis: string;
  highlights: string[];
  featuredCharacterIds: string[];
  coverAccentHex: string;
  coverCharacterId: string;
  coverImage?: string;
  pdfFilename?: string;
  /** Standard checkout URL (e.g. Stripe Payment Link). */
  purchaseUrl?: string;
  /** Stripe embedded buy button (standard checkout). */
  stripeBuyButton?: {
    buyButtonId: string;
    publishableKey: string;
  };
  previewFreePages?: number;
  previewPages?: PreviewPage[];
  chapters: {
    heading: string;
    narrative: string;
    dialogue: { speaker: string; line: string }[];
  }[];
}

export function getIssueAvailability(issue: Pick<ComicIssue, 'purchaseUrl' | 'stripeBuyButton'>) {
  return issue.purchaseUrl || issue.stripeBuyButton ? 'available' : 'coming-soon';
}

export interface StoryChapter {
  index: string;
  title: string;
  location: string;
  summary: string;
  featuredIds: string[];
  accentHex: string;
}

export const LOGO_PATH = '/assets/aistudio/Boozy___Byte_Neon_Mascot_Logo_c72c56d1.png';
export const LOGO_FILENAME = 'Boozy___Byte_Neon_Mascot_Logo_c72c56d1.png';

export const HERO_ROSTER_PATH = '/hero/moonlit-roster.webp';
export const HERO_ROSTER_SRCSET =
  '/hero/moonlit-roster-960.webp 960w, /hero/moonlit-roster.webp 1672w';

export const AETHELGARD_MAP_PATH = '/story/aethelgard-map.webp';
export const AETHELGARD_MAP_SRCSET =
  '/story/aethelgard-map-960.webp 960w, /story/aethelgard-map.webp 2000w';
export const AETHELGARD_MAP_ALT =
  'Peta dunia Aethelgard — benua ajaib dengan kerajaan purba, roh kuno, kuasa elemental dan hutan belantara';
export const AETHELGARD_LORE =
  'Sebuah negara ajaib Aethelgard, sebuah benua ajaib yang bukan sekadar hutan belantara, tetapi juga rumah kepada kerajaan purba, roh kuno, kuasa elemental, dan persahabatan yang luar biasa.';

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'boozy',
    name: 'Boozy',
    title: 'The Blue Spirit',
    type: 'Spirit',
    element: 'Water',
    paletteLabel: 'Blue / Cyan',
    weapon: 'None',
    traits: ['Playful', 'Calm', 'Mysterious'],
    bio: 'A wandering spirit with a playful heart, Boozy drifts through the world, spreading calm and cheerful vibes.',
    quote: 'Just a little lost... but never alone.',
    role: 'Lantern-Bearer of the Torii Crossroads',
    props: ['Spirit Flame', 'Spirit Wisp', 'Lantern'],
    accentHex: '#00D4FF',
    secondaryHex: '#0284C7',
    sheetImage: '/assets/aistudio/Boozy__The_Blue_Spirit_Character_Sheet_b00d58a0.png',
    sheetFilename: 'Boozy__The_Blue_Spirit_Character_Sheet_b00d58a0.png',
    backstory:
      'Born from a forgotten shrine lantern beside a misty river, Boozy carries a flickering cerulean flame that warms lost souls without ever burning them. Though Boozy rarely remembers where the journey began, every spirit drawn to that blue glow finds an unexpected companion.',
  },
  {
    id: 'byte',
    name: 'Byte',
    title: 'The Green Reaper',
    type: 'Reaper Spirit',
    element: 'Ether',
    paletteLabel: 'Black / Green',
    weapon: 'Scythe',
    traits: ['Silent', 'Analytical', 'Mysterious'],
    bio: 'A silent guardian between life and death, Byte brings balance with a deadly charm.',
    quote: 'In the end... we all return to silence.',
    role: 'Keeper of the Ether Threshold',
    props: ['Scythe', 'Soul Flame', 'Ghost Wisp', 'Lantern'],
    accentHex: '#4ADE00',
    secondaryHex: '#16A34A',
    sheetImage: '/assets/aistudio/Byte__The_Green_Reaper_Character_Sheet_ebed43a5.png',
    sheetFilename: 'Byte__The_Green_Reaper_Character_Sheet_ebed43a5.png',
    backstory:
      'Clad in tattered obsidian cloth with luminous matrix-green eyes that decode fractured memories, Byte patrols the borderlands where mortal echoes turn into ether. Behind the intimidating scythe lies a meticulous archivist who refuses to let Boozy drift into danger alone.',
  },
  {
    id: 'zephyr',
    name: 'Zephyr',
    title: 'Moon Mystic',
    type: 'Mystic Spirit',
    element: 'Moon',
    paletteLabel: 'Purple / Gold',
    weapon: 'Fan',
    traits: ['Calm', 'Wise', 'Enigmatic'],
    bio: 'A wandering spirit of the moon, Zephyr moves between shadows and starlight, bringing mystery and calm wherever he goes.',
    quote: 'Under the moon, I find my path...',
    role: 'Oracle of the Starlight Archive',
    props: ['Twin Fans', 'Mystic Flame', 'Moon Symbol'],
    accentHex: '#A855F7',
    secondaryHex: '#FACC15',
    sheetImage: '/assets/aistudio/Zephyr__Moon_Mystic_Character_Sheet_5cc66aa6.png',
    sheetFilename: 'Zephyr__Moon_Mystic_Character_Sheet_5cc66aa6.png',
    backstory:
      'Draped in indigo-and-gold lunar vestments, Zephyr reads celestial currents with twin gilded fans. Whenever eclipse winds disturb the spirit gates, Zephyr emerges from starlight to guide wayward travelers back toward equilibrium.',
  },
  {
    id: 'bloom',
    name: 'Bloom',
    title: 'The Sakura Warrior',
    type: 'Sakura Spirit',
    element: 'Wind',
    paletteLabel: 'Pink / White',
    weapon: 'Kunai',
    traits: ['Kind', 'Brave', 'Determined'],
    bio: 'A gentle warrior with a fierce heart, Bloom protects what she loves with the power of sakura.',
    quote: 'Even in the falling petals... I will keep fighting.',
    role: 'Guardian of the Blossoming Shrine',
    props: ['Kunai', 'Sakura Petals', 'Sakura Aura'],
    accentHex: '#F472B6',
    secondaryHex: '#FB7185',
    sheetImage: '/assets/aistudio/Bloom__The_Sakura_Warrior_Character_Sheet_ee7b21c1.png',
    sheetFilename: 'Bloom__The_Sakura_Warrior_Character_Sheet_ee7b21c1.png',
    backstory:
      'Sworn defender of the outer sanctuary, Bloom channels spring gales into razor-sharp petal storms and swift kunai strikes. Her fierce resolve softens only when sharing quiet tea under the shrine torii with Boozy and Wisp.',
  },
  {
    id: 'vex',
    name: 'Vex',
    title: 'The Crimson Shade',
    type: 'Shade Spirit',
    element: 'Fire',
    paletteLabel: 'Crimson / Black',
    weapon: 'Scarf / Shade',
    traits: ['Mysterious', 'Elusive', 'Playful'],
    bio: 'A wandering spirit wrapped in crimson, carrying the echoes of forgotten desires.',
    quote: 'Some spirits never fade... they just wait.',
    role: 'Trickster of the Ember Veil',
    props: ['Scarf', 'Shade Flame', 'Shade Mark'],
    accentHex: '#F43F5E',
    secondaryHex: '#BE123C',
    sheetImage: '/assets/aistudio/Vex__The_Crimson_Shade_Character_Sheet_4898d410.png',
    sheetFilename: 'Vex__The_Crimson_Shade_Character_Sheet_4898d410.png',
    backstory:
      'Wrapped in a living crimson mantle etched with shade marks, Vex dances along the razor edge between mischief and reckoning. Driven by memories the realm tried to erase, Vex tests every guardian’s true allegiance.',
  },
  {
    id: 'wisp',
    name: 'Wisp',
    title: 'The White Spirit',
    type: 'Spirit',
    element: 'Ether',
    paletteLabel: 'Gray / Light Gray',
    weapon: 'None',
    traits: ['Mysterious', 'Gentle', 'Elusive'],
    bio: 'A wandering spirit wrapped in ancient mystery, drifting between the living and the beyond.',
    quote: 'I may be lost... but I am not gone.',
    role: 'Whisper of the Forgotten Ruins',
    props: ['Soul Flame', 'Spirit Paper', 'Lantern (Optional)'],
    accentHex: '#CBD5E1',
    secondaryHex: '#64748B',
    sheetImage: '/assets/aistudio/Wisp__The_White_Spirit_Character_Sheet_6d45a9af.png',
    sheetFilename: 'Wisp__The_White_Spirit_Character_Sheet_6d45a9af.png',
    backstory:
      'Bound in weathered spirit bandages and carrying an ancient ankh medallion, Wisp speaks in quiet paper talismans rather than thunder. Though small and easily overlooked in the fog, Wisp holds the oldest key to the Spirit Realm.',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: '01',
    title: 'Lanterns at the Torii Crossroads',
    location: 'Mist River Boundary',
    summary:
      'A stray blue spirit flame drifts past the threshold markers just as Byte logs an anomalous memory fracture. Instead of reaping the wanderer, Byte strikes an unlikely pact.',
    featuredIds: ['boozy', 'byte', 'wisp'],
    accentHex: '#00D4FF',
  },
  {
    index: '02',
    title: 'The Moon Archive & the Falling Petals',
    location: 'Blossoming Shrine',
    summary:
      'Zephyr’s lunar fans reveal that the Ember Veil is cracking. To reach the sealed sanctuary, Boozy and Byte must earn the trust of Bloom before crimson ash settles.',
    featuredIds: ['zephyr', 'bloom'],
    accentHex: '#F472B6',
  },
  {
    index: '03',
    title: 'Echoes of Crimson & Binary Light',
    location: 'The Ember Veil',
    summary:
      'Vex confronts the six spirits with the truth behind their forgotten origin. With Wisp’s talismans and Byte’s ether scythe, Boozy’s lantern ignites a new dawn.',
    featuredIds: ['vex', 'byte', 'boozy'],
    accentHex: '#4ADE00',
  },
];

function buildPreviewPages(
  folder: string,
  pageCount: number,
  freePageCount: number
): PreviewPage[] {
  return Array.from({ length: pageCount }, (_, index) => {
    const pageNumber = index + 1;
    const padded = String(pageNumber).padStart(2, '0');
    const locked = pageNumber > freePageCount;
    return {
      pageNumber,
      thumbnail: `/previews/${folder}/thumbs/page-${padded}.webp`,
      image: locked ? undefined : `/previews/${folder}/page-${padded}.webp`,
      locked,
    };
  });
}

export const ED01_PAGE_COUNT = 21;
export const ED01_FREE_PAGE_COUNT = 2;
export const ED01_COVER_IMAGE = '/previews/ed01/cover.webp';
export const ED01_PREVIEW_PAGES: PreviewPage[] = buildPreviewPages(
  'ed01',
  ED01_PAGE_COUNT,
  ED01_FREE_PAGE_COUNT
);

export const ED00_PAGE_COUNT = 15;
export const ED00_FREE_PAGE_COUNT = 2;
export const ED00_COVER_IMAGE = '/previews/ed00/cover.webp';
export const ED00_PREVIEW_PAGES: PreviewPage[] = buildPreviewPages(
  'ed00',
  ED00_PAGE_COUNT,
  ED00_FREE_PAGE_COUNT
);

export const ED02_PAGE_COUNT = 25;
export const ED02_FREE_PAGE_COUNT = 2;
export const ED02_COVER_IMAGE = '/previews/ed02/cover.webp';
export const ED02_PREVIEW_PAGES: PreviewPage[] = buildPreviewPages(
  'ed02',
  ED02_PAGE_COUNT,
  ED02_FREE_PAGE_COUNT
);

export const ED03_PAGE_COUNT = 27;
export const ED03_FREE_PAGE_COUNT = 2;
export const ED03_COVER_IMAGE = '/previews/ed03/cover.webp';
export const ED03_PREVIEW_PAGES: PreviewPage[] = buildPreviewPages(
  'ed03',
  ED03_PAGE_COUNT,
  ED03_FREE_PAGE_COUNT
);

export const ED04_PAGE_COUNT = 0;
export const ED04_FREE_PAGE_COUNT = 0;
export const ED04_COVER_IMAGE = '/previews/ed04/cover.webp';
export const ED04_PREVIEW_PAGES: PreviewPage[] = [];

export const ED05_PAGE_COUNT = 0;
export const ED05_FREE_PAGE_COUNT = 0;
export const ED05_COVER_IMAGE = '/previews/ed05/cover.webp';
export const ED05_PREVIEW_PAGES: PreviewPage[] = [];

export const COMIC_CATALOG: ComicIssue[] = [
  {
    id: 'issue-00',
    issueNumber: 'Edition 00',
    title: 'Rahsia Kelahiran Si Hantu Kecil',
    subtitle: 'Boozy & Byte · Origin Story',
    tag: 'Origin Story',
    pages: ED00_PAGE_COUNT,
    fileSizeMb: '101.9 MB',
    language: 'Bahasa Melayu',
    priceCents: 499,
    synopsis:
      'Before the Spirit Realm knew their names, a lonely little ghost drifted under an old tree and met a curious green light in the dark. The complete 15-page Bahasa Melayu origin story of how Boozy and Byte first became friends.',
    highlights: [
      '15 full-color digital comic pages',
      'The complete Bahasa Melayu origin story',
      'Instant DRM-free PDF download',
    ],
    featuredCharacterIds: ['boozy', 'byte'],
    coverAccentHex: '#FFB020',
    coverCharacterId: 'boozy',
    coverImage: ED00_COVER_IMAGE,
    pdfFilename: 'ed00-boozy-and-byte.pdf',
    stripeBuyButton: {
      buyButtonId: 'buy_btn_1UjrQJFO0H1D9ck9T4qaqc9v',
      publishableKey: 'pk_live_51UjabOFO0H1D9ck9F1g7rVIrmvyma2wYMjT3pKD9eM0OwNdf44x7zmEFplSBINWfoUUzQp1oOmSBtV92SiKT7WNB00ZrSmBV8I',
    },
    previewFreePages: ED00_FREE_PAGE_COUNT,
    previewPages: ED00_PREVIEW_PAGES,
    chapters: [
      {
        heading: 'Scene 01 · The Little Ghost Under the Old Tree',
        narrative:
          'Moonlight, fireflies and the cry of a fox wake something ancient beneath the old tree. Shadows swirl into a small blue spirit who does not yet know her own name.',
        dialogue: [
          { speaker: 'Boozy', line: 'Siapa saya? Saya hantu?!' },
          { speaker: 'Byte', line: 'Hai! Jangan takut. Nama saya Byte!' },
          { speaker: 'Boozy', line: 'Jom kita berkawan!' },
        ],
      },
    ],
  },
  {
    id: 'issue-01',
    issueNumber: 'Edition 01',
    title: 'Seram Bersana Geng Bayang',
    subtitle: 'Misi Menakutkan Yang Gagal',
    tag: 'Malay Edition',
    pages: ED01_PAGE_COUNT,
    fileSizeMb: '70.5 MB',
    language: 'Bahasa Melayu',
    priceCents: 699,
    synopsis:
      'Boozy is determined to become the most terrifying ghost in the spirit realm. There is just one problem: nobody is scared. A 21-page Malay-language comic adventure about friendship, shadows, and a scary mission that fails spectacularly.',
    highlights: [
      '21 full-color digital comic pages',
      'Complete Bahasa Melayu story by yeatz studio',
      'Instant DRM-free PDF download',
    ],
    featuredCharacterIds: ['boozy', 'byte', 'wisp'],
    coverAccentHex: '#00D4FF',
    coverCharacterId: 'boozy',
    coverImage: ED01_COVER_IMAGE,
    pdfFilename: 'ed01-boozy-geng-bayang.pdf',
    stripeBuyButton: {
      buyButtonId: 'buy_btn_1UjoDhFO0H1D9ck9xaiRAmdd',
      publishableKey: 'pk_live_51UjabOFO0H1D9ck9F1g7rVIrmvyma2wYMjT3pKD9eM0OwNdf44x7zmEFplSBINWfoUUzQp1oOmSBtV92SiKT7WNB00ZrSmBV8I',
    },
    previewFreePages: ED01_FREE_PAGE_COUNT,
    previewPages: ED01_PREVIEW_PAGES,
    chapters: [
      {
        heading: 'Scene 01 · Mist Over the Torii Gate',
        narrative:
          'Blue embers drift above dark water as Boozy’s lantern hums in resonance with an unseen boundary pillar. Farther along the stone path, green code flickers inside Byte’s hood.',
        dialogue: [
          { speaker: 'Boozy', line: 'Wait—did that lantern just blink back at me?' },
          { speaker: 'Byte', line: 'Unregistered spirit signature. Step away from the threshold.' },
          { speaker: 'Wisp', line: 'Let the flame stay a little longer, Reaper. The fog remembers both of you.' },
        ],
      },
      {
        heading: 'Scene 02 · The Broken Ledger',
        narrative:
          'Byte lowers the emerald scythe as Wisp unfurls a weathered spirit talisman. Embedded in the paper is a cipher matching the glow inside Byte’s eyes.',
        dialogue: [
          { speaker: 'Byte', line: 'This cipher predates the Veil. Where did you find it?' },
          { speaker: 'Boozy', line: 'Just floating downriver! Looks like we are heading the same way after all.' },
        ],
      },
    ],
  },
  {
    id: 'issue-02',
    issueNumber: 'Edition 02',
    title: 'Pertempuran Yang Akhirnya Berdamai',
    subtitle: 'Boozy & Byte · Volume 1 · Bab Dua',
    tag: 'Malay Edition',
    pages: ED02_PAGE_COUNT,
    fileSizeMb: '164.7 MB',
    language: 'Bahasa Melayu',
    priceCents: 799,
    synopsis:
      'Bloom and Vex were once inseparable students under the same master—until a misunderstanding turned friendship into a bitter rivalry. When Boozy stumbles into their clash, she refuses to take a side and uncovers the truth both warriors have been hiding: they were only trying to protect each other. A 25-page Bahasa Melayu story about forgiveness, teamwork, and the friends we almost lose.',
    highlights: [
      '25 full-color digital comic pages',
      'Complete Bahasa Melayu story by yeatz studio',
      'Instant DRM-free PDF download',
    ],
    featuredCharacterIds: ['bloom', 'vex', 'boozy', 'byte'],
    coverAccentHex: '#F472B6',
    coverCharacterId: 'bloom',
    coverImage: ED02_COVER_IMAGE,
    pdfFilename: 'ed02-boozy-pertempuran-berdamai.pdf',
    stripeBuyButton: {
      buyButtonId: 'buy_btn_1UjoB4FO0H1D9ck91YmpAalj',
      publishableKey: 'pk_live_51UjabOFO0H1D9ck9F1g7rVIrmvyma2wYMjT3pKD9eM0OwNdf44x7zmEFplSBINWfoUUzQp1oOmSBtV92SiKT7WNB00ZrSmBV8I',
    },
    previewFreePages: ED02_FREE_PAGE_COUNT,
    previewPages: ED02_PREVIEW_PAGES,
    chapters: [
      {
        heading: 'Scene 01 · Duel Beneath the Sakura',
        narrative:
          'Spark-like petals burst over the old shrine as Bloom and Vex collide, each convinced the other betrayed their master. Boozy wanders in looking for fireworks and ends up between two furious warriors.',
        dialogue: [
          { speaker: 'Bloom', line: 'Aku tidak akan mengalah!' },
          { speaker: 'Vex', line: 'Aku juga!' },
          { speaker: 'Boozy', line: 'Hei! Berhenti! Kamu berdua dah terlalu penat!' },
        ],
      },
      {
        heading: 'Scene 02 · The Truth Under the Old Master',
        narrative:
          'After Boozy heals their wounds, Fei steps out of the shadows with the missing piece of the story: on the day everything fell apart, each of them was trying to save the other. Pride breaks, and forgiveness begins.',
        dialogue: [
          { speaker: 'Vex', line: 'Kamu hanya melihat sebahagian daripada kebenaran.' },
          { speaker: 'Bloom', line: 'Aku juga terlalu mengikut kemarahan. Maafkan aku juga.' },
          { speaker: 'Boozy', line: 'Hari ini saya belajar bahawa kawan boleh datang daripada tempat yang tidak disangka.' },
        ],
      },
    ],
  },
  {
    id: 'issue-03',
    issueNumber: 'Edition 03',
    title: 'Hantu Mumia Yang Kuat Gelak',
    subtitle: 'Boozy & Byte · Edisi 03 · Siri 01',
    tag: 'Malay Edition',
    pages: ED03_PAGE_COUNT,
    fileSizeMb: '7.7 MB',
    language: 'Bahasa Melayu',
    priceCents: 799,
    synopsis:
      'Di sebalik bukit pasir Qaryat Al-Nur, satu ketawa misteri bergema setiap malam. Zephyr menyiasat ke padang pasir dan menemui Wisp—roh pengembara yang kesunyian dan suka bergurau. A 27-page Bahasa Melayu comic adventure with bonus coloring pages.',
    highlights: [
      '27 full-color comic & bonus coloring pages',
      'Complete Bahasa Melayu story by yeatz studio',
      'Instant DRM-free PDF download',
    ],
    featuredCharacterIds: ['zephyr', 'wisp', 'boozy', 'byte'],
    coverAccentHex: '#A855F7',
    coverCharacterId: 'zephyr',
    coverImage: ED03_COVER_IMAGE,
    pdfFilename: 'ed03-hantu-mumia.pdf',
    stripeBuyButton: {
      buyButtonId: 'buy_btn_1UjsEmFO0H1D9ck9F2Ztmhpf',
      publishableKey: 'pk_live_51UjabOFO0H1D9ck9F1g7rVIrmvyma2wYMjT3pKD9eM0OwNdf44x7zmEFplSBINWfoUUzQp1oOmSBtV92SiKT7WNB00ZrSmBV8I',
    },
    previewFreePages: ED03_FREE_PAGE_COUNT,
    previewPages: ED03_PREVIEW_PAGES,
    chapters: [
      {
        heading: 'Scene 01 · Misteri Ketawa di Qaryat Al-Nur',
        narrative:
          'Every night, echoing laughter from the desert dunes unsettles the peaceful villagers of Qaryat Al-Nur. Watching from above, Zephyr follows the glowing trail under the full moon.',
        dialogue: [
          { speaker: 'Zephyr', line: 'Apakah rahsia di sebalik ketawa ini?' },
          { speaker: 'Wisp', line: 'Ha... Ha... Ha...' },
        ],
      },
    ],
  },
  {
    id: 'issue-04',
    issueNumber: 'Edition 04',
    title: 'Rahsia Disebalik Topeng Vex',
    subtitle: 'Boozy & Byte · Malay Edition',
    tag: 'Malay Edition',
    pages: ED04_PAGE_COUNT,
    fileSizeMb: 'TBA',
    language: 'Bahasa Melayu',
    priceCents: 799,
    synopsis:
      'THE SHADOW THAT WANTED TO BE A HERO\nRahsia Di Sebalik Topeng Vex\n\nDi tengah-tengah Lembah Merah Delima yang penuh misteri, Vex menemui satu simbol purba yang tersembunyi di sebalik runtuhan lama. Namun, tanpa disedarinya, simbol itu membangkitkan satu bayangan gelap yang mempunyai rupa dan kuasa yang hampir sama dengannya.\n\nApabila bayangan tersebut semakin kuat dan sukar dikawal, Vex percaya bahawa dia sedang berhadapan dengan musuh berbahaya. Tetapi dengan bantuan Boozy, dia mula menyedari bahawa ancaman sebenar mungkin bukan datang dari luar, sebaliknya daripada perasaan yang selama ini disembunyikannya di sebalik topeng keberanian.\n\nDalam pengembaraan yang penuh aksi, misteri dan emosi ini, Vex terpaksa berdepan dengan ketakutan, kemarahan dan keraguannya sendiri untuk memahami makna sebenar menjadi seorang hero.\n\nTHE SHADOW THAT WANTED TO BE A HERO: Rahsia Di Sebalik Topeng Vex ialah sebuah kisah fantasi yang menyentuh hati tentang penerimaan diri, persahabatan dan keberanian untuk menjadi diri sendiri. Namun ketika segalanya kembali tenang, kemunculan satu isyarat hijau misteri di langit memberi petunjuk bahawa sebuah pengembaraan yang lebih besar sedang menanti mereka.\n\n"Seorang hero bukanlah mereka yang tidak mempunyai ketakutan, tetapi mereka yang berani menghadapi ketakutan itu." 🔥✨\n\nKategori: Fantasi Kanak-Kanak • Pengembaraan • Persahabatan • Pembangunan Diri • Misteri\n Sesuai untuk: Pembaca berumur 7 tahun ke atas dan seisi keluarga.',
    highlights: [
      'Malay-language digital comic edition',
      'Vex and Boozy in a story of courage and self-acceptance',
      'Coming soon',
    ],
    featuredCharacterIds: ['vex', 'boozy', 'byte'],
    coverAccentHex: '#F43F5E',
    coverCharacterId: 'vex',
    coverImage: ED04_COVER_IMAGE,
    pdfFilename: 'ed04-rahsia-sebatik-topeng-vex.pdf',
    previewFreePages: ED04_FREE_PAGE_COUNT,
    previewPages: ED04_PREVIEW_PAGES,
    chapters: [
      {
        heading: 'Preview · Coming Soon',
        narrative:
          'Edition 04 is being prepared. Check back soon for the full story preview and PDF release.',
        dialogue: [
          { speaker: 'Vex', line: 'The secret is only the beginning...' },
        ],
      },
    ],
  },
  {
    id: 'issue-05',
    issueNumber: 'Edition 05',
    title: 'Pesanan Daripada Sahabat Jauh',
    subtitle: 'Boozy & Byte · Malay Edition',
    tag: 'Malay Edition',
    pages: ED05_PAGE_COUNT,
    fileSizeMb: 'TBA',
    language: 'Bahasa Melayu',
    priceCents: 799,
    synopsis:
      'HERO DINENSI: THE GREEN SIGNAL\nPesanan Daripada Sahabat Yang Jauh\n\nDi sebuah hutan ajaib yang damai, Boozy menjalani hari seperti biasa bersama Fei, Bloom dan Vex. Namun, kemunculan satu isyarat hijau misteri telah membangkitkan kenangan lama tentang sahabatnya yang telah lama menghilang, Byte.\n\nApabila isyarat tersebut membawa mereka ke sebuah jambatan batu purba, Boozy dikejutkan dengan kemunculan Byte melalui satu hologram digital dari lokasi yang sangat jauh. Pertemuan yang penuh emosi itu bukan sahaja menghidupkan semula persahabatan mereka, malah mendedahkan petunjuk tentang satu rahsia purba yang tersembunyi jauh di dalam dunia mereka.\n\nKetika hubungan komunikasi semakin lemah dan misteri semakin mendalam, Boozy dan rakan-rakannya menyedari bahawa mereka mungkin sedang berada di ambang sebuah pengembaraan yang jauh lebih besar daripada yang pernah mereka bayangkan.\n\nHERO DINENSI: THE GREEN SIGNAL - Pesanan Daripada Sahabat Yang Jauh ialah kisah fantasi yang menyentuh hati tentang persahabatan, harapan dan kepercayaan. Sebuah pengembaraan yang membuktikan bahawa jarak tidak mampu memutuskan ikatan persahabatan sejati.\n\n"Jarak mungkin memisahkan kita, tetapi persahabatan sejati sentiasa menghubungkan hati." ✨💚\n\nKategori: Fantasi Kanak-Kanak • Pengembaraan • Persahabatan • Misteri Ajaib\n Sesuai untuk: Pembaca berumur 7 tahun ke atas dan seisi keluarga.a',
    highlights: [
      'Malay-language digital comic edition',
      'Boozy, Byte, Bloom and Vex in a new adventure',
      'Coming soon',
    ],
    featuredCharacterIds: ['boozy', 'byte', 'bloom', 'vex'],
    coverAccentHex: '#22C55E',
    coverCharacterId: 'boozy',
    coverImage: ED05_COVER_IMAGE,
    pdfFilename: 'ed05-pesanan-daripada-sahabat-jauh.pdf',
    previewFreePages: ED05_FREE_PAGE_COUNT,
    previewPages: ED05_PREVIEW_PAGES,
    chapters: [
      {
        heading: 'Preview · Coming Soon',
        narrative:
          'Edition 05 is being prepared. Check back soon for the full story preview and PDF release.',
        dialogue: [
          { speaker: 'Boozy', line: 'A message from a friend far away...' },
        ],
      },
    ],
  },
  {
    id: 'complete-bundle',
    issueNumber: 'Vol. 1 Vault',
    title: 'Complete Spirit Realm Collection',
    subtitle: 'Issues #01–#03 + 6-Spirit Production Artbook',
    tag: 'Best Value',
    pages: 176,
    fileSizeMb: '148 MB',
    priceCents: 1899,
    originalPriceCents: 2697,
    synopsis:
      'The complete Volume 1 digital anthology bundled with the official 6-character production sheet vault—turnarounds, expression grids, prop breakdowns, and director notes.',
    highlights: [
      'All 3 Volume 1 issues (144 comic pages)',
      '32-page 6-Character Production Dossier',
      'High-DPI desktop & tablet reading PDF',
    ],
    featuredCharacterIds: ['boozy', 'byte', 'zephyr', 'bloom', 'vex', 'wisp'],
    coverAccentHex: '#A855F7',
    coverCharacterId: 'zephyr',
    chapters: [
      {
        heading: 'Collector’s Preface · Six Flames, One Realm',
        narrative:
          'From Boozy’s blue lantern spark to Byte’s analytical ether scythe, this complete anthology compiles every chapter of Volume 1 alongside the studio’s full spirit character sheets.',
        dialogue: [
          { speaker: 'Boozy', line: 'Just a little lost... but never alone.' },
          { speaker: 'Byte', line: 'Archive integrity verified. Welcome to the Vault.' },
        ],
      },
    ],
  },
];

export function formatPrice(cents: number): string {
  return `MYR${(cents / 100).toFixed(2)}`;
}
