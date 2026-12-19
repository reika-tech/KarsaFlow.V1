import {
  Calendar,
  Home,
  Lightbulb,
  Table2,
  Trophy,
  Wallet,
} from 'lucide-react';
import { PAGE_META, PageId } from '../types/karsaflow';
import { PWAInstallButton } from './PWAInstallButton';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: { id: PageId; icon: typeof Home }[] = [
  { id: 'home', icon: Home },
  { id: 'planning', icon: Trophy },
  { id: 'finance', icon: Wallet },
  { id: 'sheet', icon: Table2 },
  { id: 'ideas', icon: Lightbulb },
  { id: 'schedule', icon: Calendar },
];

export function Sidebar({ activePage, onNavigate, onOpenSettings }: SidebarProps) {
  return (
    <aside className="hidden lg:flex lg:w-[260px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen flex-col justify-between bg-light-surface-container-lowest/85 dark:bg-dark-surface-container-low/85 backdrop-blur-lg border-r border-light-outline-variant dark:border-dark-outline-variant p-5">
      <div className="flex flex-col gap-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-xl"
        >
          <div className="w-11 h-11 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary grid place-items-center font-headline font-extrabold text-[18px] shadow-sm shrink-0">
            K
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline font-bold text-[18px] leading-6 text-light-on-surface dark:text-dark-on-surface truncate">
              KarsaFlow
            </span>
            <span className="font-label text-[12px] leading-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              Plan, Sheet, Calendar
            </span>
          </div>
        </button>

        <nav className="flex flex-col gap-1" aria-label="Navigasi Utama">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const isActive = activePage === id;
            const meta = PAGE_META[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-[12px] font-label text-[13px] font-bold transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" strokeWidth={2} />
                <span className="truncate">{meta.navLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2">
        <PWAInstallButton variant="sidebar" />
        <button
          type="button"
          onClick={onOpenSettings}
          className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[13px] font-bold hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <Calendar className="w-4 h-4 text-warning shrink-0" strokeWidth={2.2} />
          <span>Atur Google Calendar</span>
        </button>
      </div>
    </aside>
  );
}
