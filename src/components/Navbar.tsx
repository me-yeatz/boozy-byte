import { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  House,
  Info,
  Menu,
  ShoppingBag,
  Store,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { LANGUAGES, useLanguage, type TranslationKey } from '../i18n';

interface NavbarProps {
  cartCount: number;
  hasDownloads: boolean;
  todayViews?: number | null;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS: { key: TranslationKey; target: string; icon: LucideIcon }[] = [
  { key: 'nav.home', target: 'home', icon: House },
  { key: 'nav.story', target: 'story', icon: BookOpen },
  { key: 'nav.characters', target: 'characters', icon: Users },
  { key: 'nav.store', target: 'store', icon: Store },
  { key: 'nav.about', target: 'about', icon: Info },
];

export default function Navbar({
  cartCount,
  hasDownloads,
  todayViews,
  onOpenCart,
  onNavigate,
}: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#080d17]/80 px-3 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:px-4">
        {/* Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-2 font-display text-lg font-extrabold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22e1ff]"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#22e1ff] to-[#9b7bff] text-sm font-black text-[#04121a] shadow-[0_8px_20px_-8px_rgba(34,225,255,0.9)]">
            B
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#8bf03c] ring-2 ring-[#080d17]" />
          </span>
          <span className="whitespace-nowrap">
            Boozy <span className="text-gradient">&amp;</span> <span className="text-[#8bf03c]">Byte</span>
          </span>
        </a>

        {/* Desktop nav — pill links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.target);
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22e1ff]"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#22e1ff]" aria-hidden="true" />
                <span>{t(link.key)}</span>
              </a>
            );
          })}
        </nav>

        {/* Right cluster */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="hidden items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 sm:inline-flex"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => setLanguage(lang.id)}
                aria-pressed={language === lang.id}
                className={`min-h-[30px] whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                  language === lang.id
                    ? 'bg-gradient-to-r from-[#22e1ff] to-[#16b6ff] text-[#04121a] shadow-[0_6px_16px_-8px_rgba(34,225,255,0.9)]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {lang.id === 'en' ? 'EN' : 'BM'}
              </button>
            ))}
          </div>

          {typeof todayViews === 'number' && (
            <button
              type="button"
              onClick={() => handleNavClick('visitor-stats')}
              title={t('nav.openMenu')}
              className="hidden min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-300 transition-colors hover:border-[#22e1ff]/50 hover:text-white sm:inline-flex cursor-pointer"
            >
              <CalendarDays className="h-3.5 w-3.5 text-[#22e1ff]" aria-hidden="true" />
              <span className="tabular-nums text-white">{todayViews}</span>
              <span className="text-slate-400">{t('nav.today')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            className="comic-cta-cyan min-h-[40px] px-4 py-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {cartCount > 0
                ? `${t('nav.checkout')} (${cartCount})`
                : hasDownloads
                  ? t('nav.downloads')
                  : t('nav.cart')}
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-[#22e1ff]/50 hover:text-white md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#080d17]/95 p-2 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-0.5">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.target}
                  href={`#${link.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.target);
                  }}
                  className="flex min-h-[46px] items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#22e1ff]" aria-hidden="true" />
                  <span>{t(link.key)}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
