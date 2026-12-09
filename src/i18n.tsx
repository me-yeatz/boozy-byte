export type Language = 'en' | 'ms';

export const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'ms', label: 'Bahasa Malaysia' },
];

export const en = {
  'nav.home': 'Home',
  'nav.story': 'The Story',
  'nav.characters': 'Characters',
  'nav.store': 'Store',
  'nav.about': 'About Us',
  'nav.cart': 'Cart (0)',
  'nav.checkout': 'Checkout',
  'nav.downloads': 'Downloads',
  'nav.today': 'today',
  'nav.openMenu': 'Open navigation menu',
  'nav.closeMenu': 'Close navigation menu',

  'hero.eyebrow': 'An Epic Fantasy Adventure Across the Six Realms of Aethelgard',
  'hero.title': 'One lost friend. Six spirits. One destiny.',
  'hero.body':
    'Follow Boozy, the wandering Blue Spirit, on a journey across the Six Realms of Aethelgard. Along the way, forgotten legends awaken, ancient rivalries are healed, and the fate of the world becomes intertwined with the search for a long-lost friend.',
  'hero.shopCta': 'Shop PDF Comics',
  'hero.charactersCta': 'Meet All 6 Characters',
  'hero.instant': 'Instant signed PDF delivery',
  'hero.edition': 'Edition 01 · 21 pages · MYR6.99',

  'story.eyebrow': 'The Story · Volume 1 Narrative Arc',
  'story.title': 'Where wandering flames meet encrypted silence',
  'story.cta': 'Read in PDF Editions',
  'story.synopsis':
    "Volume 1 is the complete Boozy & Byte saga - a six-spirit odyssey told across 176 full-color pages of Bahasa Melayu storytelling. When Boozy, a wandering blue flame, and Byte, an analytical reaper, collide at the Mist River Boundary, they fall into a forgotten memory fracture and the Lantern Archive. Their fragile alliance pulls Zephyr and Bloom into the Blossoming Shrine, then into the Moon Archive, where the cracking Ember Veil threatens to unravel the boundary between life and memory. At the heart of the mystery, Vex forces all six spirits to confront the truth behind their forgotten origin, and Boozy's blue flame ignites a new dawn. Friendship, memory, and the encrypted silence of Aethelgard - Volume 1 is the beginning of forever.",
  'story.fiveHeroes':
    'In the midst of this wonder, five little heroes are destined to meet in the Village of Five Heroes, the gathering place where the journeys of their lives begin to converge. They come not only from different tribes, but also from five unique regions that form the balance of Aethelgard:',

  'story.lore':
    'Aethelgard is an ancient fantasy world born from the power of the Eternal Tree, a towering tree that is the source of life, balance and magic for the entire realm. According to legend, six sacred spirit flames were born from the roots of the Eternal Tree, forming the six original clans and the six regions that exist to this day.\n\nThousands of years ago, all peoples lived together beneath the shade of the Eternal Tree in a kingdom known as The First Spirit Kingdom. But when a great catastrophe known as The Great Shattering struck, the world began to fracture. The ancient clans left their ancestral lands and built their own regions, carrying with them the heritage, culture and power inherited from their spirit flames.\n\nToday, Aethelgard is made up of six legendary regions, each distinct from the others yet still bound together by a shared history.',
  'story.mapEyebrow': 'The Realm of Aethelgard · World Map',
  'story.mapAlt':
    'Map of the world of Aethelgard — an ancient fantasy continent shaped by the Eternal Tree, six spirit flames, six ancestral clans and six legendary regions',
  'story.chipEternalTree': 'Eternal Tree',
  'story.chipSixFlames': 'Six Spirit Flames',
  'story.chipFirstKingdom': 'The First Spirit Kingdom',
  'story.chipShattering': 'The Great Shattering',
  'story.chipSixRealms': 'Six Regions',

  'characters.eyebrow': 'Character Details & Background · Cast of 06 Spirits',
  'characters.title': 'Every spirit carries a flame and a secret',
  'characters.body':
    'Select any of the six core characters below to inspect their official turnaround production sheet, combat props, elemental affinity, and background lore.',
  'characters.inspect': 'Inspect Full Sheet',
  'characters.shopFeaturing': 'Shop Issues Featuring {name}',

  'store.eyebrow': 'PDF Comic Store · Instant Encrypted Delivery',
  'store.title': 'Collect Volume 1 in high-res DRM-free PDF',
  'store.body':
    'Read Edition 00 free, preview 2 pages of every other edition, or purchase directly. Every paid checkout unlocks a secure, signed download link for your DRM-free PDF edition.',
  'store.howTo': 'How to Purchase',
  'store.howToTitle': 'Secure PDF checkout, step by step',
  'store.stepPreview': 'Read Edition 00 free',
  'store.stepPreviewBody':
    'The complete origin story is free to read online and download. Other editions open with two readable pages; pages 3+ unlock at checkout.',
  'store.stepCheckout': 'Complete Stripe checkout',
  'store.stepCheckoutBody':
    'Available editions pay securely through the embedded Stripe checkout button. It unlocks a cryptographically signed download link for your DRM-free PDF.',
  'store.stepDownload': 'Grab your PDF',
  'store.stepDownloadBody':
    'Your secure download link is issued after payment. Links expire after 24 hours and cap at 10 downloads per edition.',
  'store.comingSoonNote':
    'Editions marked {comingSoon} are in preparation and not open for purchase yet. When an edition is available, its checkout button activates on this page.',
  'store.readFreePages': 'Read {count} Pages',
  'store.pagePreviews': 'Page Previews',
  'store.preview': 'Preview',
  'store.readSynopsis': 'Read full synopsis',
  'store.hideSynopsis': 'Hide synopsis',
  'store.zoomCover': 'Click to enlarge cover',
  'store.closeZoom': 'Close cover preview',
  'store.addToCart': 'Add to Cart',
  'store.inCart': 'In Cart',
  'store.purchase': 'Purchase',
  'store.buyNow': 'Buy Now',
  'store.free': 'FREE',
  'store.readFree': 'Read Free',
  'store.downloadFree': 'Download Free PDF',
  'store.comingUpSoon': 'COMING UP SOON',
  'store.nowAvailable': 'NOW AVAILABLE',
  'store.noMatchTitle': 'No editions match the active filters',
  'store.noMatchBody': 'Try switching back to Comic Online or clearing the character filter.',
  'store.showAll': 'Show All Editions',
  'store.category': 'Store category',
  'store.catComic': 'Comic Online',
  'store.catColouring': 'Colouring Edition (Printable)',
  'store.sale': 'SALE',

  'about.eyebrow': 'About Us · Boozy & Byte Press',
  'about.title': 'Independent comic craft built for permanent ownership',
  'about.body':
    'Boozy & Byte Press is an independent digital comic studio dedicated to atmospheric spirit folklore, bold silhouette design, and tactile comic panel storytelling. Every character sheet, turnaround, and expression matrix in our universe is illustrated in high resolution before a single chapter goes to letterpress.',
  'about.body2':
    'We reject restrictive reader apps and locked subscriptions. When you purchase a Boozy & Byte PDF comic, our server unlocks a secure, signed download link for a clean, archival PDF you can read on iPad, Kindle Scribe, desktop, or print at home forever.',
  'about.explore': 'Explore Digital Issues',
  'about.point1Title': '01. Archival 300 DPI DRM-Free PDFs',
  'about.point1Body':
    'Every issue bundles full-color comic pages alongside high-resolution character turnarounds, props, and creator script excerpts.',
  'about.point2Title': '02. Cryptographically Signed Checkout Vault',
  'about.point2Body':
    'Orders generate time-bounded HMAC-SHA256 download tokens bound to your email address and capped per order to protect creator distribution.',
  'about.point3Title': '03. Six-Spirit Universe Expansion',
  'about.point3Body':
    'Volume 1 introduces Boozy, Byte, Zephyr, Bloom, Vex, and Wisp—setting the stage for seasonal spin-off dossiers and collector artbooks.',

  'modal.comingSoon': 'Coming Up Soon',
  'modal.freePages': 'Read pages 1–{count} free',
  'modal.preview': 'Preview',
  'modal.addToCart': 'Add PDF to Cart',
  'modal.purchase': 'Purchase Full PDF',
  'modal.buySecurely': 'Buy Securely with Stripe',
  'modal.downloadPdf': 'Download PDF',
  'modal.unlock': 'Unlock pages',
  'modal.close': 'Close issue preview',
  'modal.freeReaderHint':
    'Free preview is limited to pages 1–{count}. Pages {next}–{total} remain locked for purchase.',
  'modal.allPages': 'All pages',
  'modal.nextFree': 'Next free page',
  'modal.previous': 'Previous',
  'modal.readFullFree': 'Read Full Comic Free',
  'modal.freeBody':
    'This edition is completely free — read every page online or download the PDF.',
  'colouring.eyebrow': 'Colouring Edition · On Sale',
  'colouring.title': 'The Magical Colouring Book',
  'colouring.body':
    'Boozy & Byte: Tales of Aethelgard — 11 print-ready A4 line-art pages featuring Boozy, Byte and the six spirit guardians. Colour on a tablet or print at home as often as you like.',
  'colouring.readCta': 'Buy Colouring Edition',
  'colouring.availableNote': '11 printable A4 pages — on sale now for RM 6.99.',
  'colouring.comingSoon': 'COMING UP SOON',
} as const;

export type TranslationKey = keyof typeof en;

export const ms: Record<TranslationKey, string> = {
  'nav.home': 'Rumah',
  'nav.story': 'Kisah',
  'nav.characters': 'Watak',
  'nav.store': 'Kedai Online',
  'nav.about': 'Tentang Kami',
  'nav.cart': 'Keranjang (0)',
  'nav.checkout': 'Bayar',
  'nav.downloads': 'Muat Turun',
  'nav.today': 'hari ini',
  'nav.openMenu': 'Buka menu navigasi',
  'nav.closeMenu': 'Tutup menu navigasi',

  'hero.eyebrow': 'Epic Fantasy Adventure Across the Six Realms of Aethelgard',
  'hero.title': 'Satu nyalaan hilang. Enam roh. Satu nasib.',
  'hero.body':
    'Ikuti Boozy, roh biru yang mengembara, dalam perjalanan melampaui Enam Alam Aethelgard. Sepanjang jalan, kenangan lama menghidup semula, pertarungan kuno diselestari, dan dunia menjadi bertalian dengan perjalanan mencari seekor kawan hilang lama.',
  'hero.shopCta': 'Beli Komik PDF',
  'hero.charactersCta': 'Kenali Semua 6 Watak',
  'hero.instant': 'Penyampaian PDF segera dan ditandakan',
  'hero.edition': 'Edisi 01 · 21 halaman · MYR6.99',

  'story.eyebrow': 'Kisah · Arco Cerita Volume 1',
  'story.title': 'Di mana nyalaan mengembara bertemu dengan kebisuan tersulit',
  'story.cta': 'Baca dalam Edisi PDF',
  'story.synopsis':
    'Jilid 1 merupakan keseluruhan saga Boozy & Byte, sebuah pengembaraan enam roh yang diceritakan merentasi 176 halaman berwarna penuh dalam Bahasa Melayu.\n\nApabila Boozy, nyalaan api biru yang mengembara tanpa arah, bertemu dengan Byte, seorang penuai roh yang bersifat analitikal, di Sempadan Sungai Kabus (Mist River Boundary), mereka secara tidak sengaja terperangkap dalam rekahan memori yang telah lama dilupakan serta Arkib Tanglung (Lantern Archive). Perikatan rapuh yang terjalin antara mereka membawa Zephyr dan Bloom ke Kuil Mekar (Blossoming Shrine), sebelum meneruskan perjalanan ke Arkib Bulan (Moon Archive), tempat di mana Ember Veil yang semakin retak mengancam untuk meruntuhkan sempadan antara kehidupan dan memori.\n\nDi tengah-tengah misteri yang semakin terungkai, Vex memaksa keenam-enam roh berhadapan dengan kebenaran tentang asal-usul mereka yang telah dilupakan. Saat rahsia terbesar terbongkar, nyalaan biru milik Boozy menjadi pencetus kepada sebuah fajar baharu.\n\nDipenuhi tema persahabatan, kenangan, pengorbanan dan rahsia terpendam di bumi Aethelgard, Boozy & Byte: Jilid 1 menandakan permulaan kepada sebuah kisah yang akan kekal untuk selama-lamanya.',
  'story.fiveHeroes':
    'Di tengah-tengah keajaiban ini, lima wira kecil telah ditakdirkan untuk bertemu di Desa Lima Wira, pusat pertemuan di mana perjalanan hidup mereka mula bersatu. Mereka bukan sahaja datang dari puak yang berbeza, tetapi juga dari lima wilayah unik yang membentuk keseimbangan Aethelgard:',

  'story.lore':
    'Aethelgard ialah sebuah dunia fantasi purba yang lahir daripada kuasa Eternal Tree, sebatang pokok agung yang menjadi sumber kehidupan, keseimbangan dan sihir kepada seluruh alam. Menurut legenda, daripada akar Eternal Tree lahirlah enam nyalaan roh suci yang membentuk enam puak asal dan enam wilayah yang wujud hingga ke hari ini.\n\nBeribu-ribu tahun dahulu, semua bangsa hidup bersama di bawah naungan Eternal Tree dalam sebuah kerajaan yang dikenali sebagai The First Spirit Kingdom. Namun apabila bencana besar yang dikenali sebagai The Great Shattering melanda, dunia mula berpecah. Puak-puak purba meninggalkan tanah asal mereka dan membina wilayah masing-masing, membawa bersama warisan, budaya dan kuasa yang diwarisi daripada nyalaan roh mereka.\n\nKini Aethelgard terdiri daripada enam wilayah legenda yang saling berbeza tetapi masih dihubungkan oleh sejarah yang sama.',
  'story.mapEyebrow': 'Alam Aethelgard · Peta Dunia',
  'story.mapAlt':
    'Peta dunia Aethelgard — benua fantasi purba yang dibentuk oleh Eternal Tree, enam nyalaan roh suci, enam puak asal dan enam wilayah legenda',
  'story.chipEternalTree': 'Eternal Tree',
  'story.chipSixFlames': 'Enam Nyalaan Roh',
  'story.chipFirstKingdom': 'The First Spirit Kingdom',
  'story.chipShattering': 'The Great Shattering',
  'story.chipSixRealms': 'Enam Wilayah',

  'characters.eyebrow': 'Butiran Watak & Latar Belakang · Enam Roh',
  'characters.title': 'Setiap roh membawa nyalaan dan rahsia',
  'characters.body':
    'Pilih mana-mana daripada enam watak utama di bawah untuk menyemak carta produksi rasmi, props pertempuran, kecenderungan elemen, dan latar belakang.',
  'characters.inspect': 'Semak Kertas Penuh',
  'characters.shopFeaturing': 'Beli Edisi Mencerminkan {name}',

  'store.eyebrow': 'Toko Komik PDF · Penyampaian Tersulit Segera',
  'store.title': 'Koleksi Volume 1 dalam PDF DRM-Free berkualiti tinggi',
  'store.body':
    'Baca Edisi 00 percuma, pratonton 2 halaman setiap edisi lain, atau beli terus. Setiap pembayaran membuka pautan muat turun tersulit dan ditandakan untuk edisi PDF DRM-Free anda.',
  'store.howTo': 'Cara Membeli',
  'store.howToTitle': 'Pembayaran PDF selamat, langkah demi langkah',
  'store.stepPreview': 'Baca Edisi 00 percuma',
  'store.stepPreviewBody':
    'Kisah asal penuh boleh dibaca dalam talian dan dimuat turun secara percuma. Edisi lain dibuka dengan 2 halaman yang boleh dibaca; halaman 3+ dibuka selepas pembayaran.',
  'store.stepCheckout': 'Selesaikan Pembayaran Stripe',
  'store.stepCheckoutBody':
    'Edisi yang tersedia membayar dengan selamat melalui butang pembayaran Stripe yang tersemat. Ia membuka pautan muat turun tersulit dan ditandakan untuk PDF DRM-Free anda.',
  'store.stepDownload': 'Ambil PDF Anda',
  'store.stepDownloadBody':
    'Pautan muat turun selamat anda dikeluarkan selepas pembayaran. Pautan tamat dalam 24 jam dan had 10 muat turun setiap edisi.',
  'store.comingSoonNote':
    'Edisi yang ditandakan {comingSoon} sedang disediakan dan belum dibuka untuk pembelian. Apabila edisi tersedia, butang pembayarannya akan aktif pada halaman ini.',
  'store.readFreePages': 'Baca {count} Halaman',
  'store.pagePreviews': 'Pratonton Halaman',
  'store.preview': 'Pratinci',
  'store.readSynopsis': 'Baca sinopsis penuh',
  'store.hideSynopsis': 'Sembunyikan sinopsis',
  'store.zoomCover': 'Klik untuk besarkan kulit',
  'store.closeZoom': 'Tutup pratinci kulit',
  'store.addToCart': 'Tambah ke Keranjang',
  'store.inCart': 'Dalam Keranjang',
  'store.purchase': 'Beli',
  'store.buyNow': 'Beli Sekarang',
  'store.free': 'PERCUMA',
  'store.readFree': 'Baca Percuma',
  'store.downloadFree': 'Muat Turun PDF Percuma',
  'store.comingUpSoon': 'AKAN DATANG',
  'store.nowAvailable': 'SEDANG ADA',
  'store.noMatchTitle': 'Tiada edisi mengikut tapisan aktif',
  'store.noMatchBody':
    'Cubalah menukar semula kepada Komik Dalam Talian atau membuang tapisan watak.',
  'store.showAll': 'Tunjukkan Semua Edisi',
  'store.category': 'Kategori kedai',
  'store.catComic': 'Komik Dalam Talian',
  'store.catColouring': 'Edisi Pewarnaan (Boleh Cetak)',
  'store.sale': 'DISKAUN',

  'about.eyebrow': 'Tentang Kami · Boozy & Byte Press',
  'about.title': 'Kraf komik independen dibina untuk kepemilikan kekal',
  'about.body':
    'Boozy & Byte Press adalah studio komik digital independen yang dedikasi kepada folklore roh yang atmosferik, reka bentuk siluet tegas, dan penceritaan panel komik yang menyerlah. Setiap carta watak, turnaround, dan matriks ekspresi dalam universe kami digambar pada resolusi tinggi sebelum sebarang bab dirakam.',
  'about.body2':
    'Kami menolak aplikasi pembaca terhad dan langganan terkunci. Apabila anda membeli PDF komik Boozy & Byte, pelayan kami membuka pautan muat turun tersulit dan ditandakan untuk PDF bersih yang anda boleh membaca selama-lamanya pada iPad, Kindle Scribe, komputer, atau dicetak di rumah.',
  'about.explore': 'Terokai Edisi Digital',
  'about.point1Title': '01. PDF DRM-Free arsip 300 DPI',
  'about.point1Body':
    'Setiap edisi membungkus halaman komik penuh warna bersama carta watak, turnaround, props, dan cuikan skrip pencipta.',
  'about.point2Title': '02. Peti Simpanan Pembayaran Bertanduk Kriptografi',
  'about.point2Body':
    'Pesanan menjana token muat turun HMAC-SHA256 yang terhad masa dan diikat kepada alamat emel anda, serta berkap pada pesanan untuk melindungi pengedaran pencipta.',
  'about.point3Title': '03. Perluasan Alam Semesta Enam Roh',
  'about.point3Body':
    'Volume 1 memperkenalkan Boozy, Byte, Zephyr, Bloom, Vex, dan Wisp—menjadikan pentas untuk dossier musim dan buku seni kolektor.',

  'modal.comingSoon': 'Akan Datang',
  'modal.freePages': 'Baca halaman 1–{count} percuma',
  'modal.preview': 'Pratinci',
  'modal.addToCart': 'Tambah PDF ke Keranjang',
  'modal.purchase': 'Beli PDF Penuh',
  'modal.buySecurely': 'Beli dengan Selamat melalui Stripe',
  'modal.downloadPdf': 'Muat Turun PDF',
  'modal.unlock': 'Buka Kunci',
  'modal.close': 'Tutup pratinci edisi',
  'modal.freeReaderHint':
    'Pratinci percuma terhad kepada halaman 1–{count}. Halaman {next}–{total} masih dikunci untuk pembelian.',
  'modal.allPages': 'Semua Halaman',
  'modal.nextFree': 'Halaman Percuma Seterusnya',
  'modal.previous': 'Sebelum',
  'modal.readFullFree': 'Baca Komik Penuh Percuma',
  'modal.freeBody':
    'Edisi ini sepenuhnya percuma — baca setiap halaman dalam talian atau muat turun PDF.',

  'colouring.eyebrow': 'Edisi Pewarnaan · Sedang Dijual',
  'colouring.title': 'Buku Pewarnaan Ajaib',
  'colouring.body':
    'Boozy & Byte: Tales of Aethelgard — 11 halaman seni garis A4 sedia cetak menampilkan Boozy, Byte dan enam penjaga roh. Warnakan pada tablet atau cetak di rumah sekerap yang anda mahu.',
  'colouring.readCta': 'Beli Edisi Pewarnaan',
  'colouring.availableNote': '11 halaman A4 boleh cetak — kini dijual pada RM 6.99.',
  'colouring.comingSoon': 'AKAN DATANG',
};

export function translate(
  key: TranslationKey,
  language: Language,
  params?: Record<string, string | number>
): string {
  let text = language === 'ms' ? ms[key] : en[key];
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}

import { createContext, useContext, useState, type ReactNode } from 'react';

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'boozy-byte-language';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'ms' ? 'ms' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  const value: LanguageContextValue = {
    language,
    setLanguage,
    toggleLanguage: () => setLanguage((prev) => (prev === 'en' ? 'ms' : 'en')),
    t: (key, params) => translate(key, language, params),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
