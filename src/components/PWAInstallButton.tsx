import { useState } from 'react';
import { Download, MoreVertical, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'sidebar' | 'header' | 'settings';
  onInstalled?: () => void;
}

export function PWAInstallButton({
  variant = 'sidebar',
  onInstalled,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, isInIframe, swActive, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok && onInstalled) {
        onInstalled();
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={handleClick}
          aria-label="Pasang Aplikasi"
          title="Pasang KarsaFlow di perangkat"
          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <Download className="w-5 h-5" strokeWidth={2.2} />
        </button>
      ) : variant === 'settings' ? (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-bold hover:opacity-95 active:scale-[0.99] transition-all"
        >
          <Download className="w-4 h-4" strokeWidth={2.2} />
          <span>{isIOS ? 'Cara Pasang di iPhone / iPad' : 'Pasang Aplikasi KarsaFlow'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-bold hover:opacity-95 transition-all active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <Download className="w-4 h-4 shrink-0" strokeWidth={2.2} />
          <span>Pasang Aplikasi</span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Panduan Pasang KarsaFlow"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuide(false);
          }}
        >
          <div className="kf-enter w-full max-w-sm rounded-[24px] bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface p-6 shadow-xl border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
            <header className="flex items-center justify-between gap-2">
              <h3 className="font-title font-bold text-[18px] leading-6">
                {isIOS ? 'Pasang di iPhone / iPad' : isAndroid ? 'Pasang di Android' : 'Pasang KarsaFlow'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Tutup"
                className="w-9 h-9 rounded-[10px] grid place-items-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </header>

            {isInIframe && (
              <p className="rounded-[12px] bg-warning/15 border border-warning/30 px-3 py-2 font-body text-[13px] leading-5 text-light-on-surface dark:text-dark-on-surface">
                Anda sedang membuka halaman di dalam pratinjau/iframe. Buka tautan aplikasi langsung di tab{' '}
                <strong>Google Chrome</strong> (HTTPS) agar tombol instal otomatis Android muncul.
              </p>
            )}

            {isIOS ? (
              <ol className="flex flex-col gap-2.5 font-body text-[14px] leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant list-decimal list-inside">
                <li>
                  Ketuk tombol{' '}
                  <strong className="inline-flex items-center gap-1 text-light-on-surface dark:text-dark-on-surface">
                    <Share className="w-3.5 h-3.5 inline" /> Bagikan
                  </strong>{' '}
                  di bilah Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih{' '}
                  <strong className="text-light-on-surface dark:text-dark-on-surface">
                    Tambah ke Layar Utama
                  </strong>
                  .
                </li>
                <li>
                  Ketuk <strong className="text-light-on-surface dark:text-dark-on-surface">Tambah</strong>{' '}
                  untuk memasang KarsaFlow sebagai aplikasi.
                </li>
              </ol>
            ) : (
              <ol className="flex flex-col gap-2.5 font-body text-[14px] leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant list-decimal list-inside">
                <li>
                  Pastikan aplikasi dibuka langsung di <strong className="text-light-on-surface dark:text-dark-on-surface">Google Chrome</strong> atau{' '}
                  <strong className="text-light-on-surface dark:text-dark-on-surface">Edge</strong> (bukan browser dalam WhatsApp/Instagram).
                </li>
                <li>
                  Ketuk menu titik tiga{' '}
                  <strong className="inline-flex items-center text-light-on-surface dark:text-dark-on-surface">
                    <MoreVertical className="w-3.5 h-3.5 inline" />
                  </strong>{' '}
                  di pojok kanan atas browser.
                </li>
                <li>
                  Pilih <strong className="text-light-on-surface dark:text-dark-on-surface">Tambahkan ke layar utama</strong> atau{' '}
                  <strong className="text-light-on-surface dark:text-dark-on-surface">Instal aplikasi</strong>.
                </li>
              </ol>
            )}

            <p className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Service Worker: {swActive ? 'Aktif' : 'Belum aktif (muat ulang halaman)'}
            </p>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="min-h-[42px] w-full rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-bold hover:opacity-95 transition-opacity"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}
