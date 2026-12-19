import { useState } from 'react';
import { Check, Plus, Trash2, Trophy } from 'lucide-react';
import { TaskCategory, TaskItem } from '../../types/karsaflow';

interface PlanningViewProps {
  tasks: TaskItem[];
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onOpenAddModal: () => void;
}

type FilterValue = 'Semua' | TaskCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'Semua', label: 'Semua' },
  { value: 'Lomba', label: 'Lomba' },
  { value: 'Harian', label: 'Tugas Harian' },
  { value: 'Acara', label: 'Acara' },
];

export function PlanningView({
  tasks,
  onToggleTask,
  onDeleteTask,
  onOpenAddModal,
}: PlanningViewProps) {
  const [filter, setFilter] = useState<FilterValue>('Semua');

  const filtered =
    filter === 'Semua' ? tasks : tasks.filter((t) => t.category === filter);
  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <section
      className="kf-enter flex flex-col gap-4 sm:gap-5"
      aria-label="Planning dan Lomba"
    >
      {/* Banner */}
      <div className="banner-planning rounded-[20px] p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 kf-icon-float shrink-0" strokeWidth={2} />
            <h1 className="font-headline font-bold text-[22px] leading-[28px]">
              Planning &amp; Eksekusi Lomba
            </h1>
          </div>
          <p className="font-body text-[14px] leading-5 text-white/95">
            Otomatis tercatat di Spreadsheet dan memicu pengingat jadwal.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAddModal}
          className="relative z-10 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[12px] bg-white text-light-on-surface font-label text-[13px] font-bold shadow-sm hover:bg-white/95 active:scale-95 transition-all self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <Plus className="w-[18px] h-[18px]" strokeWidth={2.4} />
          <span>Tambah Target</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        role="group"
        aria-label="Filter Planning"
      >
        {FILTERS.map((f) => {
          const active = filter === f.value;
          return (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={`min-h-[40px] px-4 py-2 rounded-full font-label text-[13px] font-bold whitespace-nowrap transition-all duration-150 active:scale-95 shrink-0 ${
                active
                  ? 'bg-accent-planning text-white'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-accent-planning/60'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Progress Card */}
      <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
            Progres Penyelesaian
          </span>
          <strong className="font-mono text-[13px] font-semibold text-accent-planning dark:text-[#FF9E80] tabular-nums">
            {doneCount}/{tasks.length} · {pct}%
          </strong>
        </div>
        <div className="h-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
          <div
            className="h-full rounded-full bg-accent-planning transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </article>

      {/* Task List */}
      <div className="flex flex-col gap-3">
        {filtered.length > 0 ? (
          filtered.map((t) => (
            <article
              key={t.id}
              className={`rounded-[16px] ${
                t.done
                  ? 'bg-light-surface-container-low dark:bg-dark-surface-container opacity-75'
                  : 'bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90'
              } border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex items-center justify-between gap-3 transition-opacity`}
            >
              <button
                type="button"
                onClick={() => onToggleTask(t.id)}
                className="flex items-start gap-3 text-left flex-1 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-planning rounded-lg"
              >
                <span
                  className={`w-6 h-6 mt-0.5 rounded-[8px] border-2 grid place-items-center shrink-0 transition-colors ${
                    t.done
                      ? 'bg-accent-planning border-accent-planning text-white'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {t.done && <Check className="w-4 h-4" strokeWidth={3} />}
                </span>
                <span className="flex flex-col gap-1 min-w-0">
                  <strong
                    className={`font-title font-bold text-[16px] leading-[22px] text-light-on-surface dark:text-dark-on-surface ${
                      t.done ? 'line-through' : ''
                    }`}
                  >
                    {t.title}
                  </strong>
                  <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {t.category} · Tenggat {t.date} ({t.time}) · Prioritas {t.priority}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onDeleteTask(t.id)}
                aria-label={`Hapus ${t.title}`}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error hover:bg-light-error-container/50 dark:hover:bg-dark-error-container/40 transition-colors shrink-0"
              >
                <Trash2 className="w-4 h-4" strokeWidth={2} />
              </button>
            </article>
          ))
        ) : (
          <div className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center flex flex-col items-center gap-3">
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Belum ada target untuk kategori ini.
            </p>
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[12px] bg-accent-planning text-white font-label text-[13px] font-bold active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" strokeWidth={2.4} />
              <span>Tambah Target Pertama</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
