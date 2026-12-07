import { useState } from 'react';
import { Clock, Maximize2, ShoppingBag, Smartphone } from 'lucide-react';
import { CHARACTERS, formatPrice, type CharacterProfile } from '../data/comicData';
import { useLanguage } from '../i18n';

interface CharactersSectionProps {
  selectedId: string;
  onSelectCharacter: (id: string) => void;
  onInspectSheet: (character: CharacterProfile) => void;
  onShopCharacter: (characterId: string) => void;
}

export default function CharactersSection({
  selectedId,
  onSelectCharacter,
  onInspectSheet,
  onShopCharacter,
}: CharactersSectionProps) {
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});
  const { t } = useLanguage();
  const active = CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];

  const handleImageError = (id: string) => {
    setImageErrorMap((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="characters"
      className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-20"
    >
      {/* Large ghosted cutouts behind the section */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <img
          src="/characters/wisp.webp"
          alt=""
          className="absolute -left-16 top-6 h-80 w-auto opacity-[0.08] blur-[1px]"
        />
        <img
          src="/characters/byte.webp"
          alt=""
          className="absolute -right-20 top-0 h-[22rem] w-auto opacity-[0.08] blur-[1px]"
        />
        <img
          src="/characters/vex.webp"
          alt=""
          className="absolute -right-24 bottom-4 h-80 w-auto opacity-[0.07] blur-[1px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#00D4FF]">
            {t('characters.eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t('characters.title')}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {t('characters.body')}
          </p>
        </div>

        {/* Transparent full-colour character lineup */}
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-5">
          {CHARACTERS.map((char) => {
            const isSelected = char.id === active.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => onSelectCharacter(char.id)}
                aria-label={`${char.name} — ${char.title}`}
                className={`group relative flex flex-col items-center justify-end overflow-hidden rounded-xl border px-2 pb-3 pt-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#00D4FF]/60 bg-[#121D30] shadow-[0_0_24px_rgba(0,212,255,0.12)]'
                    : 'border-slate-800 bg-[#0B111E]/80 hover:border-slate-600'
                }`}
              >
                <span
                  className="pointer-events-none absolute bottom-10 h-20 w-20 rounded-full opacity-25 blur-2xl"
                  style={{ backgroundColor: char.accentHex }}
                  aria-hidden="true"
                />
                <img
                  src={`/characters/${char.id}.webp`}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="relative h-28 w-full object-contain object-bottom transition-transform duration-300 group-hover:scale-110 sm:h-32"
                />
                <span className="relative mt-2 w-full truncate text-center font-display text-xs font-bold text-white">
                  {char.name}
                </span>
                <span className="relative w-full truncate text-center font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  {char.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* 6-Character Roster Selector Strip */}
        <div
          role="tablist"
          aria-label="Select a Boozy and Byte character"
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {CHARACTERS.map((char) => {
            const isSelected = char.id === active.id;
            return (
              <button
                key={char.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelectCharacter(char.id)}
                style={{
                  borderColor: isSelected ? char.accentHex : undefined,
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border-2 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#121D30] shadow-[4px_4px_0px_#020408]'
                    : 'border-slate-800 bg-[#0B111E] hover:border-slate-600'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  {!imageErrorMap[char.id] ? (
                    <img
                      src={char.sheetImage}
                      alt={`${char.name} preview`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(char.id)}
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-900 text-xs font-bold text-slate-400">
                      {char.name}
                    </div>
                  )}
                </div>

                <div className="p-3">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-sm font-bold text-white truncate">
                      {char.name}
                    </span>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-xs"
                      style={{ backgroundColor: char.accentHex }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-400 truncate">{char.title}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Character Full Background & Sheet Dossier */}
        <div className="comic-panel mt-6 overflow-hidden rounded-2xl p-5 sm:p-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Official Character Production Sheet */}
            <div className="lg:col-span-7">
              <div
                className="overflow-hidden rounded-xl border-2 bg-[#070B12]"
                style={{ borderColor: active.accentHex }}
              >
                {!imageErrorMap[`sheet-${active.id}`] ? (
                  <img
                    src={active.sheetImage}
                    alt={`${active.name} — ${active.title} official character sheet with expressions and turnarounds`}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(`sheet-${active.id}`)}
                    className="block h-auto w-full object-contain"
                  />
                ) : (
                  <div className="flex aspect-[7/5] items-center justify-center p-8 text-center text-slate-400">
                    {active.name} Character Sheet ({active.title})
                  </div>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-slate-400">
                  Official Production Sheet · Turnaround, Expressions &amp; Props
                </p>
                <button
                  type="button"
                  onClick={() => onInspectSheet(active)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#070B12] px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#00D4FF] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
                  <span>{t('characters.inspect')}</span>
                </button>
              </div>
            </div>

            {/* Right: Character Details & Lore Background */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                  <span style={{ color: active.accentHex }}>{active.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{active.element} Element</span>
                  <span aria-hidden="true">·</span>
                  <span>{active.paletteLabel}</span>
                </div>

                <h3 className="mt-2 font-display text-3xl font-extrabold text-white">
                  {active.name}
                </h3>
                <p className="text-base font-semibold" style={{ color: active.accentHex }}>
                  {active.title}
                </p>

                <blockquote className="mt-4 border-y border-slate-800 py-3 text-sm italic text-slate-200">
                  “{active.quote}”
                </blockquote>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  <p>{active.bio}</p>
                  <p className="text-slate-400">{active.backstory}</p>
                </div>

                {/* Clean Structured Dossier Specs (no pill boxes) */}
                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-800 pt-5 text-xs">
                  <div>
                    <dt className="text-slate-500">Story Role</dt>
                    <dd className="mt-0.5 font-medium text-slate-100">{active.role}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Signature Weapon</dt>
                    <dd className="mt-0.5 font-medium text-slate-100">{active.weapon}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Core Traits</dt>
                    <dd className="mt-0.5 font-medium text-slate-100">
                      {active.traits.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Props &amp; Effects</dt>
                    <dd className="mt-0.5 font-medium text-slate-100">
                      {active.props.join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onShopCharacter(active.id)}
                  className="comic-cta-green inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('characters.shopFeaturing', { name: active.name })}</span>
                </button>
              </div>

              {active.id === 'boozy' && (
                <div className="mt-8 border-t border-slate-800 pt-6">
                  <p className="font-mono text-[11px] font-medium tracking-wider text-[#FFB020] uppercase">
                    Character Collectible
                  </p>
                  <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-800 bg-[#0B1220]">
                    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                      <div className="relative mx-auto w-full max-w-[180px] shrink-0 overflow-hidden rounded-lg border border-slate-700 bg-[#070B12] sm:mx-0">
                        <img
                          src="/products/boozy-mobile-wallpaper-preview.webp"
                          alt="Boozy mobile wallpaper preview"
                          loading="lazy"
                          decoding="async"
                          className="aspect-square w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070B12]/70 via-transparent to-transparent" />
                        <div className="absolute left-2 top-2">
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#FFB020]/60 bg-[#1A1205]/90 px-2 py-1 font-mono text-[9px] font-bold tracking-[0.12em] text-[#FFB020] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
                            <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                            Coming Up Soon
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="flex items-center gap-2 font-display text-lg font-bold text-white">
                              <Smartphone className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
                              Boozy Mobile Wallpaper
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-400">
                              A phone wallpaper featuring Boozy — made for fans who want the blue flame on their lock screen.
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-lg font-bold tabular-nums text-white">
                            {formatPrice(90)}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <div
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#FFB020]/45 bg-[#FFB020]/10 px-4 py-2 text-xs font-bold tracking-wide text-[#FFB020]"
                            aria-label="Boozy mobile wallpaper coming up soon"
                          >
                            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>COMING UP SOON</span>
                          </div>
                          <span className="text-[11px] text-slate-500">
                            Digital download · Mobile wallpaper
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
