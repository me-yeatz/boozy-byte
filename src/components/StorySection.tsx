import {
  AETHELGARD_MAP_PATH,
  AETHELGARD_MAP_SRCSET,
  CHARACTERS,
  STORY_CHAPTERS,
} from '../data/comicData';
import { useLanguage } from '../i18n';

interface StorySectionProps {
  onSelectCharacter: (characterId: string) => void;
  onShopIssue: () => void;
}

export default function StorySection({ onSelectCharacter, onShopIssue }: StorySectionProps) {
  const { t } = useLanguage();

  return (
    <section id="story" className="section-alt section-pad relative overflow-hidden">
      <div className="comic-halftone pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow eyebrow--lime">{t('story.eyebrow')}</span>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-tight text-white">
              {t('story.title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 whitespace-pre-line">
              {t('story.synopsis')}
            </p>
          </div>

          <button
            type="button"
            onClick={onShopIssue}
            className="comic-cta-cyan min-h-[46px] self-start whitespace-nowrap px-6 py-2.5 text-xs md:self-auto"
          >
            {t('story.cta')}
          </button>
        </div>

        {/* Aethelgard world map */}
        <figure className="comic-panel mt-12 overflow-hidden">
          <div className="relative">
            <img
              src={AETHELGARD_MAP_PATH}
              srcSet={AETHELGARD_MAP_SRCSET}
              sizes="(min-width: 1152px) 1152px, 100vw"
              alt={t('story.mapAlt')}
              width={2000}
              height={1125}
              loading="lazy"
              decoding="async"
              className="block aspect-[16/9] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a1120] to-transparent" />
          </div>
          <figcaption className="relative -mt-6 p-5 sm:p-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="max-w-3xl">
                <span className="eyebrow eyebrow--lime">{t('story.mapEyebrow')}</span>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Aethelgard
                </h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
                  {t('story.lore')}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 md:max-w-[15rem] md:justify-end">
                {[
                  t('story.chipEternalTree'),
                  t('story.chipSixFlames'),
                  t('story.chipFirstKingdom'),
                  t('story.chipShattering'),
                  t('story.chipSixRealms'),
                ].map((term) => (
                  <li key={term} className="chip">
                    {term}
                  </li>
                ))}
              </ul>
            </div>
          </figcaption>
        </figure>

        {/* Pull quote */}
        <blockquote className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#8bf03c]/10 via-[#0c1524]/60 to-transparent px-5 py-5 sm:px-7 sm:py-6">
          <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#8bf03c] to-[#22e1ff]" />
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {t('story.fiveHeroes')}
          </p>
        </blockquote>

        {/* 3-Panel Comic Narrative Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STORY_CHAPTERS.map((chapter) => {
            const chapterCharacters = CHARACTERS.filter((c) =>
              chapter.featuredIds.includes(c.id)
            );

            return (
              <article
                key={chapter.index}
                className="comic-panel comic-panel-interactive flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-xs">
                    <span
                      className="rounded-full px-2.5 py-1 font-mono text-[11px] font-bold"
                      style={{
                        color: chapter.accentHex,
                        backgroundColor: `${chapter.accentHex}18`,
                        border: `1px solid ${chapter.accentHex}40`,
                      }}
                    >
                      Chapter {chapter.index}
                    </span>
                    <span className="text-right text-slate-400">{chapter.location}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {chapter.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {chapter.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Key Spirits
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {chapterCharacters.map((char) => (
                      <button
                        key={char.id}
                        type="button"
                        onClick={() => onSelectCharacter(char.id)}
                        className="chip min-h-[34px] cursor-pointer"
                      >
                        <img
                          src={char.sheetImage}
                          alt={char.name}
                          referrerPolicy="no-referrer"
                          className="h-5 w-5 rounded-full object-cover object-top"
                        />
                        <span>{char.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
