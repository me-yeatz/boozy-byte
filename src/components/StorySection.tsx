import {
  AETHELGARD_LORE,
  AETHELGARD_MAP_ALT,
  AETHELGARD_MAP_PATH,
  AETHELGARD_MAP_SRCSET,
  CHARACTERS,
  STORY_CHAPTERS,
  VOLUME_1_STORY_SYNOPSIS,
} from '../data/comicData';
import { useLanguage } from '../i18n';

interface StorySectionProps {
  onSelectCharacter: (characterId: string) => void;
  onShopIssue: () => void;
}

export default function StorySection({ onSelectCharacter, onShopIssue }: StorySectionProps) {
  const { t } = useLanguage();

  return (
    <section id="story" className="border-b border-slate-800/80 bg-[#090E18] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#4ADE00]">
              {t('story.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t('story.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {VOLUME_1_STORY_SYNOPSIS}
            </p>
          </div>

          <button
            type="button"
            onClick={onShopIssue}
            className="comic-cta-cyan inline-flex min-h-[42px] items-center justify-center rounded-lg px-5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            {t('story.cta')}
          </button>
        </div>

        {/* Aethelgard world map */}
        <figure className="comic-panel mt-10 overflow-hidden rounded-xl">
          <img
            src={AETHELGARD_MAP_PATH}
            srcSet={AETHELGARD_MAP_SRCSET}
            sizes="(min-width: 1152px) 1152px, 100vw"
            alt={AETHELGARD_MAP_ALT}
            width={2000}
            height={1125}
            loading="lazy"
            decoding="async"
            className="block aspect-[16/9] w-full object-cover"
          />
          <figcaption className="border-t border-slate-800 p-5 sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-[#4ADE00]">
                  The Realm of Aethelgard · Peta Dunia
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Aethelgard
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {AETHELGARD_LORE}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 md:max-w-[15rem] md:justify-end">
                {['Kerajaan Purba', 'Roh Kuno', 'Kuasa Elemental', 'Persahabatan'].map(
                  (term) => (
                    <li
                      key={term}
                      className="rounded-md border border-slate-700 bg-[#070B12] px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300"
                    >
                      {term}
                    </li>
                  )
                )}
              </ul>
            </div>
          </figcaption>
        </figure>

        {/* The five heroes and the five regions of Aethelgard */}
        <blockquote className="mt-8 rounded-xl border-l-4 border-[#4ADE00] bg-[#0B1220] px-5 py-4 sm:px-6 sm:py-5">
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {t('story.fiveHeroes')}
          </p>
        </blockquote>

        {/* 3-Panel Comic Narrative Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STORY_CHAPTERS.map((chapter) => {
            const chapterCharacters = CHARACTERS.filter((c) =>
              chapter.featuredIds.includes(c.id)
            );

            return (
              <article
                key={chapter.index}
                className="comic-panel flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs">
                    <span
                      className="font-mono font-bold"
                      style={{ color: chapter.accentHex }}
                    >
                      Chapter {chapter.index}
                    </span>
                    <span className="text-slate-400">{chapter.location}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {chapter.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {chapter.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <p className="mb-2.5 text-xs font-medium text-slate-400">
                    Key Spirits in This Chapter
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {chapterCharacters.map((char) => (
                      <button
                        key={char.id}
                        type="button"
                        onClick={() => onSelectCharacter(char.id)}
                        className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-slate-700 bg-[#070B12] px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                      >
                        <img
                          src={char.sheetImage}
                          alt={char.name}
                          referrerPolicy="no-referrer"
                          className="h-5 w-5 rounded-sm object-cover object-top"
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
