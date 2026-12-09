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
      className="relative overflow-hidden border-b border-white/10 py-16 sm:py-20"
    >
      {/* Ghosted cutouts */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <img
          src="/characters/wisp.webp"
          alt=""
          className="absolute -left-16 top-6 h-80 w-auto opacity-[0.06] blur-[1px]"
        />
        <img
          src="/characters/byte.webp"
          alt=""
          className="absolute -right-20 top-0 h-[22rem] w-auto opacity-[0.06] blur-[1px]"
        />
        <img
          src="/characters/vex.webp"
          alt=""
          className="absolute -right-24 bottom-4 h-80 w-auto opacity-[0.05] blur-[1px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="eyebrow">{t('characters.eyebrow')}</span>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-tight text-white">
            {t('characters.title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">{t('characters.body')}</p>
        </div>

        {/* Transparent full-colour lineup */}
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-5">
          {CHARACTERS.map((char) => {
            const isSelected = char.id === active.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => onSelectCharacter(char.id)}
                aria-label={`${char.name} — ${char.title}`}
                className={`group relative flex flex-col items-center justify-end overflow-hidden rounded-2xl border px-2 pb-3 pt-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-transparent bg-white/[0.06] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                }`}
                style={isSelected ? { boxShadow: `0 0 0 1px ${char.accentHex}, 0 20px 50px -24px ${char.accentHex}80` } : undefined}
              >
                <span
                  className="pointer-events-none absolute bottom-10 h-20 w-20 rounded-full opacity-30 blur-2xl"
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

        {/* Roster selector strip */}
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
                style={{ borderColor: isSelected ? char.accentHex : undefined }}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white/[0.06] shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  {!imageErrorMap[char.id] ? (
                    <img
                      src={char.sheetImage}
                      alt={`${char.name} preview`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(char.id)}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-900 text-xs font-bold text-slate-400">
                      {char.name}
                    </div>
                  )}
                </div>

                <div className="p-3">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-display text-sm font-bold text-white">
                      {char.name}
                    </span>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: char.accentHex, boxShadow: `0 0 10px ${char.accentHex}` }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-400">{char.title}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active dossier */}
        <div className="comic-panel mt-6 overflow-hidden">
          <div
            className="h-1 w-full"
            style={{ background: `linear-gradient(90deg, ${active.accentHex}, transparent)` }}
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 items-start gap-8 p-5 sm:p-8 lg:grid-cols-12">
            {/* Production sheet */}
            <div className="lg:col-span-7">
              <div
                className="overflow-hidden rounded-2xl border-2 bg-[#070b12]"
                style={{ borderColor: `${active.accentHex}66` }}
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
                <p className="text-xs text-slate-400">
                  Official Production Sheet · Turnaround, Expressions &amp; Props
                </p>
                <button
                  type="button"
                  onClick={() => onInspectSheet(active)}
                  className="btn-ghost min-h-[40px] px-4 py-2 text-xs"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#22e1ff]" aria-hidden="true" />
                  <span>{t('characters.inspect')}</span>
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
                  <span
                    className="rounded-full px-2.5 py-1 font-semibold"
                    style={{
                      color: active.accentHex,
                      backgroundColor: `${active.accentHex}18`,
                      border: `1px solid ${active.accentHex}40`,
                    }}
                  >
                    {active.type}
                  </span>
                  <span>{active.element} Element</span>
                  <span aria-hidden="true">·</span>
                  <span>{active.paletteLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-extrabold text-white">
                  {active.name}
                </h3>
                <p className="text-base font-semibold" style={{ color: active.accentHex }}>
                  {active.title}
                </p>

                <blockquote className="relative mt-5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm italic text-slate-200">
                  <span
                    className="mr-1 font-display text-2xl leading-none"
                    style={{ color: active.accentHex }}
                    aria-hidden="true"
                  >
                    “
                  </span>
                  {active.quote}
                </blockquote>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  <p>{active.bio}</p>
                  <p className="text-slate-400">{active.backstory}</p>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/10 pt-5 text-xs">
                  <div>
                    <dt className="text-slate-500">Story Role</dt>
                    <dd className="mt-1 font-medium text-slate-100">{active.role}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Signature Weapon</dt>
                    <dd className="mt-1 font-medium text-slate-100">{active.weapon}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Core Traits</dt>
                    <dd className="mt-1 font-medium text-slate-100">
                      {active.traits.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Props &amp; Effects</dt>
                    <dd className="mt-1 font-medium text-slate-100">
                      {active.props.join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onShopCharacter(active.id)}
                  className="comic-cta-green min-h-[46px] px-5 py-2.5 text-xs"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('characters.shopFeaturing', { name: active.name })}</span>
                </button>
              </div>

              {active.id === 'boozy' && (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <span className="comic-sticker text-[#ffc24b]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    Character Collectible
                  </span>
                  <div className="relative mt-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                      <div className="relative mx-auto w-full max-w-[180px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#070b12] sm:mx-0">
                        <img
                          src="/products/boozy-mobile-wallpaper-preview.webp"
                          alt="Boozy mobile wallpaper preview"
                          loading="lazy"
                          decoding="async"
                          className="aspect-square w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070b12]/70 via-transparent to-transparent" />
                        <div className="absolute left-2 top-2">
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#ffc24b]/60 bg-[#1a1205]/90 px-2 py-1 font-mono text-[9px] font-bold tracking-[0.12em] text-[#ffc24b] uppercase">
                            <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                            Coming Up Soon
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="flex items-center gap-2 font-display text-lg font-bold text-white">
                              <Smartphone className="h-4 w-4 text-[#22e1ff]" aria-hidden="true" />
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
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#ffc24b]/45 bg-[#ffc24b]/10 px-4 py-2 text-xs font-bold tracking-wide text-[#ffc24b]"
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
