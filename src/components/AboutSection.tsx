import { FileCheck2, Lock, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n';

interface AboutSectionProps {
  onOpenStore: () => void;
}

export default function AboutSection({ onOpenStore }: AboutSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-[#9b7bff]/10 blur-[110px]" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#22e1ff]/10 blur-[110px]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="comic-panel overflow-hidden p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="/brand/yeatz-logo-256.webp"
                srcSet="/brand/yeatz-logo-256.webp 256w, /brand/yeatz-logo-512.webp 512w"
                sizes="(min-width: 640px) 112px, 88px"
                alt="Yeatz Studio logo"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="mb-5 h-[88px] w-[88px] rounded-2xl border border-white/10 bg-white/[0.04] object-contain p-2 shadow-[0_10px_30px_rgba(0,0,0,0.4)] sm:h-28 sm:w-28"
              />
              <span className="eyebrow">{t('about.eyebrow')}</span>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-extrabold tracking-tight text-white">
                {t('about.title')}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {t('about.body')}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {t('about.body2')}
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenStore}
                  className="comic-cta-green min-h-[46px] px-6 py-2.5 text-sm"
                >
                  {t('about.explore')}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {[
                { icon: FileCheck2, color: '#22e1ff', title: t('about.point1Title'), body: t('about.point1Body') },
                { icon: Lock, color: '#8bf03c', title: t('about.point2Title'), body: t('about.point2Body') },
                { icon: Sparkles, color: '#ff5c9d', title: t('about.point3Title'), body: t('about.point3Body') },
              ].map((point) => {
                const Icon = point.icon;
                return (
                  <div key={point.title} className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        color: point.color,
                        borderColor: `${point.color}40`,
                        backgroundColor: `${point.color}14`,
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {point.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
