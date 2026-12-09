import { useState } from 'react';
import { ArrowRight, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import {
  CHARACTERS,
  COMIC_CATALOG,
  HERO_ROSTER_PATH,
  HERO_ROSTER_SRCSET,
  LOGO_PATH,
  formatPrice,
} from '../data/comicData';
import { useLanguage } from '../i18n';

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
  const { t } = useLanguage();
  const [logoFailed, setLogoFailed] = useState(false);
  const featuredEdition = COMIC_CATALOG.find((issue) => issue.id === 'issue-01');

  return (
    <section
      id="home"
      className="hero-wallpaper relative overflow-hidden border-b border-white/10 bg-[#060911]"
    >
      {/* Atmosphere overlays */}
      <div className="absolute inset-0 hidden min-[960px]:block" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-r from-[#060911] via-[#060911]/85 to-[#060911]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060911] via-[#060911]/10 to-[#060911]/60" />
        <div className="comic-halftone absolute inset-0 opacity-20" />
      </div>

      {/* Soft aurora blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#22e1ff]/20 blur-[90px]" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#9b7bff]/20 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#8bf03c]/10 blur-[110px]" />
      </div>

      {/* Mobile / tablet banner */}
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#060911] via-[#060911]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060911]/50 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8 min-[960px]:pt-10">
        <div className="max-w-2xl">
          <div className="mb-7 max-w-md">
            {!logoFailed ? (
              <img
                src={LOGO_PATH}
                alt="Boozy and Byte official comic series logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-auto w-full max-w-[400px] object-contain drop-shadow-[0_16px_40px_rgba(34,225,255,0.28)]"
              />
            ) : (
              <div className="font-display text-4xl font-extrabold tracking-tight text-white">
                Boozy &amp; Byte
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">{t('hero.eyebrow')}</span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.03] tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.7)]">
            {t('hero.title')}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t('hero.body')}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onShopClick}
              className="comic-cta-green min-h-[52px] px-7 py-3.5 text-sm"
            >
              <span>{t('hero.shopCta')}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onCharactersClick}
              className="btn-ghost min-h-[52px] px-6 py-3.5 text-sm"
            >
              <BookOpen className="h-4 w-4 text-[#22e1ff]" aria-hidden="true" />
              <span>{t('hero.charactersCta')}</span>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#8bf03c]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t('hero.instant')}
            </span>
            {featuredEdition && (
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Sparkles className="h-3 w-3 text-[#22e1ff]" aria-hidden="true" />
                {t('hero.edition')}
              </span>
            )}
          </div>
        </div>

        {/* Cast credit strip */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Featuring
            </span>
            {CHARACTERS.map((character) => (
              <button
                key={character.id}
                type="button"
                onClick={() => onSelectCharacter(character.id)}
                className="chip min-h-[32px] cursor-pointer"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: character.accentHex, boxShadow: `0 0 10px ${character.accentHex}` }}
                  aria-hidden="true"
                />
                {character.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onCharactersClick}
            className="self-start whitespace-nowrap text-sm font-semibold text-[#22e1ff] transition-colors hover:text-white cursor-pointer sm:self-auto"
          >
            Explore Full Cast &rarr;
          </button>
        </div>

        {/* Edition proof strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { value: '06', label: 'Original Spirit Character Sheets', color: '#ffffff' },
            { value: '176', label: 'Full-Color Pages in Volume 1 Vault', color: '#22e1ff' },
            { value: '300 DPI', label: 'DRM-Free Tablet & Print Ready PDF', color: '#8bf03c' },
            { value: '24h Link', label: 'HMAC-Signed Secure Download Vault', color: '#ffc24b' },
          ].map((stat) => (
            <div
              key={stat.value}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 backdrop-blur-sm"
            >
              <p
                className="font-display text-2xl font-extrabold tabular-nums"
                style={{ color: stat.color }}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Upcoming Edition 04 */}
        <div className="comic-panel mt-10 overflow-hidden">
          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070b12] sm:w-40">
              <img
                src="/previews/ed04/cover.webp"
                alt="Rahsia Disebalik Topeng Vex book cover"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1">
              <span className="comic-sticker text-[#ff5c9d]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Upcoming · Edition 04
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Rahsia Disebalik Topeng Vex
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                The next Boozy &amp; Byte Malay edition uncovers the secret hidden behind Vex&apos;s
                mask. A brand-new Spirit Realm chapter is on the horizon.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[#ff5c9d]/50 bg-[#ff5c9d]/10 px-3.5 py-2 text-xs font-bold tracking-wide text-[#ff5c9d]">
                  <span className="h-2 w-2 rounded-full bg-[#ff5c9d]" aria-hidden="true" />
                  COMING SOON
                </span>
                <button
                  type="button"
                  onClick={() => onShopClick?.()}
                  className="comic-cta-cyan min-h-[40px] px-5 py-2 text-xs"
                >
                  Read in PDF Editions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
