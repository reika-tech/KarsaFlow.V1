import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[92px] lg:bottom-6 right-4 z-50 flex items-center gap-2 rounded-[12px] bg-warning text-white px-3.5 py-2 font-label text-[12px] font-bold shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" strokeWidth={2.2} />
      <span>Mode Offline — Menggunakan data tersimpan</span>
    </div>
  );
}
