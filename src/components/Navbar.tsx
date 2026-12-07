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
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#070B12]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF]"
        >
          Boozy <span className="text-[#00D4FF]">&amp;</span> <span className="text-[#4ADE00]">Byte</span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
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
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:underline hover:decoration-[#00D4FF] hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF]"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <span className="uppercase">{t(link.key).toUpperCase()}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: language toggle + daily visits pill + primary action + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-slate-800 bg-[#0F1726] p-0.5"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => setLanguage(lang.id)}
                aria-pressed={language === lang.id}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  language === lang.id
                    ? 'bg-[#00D4FF] text-[#041019]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {typeof todayViews === 'number' && (
            <button
              type="button"
              onClick={() => handleNavClick('visitor-stats')}
              title={t('nav.openMenu')}
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0F1726] px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-300 transition-colors hover:border-[#00D4FF]/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CalendarDays className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
              <span className="tabular-nums text-white">{todayViews}</span>
              <span className="text-slate-400">{t('nav.today')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            className="comic-cta-cyan inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0F1726] text-slate-200 hover:border-slate-700 hover:text-white md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-800 bg-[#0B111E] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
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
                  className="flex min-h-[44px] items-center gap-2 rounded-md px-3 text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-white"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                  <span className="uppercase">{t(link.key).toUpperCase()}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
