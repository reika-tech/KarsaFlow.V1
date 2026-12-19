import {
  Calendar,
  Home,
  Lightbulb,
  Table2,
  Trophy,
  Wallet,
} from 'lucide-react';
import { PAGE_META, PageId } from '../types/karsaflow';
import { WalkerMascot } from './WalkerMascot';

interface MobileNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; icon: typeof Home }[] = [
  { id: 'home', icon: Home },
  { id: 'planning', icon: Trophy },
  { id: 'finance', icon: Wallet },
  { id: 'sheet', icon: Table2 },
  { id: 'ideas', icon: Lightbulb },
  { id: 'schedule', icon: Calendar },
];

export function MobileNav({ activePage, onNavigate }: MobileNavProps) {
  const activeMeta = PAGE_META[activePage];

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest/92 dark:bg-dark-surface-container-low/92 backdrop-blur-lg border-t border-light-outline-variant dark:border-dark-outline-variant px-1 py-2 flex items-center justify-around"
      aria-label="Navigasi Mobile"
    >
      <WalkerMascot variant={activeMeta.walkerVariant} />

      {NAV_ITEMS.map(({ id, icon: Icon }) => {
        const isActive = activePage === id;
        const meta = PAGE_META[id];
        const activeClass =
          id === 'planning'
            ? 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container'
            : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container';

        return (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={`flex flex-col items-center justify-center gap-0.5 min-w-[52px] min-h-[48px] px-2 py-1 rounded-[12px] transition-all duration-150 active:scale-95 ${
              isActive
                ? activeClass
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
            }`}
          >
            <Icon className="w-5 h-5 shrink-0" strokeWidth={2} />
            <span className="font-label text-[11px] leading-[13px] font-bold whitespace-nowrap">
              {meta.mobileLabel}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
