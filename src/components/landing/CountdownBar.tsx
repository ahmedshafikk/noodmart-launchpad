import { useLanguage } from '@/contexts/LanguageContext';

// Top announcement bar (formerly the pre-launch countdown). Keeps the same height
// so the fixed Navbar offset (top-9 / md:top-10) and hero padding stay valid.
const CountdownBar = () => {
  const { lang, t } = useLanguage();
  const fontClass = lang === 'ar' ? 'font-arabic' : 'font-english';

  return (
    <a
      href="/#waitlist"
      className={`fixed top-0 left-0 right-0 z-50 h-9 md:h-10 gradient-primary flex items-center justify-center gap-2 px-3 text-primary-foreground text-xs md:text-sm font-semibold hover:opacity-95 transition-opacity ${fontClass}`}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75 animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-foreground" />
      </span>
      <span className="truncate">{t('announce.text')}</span>
      <span className="hidden sm:inline underline underline-offset-2 opacity-90">{t('announce.cta')}</span>
    </a>
  );
};

export default CountdownBar;
