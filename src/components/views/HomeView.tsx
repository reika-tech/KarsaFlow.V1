import { ArrowRight, CalendarClock, Target } from 'lucide-react';
import { FinanceItem, PageId, ScheduleEvent, TaskItem } from '../../types/karsaflow';
import { formatRupiahShort } from '../../utils/format';

interface HomeViewProps {
  tasks: TaskItem[];
  finance: FinanceItem[];
  events: ScheduleEvent[];
  focusLevel: number;
  onFocusChange: (val: number) => void;
  onNavigate: (page: PageId) => void;
}

export function HomeView({
  tasks,
  finance,
  events,
  focusLevel,
  onFocusChange,
  onNavigate,
}: HomeViewProps) {
  const activeTasks = tasks.filter((t) => !t.done);
  const totalIn = finance
    .filter((f) => f.type === 'Pemasukan')
    .reduce((sum, f) => sum + f.amount, 0);
  const totalOut = finance
    .filter((f) => f.type === 'Pengeluaran')
    .reduce((sum, f) => sum + f.amount, 0);
  const netBalance = totalIn - totalOut;
  const totalSheetRows = tasks.length + finance.length + events.length;

  const focusHint =
    focusLevel < 40 ? 'Ringan' : focusLevel < 75 ? 'Seimbang' : 'Maksimal';

  return (
    <section className="kf-enter flex flex-col gap-4 sm:gap-5" aria-label="Beranda">
      {/* Hero Focus Card */}
      <article className="rounded-[20px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-5 sm:p-6 shadow-sm flex flex-col lg:grid lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col gap-2.5 justify-center">
          <span className="font-label text-[13px] font-bold text-light-primary dark:text-dark-primary">
            Selamat Datang Kembali
          </span>
          <h1 className="font-headline font-extrabold text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] tracking-[-0.4px] lg:tracking-[-0.5px] text-light-on-surface dark:text-dark-on-surface text-balance">
            Tata target, kas, dan jadwal hari ini secara terstruktur.
          </h1>
          <p className="font-body text-[14px] leading-5 font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Sabtu, 19 Desember 2026
          </p>
        </div>

        <div className="lg:col-span-5 rounded-[16px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 flex flex-col justify-center gap-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="mood-slider"
              className="font-label text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface"
            >
              Tingkat Fokus Hari Ini
            </label>
            <strong className="font-mono text-[13px] font-semibold text-light-primary dark:text-dark-primary tabular-nums">
              {focusLevel}% · {focusHint}
            </strong>
          </div>
          <input
            type="range"
            id="mood-slider"
            min={10}
            max={100}
            value={focusLevel}
            onChange={(e) => onFocusChange(Number(e.target.value))}
            className="kf-slider w-full cursor-pointer min-h-[32px]"
          />
          <div className="flex items-center justify-between font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Ringan</span>
            <span>Seimbang</span>
            <span>Maksimal</span>
          </div>
        </div>
      </article>

      {/* 4 Interactive KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => onNavigate('planning')}
          className="text-left rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm hover:border-light-primary dark:hover:border-dark-primary active:scale-[0.98] transition-all duration-150 flex flex-col gap-1.5"
        >
          <span className="font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Target Aktif
          </span>
          <strong className="font-headline font-bold text-[22px] leading-[28px] text-light-primary dark:text-dark-primary tabular-nums">
            {activeTasks.length}
          </strong>
          <span className="inline-flex items-center gap-1 font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Buka Planning</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('finance')}
          className="text-left rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm hover:border-light-primary dark:hover:border-dark-primary active:scale-[0.98] transition-all duration-150 flex flex-col gap-1.5"
        >
          <span className="font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Saldo Bersih
          </span>
          <strong className="font-headline font-bold text-[18px] leading-[28px] text-light-primary dark:text-dark-primary tabular-nums truncate">
            {formatRupiahShort(netBalance)}
          </strong>
          <span className="inline-flex items-center gap-1 font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Buka Kas</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('sheet')}
          className="text-left rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm hover:border-light-primary dark:hover:border-dark-primary active:scale-[0.98] transition-all duration-150 flex flex-col gap-1.5"
        >
          <span className="font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Data Sheet
          </span>
          <strong className="font-headline font-bold text-[22px] leading-[28px] text-light-primary dark:text-dark-primary tabular-nums">
            {totalSheetRows}
          </strong>
          <span className="inline-flex items-center gap-1 font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Buka KarsaSheet</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('schedule')}
          className="text-left rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm hover:border-light-primary dark:hover:border-dark-primary active:scale-[0.98] transition-all duration-150 flex flex-col gap-1.5"
        >
          <span className="font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Jadwal Aktif
          </span>
          <strong className="font-headline font-bold text-[22px] leading-[28px] text-light-primary dark:text-dark-primary tabular-nums">
            {events.length}
          </strong>
          <span className="inline-flex items-center gap-1 font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Sync Calendar</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </span>
        </button>
      </div>

      {/* Home Split Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-col gap-3">
          <header className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Target
                className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                strokeWidth={2}
              />
              <h2 className="font-title font-bold text-[18px] leading-6 text-light-on-surface dark:text-dark-on-surface truncate">
                Fokus Utama Hari Ini
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('planning')}
              className="min-h-[36px] px-3 py-1 rounded-[8px] bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-[12px] font-bold hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shrink-0"
            >
              Kelola
            </button>
          </header>

          <div className="flex flex-col gap-2">
            {activeTasks.length > 0 ? (
              activeTasks.slice(0, 3).map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                >
                  <div className="flex flex-col min-w-0">
                    <strong className="font-body text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {t.title}
                    </strong>
                    <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {t.category} · {t.date}
                    </span>
                  </div>
                  <span className="font-label text-[12px] font-bold text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                    {t.priority}
                  </span>
                </div>
              ))
            ) : (
              <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant py-3">
                Semua target hari ini sudah selesai.
              </p>
            )}
          </div>
        </article>

        <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-col gap-3">
          <header className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CalendarClock
                className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                strokeWidth={2}
              />
              <h2 className="font-title font-bold text-[18px] leading-6 text-light-on-surface dark:text-dark-on-surface truncate">
                Jadwal Terdekat
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="min-h-[36px] px-3 py-1 rounded-[8px] bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-[12px] font-bold hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shrink-0"
            >
              Lihat Semua
            </button>
          </header>

          <div className="flex flex-col gap-2">
            {events.length > 0 ? (
              events.slice(0, 3).map((e) => (
                <div
                  key={e.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                >
                  <div className="flex flex-col min-w-0">
                    <strong className="font-body text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {e.title}
                    </strong>
                    <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {e.location}
                    </span>
                  </div>
                  <span className="font-mono text-[13px] font-semibold text-light-primary dark:text-dark-primary shrink-0 tabular-nums">
                    {e.time}
                  </span>
                </div>
              ))
            ) : (
              <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant py-3">
                Belum ada agenda terjadwal.
              </p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
