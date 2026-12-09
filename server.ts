import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express, { type Request } from 'express';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { CHARACTERS, COMIC_CATALOG, LOGO_FILENAME, type ComicIssue } from './src/data/comicData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const ASSETS_DIR = path.resolve(__dirname, 'public', 'assets', 'aistudio');
const PDF_ASSETS_DIR = path.resolve(__dirname, 'server-assets', 'pdf');
const PRIVATE_PDFS_DIR = path.resolve(__dirname, 'private', 'pdfs');
const VISITOR_STATS_DIR = process.env.VERCEL
  ? '/tmp'
  : path.resolve(__dirname, 'data');
const VISITOR_STATS_FILE = path.join(VISITOR_STATS_DIR, 'visitor-stats.json');
const VISITOR_COOKIE_NAME = 'bb_visitor';
const STATS_TIMEZONE = process.env.STATS_TIMEZONE || 'Asia/Kuala_Lumpur';
const VISITOR_UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const DOWNLOAD_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const MAX_DOWNLOADS_PER_ITEM = 10;

// In-memory cryptographic signing fallback when env secret is not provided
const SIGNING_SECRET =
  process.env.DOWNLOAD_SIGNING_SECRET && process.env.DOWNLOAD_SIGNING_SECRET.length >= 16
    ? process.env.DOWNLOAD_SIGNING_SECRET
    : crypto.randomBytes(32).toString('hex');

interface OrderItemRecord {
  id: string;
  title: string;
  issueNumber: string;
  quantity: number;
  unitPriceCents: number;
  downloadsUsed: number;
  maxDownloads: number;
}

interface OrderRecord {
  orderId: string;
  buyerName: string;
  buyerEmail: string;
  paymentMethod: 'card' | 'pass';
  createdAt: string;
  expiresAt: string;
  totalCents: number;
  items: Map<string, OrderItemRecord>;
}

interface TokenPayload {
  orderId: string;
  itemId: string;
  buyerName: string;
  buyerEmail: string;
  exp: number;
}

const orders = new Map<string, OrderRecord>();

function signDownloadToken(payload: TokenPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SIGNING_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyDownloadToken(token: string): TokenPayload | null {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) {
    return null;
  }

  const expectedSig = crypto
    .createHmac('sha256', SIGNING_SECRET)
    .update(encoded)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (
      !parsed ||
      typeof parsed.orderId !== 'string' ||
      typeof parsed.itemId !== 'string' ||
      typeof parsed.buyerName !== 'string' ||
      typeof parsed.buyerEmail !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function resolveConfinedAsset(filename: string): string | null {
  const cleanName = path.basename(filename);
  const resolved = path.resolve(ASSETS_DIR, cleanName);
  if (!resolved.startsWith(ASSETS_DIR + path.sep)) {
    return null;
  }
  if (!fs.existsSync(resolved)) {
    return null;
  }
  return resolved;
}

function resolveCompactPdfAsset(pngFilename: string): string | null {
  const cleanStem = path.basename(pngFilename, path.extname(pngFilename));
  const resolved = path.resolve(PDF_ASSETS_DIR, `${cleanStem}.jpg`);
  if (!resolved.startsWith(PDF_ASSETS_DIR + path.sep)) {
    return null;
  }
  if (!fs.existsSync(resolved)) {
    return null;
  }
  return resolved;
}

async function embedPdfArt(pdfDoc: PDFDocument, pngFilename: string) {
  const compactJpg = resolveCompactPdfAsset(pngFilename);
  if (compactJpg) {
    return pdfDoc.embedJpg(fs.readFileSync(compactJpg));
  }
  const pngPath = resolveConfinedAsset(pngFilename);
  if (pngPath) {
    return pdfDoc.embedPng(fs.readFileSync(pngPath));
  }
  return null;
}

function resolvePrivatePdf(filename: string): string | null {
  const cleanName = path.basename(filename);
  if (!cleanName.toLowerCase().endsWith('.pdf')) {
    return null;
  }
  const resolved = path.resolve(PRIVATE_PDFS_DIR, cleanName);
  if (!resolved.startsWith(PRIVATE_PDFS_DIR + path.sep)) {
    return null;
  }
  if (!fs.existsSync(resolved)) {
    return null;
  }
  return resolved;
}

interface ByteRange {
  start: number;
  end: number;
}

/** Parse a single HTTP byte range. Returns null when absent, 'invalid' when unsatisfiable. */
function parseByteRange(
  rangeHeader: string | undefined,
  fileSize: number
): ByteRange | 'invalid' | null {
  if (!rangeHeader) {
    return null;
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match) {
    return 'invalid';
  }

  const [, startText, endText] = match;
  if (!startText && !endText) {
    return 'invalid';
  }

  let start: number;
  let end: number;

  if (!startText) {
    // Suffix range: bytes=-500 returns the final 500 bytes.
    const suffixLength = Number(endText);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) {
      return 'invalid';
    }
    start = Math.max(0, fileSize - suffixLength);
    end = fileSize - 1;
  } else {
    start = Number(startText);
    end = endText ? Number(endText) : fileSize - 1;
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) {
      return 'invalid';
    }
    if (start >= fileSize) {
      return 'invalid';
    }
    end = Math.min(end, fileSize - 1);
  }

  return { start, end };
}

/** Strip characters unsupported by StandardFonts WinAnsi encoding so PDF generation never throws. */
function sanitizeWinAnsi(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, '--')
    .replace(/\u2013/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, '');
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = sanitizeWinAnsi(text).split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

async function generateComicPdf(
  comic: ComicIssue,
  buyerName: string,
  buyerEmail: string,
  orderId: string
): Promise<Uint8Array> {
  const safeBuyerName = sanitizeWinAnsi(buyerName) || 'Reader';
  const safeBuyerEmail = sanitizeWinAnsi(buyerEmail);
  const safeTitle = sanitizeWinAnsi(comic.title);
  const safeSubtitle = sanitizeWinAnsi(comic.subtitle);
  const safeIssueNumber = sanitizeWinAnsi(comic.issueNumber);

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Boozy & Byte - ${safeTitle}`);
  pdfDoc.setAuthor('Boozy & Byte Press');
  pdfDoc.setSubject(`${safeIssueNumber} Digital Comic Edition`);

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.Courier);

  const pageWidth = 612;
  const pageHeight = 792;

  // 1. Cover Page
  const coverPage = pdfDoc.addPage([pageWidth, pageHeight]);
  coverPage.drawRectangle({
    x: 0,
    y: 0,
    width: pageWidth,
    height: pageHeight,
    color: rgb(0.03, 0.045, 0.08),
  });

  // Comic frame border
  coverPage.drawRectangle({
    x: 28,
    y: 28,
    width: pageWidth - 56,
    height: pageHeight - 56,
    borderColor: rgb(0, 0.83, 1),
    borderWidth: 2.5,
  });

  // Embed mascot logo fitted inside upper cover safe area
  const logoImage = await embedPdfArt(pdfDoc, LOGO_FILENAME);
  if (logoImage) {
    const logoScale = Math.min(340 / logoImage.width, 150 / logoImage.height);
    const targetW = logoImage.width * logoScale;
    const targetH = logoImage.height * logoScale;
    coverPage.drawImage(logoImage, {
      x: (pageWidth - targetW) / 2,
      y: pageHeight - 52 - targetH,
      width: targetW,
      height: targetH,
    });
  }

  coverPage.drawText(safeIssueNumber.toUpperCase(), {
    x: 56,
    y: pageHeight - 245,
    size: 13,
    font: fontMono,
    color: rgb(0.29, 0.87, 0),
  });

  const titleLines = wrapLines(safeTitle, 30);
  let titleY = pageHeight - 282;
  for (const line of titleLines.slice(0, 2)) {
    coverPage.drawText(line, {
      x: 56,
      y: titleY,
      size: 24,
      font: fontBold,
      color: rgb(0.97, 0.98, 0.99),
    });
    titleY -= 30;
  }

  coverPage.drawText(safeSubtitle, {
    x: 56,
    y: titleY - 2,
    size: 13,
    font: fontRegular,
    color: rgb(0.65, 0.72, 0.82),
  });

  // Embed lead character preview on cover preserving aspect ratio
  const leadChar = CHARACTERS.find((c) => c.id === comic.coverCharacterId) || CHARACTERS[0];
  const leadImg = await embedPdfArt(pdfDoc, leadChar.sheetFilename);
  if (leadImg) {
    const maxCoverArtW = 470;
    const maxCoverArtH = Math.max(200, titleY - 140);
    const leadScale = Math.min(maxCoverArtW / leadImg.width, maxCoverArtH / leadImg.height);
    const drawW = leadImg.width * leadScale;
    const drawH = leadImg.height * leadScale;
    coverPage.drawImage(leadImg, {
      x: (pageWidth - drawW) / 2,
      y: 112,
      width: drawW,
      height: drawH,
    });
  }

  // Personalized license stamp
  coverPage.drawText(`DRM-FREE EDITION  |  ORDER ${orderId}`, {
    x: 56,
    y: 78,
    size: 10,
    font: fontMono,
    color: rgb(0, 0.83, 1),
  });
  coverPage.drawText(`Licensed to: ${safeBuyerName} (${safeBuyerEmail})`, {
    x: 56,
    y: 58,
    size: 10,
    font: fontRegular,
    color: rgb(0.75, 0.8, 0.88),
  });

  // 2. Story Script & Lore Pages (with automatic pagination)
  const createStoryPage = () => {
    const page = pdfDoc.addPage([pageWidth, pageHeight]);
    page.drawRectangle({
      x: 0,
      y: 0,
      width: pageWidth,
      height: pageHeight,
      color: rgb(0.04, 0.06, 0.1),
    });
    page.drawRectangle({
      x: 28,
      y: 28,
      width: pageWidth - 56,
      height: pageHeight - 56,
      borderColor: rgb(0.29, 0.87, 0),
      borderWidth: 1.5,
    });
    page.drawText(`Boozy & Byte Press  |  Licensed to ${safeBuyerEmail}  |  Order ${orderId}`, {
      x: 52,
      y: 48,
      size: 9,
      font: fontMono,
      color: rgb(0.5, 0.58, 0.7),
    });
    return page;
  };

  let storyPage = createStoryPage();
  let cursorY = pageHeight - 76;
  const ensureSpace = (needed: number) => {
    if (cursorY - needed < 82) {
      storyPage = createStoryPage();
      cursorY = pageHeight - 76;
    }
  };

  storyPage.drawText(`${safeIssueNumber} -- Story Excerpt & Production Script`, {
    x: 52,
    y: cursorY,
    size: 18,
    font: fontBold,
    color: rgb(0.97, 0.98, 0.99),
  });
  cursorY -= 26;

  for (const line of wrapLines(comic.synopsis, 74)) {
    ensureSpace(16);
    storyPage.drawText(line, {
      x: 52,
      y: cursorY,
      size: 11,
      font: fontRegular,
      color: rgb(0.75, 0.81, 0.9),
    });
    cursorY -= 16;
  }

  cursorY -= 16;
  for (const chapter of comic.chapters) {
    ensureSpace(44);
    storyPage.drawText(sanitizeWinAnsi(chapter.heading), {
      x: 52,
      y: cursorY,
      size: 13,
      font: fontBold,
      color: rgb(0, 0.83, 1),
    });
    cursorY -= 20;

    for (const line of wrapLines(chapter.narrative, 76)) {
      ensureSpace(16);
      storyPage.drawText(line, {
        x: 52,
        y: cursorY,
        size: 10.5,
        font: fontRegular,
        color: rgb(0.88, 0.92, 0.97),
      });
      cursorY -= 15;
    }

    cursorY -= 8;
    for (const beat of chapter.dialogue) {
      const lineText = `${beat.speaker.toUpperCase()}: "${beat.line}"`;
      for (const wrapped of wrapLines(lineText, 72)) {
        ensureSpace(16);
        storyPage.drawText(wrapped, {
          x: 68,
          y: cursorY,
          size: 10.5,
          font: fontMono,
          color: rgb(0.55, 0.95, 0.55),
        });
        cursorY -= 15;
      }
      cursorY -= 4;
    }
    cursorY -= 14;
  }

  // 3. Featured Character Dossier Pages (Landscape-fitted high-res sheets)
  for (const charId of comic.featuredCharacterIds) {
    const character = CHARACTERS.find((c) => c.id === charId);
    if (!character) continue;

    const charPage = pdfDoc.addPage([792, 612]);
    charPage.drawRectangle({
      x: 0,
      y: 0,
      width: 792,
      height: 612,
      color: rgb(0.035, 0.05, 0.09),
    });

    charPage.drawText(sanitizeWinAnsi(`${character.name} -- ${character.title}`), {
      x: 40,
      y: 568,
      size: 20,
      font: fontBold,
      color: rgb(0.97, 0.98, 0.99),
    });
    charPage.drawText(
      sanitizeWinAnsi(
        `Type: ${character.type}  |  Element: ${character.element}  |  Weapon: ${character.weapon}  |  "${character.quote}"`
      ),
      {
        x: 40,
        y: 546,
        size: 10,
        font: fontMono,
        color: rgb(0, 0.83, 1),
      }
    );

    const sheetImage = await embedPdfArt(pdfDoc, character.sheetFilename);
    if (sheetImage) {
      const maxW = 712;
      const maxH = 475;
      const scale = Math.min(maxW / sheetImage.width, maxH / sheetImage.height);
      const drawW = sheetImage.width * scale;
      const drawH = sheetImage.height * scale;
      charPage.drawImage(sheetImage, {
        x: (792 - drawW) / 2,
        y: 54,
        width: drawW,
        height: drawH,
      });
    }

    charPage.drawText(`Official Character Sheet Archive  |  Licensed to ${safeBuyerName}  |  ${orderId}`, {
      x: 40,
      y: 28,
      size: 9,
      font: fontMono,
      color: rgb(0.55, 0.62, 0.72),
    });
  }

  return pdfDoc.save();
}

interface VisitorLocation {
  city: string | null;
  country: string | null;
  countryCode: string | null;
  label: string;
}

interface VisitorStats {
  totalViews: number;
  uniqueVisitors: number;
  knownVisitorIds: string[];
  locationCounts: Record<string, number>;
  dailyViews: Record<string, number>;
  recentVisits: Array<{ at: string; location: string }>;
  lastVisitAt: string | null;
}

const MAX_KNOWN_VISITORS = 50000;
const MAX_RECENT_VISITS = 12;
const MAX_DAILY_KEYS = 400;
const MAX_LOCATION_KEYS = 250;
const GEO_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

const UNKNOWN_LOCATION: VisitorLocation = {
  city: null,
  country: null,
  countryCode: null,
  label: 'Unknown location',
};

let visitorStats: VisitorStats | null = null;
const geoCache = new Map<string, { location: VisitorLocation; expiresAt: number }>();

function emptyVisitorStats(): VisitorStats {
  return {
    totalViews: 0,
    uniqueVisitors: 0,
    knownVisitorIds: [],
    locationCounts: {},
    dailyViews: {},
    recentVisits: [],
    lastVisitAt: null,
  };
}

function toSafeCount(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

function readVisitorStats(): VisitorStats {
  if (visitorStats) {
    return visitorStats;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(VISITOR_STATS_FILE, 'utf8')) as Partial<VisitorStats>;
    const knownVisitorIds = Array.isArray(parsed.knownVisitorIds)
      ? parsed.knownVisitorIds.filter((id): id is string => typeof id === 'string')
      : [];
    const locationCounts: Record<string, number> = {};
    if (parsed.locationCounts && typeof parsed.locationCounts === 'object') {
      for (const [key, value] of Object.entries(parsed.locationCounts)) {
        locationCounts[key] = toSafeCount(value);
      }
    }
    const dailyViews: Record<string, number> = {};
    if (parsed.dailyViews && typeof parsed.dailyViews === 'object') {
      for (const [key, value] of Object.entries(parsed.dailyViews)) {
        dailyViews[key] = toSafeCount(value);
      }
    }
    visitorStats = {
      totalViews: toSafeCount(parsed.totalViews),
      uniqueVisitors: toSafeCount(parsed.uniqueVisitors),
      knownVisitorIds,
      locationCounts,
      dailyViews,
      recentVisits: Array.isArray(parsed.recentVisits)
        ? parsed.recentVisits
            .filter(
              (visit): visit is { at: string; location: string } =>
                !!visit && typeof visit.at === 'string' && typeof visit.location === 'string'
            )
            .slice(0, MAX_RECENT_VISITS)
        : [],
      lastVisitAt: typeof parsed.lastVisitAt === 'string' ? parsed.lastVisitAt : null,
    };
  } catch {
    visitorStats = emptyVisitorStats();
  }
  return visitorStats;
}

function saveVisitorStats(): void {
  if (!visitorStats) {
    return;
  }
  try {
    fs.mkdirSync(VISITOR_STATS_DIR, { recursive: true });
    const tmpFile = `${VISITOR_STATS_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(visitorStats), 'utf8');
    fs.renameSync(tmpFile, VISITOR_STATS_FILE);
  } catch (err) {
    // Read-only filesystems (serverless) keep the in-memory counters alive instead.
    console.warn('Visitor stats could not be persisted:', err);
  }
}

function pruneRecord(record: Record<string, number>, maxKeys: number): void {
  const keys = Object.keys(record);
  if (keys.length <= maxKeys) {
    return;
  }
  for (const key of keys.slice(0, keys.length - maxKeys)) {
    delete record[key];
  }
}

function localDayKey(date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: STATS_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}

function readCookie(cookieHeader: string | undefined, name: string): string | null {
  if (!cookieHeader) {
    return null;
  }
  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1) {
      continue;
    }
    if (part.slice(0, separator).trim() === name) {
      try {
        return decodeURIComponent(part.slice(separator + 1).trim());
      } catch {
        return null;
      }
    }
  }
  return null;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  const forwardedValue = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const candidates = [
    forwardedValue?.split(',')[0],
    req.headers['cf-connecting-ip'],
    req.headers['x-real-ip'],
    req.socket.remoteAddress,
  ];
  const first = candidates.find((value) => typeof value === 'string' && value.trim().length > 0);
  return (first ?? '').toString().trim().replace(/^::ffff:/, '');
}

function isPrivateIp(ip: string): boolean {
  if (!ip) {
    return true;
  }
  if (ip === '::1' || ip === 'localhost') {
    return true;
  }
  if (/^(127|10)\./.test(ip) || /^192\.168\./.test(ip) || /^169\.254\./.test(ip)) {
    return true;
  }
  const match172 = /^172\.(\d{1,2})\./.exec(ip);
  if (match172 && Number(match172[1]) >= 16 && Number(match172[1]) <= 31) {
    return true;
  }
  return /^(fc|fd|fe80)/i.test(ip);
}

function regionName(code: string | null): string | null {
  if (!code || !/^[a-z]{2}$/i.test(code)) {
    return null;
  }
  try {
    const display = new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase());
    return display ?? code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

function makeLocation(
  city: string | null,
  country: string | null,
  countryCode: string | null
): VisitorLocation {
  const resolvedCountry = country ?? regionName(countryCode);
  const label =
    city && resolvedCountry
      ? `${city}, ${resolvedCountry}`
      : resolvedCountry ?? city ?? UNKNOWN_LOCATION.label;
  return { city, country: resolvedCountry, countryCode: countryCode?.toUpperCase() ?? null, label };
}

function headerValue(req: Request, name: string): string | null {
  const raw = req.headers[name];
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) {
    return null;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  try {
    return decodeURIComponent(trimmed);
  } catch {
    return trimmed;
  }
}

function locationFromHeaders(req: Request): VisitorLocation | null {
  const countryCode =
    headerValue(req, 'cf-ipcountry') ??
    headerValue(req, 'x-vercel-ip-country') ??
    headerValue(req, 'x-country-code');
  const city =
    headerValue(req, 'cf-ipcity') ??
    headerValue(req, 'x-vercel-ip-city') ??
    headerValue(req, 'x-city');
  if (!countryCode && !city) {
    return null;
  }
  return makeLocation(city, null, countryCode);
}

async function lookupIpLocation(ip: string): Promise<VisitorLocation | null> {
  const cached = geoCache.get(ip);
  const now = Date.now();
  if (cached && cached.expiresAt > now) {
    return cached.location;
  }
  try {
    const response = await fetch(
      `https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country,country_code,city`,
      { signal: AbortSignal.timeout(1600) }
    );
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as {
      success?: boolean;
      country?: string;
      country_code?: string;
      city?: string;
    };
    if (!data.success) {
      return null;
    }
    const location = makeLocation(data.city ?? null, data.country ?? null, data.country_code ?? null);
    geoCache.set(ip, { location, expiresAt: now + GEO_CACHE_TTL_MS });
    return location;
  } catch {
    return null;
  }
}

async function resolveVisitorLocation(
  req: Request,
  allowLookup: boolean
): Promise<VisitorLocation> {
  const fromHeaders = locationFromHeaders(req);
  if (fromHeaders) {
    return fromHeaders;
  }
  const ip = getClientIp(req);
  if (!ip || isPrivateIp(ip)) {
    return { city: null, country: null, countryCode: null, label: 'Local network' };
  }
  const cached = geoCache.get(ip);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.location;
  }
  if (!allowLookup) {
    return UNKNOWN_LOCATION;
  }
  return (await lookupIpLocation(ip)) ?? UNKNOWN_LOCATION;
}

function buildVisitorPayload(location: VisitorLocation) {
  const stats = readVisitorStats();
  const todayDate = localDayKey();
  const topLocations = Object.entries(stats.locationCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([label, count]) => ({ label, count }));
  const dailyHistory = Object.entries(stats.dailyViews)
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 7)
    .map(([date, views]) => ({ date, views }));
  return {
    totalViews: stats.totalViews,
    uniqueVisitors: stats.uniqueVisitors,
    todayDate,
    todayViews: stats.dailyViews[todayDate] ?? 0,
    dailyHistory,
    location,
    topLocations,
    recentVisits: stats.recentVisits.slice(0, 6),
    lastVisitAt: stats.lastVisitAt,
    serverTime: new Date().toISOString(),
    serverTimezone: STATS_TIMEZONE,
  };
}

export function createApiApp() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/visit', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const stats = readVisitorStats();
    const existingId = readCookie(req.headers.cookie, VISITOR_COOKIE_NAME);
    const visitorId = existingId && VISITOR_UUID_RE.test(existingId) ? existingId : crypto.randomUUID();
    const now = Date.now();
    const location = await resolveVisitorLocation(req, true);

    stats.totalViews += 1;
    if (!stats.knownVisitorIds.includes(visitorId)) {
      stats.uniqueVisitors += 1;
      if (stats.knownVisitorIds.length < MAX_KNOWN_VISITORS) {
        stats.knownVisitorIds.push(visitorId);
      }
    }

    stats.locationCounts[location.label] = (stats.locationCounts[location.label] ?? 0) + 1;
    pruneRecord(stats.locationCounts, MAX_LOCATION_KEYS);

    const dayKey = localDayKey();
    stats.dailyViews[dayKey] = (stats.dailyViews[dayKey] ?? 0) + 1;
    pruneRecord(stats.dailyViews, MAX_DAILY_KEYS);

    const visitedAt = new Date(now).toISOString();
    stats.lastVisitAt = visitedAt;
    stats.recentVisits.unshift({ at: visitedAt, location: location.label });
    stats.recentVisits = stats.recentVisits.slice(0, MAX_RECENT_VISITS);

    saveVisitorStats();

    res.cookie(VISITOR_COOKIE_NAME, visitorId, {
      maxAge: 365 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: 'lax',
      secure: req.secure || req.headers['x-forwarded-proto'] === 'https',
      path: '/',
    });
    res.json(buildVisitorPayload(location));
  });

  app.get('/api/visitors', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const location = await resolveVisitorLocation(req, false);
    res.json(buildVisitorPayload(location));
  });

  app.get('/api/catalog', (_req, res) => {
    res.json({
      items: COMIC_CATALOG.map(
        ({ chapters: _chapters, pdfFilename: _pdfFilename, ...summary }) => summary
      ),
    });
  });

  // Free editions (e.g. Edition 00) are publicly readable and downloadable without checkout.
  app.get('/api/free-download/:itemId', async (req, res) => {
    const { itemId } = req.params;
    const comic = COMIC_CATALOG.find((c) => c.id === itemId);
    if (!comic || !comic.isFree) {
      res.status(404).json({ error: 'Free comic edition not found.' });
      return;
    }

    const inline = req.query.mode === 'inline';
    const safeFileId = comic.id.replace(/[^a-zA-Z0-9_-]/g, '');
    const downloadName = `Boozy-and-Byte-${safeFileId}.pdf`;
    const contentDisposition = `${inline ? 'inline' : 'attachment'}; filename="${downloadName}"`;
    const realPdfPath = comic.pdfFilename ? resolvePrivatePdf(comic.pdfFilename) : null;

    try {
      if (realPdfPath) {
        const fileSize = fs.statSync(realPdfPath).size;
        const range = parseByteRange(req.headers.range, fileSize);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', contentDisposition);
        res.setHeader('Accept-Ranges', 'bytes');
        res.setHeader('Cache-Control', 'public, max-age=3600');

        if (range === 'invalid') {
          res.status(416);
          res.setHeader('Content-Range', `bytes */${fileSize}`);
          res.end();
          return;
        }

        const start = range ? range.start : 0;
        const end = range ? range.end : fileSize - 1;

        if (range) {
          res.status(206);
          res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
        }
        res.setHeader('Content-Length', end - start + 1);

        if (req.method === 'HEAD') {
          res.end();
          return;
        }

        const stream = fs.createReadStream(realPdfPath, { start, end });
        res.on('close', () => {
          if (!stream.destroyed) {
            stream.destroy();
          }
        });
        stream
          .on('error', (streamErr) => {
            console.error('Free PDF stream failed:', streamErr);
            if (!res.headersSent) {
              res.status(500).json({ error: 'Failed to stream PDF edition.' });
            } else {
              res.end();
            }
          })
          .pipe(res);
        return;
      }

      const pdfBytes = Buffer.from(
        await generateComicPdf(comic, 'Free Reader', 'free@boozyandbyte.local', 'FREE')
      );
      const range = parseByteRange(req.headers.range, pdfBytes.length);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', contentDisposition);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=3600');

      if (range === 'invalid') {
        res.status(416);
        res.setHeader('Content-Range', `bytes */${pdfBytes.length}`);
        res.end();
        return;
      }

      if (range) {
        res.status(206);
        res.setHeader(
          'Content-Range',
          `bytes ${range.start}-${range.end}/${pdfBytes.length}`
        );
        res.setHeader('Content-Length', range.end - range.start + 1);
        res.end(pdfBytes.subarray(range.start, range.end + 1));
        return;
      }

      res.setHeader('Content-Length', pdfBytes.length);
      res.end(pdfBytes);
    } catch (err) {
      console.error('Free PDF generation failed:', err);
      res.status(500).json({ error: 'Failed to generate PDF comic edition.' });
    }
  });

  app.post('/api/checkout', (req, res) => {
    const body = req.body as {
      buyerName?: unknown;
      buyerEmail?: unknown;
      paymentMethod?: unknown;
      items?: unknown;
    };

    const buyerName = typeof body.buyerName === 'string' ? body.buyerName.trim() : '';
    const buyerEmail = typeof body.buyerEmail === 'string' ? body.buyerEmail.trim() : '';
    const paymentMethod: 'card' | 'pass' = body.paymentMethod === 'pass' ? 'pass' : 'card';

    if (buyerName.length < 2 || buyerName.length > 120) {
      res.status(400).json({ error: 'Please enter your full name (2–120 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(buyerEmail) || buyerEmail.length > 160) {
      res.status(400).json({ error: 'Please enter a valid email address for PDF licensing.' });
      return;
    }

    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 20) {
      res.status(400).json({ error: 'Your cart is empty or contains too many line items.' });
      return;
    }

    const validatedItems = new Map<string, OrderItemRecord>();
    let totalCents = 0;

    for (const rawItem of body.items) {
      if (!rawItem || typeof rawItem !== 'object') {
        res.status(400).json({ error: 'Invalid cart item payload.' });
        return;
      }
      const { id, quantity } = rawItem as { id?: unknown; quantity?: unknown };
      if (typeof id !== 'string' || typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        res.status(400).json({ error: 'Invalid comic item or quantity.' });
        return;
      }
      const catalogItem = COMIC_CATALOG.find((c) => c.id === id);
      if (!catalogItem) {
        res.status(404).json({ error: `Comic issue "${id}" was not found.` });
        return;
      }

      if (catalogItem.isFree) {
        res.status(400).json({
          error: `${catalogItem.issueNumber} is free — no checkout needed. Download it directly from the Store.`,
        });
        return;
      }

      const existing = validatedItems.get(catalogItem.id);
      if (existing) {
        existing.quantity = Math.min(10, existing.quantity + quantity);
      } else {
        validatedItems.set(catalogItem.id, {
          id: catalogItem.id,
          title: catalogItem.title,
          issueNumber: catalogItem.issueNumber,
          quantity,
          unitPriceCents: catalogItem.priceCents,
          downloadsUsed: 0,
          maxDownloads: MAX_DOWNLOADS_PER_ITEM,
        });
      }
    }

    for (const item of validatedItems.values()) {
      totalCents += item.unitPriceCents * item.quantity;
    }

    const orderId = `BB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const nowMs = Date.now();
    const expMs = nowMs + DOWNLOAD_TTL_MS;

    const record: OrderRecord = {
      orderId,
      buyerName,
      buyerEmail,
      paymentMethod,
      createdAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(expMs).toISOString(),
      totalCents,
      items: validatedItems,
    };
    orders.set(orderId, record);

    const downloadLinks = Array.from(validatedItems.values()).map((item) => {
      const token = signDownloadToken({
        orderId,
        itemId: item.id,
        buyerName,
        buyerEmail,
        exp: expMs,
      });
      return {
        id: item.id,
        issueNumber: item.issueNumber,
        title: item.title,
        quantity: item.quantity,
        unitPriceCents: item.unitPriceCents,
        maxDownloads: item.maxDownloads,
        downloadsRemaining: item.maxDownloads,
        downloadUrl: `/api/download/${encodeURIComponent(orderId)}/${encodeURIComponent(item.id)}?token=${encodeURIComponent(token)}`,
      };
    });

    res.status(201).json({
      orderId: record.orderId,
      buyerName: record.buyerName,
      buyerEmail: record.buyerEmail,
      paymentMethod: record.paymentMethod,
      createdAt: record.createdAt,
      expiresAt: record.expiresAt,
      totalCents: record.totalCents,
      downloads: downloadLinks,
    });
  });

  app.get('/api/download/:orderId/:itemId', async (req, res) => {
    const { orderId, itemId } = req.params;
    const token = typeof req.query.token === 'string' ? req.query.token : '';

    const payload = verifyDownloadToken(token);
    if (!payload || payload.orderId !== orderId || payload.itemId !== itemId) {
      res.status(403).json({ error: 'Invalid or expired secure download token.' });
      return;
    }

    const comic = COMIC_CATALOG.find((c) => c.id === itemId);
    if (!comic) {
      res.status(404).json({ error: 'Comic issue not found.' });
      return;
    }

    // Real editions live outside the public folder and are streamed locally when present.
    // On serverless hosts (where large >100MB PDFs are excluded), fall back to compact PDF generation.
    const realPdfPath = comic.pdfFilename ? resolvePrivatePdf(comic.pdfFilename) : null;

    const order = orders.get(orderId);
    if (order) {
      const orderItem = order.items.get(itemId);
      if (!orderItem) {
        res.status(403).json({ error: 'Item was not included in this order.' });
        return;
      }
      if (orderItem.downloadsUsed >= orderItem.maxDownloads) {
        res.status(410).json({ error: 'Maximum secure download limit reached for this order.' });
        return;
      }
      orderItem.downloadsUsed += 1;
    }

    const safeFileId = comic.id.replace(/[^a-zA-Z0-9_-]/g, '');

    try {
      if (realPdfPath) {
        const safeDownloadName = `Boozy-and-Byte-${safeFileId}.pdf`;
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${safeDownloadName}"`);
        res.setHeader('Content-Length', fs.statSync(realPdfPath).size);
        res.setHeader('Cache-Control', 'no-store');
        const stream = fs.createReadStream(realPdfPath);
        res.on('close', () => {
          if (!stream.destroyed) {
            stream.destroy();
          }
        });
        stream
          .on('error', (streamErr) => {
            console.error('PDF stream failed:', streamErr);
            if (!res.headersSent) {
              res.status(500).json({ error: 'Failed to stream PDF edition.' });
            } else {
              res.end();
            }
          })
          .pipe(res);
        return;
      }

      const pdfBytes = await generateComicPdf(comic, payload.buyerName, payload.buyerEmail, orderId);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="Boozy-and-Byte-${safeFileId}.pdf"`);
      res.setHeader('Cache-Control', 'no-store');
      res.send(Buffer.from(pdfBytes));
    } catch (err) {
      console.error('PDF generation failed:', err);
      res.status(500).json({ error: 'Failed to generate PDF comic edition.' });
    }
  });

  // Paid PDFs live in /private and must never be reachable as static files.
  // This guard also covers Vite's /@fs/ escape hatch in development.
  app.use((req, res, next) => {
    let rawUrl = req.originalUrl || req.url || '';
    try {
      rawUrl = decodeURIComponent(rawUrl);
    } catch {
      // Keep the undecoded URL if it is malformed.
    }
    const normalizedUrl = rawUrl.toLowerCase();
    if (
      normalizedUrl === '/private' ||
      normalizedUrl.startsWith('/private/') ||
      normalizedUrl.includes('/private/') ||
      normalizedUrl === '/server-assets' ||
      normalizedUrl.startsWith('/server-assets/') ||
      normalizedUrl === '/data' ||
      normalizedUrl.startsWith('/data/') ||
      normalizedUrl.includes('/data/visitor-stats') ||
      normalizedUrl.startsWith('/server.ts') ||
      normalizedUrl.startsWith('/.env')
    ) {
      res.status(404).json({ error: 'Not found.' });
      return;
    }
    next();
  });

  return app;
}

async function startServer() {
  const app = createApiApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Boozy & Byte server running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}
