import { Calendar, Download, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { ScheduleEvent } from '../../types/karsaflow';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../../utils/format';

interface ScheduleViewProps {
  events: ScheduleEvent[];
  onDeleteEvent: (id: number) => void;
  onOpenAddModal: () => void;
  onNotify: (msg: string) => void;
}

export function ScheduleView({
  events,
  onDeleteEvent,
  onOpenAddModal,
  onNotify,
}: ScheduleViewProps) {
  const sortedEvents = [...events].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  );

  const handleExportAll = () => {
    if (sortedEvents.length === 0) return;
    downloadIcsFile(sortedEvents, 'karsaflow-jadwal.ics');
    onNotify('Semua jadwal diekspor ke format .ics');
  };

  return (
    <section
      className="kf-enter flex flex-col gap-4 sm:gap-5"
      aria-label="Jadwal dan Google Calendar"
    >
      {/* Banner */}
      <div className="banner-schedule rounded-[20px] p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 kf-icon-float shrink-0" strokeWidth={2} />
            <h1 className="font-headline font-bold text-[22px] leading-[28px]">
              Jadwal &amp; Google Calendar
            </h1>
          </div>
          <p className="font-body text-[14px] leading-5 text-white/95">
            Sinkronkan agenda meeting, lomba, dan pengingat harian.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2 flex-wrap self-start sm:self-auto">
          {sortedEvents.length > 0 && (
            <button
              type="button"
              onClick={handleExportAll}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[12px] bg-white/15 border border-white/30 text-white font-label text-[13px] font-bold hover:bg-white/25 active:scale-95 transition-all whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" strokeWidth={2.2} />
              <span>Ekspor .ics</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[12px] bg-white text-light-on-surface font-label text-[13px] font-bold shadow-sm hover:bg-white/95 active:scale-95 transition-all whitespace-nowrap shrink-0"
          >
            <Plus className="w-[18px] h-[18px]" strokeWidth={2.4} />
            <span>Jadwal Baru</span>
          </button>
        </div>
      </div>

      {/* Timeline List */}
      <div className="flex flex-col gap-3">
        {sortedEvents.length > 0 ? (
          sortedEvents.map((ev) => (
            <article
              key={ev.id}
              className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1 min-w-0">
                <strong className="font-title font-bold text-[16px] leading-[22px] text-light-on-surface dark:text-dark-on-surface truncate">
                  {ev.title}
                </strong>
                <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {ev.type} · {ev.location}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex flex-col items-end">
                  <span className="font-mono text-[13px] font-semibold text-accent-schedule dark:text-[#7DD3FC] tabular-nums">
                    {ev.time}
                  </span>
                  <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {ev.date}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <a
                    href={buildGoogleCalendarUrl(ev)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Tambahkan ${ev.title} ke Google Calendar`}
                    title="Tambahkan ke Google Calendar"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-accent-schedule hover:bg-accent-schedule/10 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" strokeWidth={2} />
                  </a>
                  <button
                    type="button"
                    onClick={() => onDeleteEvent(ev.id)}
                    aria-label={`Hapus jadwal ${ev.title}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error hover:bg-light-error-container/50 dark:hover:bg-dark-error-container/40 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center flex flex-col items-center gap-3">
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Belum ada agenda terjadwal.
            </p>
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[12px] bg-accent-schedule text-white font-label text-[13px] font-bold active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" strokeWidth={2.4} />
              <span>Tambah Jadwal Pertama</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
