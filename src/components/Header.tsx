import { Bell, Settings } from 'lucide-react';
import { PAGE_META, PageId } from '../types/karsaflow';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  activePage: PageId;
  activeTaskCount: number;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
}

export function Header({
  activePage,
  activeTaskCount,
  onOpenNotifications,
  onOpenSettings,
}: HeaderProps) {
  const meta = PAGE_META[activePage];
  const isHome = activePage === 'home';

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-lg border-b border-light-outline-variant dark:border-dark-outline-variant">
      {!isHome && (
        <div className="kf-google-runner" aria-hidden="true">
          <div className="kf-google-runner-bar" />
        </div>
      )}

      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={`${isHome ? 'lg:hidden' : ''} w-9 h-9 rounded-[8px] ${meta.logoBg} grid place-items-center font-headline font-extrabold text-[16px] shrink-0 transition-colors duration-300`}
        >
          K
        </div>
        <div className="flex flex-col min-w-0">
          <strong className="font-title font-bold text-[16px] leading-[22px] text-light-on-surface dark:text-dark-on-surface truncate">
            {meta.title}
          </strong>
          <span className="inline-flex items-center gap-1.5">
            {!isHome && <span className="kf-live-dot" aria-hidden="true" />}
            <span className={`font-label text-[12px] leading-[14px] font-bold ${meta.badgeColor} whitespace-nowrap`}>
              {meta.badge}
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="lg:hidden">
          <PWAInstallButton variant="header" />
        </div>
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Pusat Pengingat"
          className="relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <Bell className="w-5 h-5" strokeWidth={2} />
          {activeTaskCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-light-error text-white font-label text-[11px] font-bold grid place-items-center tabular-nums">
              {activeTaskCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Pengaturan Calendar & Notifikasi"
          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <Settings className="w-5 h-5" strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}
