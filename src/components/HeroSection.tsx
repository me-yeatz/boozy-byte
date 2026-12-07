import { useState } from 'react';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import {
  CHARACTERS,
  COMIC_CATALOG,
  HERO_ROSTER_PATH,
  HERO_ROSTER_SRCSET,
  LOGO_PATH,
  formatPrice,
} from '../data/comicData';

interface HeroSectionProps {
  onShopClick: () => void;
  onCharactersClick: () => void;
  onSelectCharacter: (characterId: string) => void;
}

export default function HeroSection({
  onShopClick,
  onCharactersClick,
  onSelectCharacter,
}: HeroSectionProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const featuredEdition = COMIC_CATALOG.find((issue) => issue.id === 'issue-01');

  return (
    <section
      id="home"
      className="hero-wallpaper relative overflow-hidden border-b border-slate-800/80 bg-[#070B12]"
    >
      {/* Desktop wallpaper overlays — the art itself is pinned via .hero-wallpaper */}
      <div className="absolute inset-0 hidden min-[960px]:block" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B12] via-[#070B12]/85 to-[#070B12]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/10 to-[#070B12]/70" />
        <div className="comic-halftone absolute inset-0 opacity-20" />
      </div>

      {/* Mobile / tablet banner — full 16:9 art with no cropping */}
      <div className="relative w-full min-[960px]:hidden" aria-hidden="true">
        <img
          src={HERO_ROSTER_PATH}
          srcSet={HERO_ROSTER_SRCSET}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="block aspect-[16/9] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B12]/50 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:pb-20 min-[960px]:pt-16">
        {/* Left Column: Mascot Brand Lockup + Proposition + Primary CTA */}
        <div className="max-w-2xl">
          <div className="mb-6 max-w-md">
            {!logoFailed ? (
              <img
                src={LOGO_PATH}
                alt="Boozy and Byte official comic series logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-auto w-full max-w-[380px] object-contain drop-shadow-[0_10px_24px_rgba(0,212,255,0.24)]"
              />
            ) : (
              <div className="font-display text-4xl font-extrabold tracking-tight text-white">
                Boozy &amp; Byte
              </div>
            )}
          </div>

          <p className="mb-3 font-mono text-xs font-medium tracking-wider text-[#00D4FF]">
            Volume 1 Digital Comic Series · 6 Spirits · DRM-Free PDF Editions
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
            Two lost flames. Six spirits. One encrypted realm.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            Follow Boozy, the wandering blue spirit, and Byte, the analytical green reaper,
            across misty torii gates and starlit sanctuaries. Own crisp 300 DPI digital PDF
            issues with instant, cryptographically signed downloads.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onShopClick}
              className="comic-cta-green inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Shop PDF Comics</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onCharactersClick}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border-2 border-slate-500/70 bg-[#0F1726]/80 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:border-[#00D4FF] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
              <span>Meet All 6 Characters</span>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#4ADE00]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Instant signed PDF delivery
            </span>
            {featuredEdition && (
              <span className="font-mono">
                {featuredEdition.issueNumber} · {featuredEdition.pages} pages ·{' '}
                <strong className="text-white">
                  {formatPrice(featuredEdition.priceCents)}
                </strong>
              </span>
            )}
          </div>
        </div>

        {/* Cast credit strip over the lower edge of the roster art */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Featuring
            </span>
            {CHARACTERS.map((character) => (
              <button
                key={character.id}
                type="button"
                onClick={() => onSelectCharacter(character.id)}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-white/15 bg-[#070B12]/60 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white cursor-pointer"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: character.accentHex }}
                  aria-hidden="true"
                />
                {character.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onCharactersClick}
            className="self-start font-semibold text-[#00D4FF] hover:underline whitespace-nowrap cursor-pointer sm:self-auto"
          >
            Explore Full Cast &rarr;
          </button>
        </div>

        {/* Edition proof strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-bold tabular-nums text-white">06</p>
            <p className="mt-1 text-xs text-slate-300">Original Spirit Character Sheets</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold tabular-nums text-[#00D4FF]">176</p>
            <p className="mt-1 text-xs text-slate-300">Full-Color Pages in Volume 1 Vault</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold tabular-nums text-[#4ADE00]">300 DPI</p>
            <p className="mt-1 text-xs text-slate-300">DRM-Free Tablet &amp; Print Ready PDF</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold tabular-nums text-white">24h Link</p>
            <p className="mt-1 text-xs text-slate-300">HMAC-Signed Secure Download Vault</p>
          </div>

          {/* Upcoming Edition 04 advertisement */}
          <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0B1220] p-5 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#070B12] sm:w-40">
                <img
                  src="/previews/ed04/cover.webp"
                  alt="Rahsia Disebalik Topeng Vex book cover"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#F43F5E] uppercase">
                  Upcoming Edition · Edition 04
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Rahsia Disebalik Topeng Vex
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  The next Boozy &amp; Byte Malay edition uncovers the secret hidden behind Vex&apos;s
                  mask. A brand-new Spirit Realm chapter is on the horizon.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-[#F43F5E]/50 bg-[#F43F5E]/10 px-3.5 py-2 text-xs font-bold tracking-wide text-[#F43F5E]">
                    <span className="h-2 w-2 rounded-full bg-[#F43F5E]" aria-hidden="true" />
                    COMING SOON
                  </span>
                  <button
                    type="button"
                    onClick={() => onShopClick?.()}
                    className="comic-cta-cyan inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
                  >
                    Read in PDF Editions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
